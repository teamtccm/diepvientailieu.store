window.__DVS_IS_WEB_PWA__ = true;
// Điệp Viên Study — Full Standalone Desktop Web/PWA Runtime Engine v16.3
window.folderUrlWithAuth = function (rawUrl, emailStr) {
  const base = String(rawUrl || "").trim();
  const em = String(emailStr || "").trim().toLowerCase();
  if (!base || !em || !em.includes("@") || base.includes("authuser=")) return base;
  const sep = base.includes("?") ? "&" : "?";
  return base + sep + "authuser=" + encodeURIComponent(em);
};
(function () {
  const params = new URLSearchParams(window.location.search);
  const currentLabel = params.get("window") || "main";
  const isEmbedded = params.get("embed") === "1" || (function () { try { return window.self !== window.top; } catch { return true; } })();
  const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbxMOdsNkhY8-5xQtZ_86STf781VdFJbRsLkK6n8qRF4ENqreMsl4CdELYn-85wHcqvx/exec";

  // Pre-hydrate customer profile from query params or main website localStorage
  try {
    const qName = (params.get("u") || "").trim();
    const qEmail = (params.get("e") || "").trim().toLowerCase();
    const webSync = JSON.parse(localStorage.getItem("dvtl_synced_customer") || "null") || {};
    const finalName = qName || webSync.name || localStorage.getItem("dvs_cust_name") || "";
    const finalEmail = qEmail || webSync.email || localStorage.getItem("dvs_cust_email") || "";
    if (finalName) localStorage.setItem("dvs_cust_name", finalName);
    if (finalEmail && finalEmail.includes("@")) localStorage.setItem("dvs_cust_email", finalEmail);
    if (finalName || finalEmail) {
      const existingLic = JSON.parse(localStorage.getItem("dvs_pwa_license") || "null") || {};
      const mergedLic = {
        ...existingLic,
        name: finalName || existingLic.name || "",
        email: finalEmail || existingLic.email || "",
        boundEmail: finalEmail || existingLic.boundEmail || "",
        phone: webSync.phone || existingLic.phone || localStorage.getItem("dvs_cust_phone") || "",
        unlockedCourses: Array.isArray(webSync.unlockedCourses) && webSync.unlockedCourses.length
          ? webSync.unlockedCourses
          : (existingLic.unlockedCourses || [])
    };
      localStorage.setItem("dvs_pwa_license", JSON.stringify(mergedLic));
      if (finalEmail && finalEmail.includes("@")) {
        const prevG = JSON.parse(localStorage.getItem("dvs_google_user") || "null") || {};
        if (!prevG.email || prevG.email !== finalEmail) {
          localStorage.setItem("dvs_google_user", JSON.stringify({
            name: finalName || prevG.name || finalEmail.split("@")[0],
            email: finalEmail,
            picture: prevG.picture || ""
    }));
    }
    }
    }
  } catch (_) {}

  // 1. PWA Service Worker (không hiện banner cài đặt gây rối mắt)
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
  });

  if ("serviceWorker" in navigator && !isEmbedded) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // 2. Callback & Event Bus
  let nextCallbackId = 1;
  const callbacks = new Map();
  const eventListeners = new Map();

  function transformCallback(callback, once = false) {
    const id = nextCallbackId++;
    callbacks.set(id, { fn: callback, once: Boolean(once) });
    return id;
  }
  function unregisterCallback(id) { callbacks.delete(Number(id)); }
  function runCallback(id, payload) {
    const entry = callbacks.get(Number(id));
    if (!entry) return;
    if (entry.once) callbacks.delete(Number(id));
    try { entry.fn(payload); } catch (_) {}
  }
  function dispatchLocalEvent(eventName, payload) {
    const listeners = eventListeners.get(eventName);
    if (!listeners) return;
    for (const [eventId, handlerId] of listeners.entries()) {
      runCallback(handlerId, { event: eventName, id: eventId, payload });
    }
  }

  window.__TAURI_EVENT_PLUGIN_INTERNALS__ = {
    unregisterListener(event, eventId) {
      eventListeners.get(event)?.delete(eventId);
    }
  };

  function getDeviceId() {
    let webId = localStorage.getItem("dvtl_web_device_id") || "";
    let pwaId = localStorage.getItem("dvs_pwa_device_id") || "";
    let id = (webId && webId.startsWith("DVS-WB-")) ? webId : ((pwaId && pwaId.startsWith("DVS-WB-")) ? pwaId : "");
    if (!id) {
      id = "DVS-WB-" + Math.random().toString(36).substring(2, 10).toUpperCase();
    }
    try {
      localStorage.setItem("dvtl_web_device_id", id);
      localStorage.setItem("dvs_pwa_device_id", id);
    } catch (_) {}
    return id;
  }

  // 3. Free HTTPS Translation Helper
  async function translateTextVi(text, targetLang = "vi") {
    const clean = String(text || "").trim();
    if (!clean) return "";
    try {
      const u = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(clean)}`;
      const r = await fetch(u);
      const j = await r.json();
      if (Array.isArray(j) && Array.isArray(j[0])) {
        return j[0].map(part => part[0]).join("");
    }
    } catch (_) {}
    return clean;
  }

  function looksVietnamese(text) {
    return /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(String(text || ""));
  }

  // 4. Smart Study AI Assistant Helper (Notes & Course Lessons)
  function buildStudyAiReply(args = {}) {
    const req = args.request || args;
    const q = String(req.question || "").trim();
    const title = String(req.courseTitle || req.title || "Bài học").trim();
    const lesson = String(req.lessonTitle || req.driveFileName || "").trim();
    const summary = String(req.summary || "").trim();
    const notes = String(req.notes || "").trim();
    const segs = Array.isArray(req.segments) ? req.segments : [];
    const transcript = String(req.transcript || segs.map(s => s.cleanText || s.sourceText || s.text || "").join(" ")).trim();
    const corpus = [notes, summary, transcript].filter(Boolean).join("\n");
    const sentences = corpus.split(/(?<=[.!?\n])\s+/).map(s => s.trim()).filter(s => s.length > 15);
    const qWords = q.toLowerCase().split(/\s+/).filter(w => w.length >= 2 && !["là", "gì", "nào", "của", "cho", "về", "tóm", "tắt", "bài", "này", "trong", "các"].includes(w));

    const matched = sentences.filter(s => {
      const sl = s.toLowerCase();
      return qWords.some(w => sl.includes(w));
    }).slice(0, 4);

    let answer = "";
    const lowerQ = q.toLowerCase();
    if (lowerQ.includes("trắc nghiệm") || lowerQ.includes("câu hỏi")) {
      answer = `### 3 Câu Hỏi Ôn Tập Nhanh (${lesson || title})\n\n` +
        `1. **Câu 1 (Nhận biết):** Ý trọng tâm cốt lõi nhất được nhấn mạnh trong nội dung "${lesson || title}" là gì?\n` +
        `   - *Gợi ý:* Đối chiếu mục khái niệm & định lý chính ở phần tóm tắt.\n` +
        `2. **Câu 2 (Thông hiểu):** Khi áp dụng công thức/nguyên lý trong bài, điều kiện ràng buộc quan trọng nào cần kiểm tra trước?\n` +
        `   - *Gợi ý:* Kiểm tra giả thiết bài toán và đơn vị chuẩn trước khi thế số.\n` +
        `3. **Câu 3 (Vận dụng):** Nêu ít nhất 01 lỗi sai phổ biến học sinh/sinh viên hay mắc ở dạng bài này và cách khắc phục.\n`;
    } else if (matched.length > 0) {
      answer = `### Giải đáp từ nội dung: ${lesson || title}\n\n` +
        matched.map(m => `- ${m}`).join("\n") +
        `\n\n**Ghi chú ôn thi:** Bạn hãy rà soát lại các mốc công thức/khái niệm vừa nêu và làm thêm bài tập ví dụ để nhớ sâu hơn.`;
    } else if (summary) {
      answer = `### Trọng tâm hỗ trợ: ${lesson || title}\n\n${summary.slice(0, 900)}\n\n**Gợi ý ôn tập:** Hãy ghi thêm từ khóa hoặc công thức vào khung **Ghi chú cá nhân** bên cạnh để AI trích xuất chính xác hơn.`;
    } else {
      answer = `### Trợ lý Điệp Viên Study — ${lesson || title}\n\n` +
        `Hiện chưa có đoạn chép lời dài cho câu hỏi **"${q}"**. Bạn có thể:\n` +
        `- Bật nút **Ghi âm & Tóm tắt** khi xem video bài giảng để AI chép lời tự động.\n` +
        `- Hoặc dán trực tiếp đoạn nội dung/câu hỏi cần phân tích để hệ thống tổng hợp chi tiết cho bạn.`;
    }
    return {
      answer,
      evidenceIds: segs.slice(0, 2).map(s => s.id).filter(Boolean),
      followUps: [
        "Tóm tắt 3 ý cốt lõi nhất cần nhớ",
        "Nêu các bẫy đề thi thường gặp ở phần này",
        "Tạo 3 câu hỏi trắc nghiệm ôn tập nhanh"
      ]
    };
  }

  // 5. Live Speech Recognition + Worker Bridge (Recording, Phiên dịch, Shadowing)
  let workerState = { generation: 1, language: "auto" };
  let speechRec = null;
  let shadowState = {
    recording: false,
    startedAt: 0,
    level: 0,
    bars: [16, 20, 18, 22, 16, 20, 18, 16],
    liveTranscript: "",
    liveWords: [],
    voiceDetected: false,
    speakingNow: false,
    autoStopReady: false,
    error: ""
  };
  let micStream = null;
  let micAnimTimer = null;

  async function startShadowingMic(lang = "en-US", workerMode = false) {
    stopShadowingMic();
    shadowState = {
      recording: true,
      startedAt: Date.now() / 1000,
      level: 0.25,
      bars: [22, 30, 26, 34, 28, 24, 30, 22],
      liveTranscript: "",
      liveWords: [],
      voiceDetected: false,
      speakingNow: false,
      autoStopReady: false,
      error: ""
    };
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaStreamSource(micStream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      src.connect(analyser);
      const dataArr = new Uint8Array(analyser.frequencyBinCount);
      micAnimTimer = setInterval(() => {
        if (!shadowState.recording) return;
        analyser.getByteFrequencyData(dataArr);
        const bars = [];
        let sum = 0;
        for (let i = 0; i < 8; i++) {
          const v = Math.max(14, Math.min(98, Math.round((dataArr[i * 2] || 0) * 0.42 + 14)));
          bars.push(v);
          sum += v;
    }
        const avg = sum / 8;
        shadowState.bars = bars;
        shadowState.level = Math.min(1, avg / 90);
        shadowState.speakingNow = avg > 26;
        if (avg > 26) shadowState.voiceDetected = true;
        if (workerMode) {
          dispatchLocalEvent("audio-source-status", { source: "microphone", state: "level", level: shadowState.level });
    }
    }, 90);
      if (workerMode) {
        dispatchLocalEvent("worker-message", { type: "asr_status", generation: workerState.generation, source: "microphone", state: "connected" });
    }
    } catch (e) {
      shadowState.error = "Vui lòng cấp quyền Micro trên trình duyệt để thu âm.";
      if (workerMode) {
        dispatchLocalEvent("worker-message", { type: "warning", message: shadowState.error });
    }
    }

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      speechRec = new SR();
      speechRec.continuous = true;
      speechRec.interimResults = true;
      speechRec.lang = lang.startsWith("zh") ? "zh-CN" : (lang.startsWith("vi") ? "vi-VN" : "en-US");
      let finalAcc = "";
      speechRec.onresult = (ev) => {
        let interim = "";
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const t = ev.results[i][0].transcript;
          if (ev.results[i].isFinal) {
            finalAcc += " " + t;
            if (workerMode) {
              const segId = "seg-" + Date.now() + "-" + i;
              const cleanT = String(t || "").trim();
              if (cleanT) {
                const detLang = looksVietnamese(cleanT) ? "vi" : (lang.startsWith("zh") ? "zh" : "en");
                dispatchLocalEvent("worker-message", {
                  type: "transcript",
                  generation: workerState.generation,
                  id: segId,
                  text: cleanT,
                  raw_text: cleanT,
                  source: "microphone",
                  started_at: Date.now() / 1000,
                  ended_at: Date.now() / 1000,
                  language: detLang
    });
                if (detLang !== "vi") {
                  translateTextVi(cleanT, "vi").then((tr) => {
                    dispatchLocalEvent("worker-message", {
                      type: "live_translation",
                      generation: workerState.generation,
                      id: segId,
                      text: tr,
                      final: true,
                      started_at: Date.now() / 1000
    });
    }).catch(() => {});
    }
    }
    }
    } else {
            interim += " " + t;
    }
    }
        const combined = (finalAcc + " " + interim).trim();
        shadowState.liveTranscript = combined;
        shadowState.liveWords = combined ? combined.split(/\s+/) : [];
        if (combined) shadowState.voiceDetected = true;
        if (workerMode && interim.trim()) {
          dispatchLocalEvent("worker-message", {
            type: "transcript_interim",
            generation: workerState.generation,
            id: `${workerState.generation}:microphone`,
            text: interim.trim(),
            source: "microphone",
            started_at: Date.now() / 1000,
            language: lang.startsWith("vi") ? "vi" : (lang.startsWith("zh") ? "zh" : "en")
    });
    }
    };
      try { speechRec.start(); } catch (_) {}
    }
    return { ok: true };
  }

  function stopShadowingMic() {
    shadowState.recording = false;
    if (micAnimTimer) { clearInterval(micAnimTimer); micAnimTimer = null; }
    if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; }
    if (speechRec) { try { speechRec.stop(); } catch (_) {} speechRec = null; }
  }

  function scoreShadowingWords(targetText, spokenText) {
    const clean = s => String(s || "").toLowerCase().replace(/[^a-z0-9'\s]/gi, " ").trim().split(/\s+/).filter(Boolean);
    const origTokens = String(targetText || "").trim().split(/\s+/).filter(Boolean);
    const targetNorm = clean(targetText);
    const spokenNorm = clean(spokenText);
    if (!spokenNorm.length) {
      return {
        ok: true,
        overallScore: 0,
        accuracyScore: 0,
        fluencyScore: 0,
        completenessScore: 0,
        transcript: "",
        feedback: "Chưa nhận diện được giọng đọc. Bạn hãy bật Micro và đọc to rõ câu mẫu nhé!",
        words: origTokens.map(w => ({ word: w, status: "missing", score: 0 }))
    };
    }
    const spokenSet = new Set(spokenNorm);
    let matched = 0;
    const wordResults = origTokens.map((rawW, idx) => {
      const nw = targetNorm[idx] || rawW.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (spokenSet.has(nw)) {
        matched++;
        return { word: rawW, status: "good", score: 96 };
    }
      const near = spokenNorm.some(sw => sw.startsWith(nw.slice(0, 3)) || nw.startsWith(sw.slice(0, 3)));
      if (near && nw.length >= 3) {
        matched += 0.65;
        return { word: rawW, status: "warn", score: 72 };
    }
      return { word: rawW, status: "bad", score: 35 };
    });
    const acc = Math.min(100, Math.round((matched / Math.max(1, origTokens.length)) * 100));
    const comp = Math.min(100, Math.round((spokenNorm.length / Math.max(1, origTokens.length)) * 100));
    const flu = Math.min(100, Math.round(acc * 0.7 + comp * 0.3));
    const overall = Math.round(acc * 0.55 + flu * 0.25 + comp * 0.20);
    return {
      ok: true,
      overallScore: overall,
      accuracyScore: acc,
      fluencyScore: flu,
      completenessScore: comp,
      transcript: spokenText,
      feedback: overall >= 85 ? "Phát âm rất chuẩn xác! Tiếp tục phát huy nhé." : (overall >= 60 ? "Khá tốt! Chú ý phát âm rõ hơn các từ màu vàng/đỏ." : "Hãy nghe lại câu mẫu và đọc chậm từng cụm từ nhé."),
      words: wordResults
    };
  }

  // 6. Client-Side PDF to Word (.docx) Converter (pdf.js + JSZip OOXML)
  let pdfWordState = { running: false, message: "", files: [] };

  async function loadScriptOnce(src) {
    if (document.querySelector(`script[src="${src}"]`)) return;
    await new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function escapeXml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  async function buildDocxBlobFromParagraphs(paragraphs) {
    await loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js");
    const zip = new window.JSZip();
    zip.file("[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`);
    zip.folder("_rels").file(".rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`);
    const bodyXml = paragraphs.map(p => `<w:p><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:sz w:val="26"/></w:rPr><w:t xml:space="preserve">${escapeXml(p)}</w:t></w:r></w:p>`).join("");
    zip.folder("word").file("document.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${bodyXml}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1701"/></w:sectPr></w:body></w:document>`);
    return await zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }

  async function convertPdfViaBrowserDialog(translateToVi = false) {
    return new Promise((resolve) => {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = ".pdf,application/pdf";
      inp.multiple = true;
      inp.onchange = async () => {
        const files = Array.from(inp.files || []);
        if (!files.length) {
          resolve({ ok: false, cancelled: true, message: "Chưa chọn file PDF." });
          return;
    }
        pdfWordState = { running: true, message: `Đang chuyển đổi ${files.length} file PDF sang Word (.docx)...`, files: [] };
        resolve({ ok: true, started: true, count: files.length });

        try {
          await loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          const outFiles = [];
          for (const f of files) {
            const t0 = Date.now();
            const buf = await f.arrayBuffer();
            const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
            const paras = [];
            for (let p = 1; p <= pdf.numPages; p++) {
              pdfWordState.message = `Đang đọc trang ${p}/${pdf.numPages} (${f.name})...`;
              const page = await pdf.getPage(p);
              const tc = await page.getTextContent();
              let line = "";
              let lastY = null;
              for (const item of tc.items) {
                const y = item.transform ? Math.round(item.transform[5]) : 0;
                if (lastY !== null && Math.abs(y - lastY) > 6) {
                  if (line.trim()) paras.push(line.trim());
                  line = item.str;
    } else {
                  line += (line && !line.endsWith(" ") ? " " : "") + item.str;
    }
                lastY = y;
    }
              if (line.trim()) paras.push(line.trim());
    }
            let finalParas = paras;
            if (translateToVi && paras.length) {
              pdfWordState.message = `Đang dịch sang Tiếng Việt (${f.name})...`;
              finalParas = [];
              for (let i = 0; i < paras.length; i += 8) {
                const chunk = paras.slice(i, i + 8).join("\n");
                const tr = await translateTextVi(chunk, "vi");
                finalParas.push(...tr.split("\n"));
    }
    }
            const blob = await buildDocxBlobFromParagraphs(finalParas);
            const outName = f.name.replace(/\.pdf$/i, "") + (translateToVi ? "_TiengViet.docx" : ".docx");
            const blobUrl = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = blobUrl;
            a.download = outName;
            document.body.appendChild(a);
            a.click();
            setTimeout(() => a.remove(), 1500);
            const elapsedSec = Math.max(1, Math.round((Date.now() - t0) / 1000));
            outFiles.push({
              name: outName,
              path: blobUrl,
              docx_path: blobUrl,
              pages: pdf.numPages,
              pages_count: pdf.numPages,
              elapsed_seconds: elapsedSec,
              size: blob.size
    });
    }
          pdfWordState = { ok: true, running: false, message: `Đã chuyển đổi & tải xuống ${outFiles.length} file Word (.docx) thành công!`, files: outFiles };
    } catch (err) {
          pdfWordState = { running: false, message: "Lỗi chuyển đổi PDF: " + (err.message || err), files: [] };
    }
    };
      inp.click();
    });
  }

  function pickLocalMediaDialog(accept) {
    return new Promise((resolve) => {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = accept;
      inp.onchange = () => {
        const f = inp.files && inp.files[0];
        if (!f) { resolve(null); return; }
        const blobUrl = URL.createObjectURL(f);
        resolve({ path: blobUrl, name: f.name, size: f.size, durationSeconds: 180 });
    };
      inp.click();
    });
  }

  let cachedPresets = null;

  window.__TAURI_INTERNALS__ = {
    metadata: {
      currentWindow: { label: currentLabel },
      currentWebview: { label: currentLabel },
      windows: [{ label: "main" }],
      webviews: [{ windowLabel: "main", label: "main" }]
    },
    transformCallback,
    unregisterCallback,
    convertFileSrc(p) { return p || ""; },
    async invoke(cmd, args = {}) {
      if (cmd === "plugin:event|listen") {
        if (!eventListeners.has(args.event)) eventListeners.set(args.event, new Map());
        eventListeners.get(args.event).set(args.handler, args.handler);
        return args.handler;
    }
      if (cmd === "plugin:event|unlisten") {
        eventListeners.get(args.event)?.delete(args.eventId);
        return null;
    }
      if (cmd === "plugin:event|emit" || cmd === "plugin:event|emit_to") {
        dispatchLocalEvent(args.event, args.payload);
        return null;
    }
      if (cmd === "open_link" || cmd === "open_external_url" || cmd === "plugin:opener|open_url" || cmd === "plugin:shell|open") {
        const u = args.url || args.path || args.href;
        if (u) window.open(u, "_blank", "noopener,noreferrer");
        return true;
    }
      if (cmd === "print_page") {
        window.print();
        return true;
    }
      if (cmd === "load_notes") {
        try {
          const parsed = JSON.parse(localStorage.getItem("dvs_pwa_notes") || "null");
          if (Array.isArray(parsed)) return { notes: parsed, groups: [] };
          if (parsed && Array.isArray(parsed.notes)) return { notes: parsed.notes, groups: Array.isArray(parsed.groups) ? parsed.groups : [] };
          return { notes: [], groups: [] };
    } catch {
          return { notes: [], groups: [] };
    }
    }
      if (cmd === "save_notes") {
        try {
          const raw = args.payload !== undefined ? args.payload : args;
          const payloadObj = Array.isArray(raw) ? { notes: raw, groups: [] } : { notes: raw.notes || [], groups: raw.groups || [] };
          localStorage.setItem("dvs_pwa_notes", JSON.stringify(payloadObj));
    } catch {}
        return true;
    }
      if (cmd === "load_study_extras") {
        try { return JSON.parse(localStorage.getItem("dvs_pwa_extras") || "{}"); } catch { return {}; }
    }
      if (cmd === "save_study_extras") {
        try { localStorage.setItem("dvs_pwa_extras", JSON.stringify(args.data || args || {})); } catch {}
        return true;
    }
      if (cmd === "account_signed_in") return true;
      if (cmd === "account_status") return { signedIn: true, plan: "pro", unlimited: true, minutesRemaining: 99999 };
      if (cmd === "account_offers") return [];
      if (cmd === "account_sign_out") {
        localStorage.removeItem("dvs_google_user");
        localStorage.removeItem("dvs_pwa_license");
        return true;
    }
      if (cmd === "voice_pack_status" || cmd === "diarization_model_status" || cmd === "browser_bridge_status") {
        return { installed: true, ready: true, enabled: false };
    }
      if (cmd === "dvtl_get_ota_status") return { version: "2026.12.03.web", upToDate: true };
      if (cmd === "dvtl_get_device_license") {
        try { return JSON.parse(localStorage.getItem("dvs_pwa_license") || "null") || { deviceId: getDeviceId(), unlockedCourses: [] }; }
        catch { return { deviceId: getDeviceId(), unlockedCourses: [] }; }
    }
      if (cmd === "dvtl_get_payment_account") {
        return { bankId: "VCB", bankName: "Vietcombank", accountNo: "1074592167", accountName: "TRINH DUC THINH" };
    }
      if (cmd === "dvtl_verify_account_device" || cmd === "dvtl_save_customer_profile") {
        const em = String(args.email || "").trim().toLowerCase();
        const ph = String(args.phone || args.password || "").trim();
        const nm = String(args.name || "").trim();
        const devId = getDeviceId();
        const res = await fetch(`${WEBHOOK_URL}?action=getCustomerSync&email=${encodeURIComponent(em)}&phone=${encodeURIComponent(ph)}&name=${encodeURIComponent(nm)}&deviceId=${encodeURIComponent(devId)}`);
        const data = await res.json();
        if (data && data.customer) {
          localStorage.setItem("dvs_pwa_license", JSON.stringify({ ...data.customer, deviceId: devId }));
    }
        return data;
    }
      if (cmd === "dvtl_create_order") {
        const ordTypeNorm = String(args.orderType || "").toLowerCase() === "course" ? "Khóa Học" : String(args.orderType || "Khóa Học");
        const payload = {
          action: "createOrder",
          ...args,
          orderType: ordTypeNorm,
          name: String(args.customerName || args.name || "Học Viên Điệp Viên"),
          email: String(args.customerEmail || args.email || "").trim().toLowerCase(),
          phone: String(args.customerPhone || args.phone || "").trim(),
          sku: String(args.itemId || args.sku || ""),
          itemName: String(args.itemName || args.itemId || ""),
          amount: Number(args.amount || args.price || 0),
          driveId: String(args.driveId || "")
        };
        const res = await fetch(WEBHOOK_URL, { method: "POST", body: JSON.stringify(payload) });
        return await res.json();
    }
      if (cmd === "dvtl_check_payment") {
        const ordTypeNorm = String(args.orderType || "").toLowerCase() === "course" ? "Khóa Học" : String(args.orderType || "");
        const qs = new URLSearchParams({
          action: "verify",
          orderCode: String(args.orderCode || ""),
          email: String(args.customerEmail || args.email || "").trim().toLowerCase(),
          name: String(args.customerName || args.name || ""),
          phone: String(args.customerPhone || args.phone || ""),
          orderType: ordTypeNorm,
          sku: String(args.itemId || args.sku || ""),
          itemId: String(args.itemId || args.sku || ""),
          itemName: String(args.itemName || ""),
          amount: String(args.amount || 0),
          driveId: String(args.driveId || "")
    });
        const res = await fetch(`${WEBHOOK_URL}?${qs.toString()}`);
        const data = await res.json();
        if (data && (data.paid === true || data.verified === true) && Array.isArray(data.unlockedCourses)) {
          try {
            const lic = JSON.parse(localStorage.getItem("dvs_pwa_license") || "null") || { deviceId: getDeviceId(), unlockedCourses: [] };
            lic.unlockedCourses = Array.from(new Set([...(lic.unlockedCourses || []), ...data.unlockedCourses]));
            localStorage.setItem("dvs_pwa_license", JSON.stringify(lic));
    } catch (_) {}
    }
        return data;
    }
      if (cmd === "dvtl_list_drive_folder") {
        const ff = args.findFirst ? "&findFirst=1" : "";
        const targetUrl = `${WEBHOOK_URL}?action=listCourseDrive&folderId=${encodeURIComponent(args.folderId || "")}&courseId=${encodeURIComponent(args.courseId || "")}${ff}`;
        let lastErr = null;
        for (let attempt = 0; attempt < 2; attempt++) {
          const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
          const timer = ctrl ? setTimeout(() => ctrl.abort(), 16000) : null;
          try {
            const res = await fetch(targetUrl, ctrl ? { signal: ctrl.signal } : undefined);
            if (timer) clearTimeout(timer);
            return await res.json();
          } catch (err) {
            if (timer) clearTimeout(timer);
            lastErr = err;
          }
        }
        throw lastErr || new Error("Drive folder timeout");
    }
      // Worker & Live Mic Controls
      if (cmd === "start_worker") {
        setTimeout(() => {
          dispatchLocalEvent("worker-message", { type: "connected", tts_available: "speechSynthesis" in window });
    }, 120);
        return { ok: true };
    }
      if (cmd === "stop_worker") {
        stopShadowingMic();
        return { ok: true };
    }
      if (cmd === "send_worker") {
        const p = args.payload || {};
        if (p.type === "reset") {
          workerState.generation = p.generation || workerState.generation + 1;
          if (p.language) workerState.language = p.language;
    }
        return { ok: true };
    }
      if (cmd === "audio_apps") return [];
      if (cmd === "set_microphone" || cmd === "set_system_audio" || cmd === "set_excluded_apps") return { ok: true };
      if (cmd === "open_permission") {
        alert("Trên trình duyệt Web: hãy bấm biểu tượng Ổ Khóa bên trái thanh địa chỉ để bật quyền Micro.");
        return true;
    }
      // Study AI & Translation
      if (cmd === "dvtl_ask_lesson_ai") {
        return buildStudyAiReply(args);
    }
      if (cmd === "ask_note" || cmd === "write_document") {
        const rep = buildStudyAiReply(args.request || args);
        if (args.onProgress && typeof args.onProgress.onmessage === "function") {
          try { args.onProgress.onmessage(rep.answer); } catch (_) {}
    }
        return rep;
    }
      if (cmd === "suggest_title") {
        const raw = String(args.transcript || "").trim();
        const firstLine = raw.split(/[.!?\n]/)[0]?.trim() || "";
        return firstLine.slice(0, 68) || "Ghi chú bài giảng AI";
    }
      if (cmd === "translate_text") {
        return await translateTextVi(args.text || "", "vi");
    }
      if (cmd === "translate_captions") {
        const lines = Array.isArray(args.lines) ? args.lines : [];
        const out = [];
        for (let i = 0; i < lines.length; i += 8) {
          const slice = lines.slice(i, i + 8);
          const joined = await translateTextVi(slice.join("\n"), "vi");
          const parts = joined.split("\n");
          for (let j = 0; j < slice.length; j++) {
            out.push((parts[j] || slice[j] || "").trim());
    }
    }
        return out;
    }
      if (cmd === "save_export" || cmd === "save_pdf") {
        const fname = args.fileName || "Diep_Vien_Study_Export.txt";
        const content = args.data || "";
        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fname;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => a.remove(), 1200);
        return fname;
    }
      // Shadowing
      if (cmd === "shadowing_get_presets") {
        if (!cachedPresets) {
          const r = await fetch("./shadowing_presets.json");
          cachedPresets = await r.json();
    }
        return cachedPresets;
    }
      if (cmd === "shadowing_load_youtube") {
        const rawUrl = String(args.url || "").trim();
        const m = rawUrl.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
        const vid = m ? m[1] : (rawUrl.length === 11 ? rawUrl : "");
        if (!vid) return { ok: false, error: "Đường dẫn YouTube không hợp lệ. Vui lòng dán link dạng https://www.youtube.com/watch?v=..." };
        if (!cachedPresets) {
          try { const r = await fetch("./shadowing_presets.json"); cachedPresets = await r.json(); } catch (_) {}
    }
        const matched = (cachedPresets?.presets || []).find(p => p.videoId === vid);
        if (matched) return { ok: true, video: matched };
        let ytTitle = "YouTube Shadowing (" + vid + ")";
        let ytAuthor = "YouTube";
        try {
          const oeRes = await fetch(`https://noembed.com/embed?url=${encodeURIComponent("https://www.youtube.com/watch?v=" + vid)}`);
          if (oeRes.ok) {
            const oeJson = await oeRes.json();
            if (oeJson.title) ytTitle = oeJson.title;
            if (oeJson.author_name) ytAuthor = oeJson.author_name;
          }
        } catch (_) {}
        return {
          ok: true,
          video: {
            id: "yt-" + vid,
            videoId: vid,
            url: `https://www.youtube.com/watch?v=${vid}`,
            title: ytTitle,
            channel: ytAuthor,
            level: "B1–C1",
            language: "en",
            accent: "us",
            duration: 300,
            sentences: (cachedPresets?.presets?.[0]?.sentences || []).slice(0, 8)
    }
    };
    }
      if (cmd === "hear_video_part") {
        if (!cachedPresets) {
          try { const r = await fetch("./shadowing_presets.json"); cachedPresets = await r.json(); } catch (_) {}
    }
        const baseSents = (cachedPresets?.presets?.[0]?.sentences || []).slice(0, 6);
        return {
          ok: true,
          tokens: baseSents.map(s => ({ text: s.en || s.text || "", start: s.start || 0, end: s.end || 4 }))
        };
    }
      if (cmd === "shadowing_mic_start") {
        return await startShadowingMic(args.language === "zh" ? "zh-CN" : "en-US", false);
    }
      if (cmd === "shadowing_mic_poll") {
        return { ok: true, ...shadowState };
    }
      if (cmd === "shadowing_mic_stop") {
        const snap = { ...shadowState };
        stopShadowingMic();
        if (args && args.targetText) {
          const spoken = args.browserTranscript || snap.liveTranscript || "";
          const scored = scoreShadowingWords(args.targetText, spoken);
          return { ...scored, userAudioBase64: args.audioBase64 || "" };
    }
        return { ok: true, ...snap };
    }
      if (cmd === "shadowing_score_speech") {
        const spoken = args.browserTranscript || shadowState.liveTranscript || "";
        return scoreShadowingWords(args.targetText || "", spoken);
    }
      if (cmd === "shadowing_speak_tts") {
        if ("speechSynthesis" in window && args.text) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(args.text);
          u.lang = args.language === "zh" ? "zh-CN" : "en-US";
          u.rate = Number(args.rate) || 1.0;
          window.speechSynthesis.speak(u);
    }
        return { ok: true };
    }
      if (cmd === "pick_audio_file") return await pickLocalMediaDialog("audio/*");
      if (cmd === "pick_video_file") return await pickLocalMediaDialog("video/*");
      if (cmd === "pick_course_image") return await pickLocalMediaDialog("image/*");
      // PDF to Word
      if (cmd === "convert_pdf_to_word_dialog" || cmd === "translate_pdf_dialog") {
        return await convertPdfViaBrowserDialog(cmd === "translate_pdf_dialog" || Boolean(args.translate_to_vi));
    }
      if (cmd === "pdf_to_word_status" || cmd === "pdf_translate_status") {
        return pdfWordState;
    }
      if (cmd === "download_word_file" || cmd === "open_file_or_folder" || cmd === "reveal_file") {
        if (args.path && args.path.startsWith("blob:")) {
          const a = document.createElement("a");
          a.href = args.path;
          a.download = args.name || "Tai_Lieu_Diep_Vien.docx";
          a.click();
    }
        return { ok: true, saved_path: args.name || "Tai_Lieu_Diep_Vien.docx" };
    }
      // Live Recording & Translation
      if (cmd === "start_capture") {
        const langMap = { vi: "vi-VN", zh: "zh-CN", en: "en-US", auto: "en-US" };
        await startShadowingMic(langMap[workerState.language] || "vi-VN", true);
        return { ok: true };
    }
      if (cmd === "stop_capture") {
        stopShadowingMic();
        return { ok: true };
    }
      if (cmd === "translate_speech") {
        const words = args.words || [];
        const src = words.map(w => (typeof w === "object" ? w.text : String(w))).join(" ").trim();
        if (!src) return [];
        const tr = await translateTextVi(src, "vi");
        return [{ from: 0, source: src, translation: tr }];
    }
      if (cmd === "summarize_segments") {
        const segs = args.segments || [];
        const texts = segs.map(s => s.cleanText || s.sourceText || s.text || "").filter(Boolean);
        return {
          tldr: texts.slice(0, 3).join(" "),
          keyPoints: texts.slice(0, 6).map((t, idx) => ({ entryIds: [segs[idx]?.id || String(idx)], text: t })),
          decisions: [],
          tentativeDecisions: [],
          unresolvedTopics: [],
          actionItems: [],
          openQuestions: [],
          deferred: []
    };
    }
      // File & Link Translation pipeline on Web/Mobile
      if (cmd === "fetch_link_audio") {
        const rawUrl = String(args.url || "").trim();
        let title = "Bài giảng / Audio từ Link";
        try {
          const r = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(rawUrl)}`);
          if (r.ok) { const j = await r.json(); if (j.title) title = j.title; }
        } catch (_) {}
        if (args.onProgress?.onmessage) {
          try { args.onProgress.onmessage({ stage: "downloading", percent: 100 }); } catch (_) {}
        }
        return { name: title + ".mp3", path: rawUrl, sourceUrl: rawUrl, durationSeconds: 180 };
    }
      if (cmd === "cancel_link_audio" || cmd === "file_job_cancel" || cmd === "file_job_cleanup") {
        return { ok: true };
    }
      if (cmd === "file_job_start") {
        const jid = "webjob-" + Date.now();
        window.__dvsWebFileJobs = window.__dvsWebFileJobs || {};
        window.__dvsWebFileJobs[jid] = { name: args.filename || "Tai_lieu", sourceUrl: "" };
        return { job_id: jid };
    }
      if (cmd === "file_job_upload") {
        const jid = args.jobId;
        if (window.__dvsWebFileJobs && window.__dvsWebFileJobs[jid]) {
          window.__dvsWebFileJobs[jid].path = args.path || "";
          window.__dvsWebFileJobs[jid].translate = Boolean(args.translate);
        }
        if (args.onProgress?.onmessage) {
          try { args.onProgress.onmessage(100); } catch (_) {}
        }
        return { ok: true };
    }
      if (cmd === "file_job_status") {
        const job = (window.__dvsWebFileJobs && window.__dvsWebFileJobs[args.jobId]) || { name: "Tài liệu học tập" };
        const cleanTitle = String(job.name || "Tài liệu học tập").replace(/\.[^.]+$/, "");
        const srcLine = `Nội dung đã được tiếp nhận từ "${cleanTitle}". Hãy sử dụng Trợ lý AI hoặc tính năng Ghi âm trực tiếp trên Điệp Viên Study để phân tích chi tiết từng ý chính.`;
        const trLine = `Hệ thống Điệp Viên Study Web đã lưu bản ghi "${cleanTitle}" vào mục Ghi chú để bạn tra cứu và hỏi đáp AI bất cứ lúc nào.`;
        return {
          status: "completed",
          audio_seconds: 120,
          charged_seconds: 0,
          tokens: [
            [srcLine, 0, 5000, 1, false, false],
            [trLine, 0, 5000, 1, false, true]
          ]
        };
    }
      if (cmd === "youtube_captions") {
        return { ok: true, lines: [] };
    }
      return null;
    }
  };

  // Web-mode graceful shim for desktop-only /api/auth/google/status probe
  const _origFetch = window.fetch ? window.fetch.bind(window) : null;
  if (_origFetch) {
    window.fetch = function (input, init) {
      const reqUrl = typeof input === "string" ? input : (input && input.url ? input.url : "");
      if (reqUrl.indexOf("/api/auth/google/status") !== -1) {
        let userObj = null;
        try {
          const g = JSON.parse(localStorage.getItem("dvs_google_user") || "null");
          if (g && g.email) userObj = g;
    } catch (_) {}
        return Promise.resolve(new Response(JSON.stringify({ ok: Boolean(userObj), user: userObj }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
    }));
    }
      return _origFetch(input, init);
    };
  }

  // Mobile Responsive Top Bar, Bottom Thumb Dock & Slide-over Drawer (100% Custom Vector Icons)
  function navigateStudyPage(pageKey) {
    document.body.classList.remove("dvs-mobile-menu-open");
    if (typeof window.__dvsSetPage === "function") {
      window.__dvsSetPage(pageKey);
      return;
    }
    const labelMap = {
      home: "trang chủ",
      watch: "khóa học",
      notes: "ghi chú",
      pdfword: "chuyển pdf",
      translate: "phiên dịch",
      file: "dịch file",
      typing: "luyện gõ",
      shadowing: "shadowing",
      settings: "cài đặt"
    };
    const kw = labelMap[pageKey] || pageKey;
    document.querySelectorAll("aside.sidebar button.nav-item").forEach((b) => {
      if ((b.textContent || "").trim().toLowerCase().includes(kw)) b.click();
    });
  }

  function initMobileDrawerUI() {
    if (document.getElementById("dvsMobileTopBar")) return;
    const bar = document.createElement("header");
    bar.id = "dvsMobileTopBar";
    bar.innerHTML =
      '<button type="button" id="dvsMobileMenuBtn" aria-label="Mở menu">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>' +
      '</button>' +
      '<div class="dvs-mtop-brand">' +
        '<img src="./icon-192.png" alt="Điệp Viên Study" onerror="this.style.display=\'none\'">' +
        '<div class="dvs-mtop-brand-text">' +
          '<strong>ĐIỆP VIÊN STUDY</strong>' +
          '<small>KHÔNG GIAN HỌC TẬP AI</small>' +
        '</div>' +
      '</div>' +
      '<button type="button" id="dvsMobileThemeBtn" class="dvs-mtop-theme-btn" aria-label="Đổi giao diện Sáng / Tối / Trung tính" title="Đổi giao diện Sáng / Tối / Trung tính">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>' +
      '</button>';

    const backdrop = document.createElement("div");
    backdrop.id = "dvsMobileBackdrop";
    backdrop.onclick = () => document.body.classList.remove("dvs-mobile-menu-open");

    const bottomNav = document.createElement("nav");
    bottomNav.id = "dvsMobileBottomNav";
    bottomNav.setAttribute("aria-label", "Điều hướng nhanh trên điện thoại");
    bottomNav.innerHTML =
      '<button type="button" data-dvs-nav="home" class="dvs-mnav-item active">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5z"></path></svg>' +
        '<span>Trang chủ</span>' +
      '</button>' +
      '<button type="button" data-dvs-nav="watch" class="dvs-mnav-item">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"></path><path d="M6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"></path><path d="M22 10v6"></path></svg>' +
        '<span>Khóa học</span>' +
      '</button>' +
      '<button type="button" data-dvs-nav="notes" class="dvs-mnav-item">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="13" y2="17"></line></svg>' +
        '<span>Ghi chú</span>' +
      '</button>' +
      '<button type="button" data-dvs-nav="pdfword" class="dvs-mnav-item">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M2 15h10"></path><path d="m9 18 3-3-3-3"></path></svg>' +
        '<span>PDF Word</span>' +
      '</button>' +
      '<button type="button" data-dvs-nav="drawer" class="dvs-mnav-item">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>' +
        '<span>Tiện ích</span>' +
      '</button>';

    document.body.appendChild(bar);
    document.body.appendChild(backdrop);
    document.body.appendChild(bottomNav);

    // Bong bóng chat Zalo & Fanpage trong giao diện App Học (/study/)
    if (!document.getElementById("dvsStudyFloatingChat")) {
      const chatDock = document.createElement("div");
      chatDock.id = "dvsStudyFloatingChat";
      chatDock.innerHTML =
        '<button type="button" id="dvsStudyZaloBtn" class="dvs-chat-bubble dvs-chat-zalo" title="Tham gia Nhóm Zalo Hỗ Trợ" aria-label="Nhóm Zalo Hỗ Trợ">' +
          '<img src="../images/zalo_icon.png" alt="Zalo">' +
        '</button>' +
        '<a href="https://m.me/diepvientailieu" target="_blank" rel="noopener noreferrer" class="dvs-chat-bubble dvs-chat-fb" title="Nhắn tin Messenger Fanpage Điệp Viên Tài Liệu" aria-label="Nhắn tin Fanpage">' +
          '<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>' +
        '</a>';
      document.body.appendChild(chatDock);

      const zaloModal = document.createElement("div");
      zaloModal.id = "dvsStudyZaloModal";
      zaloModal.innerHTML =
        '<div class="dvs-zalo-qr-card">' +
          '<button type="button" id="dvsCloseZaloModal" aria-label="Đóng">&times;</button>' +
          '<img src="../images/zalo_group_qr.jpg" alt="QR Nhóm Zalo Hỗ Trợ">' +
          '<strong>Nhóm Zalo Hỗ Trợ</strong>' +
        '</div>';
      zaloModal.onclick = (ev) => { if (ev.target === zaloModal) zaloModal.classList.remove("open"); };
      document.body.appendChild(zaloModal);
      document.getElementById("dvsStudyZaloBtn").onclick = () => zaloModal.classList.add("open");
      document.getElementById("dvsCloseZaloModal").onclick = () => zaloModal.classList.remove("open");
    }

    document.getElementById("dvsMobileMenuBtn").onclick = () => {
      document.body.classList.toggle("dvs-mobile-menu-open");
    };

    const syncMobThemeIcon = (th) => {
      const btn = document.getElementById("dvsMobileThemeBtn");
      if (!btn) return;
      if (th === "dark-gradient" || th === "dark" || th === "night") {
        btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>';
      } else if (th === "paper") {
        btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 3v18"></path></svg>';
      } else {
        btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
      }
    };
    syncMobThemeIcon(document.documentElement.dataset.theme || "light");

    document.getElementById("dvsMobileThemeBtn").onclick = () => {
      const cur = document.documentElement.dataset.theme || "light";
      const next = cur === "light" ? "dark-gradient" : (cur === "dark-gradient" ? "paper" : "light");
      document.documentElement.classList.add("dvs-theme-switching");
      requestAnimationFrame(() => {
        if (typeof window.__dvsSetTheme === "function") {
          window.__dvsSetTheme(next);
        } else {
          document.documentElement.dataset.theme = next;
          try { localStorage.setItem("theme", next); } catch (_) {}
        }
        syncMobThemeIcon(next);
        setTimeout(() => document.documentElement.classList.remove("dvs-theme-switching"), 220);
      });
    };

    document.addEventListener("focusin", (ev) => {
      const t = ev.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) document.body.classList.add("dvs-kbd-open");
    });
    document.addEventListener("focusout", () => {
      setTimeout(() => {
        const a = document.activeElement;
        if (!a || (a.tagName !== "INPUT" && a.tagName !== "TEXTAREA")) document.body.classList.remove("dvs-kbd-open");
      }, 140);
    });

    bottomNav.querySelectorAll("button[data-dvs-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-dvs-nav");
        if (target === "drawer") {
          document.body.classList.toggle("dvs-mobile-menu-open");
        } else {
          navigateStudyPage(target);
        }
      });
    });

    document.addEventListener("click", (ev) => {
      if (window.innerWidth <= 768 && ev.target && ev.target.closest && ev.target.closest("aside.sidebar button, aside.sidebar a, aside.sidebar [role='button']")) {
        setTimeout(() => document.body.classList.remove("dvs-mobile-menu-open"), 120);
    }
    }, true);

    // Chế Độ App: ẩn bỏ mục Đề cương môn học & Đặt làm BTL, giữ nguyên toàn bộ các tính năng học tập AI & Khóa học
    function stripDocsAndBtlInAppMode() {
      document.querySelectorAll("aside.sidebar button, aside.sidebar .nav-item, aside.sidebar a").forEach(el => {
        const txt = (el.textContent || "").trim().toLowerCase();
        if (txt.includes("đề cương") || txt.includes("đặt làm btl") || txt === "btl") {
          el.style.display = "none";
          el.setAttribute("data-dvs-hidden-app-mode", "1");
    }
    });
      // Giữ nguyên Sidebar gốc tinh gọn của App (đã có nút Sáng/Tối tròn ở trên đầu & không chèn thêm khối đáy gây cắt nút Tài khoản)
      // Đồng bộ trạng thái active cho thanh Bottom Navigation & ẩn thanh dưới khi đang mở Phòng Học Video
      const inClassroom = Boolean(document.querySelector(".dvs-course-player-wrap"));
      document.body.classList.toggle("dvs-in-classroom", inClassroom);
      const activeSideBtn = document.querySelector("aside.sidebar .nav-item.active");
      const activeTxt = (activeSideBtn ? activeSideBtn.textContent : "").trim().toLowerCase();
      let activeKey = "drawer";
      if (activeTxt.includes("trang chủ")) activeKey = "home";
      else if (activeTxt.includes("khóa học")) activeKey = "watch";
      else if (activeTxt.includes("ghi chú")) activeKey = "notes";
      else if (activeTxt.includes("pdf")) activeKey = "pdfword";
      document.querySelectorAll("#dvsMobileBottomNav .dvs-mnav-item").forEach((b) => {
        const k = b.getAttribute("data-dvs-nav");
        b.classList.toggle("active", k === activeKey);
      });
      document.querySelectorAll(".main-stage div").forEach(el => {
        if (el.children.length === 3) {
          const t = el.textContent || "";
          if (t.includes("69.000đ") && t.includes("199.000đ")) {
            el.classList.add("dvs-mob-3tier-row");
            Array.from(el.children).forEach(card => {
              card.querySelectorAll("div, span").forEach(node => {
                const nt = (node.textContent || "").trim();
                if (/^(69|199|399)\.000đ$/.test(nt)) {
                  node.classList.add("dvs-mob-price-main");
                  if (node.parentElement) node.parentElement.classList.add("dvs-mob-price-row");
                } else if (nt.startsWith("/ ") && nt.length < 20) {
                  node.classList.add("dvs-mob-price-sub");
                }
              });
            });
          } else if (t.includes("Dán Link YouTube") && t.includes("Bật Mic")) {
            el.classList.add("dvs-mob-1col-stack");
          }
        }
        if (el.children.length >= 4 && el.children.length <= 8) {
          const t = el.textContent || "";
          if (t.includes("BỘ TỪ ĐIỂN") && t.includes("ÂM PHÍM") && el.querySelector("select")) {
            el.classList.add("dvs-mob-typing-grid");
          }
        }
      });
      const shInp = document.querySelector(".dvs-sh-url-box, .dvs-sh-url-input-wrap");
      if (shInp && shInp.parentElement) {
        shInp.parentElement.classList.add("dvs-mob-1col-stack");
      }
      document.querySelectorAll(".main-stage button").forEach(btn => {
        if ((btn.textContent || "").trim() === "Lên thư mục trước" && btn.parentElement) {
          btn.parentElement.classList.add("dvs-mob-crumb-bar");
          if (btn.previousElementSibling) btn.previousElementSibling.classList.add("dvs-mob-crumb-trail");
        }
      });
      const notesScroll = document.querySelector(".notes-list-scroll");
      if (notesScroll && !notesScroll.dataset.dvsMobScrollBound) {
        notesScroll.dataset.dvsMobScrollBound = "1";
        notesScroll.addEventListener("click", (ev) => {
          if (window.innerWidth <= 768 && ev.target && ev.target.closest(".note-list-item")) {
            setTimeout(() => {
              const ed = document.querySelector(".note-editor");
              if (ed) ed.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 80);
          }
        });
      }
    }
    stripDocsAndBtlInAppMode();
    const obs = new MutationObserver(stripDocsAndBtlInAppMode);
    obs.observe(document.body, { childList: true, subtree: true });
    const themeObs = new MutationObserver(() => {
      const curTh = document.documentElement.dataset.theme || "light";
      document.querySelectorAll("#dvsSidebarThemeBar button[data-dvs-theme]").forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-dvs-theme") === curTh);
      });
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMobileDrawerUI);
  } else {
    initMobileDrawerUI();
  }
})();
