window.__DVS_IS_WEB_PWA__ = true;
// Điệp Viên Study — Full Standalone Mobile & Desktop Web/PWA Runtime Engine v28.0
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
  const isMobileTouch = (navigator.maxTouchPoints > 0 && /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent || ""));
  const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbxMOdsNkhY8-5xQtZ_86STf781VdFJbRsLkK6n8qRF4ENqreMsl4CdELYn-85wHcqvx/exec";

  // Course Bundle & License Expansion (100% parity with Desktop App & GAS)
  const ALL_KNOWN_COURSE_KEYS = ["ALL-COURSES-399K", "C199-HSA", "C199-KHTN1", "C199-KHTN2", "C199-KHXH1", "C199-KHXH2", "C199-TSA", "C199-VACT", "COURSE-BCA-QDA-VSAT", "COURSE-DGNL-HSA", "COURSE-DGNL-VACT", "COURSE-DGTD-TSA", "COURSE-ITEM-01", "COURSE-ITEM-02", "COURSE-ITEM-03", "COURSE-ITEM-04", "COURSE-ITEM-05", "COURSE-ITEM-06", "COURSE-ITEM-07", "COURSE-ITEM-08", "COURSE-ITEM-09", "COURSE-ITEM-10", "COURSE-ITEM-11", "COURSE-ITEM-12", "COURSE-ITEM-13", "COURSE-ITEM-14", "COURSE-ITEM-15", "COURSE-ITEM-16", "COURSE-ITEM-17", "COURSE-ITEM-18", "COURSE-ITEM-19", "COURSE-ITEM-20", "COURSE-ITEM-21", "COURSE-ITEM-22", "COURSE-ITEM-23", "COURSE-ITEM-24", "COURSE-ITEM-25", "COURSE-ITEM-26", "COURSE-ITEM-27", "COURSE-ITEM-28", "COURSE-ITEM-29", "COURSE-ITEM-30", "COURSE-ITEM-31", "COURSE-ITEM-32", "COURSE-ITEM-33", "COURSE-ITEM-34", "COURSE-ITEM-35", "COURSE-ITEM-36", "COURSE-ITEM-37", "COURSE-ITEM-38", "COURSE-ITEM-39", "COURSE-ITEM-40", "COURSE-ITEM-41", "COURSE-ITEM-42", "COURSE-ITEM-43", "COURSE-ITEM-44", "COURSE-ITEM-45", "COURSE-ITEM-46", "COURSE-ITEM-47", "COURSE-ITEM-48", "COURSE-ITEM-49", "COURSE-ITEM-50", "COURSE-K10-LOP11", "COURSE-K9-LOP12", "COURSE-SUBJ-ANH12-2K9", "COURSE-SUBJ-HOA11-2K10", "COURSE-SUBJ-HOA12-2K9", "COURSE-SUBJ-LY11-2K10", "COURSE-SUBJ-LY12-2K9", "COURSE-SUBJ-TIN11-2K10", "COURSE-SUBJ-TOAN11-2K10", "COURSE-SUBJ-TOAN12-2K9", "COURSE-SUBJ-TOPUNI12-2K9", "DV199HSA", "DV199KHTN1", "DV199KHTN2", "DV199KHXH1", "DV199KHXH2", "DV199TSA", "DV199VACT", "DV69ANHLIEU", "DV69ANHMP", "DV69ANHNT", "DV69DIATAI", "DV69DIATUNG", "DV69HOANGOC", "DV69HOATRONG", "DV69HSAEDU", "DV69HSAEMP", "DV69HSAHM", "DV69HSAMAP", "DV69LYBIEN", "DV69LYTIEN", "DV69LYUNG", "DV69SINHDUONG", "DV69SINHNGHE", "DV69SUHUONG", "DV69SUSEN", "DV69TOANDUC", "DV69TOANMAP", "DV69TOANNT", "DV69TOANSHIP", "DV69TOANTIEN", "DV69TSABMC", "DV69TSAHM", "DV69VACTEMP", "DV69VACTHM", "DV69VACTMAP", "DV69VANNT", "DV69VANSM", "DVFULL399", "ENG-01", "FULL-COMBO-399K", "HSA-01", "K69-ANH-LIEU", "K69-ANH-MP", "K69-ANH-NT", "K69-DIA-TAI", "K69-DIA-TUNG", "K69-HOA-NGOC", "K69-HOA-TRONG", "K69-HSA-EDU", "K69-HSA-EMPIRE", "K69-HSA-HOCMAI", "K69-HSA-MAP", "K69-LY-BIEN", "K69-LY-TIEN", "K69-LY-UNG", "K69-SINH-DUONG", "K69-SINH-NGHE", "K69-SU-HUONG", "K69-SU-SEN", "K69-TOAN-DUC", "K69-TOAN-MAP", "K69-TOAN-NT", "K69-TOAN-SHIPPER", "K69-TOAN-TIEN", "K69-TSA-BMC", "K69-TSA-HOCMAI", "K69-VACT-EMPIRE", "K69-VACT-HOCMAI", "K69-VACT-MAP", "K69-VAN-NT", "K69-VAN-SM", "KT-01", "LAW-01", "MAC-01", "RES-01", "TCC-01", "TSA-01", "VACT-01"];
  const COMBO_CHILD_COURSES_MAP = {"ALL-COURSES-399K": ["C199-HSA", "C199-KHTN1", "C199-KHTN2", "C199-KHXH1", "C199-KHXH2", "C199-TSA", "C199-VACT", "DV199HSA", "DV199KHTN1", "DV199KHTN2", "DV199KHXH1", "DV199KHXH2", "DV199TSA", "DV199VACT", "DV69ANHLIEU", "DV69ANHMP", "DV69ANHNT", "DV69DIATAI", "DV69DIATUNG", "DV69HOANGOC", "DV69HOATRONG", "DV69HSAEDU", "DV69HSAEMP", "DV69HSAHM", "DV69HSAMAP", "DV69LYBIEN", "DV69LYTIEN", "DV69LYUNG", "DV69SINHDUONG", "DV69SINHNGHE", "DV69SUHUONG", "DV69SUSEN", "DV69TOANDUC", "DV69TOANMAP", "DV69TOANNT", "DV69TOANSHIP", "DV69TOANTIEN", "DV69TSABMC", "DV69TSAHM", "DV69VACTEMP", "DV69VACTHM", "DV69VACTMAP", "DV69VANNT", "DV69VANSM", "DVFULL399", "K69-ANH-LIEU", "K69-ANH-MP", "K69-ANH-NT", "K69-DIA-TAI", "K69-DIA-TUNG", "K69-HOA-NGOC", "K69-HOA-TRONG", "K69-HSA-EDU", "K69-HSA-EMPIRE", "K69-HSA-HOCMAI", "K69-HSA-MAP", "K69-LY-BIEN", "K69-LY-TIEN", "K69-LY-UNG", "K69-SINH-DUONG", "K69-SINH-NGHE", "K69-SU-HUONG", "K69-SU-SEN", "K69-TOAN-DUC", "K69-TOAN-MAP", "K69-TOAN-NT", "K69-TOAN-SHIPPER", "K69-TOAN-TIEN", "K69-TSA-BMC", "K69-TSA-HOCMAI", "K69-VACT-EMPIRE", "K69-VACT-HOCMAI", "K69-VACT-MAP", "K69-VAN-NT", "K69-VAN-SM"], "DVFULL399": ["C199-HSA", "C199-KHTN1", "C199-KHTN2", "C199-KHXH1", "C199-KHXH2", "C199-TSA", "C199-VACT", "DV199HSA", "DV199KHTN1", "DV199KHTN2", "DV199KHXH1", "DV199KHXH2", "DV199TSA", "DV199VACT", "DV69ANHLIEU", "DV69ANHMP", "DV69ANHNT", "DV69DIATAI", "DV69DIATUNG", "DV69HOANGOC", "DV69HOATRONG", "DV69HSAEDU", "DV69HSAEMP", "DV69HSAHM", "DV69HSAMAP", "DV69LYBIEN", "DV69LYTIEN", "DV69LYUNG", "DV69SINHDUONG", "DV69SINHNGHE", "DV69SUHUONG", "DV69SUSEN", "DV69TOANDUC", "DV69TOANMAP", "DV69TOANNT", "DV69TOANSHIP", "DV69TOANTIEN", "DV69TSABMC", "DV69TSAHM", "DV69VACTEMP", "DV69VACTHM", "DV69VACTMAP", "DV69VANNT", "DV69VANSM", "DVFULL399", "K69-ANH-LIEU", "K69-ANH-MP", "K69-ANH-NT", "K69-DIA-TAI", "K69-DIA-TUNG", "K69-HOA-NGOC", "K69-HOA-TRONG", "K69-HSA-EDU", "K69-HSA-EMPIRE", "K69-HSA-HOCMAI", "K69-HSA-MAP", "K69-LY-BIEN", "K69-LY-TIEN", "K69-LY-UNG", "K69-SINH-DUONG", "K69-SINH-NGHE", "K69-SU-HUONG", "K69-SU-SEN", "K69-TOAN-DUC", "K69-TOAN-MAP", "K69-TOAN-NT", "K69-TOAN-SHIPPER", "K69-TOAN-TIEN", "K69-TSA-BMC", "K69-TSA-HOCMAI", "K69-VACT-EMPIRE", "K69-VACT-HOCMAI", "K69-VACT-MAP", "K69-VAN-NT", "K69-VAN-SM"], "C199-KHTN1": ["DV199KHTN1", "DV69LYBIEN", "DV69SINHNGHE", "DV69TOANDUC", "K69-LY-BIEN", "K69-SINH-NGHE", "K69-TOAN-DUC"], "DV199KHTN1": ["DV199KHTN1", "DV69LYBIEN", "DV69SINHNGHE", "DV69TOANDUC", "K69-LY-BIEN", "K69-SINH-NGHE", "K69-TOAN-DUC"], "C199-KHTN2": ["DV199KHTN2", "DV69ANHMP", "DV69LYTIEN", "DV69TOANDUC", "K69-ANH-MP", "K69-LY-TIEN", "K69-TOAN-DUC"], "DV199KHTN2": ["DV199KHTN2", "DV69ANHMP", "DV69LYTIEN", "DV69TOANDUC", "K69-ANH-MP", "K69-LY-TIEN", "K69-TOAN-DUC"], "C199-KHXH1": ["DV199KHXH1", "DV69DIATUNG", "DV69SUHUONG", "DV69VANSM", "K69-DIA-TUNG", "K69-SU-HUONG", "K69-VAN-SM"], "DV199KHXH1": ["DV199KHXH1", "DV69DIATUNG", "DV69SUHUONG", "DV69VANSM", "K69-DIA-TUNG", "K69-SU-HUONG", "K69-VAN-SM"], "C199-KHXH2": ["DV199KHXH2", "DV69ANHMP", "DV69TOANDUC", "DV69VANSM", "K69-ANH-MP", "K69-TOAN-DUC", "K69-VAN-SM"], "DV199KHXH2": ["DV199KHXH2", "DV69ANHMP", "DV69TOANDUC", "DV69VANSM", "K69-ANH-MP", "K69-TOAN-DUC", "K69-VAN-SM"], "C199-HSA": ["DV199HSA", "DV69HSAEDU", "DV69HSAEMP", "DV69HSAHM", "DV69HSAMAP", "K69-HSA-EDU", "K69-HSA-EMPIRE", "K69-HSA-HOCMAI", "K69-HSA-MAP"], "DV199HSA": ["DV199HSA", "DV69HSAEDU", "DV69HSAEMP", "DV69HSAHM", "DV69HSAMAP", "K69-HSA-EDU", "K69-HSA-EMPIRE", "K69-HSA-HOCMAI", "K69-HSA-MAP"], "C199-TSA": ["DV199TSA", "DV69TSABMC", "DV69TSAHM", "K69-TSA-BMC", "K69-TSA-HOCMAI"], "DV199TSA": ["DV199TSA", "DV69TSABMC", "DV69TSAHM", "K69-TSA-BMC", "K69-TSA-HOCMAI"], "C199-VACT": ["DV199VACT", "DV69VACTEMP", "DV69VACTHM", "DV69VACTMAP", "K69-VACT-EMPIRE", "K69-VACT-HOCMAI", "K69-VACT-MAP"], "DV199VACT": ["DV199VACT", "DV69VACTEMP", "DV69VACTHM", "DV69VACTMAP", "K69-VACT-EMPIRE", "K69-VACT-HOCMAI", "K69-VACT-MAP"], "K69-TOAN-DUC": ["DV69TOANDUC"], "DV69TOANDUC": ["DV69TOANDUC"], "K69-TOAN-TIEN": ["DV69TOANTIEN"], "DV69TOANTIEN": ["DV69TOANTIEN"], "K69-TOAN-SHIPPER": ["DV69TOANSHIP"], "DV69TOANSHIP": ["DV69TOANSHIP"], "K69-TOAN-MAP": ["DV69TOANMAP"], "DV69TOANMAP": ["DV69TOANMAP"], "K69-TOAN-NT": ["DV69TOANNT"], "DV69TOANNT": ["DV69TOANNT"], "K69-LY-BIEN": ["DV69LYBIEN"], "DV69LYBIEN": ["DV69LYBIEN"], "K69-LY-TIEN": ["DV69LYTIEN"], "DV69LYTIEN": ["DV69LYTIEN"], "K69-LY-UNG": ["DV69LYUNG"], "DV69LYUNG": ["DV69LYUNG"], "K69-HOA-TRONG": ["DV69HOATRONG"], "DV69HOATRONG": ["DV69HOATRONG"], "K69-HOA-NGOC": ["DV69HOANGOC"], "DV69HOANGOC": ["DV69HOANGOC"], "K69-VAN-SM": ["DV69VANSM"], "DV69VANSM": ["DV69VANSM"], "K69-VAN-NT": ["DV69VANNT"], "DV69VANNT": ["DV69VANNT"], "K69-ANH-MP": ["DV69ANHMP"], "DV69ANHMP": ["DV69ANHMP"], "K69-ANH-LIEU": ["DV69ANHLIEU"], "DV69ANHLIEU": ["DV69ANHLIEU"], "K69-ANH-NT": ["DV69ANHNT"], "DV69ANHNT": ["DV69ANHNT"], "K69-SINH-NGHE": ["DV69SINHNGHE"], "DV69SINHNGHE": ["DV69SINHNGHE"], "K69-SINH-DUONG": ["DV69SINHDUONG"], "DV69SINHDUONG": ["DV69SINHDUONG"], "K69-SU-HUONG": ["DV69SUHUONG"], "DV69SUHUONG": ["DV69SUHUONG"], "K69-SU-SEN": ["DV69SUSEN"], "DV69SUSEN": ["DV69SUSEN"], "K69-DIA-TUNG": ["DV69DIATUNG"], "DV69DIATUNG": ["DV69DIATUNG"], "K69-DIA-TAI": ["DV69DIATAI"], "DV69DIATAI": ["DV69DIATAI"], "K69-HSA-HOCMAI": ["DV69HSAHM"], "DV69HSAHM": ["DV69HSAHM"], "K69-HSA-MAP": ["DV69HSAMAP"], "DV69HSAMAP": ["DV69HSAMAP"], "K69-HSA-EMPIRE": ["DV69HSAEMP"], "DV69HSAEMP": ["DV69HSAEMP"], "K69-HSA-EDU": ["DV69HSAEDU"], "DV69HSAEDU": ["DV69HSAEDU"], "K69-TSA-BMC": ["DV69TSABMC"], "DV69TSABMC": ["DV69TSABMC"], "K69-TSA-HOCMAI": ["DV69TSAHM"], "DV69TSAHM": ["DV69TSAHM"], "K69-VACT-HOCMAI": ["DV69VACTHM"], "DV69VACTHM": ["DV69VACTHM"], "K69-VACT-EMPIRE": ["DV69VACTEMP"], "DV69VACTEMP": ["DV69VACTEMP"], "K69-VACT-MAP": ["DV69VACTMAP"], "DV69VACTMAP": ["DV69VACTMAP"]};

  function expandUnlockedCoursesWeb(rawList) {
    const set = new Set(
      (Array.isArray(rawList) ? rawList : [])
        .map(x => String(x || "").trim().toUpperCase())
        .filter(Boolean)
    );
    if (
      set.has("ALL-COURSES-399K") ||
      set.has("COURSE-FULL-399K") ||
      set.has("DVFULL399") ||
      set.has("__ALL_COURSES_399K__")
    ) {
      set.add("ALL-COURSES-399K");
      set.add("COURSE-FULL-399K");
      set.add("DVFULL399");
      set.add("__ALL_COURSES_399K__");
      ALL_KNOWN_COURSE_KEYS.forEach(k => set.add(k));
      return Array.from(set).sort();
    }
    const initial = Array.from(set);
    for (const k of initial) {
      const children = COMBO_CHILD_COURSES_MAP[k];
      if (Array.isArray(children)) {
        children.forEach(c => set.add(String(c).trim().toUpperCase()));
      }
    }
    return Array.from(set).sort();
  }

  function normalizeWebDeviceLicense(rawObj, fallbackDevId) {
    const src = (rawObj && typeof rawObj === "object") ? rawObj : {};
    const devId = String(src.deviceId || fallbackDevId || "").trim() || (typeof getDeviceId === "function" ? getDeviceId() : "DVS-WB-GUEST");
    const email = String(src.email || src.boundEmail || localStorage.getItem("dvs_cust_email") || "").trim().toLowerCase();
    const name = String(src.name || localStorage.getItem("dvs_cust_name") || "").trim();
    const phone = String(src.phone || localStorage.getItem("dvs_cust_phone") || "").trim();
    const isAdmin = (email === "diepvientailieu@gmail.com");
    const baseCourses = isAdmin
      ? ["ALL-COURSES-399K"]
      : (Array.isArray(src.unlockedCourses) ? src.unlockedCourses : []);
    const expanded = expandUnlockedCoursesWeb(baseCourses);
    return {
      ...src,
      ok: src.deviceLocked ? false : true,
      bound: Boolean(email),
      activated: Boolean(email) || expanded.length > 0,
      status: email ? "ACTIVE" : "GUEST",
      isAdmin,
      deviceId: devId,
      email,
      boundEmail: email,
      name,
      phone,
      unlockedCourses: expanded
    };
  }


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
      const mergedCoursesRaw = [
        ...(Array.isArray(existingLic.unlockedCourses) ? existingLic.unlockedCourses : []),
        ...(Array.isArray(webSync.unlockedCourses) ? webSync.unlockedCourses : [])
      ];
      const mergedLic = normalizeWebDeviceLicense({
        ...existingLic,
        name: finalName || existingLic.name || "",
        email: finalEmail || existingLic.email || "",
        boundEmail: finalEmail || existingLic.boundEmail || "",
        phone: webSync.phone || existingLic.phone || localStorage.getItem("dvs_cust_phone") || "",
        unlockedCourses: mergedCoursesRaw
      });
      localStorage.setItem("dvs_pwa_license", JSON.stringify(mergedLic));
      if (Array.isArray(mergedLic.unlockedCourses) && mergedLic.unlockedCourses.length) {
        const v21Map = {};
        mergedLic.unlockedCourses.forEach(k => { v21Map[k] = true; });
        if (v21Map["ALL-COURSES-399K"] || v21Map["COURSE-FULL-399K"] || mergedLic.isAdmin) v21Map.ALL = true;
        localStorage.setItem("dvs_unlocked_courses_v21", JSON.stringify(v21Map));
      }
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

  // 1. PWA Service Worker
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

  // 3. Multi-Fallback Bilingual Translation Helper (Client GTX -> GAS LanguageApp proxy)
  async function translateTextLang(text, targetLang = "vi") {
    const clean = String(text || "").trim();
    if (!clean) return "";
    try {
      const u = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(clean)}`;
      const r = await fetch(u);
      if (r.ok) {
        const j = await r.json();
        if (Array.isArray(j) && Array.isArray(j[0])) {
          const out = j[0].map(part => part[0]).join("");
          if (out && out.trim()) return out;
        }
      }
    } catch (_) {}
    // Fallback to GAS server-side LanguageApp proxy (zero CORS / mobile network issues)
    try {
      const pr = await fetch(`${WEBHOOK_URL}?action=translateTextProxy&tl=${encodeURIComponent(targetLang)}&q=${encodeURIComponent(clean.slice(0, 1400))}`);
      if (pr.ok) {
        const pj = await pr.json();
        if (pj && pj.ok && pj.translated) return pj.translated;
      }
    } catch (_) {}
    return clean;
  }

  function looksVietnamese(text) {
    return /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(String(text || ""));
  }

  function extractYouTubeId(rawUrl) {
    const s = String(rawUrl || "").trim();
    const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
    return "";
  }

  // Real YouTube Transcript Fetcher via GAS Server-Side Proxy (zero CORS on Desktop & Mobile)
  const ytTranscriptCache = new Map();
  async function fetchRealYouTubeTranscript(videoId) {
    if (!videoId) return null;
    if (ytTranscriptCache.has(videoId)) return ytTranscriptCache.get(videoId);
    try {
      const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const t = ctrl ? setTimeout(() => ctrl.abort(), 22000) : null;
      const res = await fetch(`${WEBHOOK_URL}?action=fetchYoutubeTranscript&videoId=${encodeURIComponent(videoId)}`, ctrl ? { signal: ctrl.signal } : undefined);
      if (t) clearTimeout(t);
      if (res.ok) {
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.sentences) && data.sentences.length > 0) {
          ytTranscriptCache.set(videoId, data);
          return data;
        }
      }
    } catch (_) {}
    return null;
  }

  // 4. Smart Structured Study AI Helper (Notes, Summaries, Writing, Lesson Q&A)
  function extractKeySentences(corpus, maxCount = 6) {
    const rawSents = String(corpus || "")
      .replace(/\r/g, "\n")
      .split(/(?<=[.!?\n])\s+/)
      .map(s => s.replace(/^[-•*\d.)\s]+/, "").trim())
      .filter(s => s.length >= 16);
    if (!rawSents.length) return [];
    const wordFreq = {};
    const stop = new Set(["và", "của", "là", "các", "những", "trong", "cho", "với", "được", "một", "này", "khi", "để", "không", "có", "the", "and", "for", "that", "with", "this", "from", "are", "was"]);
    rawSents.forEach(s => {
      s.toLowerCase().split(/[^\p{L}\p{N}]+/u).forEach(w => {
        if (w.length >= 3 && !stop.has(w)) wordFreq[w] = (wordFreq[w] || 0) + 1;
      });
    });
    const scored = rawSents.map((s, idx) => {
      const words = s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w => w.length >= 3 && !stop.has(w));
      const base = words.reduce((acc, w) => acc + (wordFreq[w] || 0), 0) / Math.max(4, words.length);
      const bonus = /(\d+%|\d+[.,]\d+|định nghĩa|công thức|nguyên tắc|kết luận|quan trọng|lưu ý|bước|quy trình|phương pháp|important|formula|conclusion|key)/i.test(s) ? 1.8 : 0;
      const posBonus = idx < 2 ? 0.5 : 0;
      return { s, idx, score: base + bonus + posBonus };
    });
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, maxCount)
      .sort((a, b) => a.idx - b.idx)
      .map(x => x.s);
  }

  function buildStudyAiReply(args = {}) {
    const req = args.request || args;
    const q = String(req.question || req.instruction || req.prompt || "").trim();
    const docKind = String(req.kind || req.documentType || req.mode || "").toLowerCase();
    const title = String(req.courseTitle || req.title || "Bài học").trim();
    const lesson = String(req.lessonTitle || req.driveFileName || "").trim();
    const summary = String(req.summary || "").trim();
    const notes = String(req.notes || "").trim();
    const segs = Array.isArray(req.segments) ? req.segments : [];
    const transcript = String(req.transcript || segs.map(s => s.cleanText || s.sourceText || s.text || "").join(" ")).trim();
    const corpus = [notes, summary, transcript].filter(Boolean).join("\n");
    const sentences = corpus.split(/(?<=[.!?\n])\s+/).map(s => s.trim()).filter(s => s.length > 14);
    const topSents = extractKeySentences(corpus, 6);
    const qWords = q.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w => w.length >= 2 && !["là", "gì", "nào", "của", "cho", "về", "tóm", "tắt", "bài", "này", "trong", "các", "hãy", "giúp", "mình", "viết"].includes(w));

    const matched = qWords.length
      ? sentences.filter(s => {
          const sl = s.toLowerCase();
          return qWords.some(w => sl.includes(w));
        }).slice(0, 5)
      : [];

    const lowerQ = (q + " " + docKind).toLowerCase();
    let answer = "";

    if (lowerQ.includes("biên bản") || docKind.includes("meeting")) {
      answer = `## Biên Bản Buổi Học / Họp — ${lesson || title}\n\n` +
        `### 1. Nội dung chính đã trao đổi\n` +
        (topSents.length ? topSents.map(s => `- ${s}`).join("\n") : "- Đã ghi nhận nội dung phiên làm việc.") +
        `\n\n### 2. Đầu việc & Lưu ý cần theo dõi\n` +
        `- Ôn tập lại các khái niệm cốt lõi và kiểm tra bài tập liên quan.\n` +
        `- Tổng hợp câu hỏi còn vướng mắc để giải đáp ở buổi tiếp theo.`;
    } else if (lowerQ.includes("trắc nghiệm") || lowerQ.includes("câu hỏi") || lowerQ.includes("flashcard")) {
      const k1 = topSents[0] || `Khái niệm nền tảng trong ${lesson || title}`;
      const k2 = topSents[1] || `Điều kiện áp dụng nguyên lý chính của ${lesson || title}`;
      const k3 = topSents[2] || `Ứng dụng thực tế và lỗi sai cần tránh trong ${lesson || title}`;
      answer = `### Bộ Câu Hỏi Ôn Tập Nhanh (${lesson || title})\n\n` +
        `1. **Câu 1 (Nhận biết):** Ý trọng tâm nào sau đây phản ánh đúng nội dung: *"${k1.slice(0, 120)}"*?\n` +
        `   - *Gợi ý:* Đối chiếu trực tiếp phần khái niệm và từ khóa cốt lõi đã ghi nhận.\n` +
        `2. **Câu 2 (Thông hiểu):** Phân tích ý nghĩa và điều kiện áp dụng của luận điểm: *"${k2.slice(0, 120)}"*.\n` +
        `   - *Gợi ý:* Xác định rõ giả thiết, phạm vi và bước biến đổi chuẩn.\n` +
        `3. **Câu 3 (Vận dụng):** Từ nội dung *"${k3.slice(0, 120)}"*, hãy nêu 1 ví dụ minh họa và lỗi sai phổ biến khi đi thi.\n`;
    } else if (lowerQ.includes("tóm tắt") || lowerQ.includes("ý chính") || docKind.includes("summary") || docKind.includes("study")) {
      if (topSents.length) {
        answer = `### Tóm Tắt Trọng Tâm — ${lesson || title}\n\n` +
          `**Tổng quan nhanh:** ${topSents.slice(0, 2).join(" ")}\n\n` +
          `**Các luận điểm cốt lõi cần nhớ:**\n` +
          topSents.map((m, idx) => `${idx + 1}. ${m}`).join("\n") +
          `\n\n**Mẹo ghi nhớ:** Đánh dấu các mốc số liệu, điều kiện và từ khóa chính trước khi luyện đề.`;
      } else {
        answer = `### Tóm Tắt — ${lesson || title}\n\nChưa có đoạn văn bản hoặc bản ghi lời thoại dài để trích xuất. Hãy bấm **Bắt đầu ghi âm** hoặc dán nội dung bài học vào phần Ghi chú rồi bấm Tóm tắt lại nhé.`;
      }
    } else if (matched.length > 0) {
      answer = `### Giải Đáp Chi Tiết — ${lesson || title}\n\n` +
        matched.map(m => `- ${m}`).join("\n") +
        `\n\n**Ghi chú ôn thi:** Bạn có thể hỏi tiếp về ví dụ minh họa hoặc yêu cầu tạo 3 câu hỏi trắc nghiệm từ đoạn trên.`;
    } else if (topSents.length > 0) {
      answer = `### Phân Tích Từ Nội Dung: ${lesson || title}\n\n` +
        topSents.slice(0, 4).map(m => `- ${m}`).join("\n") +
        (q ? `\n\n*Liên hệ câu hỏi "${q}":* Hãy bổ sung thêm từ khóa cụ thể vào ghi chú nếu bạn muốn phân tích sâu hơn về một mục riêng.` : "");
    } else {
      answer = `### Trợ Lý Điệp Viên Study — ${lesson || title}\n\n` +
        `Hiện chưa có dữ liệu chép lời cho yêu cầu **"${q || title}"**. Bạn có thể:\n` +
        `- Bật nút **Ghi âm** (hoặc **Phiên dịch trực tiếp**) để hệ thống tự động chép lời.\n` +
        `- Hoặc dán đoạn ghi chú / câu hỏi bài tập vào khung soạn thảo để AI tóm tắt & giải đáp ngay.`;
    }

    return {
      answer,
      text: answer,
      document: answer,
      evidenceIds: segs.slice(0, 3).map(s => s.id).filter(Boolean),
      followUps: [
        "Tóm tắt 3 ý cốt lõi nhất cần nhớ",
        "Tạo 3 câu hỏi trắc nghiệm ôn tập nhanh",
        "Lập dàn ý ghi chép ôn thi từ nội dung này"
      ]
    };
  }

  // 5. Bulletproof Speech Recognition + Worker Bridge (Desktop + Mobile iOS/Android)
  let workerState = { generation: 1, language: "auto", feature: "meeting_note", micEnabled: true, sysEnabled: false };
  let speechRec = null;
  let captureActive = false;
  let shadowActive = false;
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
  let micAudioCtx = null;
  let micAnimTimer = null;

  function resolveCaptureLang(langCode, feature) {
    const l = String(langCode || "auto").toLowerCase();
    if (l.startsWith("zh")) return "zh-CN";
    if (l.startsWith("en")) return "en-US";
    if (l.startsWith("ja")) return "ja-JP";
    if (l.startsWith("ko")) return "ko-KR";
    if (l.startsWith("vi")) return "vi-VN";
    // Auto: Vietnamese for lecture/meeting notes, English->Vietnamese for live translation
    return feature === "live_translate" ? "en-US" : "vi-VN";
  }

  function startSyntheticWaveMeter(isWorker) {
    if (micAnimTimer) { clearInterval(micAnimTimer); micAnimTimer = null; }
    let tick = 0;
    micAnimTimer = setInterval(() => {
      if (!shadowState.recording && !captureActive) return;
      tick++;
      const activeBoost = shadowState.speakingNow ? 36 : 10;
      const bars = [];
      let sum = 0;
      for (let i = 0; i < 8; i++) {
        const wave = Math.sin(tick * 0.65 + i * 0.9) * activeBoost + activeBoost + 14;
        const v = Math.max(14, Math.min(92, Math.round(wave)));
        bars.push(v);
        sum += v;
      }
      shadowState.bars = bars;
      shadowState.level = Math.min(1, (sum / 8) / 90);
      if (isWorker) {
        dispatchLocalEvent("audio-source-status", { source: "microphone", state: "level", level: shadowState.level });
      }
    }, 110);
  }

  async function startDesktopMicMeter(isWorker) {
    // CRITICAL FOR MOBILE: Never open getUserMedia simultaneously with SpeechRecognition on iOS/Android
    // because mobile OS locks mic exclusively and aborts SpeechRecognition!
    if (isMobileTouch || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      startSyntheticWaveMeter(isWorker);
      return;
    }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      micAudioCtx = new AudioCtx();
      const src = micAudioCtx.createMediaStreamSource(micStream);
      const analyser = micAudioCtx.createAnalyser();
      analyser.fftSize = 64;
      src.connect(analyser);
      const dataArr = new Uint8Array(analyser.frequencyBinCount);
      if (micAnimTimer) clearInterval(micAnimTimer);
      micAnimTimer = setInterval(() => {
        if (!shadowState.recording && !captureActive) return;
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
        shadowState.speakingNow = avg > 24;
        if (avg > 24) shadowState.voiceDetected = true;
        if (isWorker) {
          dispatchLocalEvent("audio-source-status", { source: "microphone", state: "level", level: shadowState.level });
        }
      }, 95);
      if (isWorker) {
        dispatchLocalEvent("worker-message", { type: "asr_status", generation: workerState.generation, source: "microphone", state: "connected" });
      }
    } catch (e) {
      // Fallback smoothly to synthetic meter if mic analyser permission denied or busy
      startSyntheticWaveMeter(isWorker);
    }
  }

  async function startWorkerSpeechCapture(langCode, feature) {
    stopAllMicCapture();
    captureActive = true;
    workerState.feature = feature || "meeting_note";
    const srLang = resolveCaptureLang(langCode, workerState.feature);
    shadowState = {
      recording: true,
      startedAt: Date.now() / 1000,
      level: 0.2,
      bars: [18, 24, 20, 28, 24, 20, 22, 18],
      liveTranscript: "",
      liveWords: [],
      voiceDetected: false,
      speakingNow: false,
      autoStopReady: false,
      error: ""
    };

    await startDesktopMicMeter(true);

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      shadowState.error = "Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói trực tiếp. Vui lòng dùng Chrome / Safari / Edge.";
      dispatchLocalEvent("worker-message", { type: "warning", message: shadowState.error });
      return { ok: true, warning: shadowState.error };
    }

    let segCounter = 0;
    const bootRecognizer = () => {
      if (!captureActive || !workerState.micEnabled) return;
      try {
        const rec = new SR();
        speechRec = rec;
        rec.continuous = !isMobileTouch; // Mobile Chrome/Safari works cleanly in phrase-restart mode
        rec.interimResults = true;
        rec.lang = srLang;

        rec.onresult = (ev) => {
          if (!captureActive) return;
          let interim = "";
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const t = String(ev.results[i][0]?.transcript || "");
            if (ev.results[i].isFinal) {
              const cleanT = t.trim();
              if (cleanT) {
                segCounter++;
                const segId = `seg-${Date.now()}-${segCounter}`;
                const detLang = looksVietnamese(cleanT) ? "vi" : (srLang.startsWith("zh") ? "zh" : "en");
                const nowSec = Date.now() / 1000;
                shadowState.voiceDetected = true;
                shadowState.speakingNow = true;
                shadowState.liveTranscript = (shadowState.liveTranscript + " " + cleanT).trim();
                shadowState.liveWords = shadowState.liveTranscript.split(/\s+/);

                dispatchLocalEvent("worker-message", {
                  type: "transcript",
                  generation: workerState.generation,
                  id: segId,
                  text: cleanT,
                  raw_text: cleanT,
                  source: "microphone",
                  started_at: nowSec,
                  ended_at: nowSec,
                  language: detLang
                });

                // Live translation: En/Zh -> Vi, or Vi -> En in live_translate mode
                const shouldTranslate = (detLang !== "vi") || (workerState.feature === "live_translate" && detLang === "vi");
                if (shouldTranslate) {
                  const targetTl = detLang === "vi" ? "en" : "vi";
                  translateTextLang(cleanT, targetTl).then((tr) => {
                    if (tr && tr.trim()) {
                      dispatchLocalEvent("worker-message", {
                        type: "live_translation",
                        generation: workerState.generation,
                        id: segId,
                        text: tr.trim(),
                        final: true,
                        started_at: nowSec
                      });
                    }
                  }).catch(() => {});
                }
              }
            } else {
              interim += " " + t;
            }
          }
          const cleanInt = interim.trim();
          if (cleanInt) {
            shadowState.voiceDetected = true;
            shadowState.speakingNow = true;
            dispatchLocalEvent("worker-message", {
              type: "transcript_interim",
              generation: workerState.generation,
              id: `${workerState.generation}:microphone`,
              text: cleanInt,
              source: "microphone",
              started_at: Date.now() / 1000,
              language: srLang.startsWith("vi") ? "vi" : (srLang.startsWith("zh") ? "zh" : "en")
            });
          }
        };

        rec.onerror = (ev) => {
          const code = ev?.error || "";
          if (code === "not-allowed" || code === "service-not-allowed") {
            shadowState.error = "Vui lòng cấp quyền Micro cho trình duyệt rồi bấm Bắt đầu lại.";
            dispatchLocalEvent("worker-message", { type: "warning", message: shadowState.error });
            captureActive = false;
          }
        };

        rec.onend = () => {
          shadowState.speakingNow = false;
          // Auto-restart seamlessly during active lecture recording / live translation
          if (captureActive && workerState.micEnabled && speechRec === rec) {
            setTimeout(() => {
              if (captureActive && workerState.micEnabled) bootRecognizer();
            }, 260);
          }
        };

        rec.start();
        dispatchLocalEvent("worker-message", { type: "asr_status", generation: workerState.generation, source: "microphone", state: "connected" });
      } catch (_) {}
    };

    bootRecognizer();
    return { ok: true };
  }

  // Shadowing Mic: NEVER spawn a duplicate SpeechRecognition (React bundle already runs its own `speechRecRef`!)
  // That double SpeechRecognition was killing both desktop and mobile Shadowing!
  async function startShadowingMeterOnly() {
    stopAllMicCapture();
    shadowActive = true;
    shadowState = {
      recording: true,
      startedAt: Date.now() / 1000,
      level: 0.25,
      bars: [22, 32, 26, 36, 30, 24, 30, 22],
      liveTranscript: "",
      liveWords: [],
      voiceDetected: true,
      speakingNow: true,
      autoStopReady: false,
      error: ""
    };
    await startDesktopMicMeter(false);
    return { ok: true };
  }

  function stopAllMicCapture() {
    captureActive = false;
    shadowActive = false;
    shadowState.recording = false;
    shadowState.speakingNow = false;
    if (micAnimTimer) { clearInterval(micAnimTimer); micAnimTimer = null; }
    if (micStream) {
      try { micStream.getTracks().forEach(t => t.stop()); } catch (_) {}
      micStream = null;
    }
    if (micAudioCtx) {
      try { micAudioCtx.close(); } catch (_) {}
      micAudioCtx = null;
    }
    if (speechRec) {
      const ref = speechRec;
      speechRec = null;
      try { ref.onend = null; ref.stop(); } catch (_) {}
    }
  }

  // Fuzzy Levenshtein Pronunciation Scorer (English, Chinese, Vietnamese)
  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }

  function scoreShadowingWords(targetText, spokenText) {
    const clean = s => String(s || "")
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    const origTokens = String(targetText || "").trim().split(/\s+/).filter(Boolean);
    const spokenNorm = clean(spokenText);
    if (!spokenNorm.length) {
      return {
        ok: true,
        overallScore: 0,
        accuracyScore: 0,
        fluencyScore: 0,
        completenessScore: 0,
        transcript: "",
        feedback: "Chưa nhận diện được giọng đọc. Bạn hãy bật Micro, đọc to rõ từng cụm từ rồi bấm Dừng nhé!",
        words: origTokens.map(w => ({ word: w, status: "missing", score: 0 }))
      };
    }
    const spokenSet = new Set(spokenNorm);
    let matched = 0;
    const wordResults = origTokens.map((rawW) => {
      const nw = rawW.toLowerCase().replace(/['’]/g, "").replace(/[^\p{L}\p{N}]/gu, "");
      if (!nw) return { word: rawW, status: "good", score: 95 };
      if (spokenSet.has(nw)) {
        matched += 1;
        return { word: rawW, status: "good", score: 96 };
      }
      let bestSim = 0;
      for (const sw of spokenNorm) {
        const maxLen = Math.max(nw.length, sw.length);
        if (!maxLen) continue;
        const sim = 1 - levenshtein(nw, sw) / maxLen;
        if (sim > bestSim) bestSim = sim;
      }
      if (bestSim >= 0.72) {
        matched += 0.9;
        return { word: rawW, status: "good", score: Math.round(bestSim * 100) };
      }
      if (bestSim >= 0.48) {
        matched += 0.6;
        return { word: rawW, status: "warn", score: Math.round(bestSim * 100) };
      }
      return { word: rawW, status: "bad", score: Math.max(20, Math.round(bestSim * 100)) };
    });
    const acc = Math.min(100, Math.round((matched / Math.max(1, origTokens.length)) * 100));
    const comp = Math.min(100, Math.round((Math.min(spokenNorm.length, origTokens.length) / Math.max(1, origTokens.length)) * 100));
    const flu = Math.min(100, Math.round(acc * 0.72 + comp * 0.28));
    const overall = Math.round(acc * 0.55 + flu * 0.25 + comp * 0.20);
    return {
      ok: true,
      overallScore: overall,
      accuracyScore: acc,
      fluencyScore: flu,
      completenessScore: comp,
      transcript: spokenText,
      feedback: overall >= 85
        ? "Phát âm rất chuẩn xác và tự nhiên! Tiếp tục phát huy nhé."
        : (overall >= 60 ? "Khá tốt! Chú ý nhấn rõ hơn các từ màu vàng/đỏ." : "Hãy nghe chậm câu mẫu (0.75x) và đọc đuổi từng cụm ngắn nhé."),
      words: wordResults
    };
  }

  // 6. Client-Side PDF to Word (.docx) Converter (Same-Origin Blob Worker + Mobile File Input + Scanned Page Fallback)
  let pdfWordState = { running: false, message: "", files: [] };
  let pdfWorkerBlobUrl = null;
  window.__dvsBlobDownloads = window.__dvsBlobDownloads || {};
  window.__dvsPickedFilesMap = window.__dvsPickedFilesMap || {};

  async function loadScriptOnce(src) {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing && existing.dataset.loaded === "1") return;
    await new Promise((resolve, reject) => {
      const s = existing || document.createElement("script");
      s.src = src;
      s.onload = () => { s.dataset.loaded = "1"; resolve(); };
      s.onerror = reject;
      if (!existing) document.head.appendChild(s);
    });
  }

  async function ensurePdfJsReady() {
    await loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
    if (!pdfWorkerBlobUrl && window.pdfjsLib) {
      try {
        const wr = await fetch("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js");
        if (wr.ok) {
          const code = await wr.text();
          pdfWorkerBlobUrl = URL.createObjectURL(new Blob([code], { type: "application/javascript" }));
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerBlobUrl;
        }
      } catch (_) {}
    }
  }

  function escapeXml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  async function buildDocxBlobFromContent(paragraphs, pageImages = []) {
    await loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js");
    const zip = new window.JSZip();
    const hasImages = pageImages.length > 0;
    zip.file(
      "[Content_Types].xml",
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
      `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
      `<Default Extension="xml" ContentType="application/xml"/>` +
      (hasImages ? `<Default Extension="png" ContentType="image/png"/>` : "") +
      `<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>` +
      `</Types>`
    );
    zip.folder("_rels").file(
      ".rels",
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>` +
      `</Relationships>`
    );

    const relEntries = [];
    let bodyXml = "";
    for (const p of paragraphs) {
      bodyXml += `<w:p><w:pPr><w:spacing w:after="120" w:line="312" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:sz w:val="26"/></w:rPr><w:t xml:space="preserve">${escapeXml(p)}</w:t></w:r></w:p>`;
    }
    if (hasImages) {
      const mediaFolder = zip.folder("word").folder("media");
      pageImages.forEach((imgObj, idx) => {
        const rId = `rIdImg${idx + 1}`;
        const fname = `page_${idx + 1}.png`;
        mediaFolder.file(fname, imgObj.bytes);
        relEntries.push(`<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${fname}"/>`);
        const cx = 5600000;
        const cy = Math.round(cx * (imgObj.height / Math.max(1, imgObj.width)));
        bodyXml +=
          `<w:p><w:r><w:drawing><wp:inline xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">` +
          `<wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${idx + 1}" name="${fname}"/>` +
          `<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic>` +
          `<pic:nvPicPr><pic:cNvPr id="${idx + 1}" name="${fname}"/><pic:cNvPicPr/></pic:nvPicPr>` +
          `<pic:blipFill><a:blip xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="${rId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>` +
          `<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>` +
          `</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`;
      });
    }

    zip.folder("word").folder("_rels").file(
      "document.xml.rels",
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${relEntries.join("")}</Relationships>`
    );
    zip.folder("word").file(
      "document.xml",
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
      `<w:body>${bodyXml || "<w:p><w:r><w:t></w:t></w:r></w:p>"}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1701"/></w:sectPr></w:body></w:document>`
    );
    return await zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }

  function triggerSafeDownload(blobUrl, fileName) {
    try {
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = fileName || "Tai_Lieu_Diep_Vien.docx";
      a.rel = "noopener";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { try { a.remove(); } catch (_) {} }, 1500);
    } catch (_) {
      try { window.open(blobUrl, "_blank"); } catch (_) {}
    }
  }

  async function processPdfFilesList(files, translateToVi = false) {
    if (!files || !files.length || pdfWordState.running) return;
    pdfWordState = { running: true, message: `Đang nạp ${files.length} file PDF vào bộ nhớ...`, files: [] };
    try {
      const bufferedFiles = [];
      for (const f of files) {
        const ab = f._preBuf ? f._preBuf : await f.arrayBuffer();
        bufferedFiles.push({ name: f.name || "Tai_Lieu.pdf", size: f.size || ab.byteLength, buf: ab });
      }
      pdfWordState = { running: true, message: `Đang khởi tạo bộ chuyển đổi cho ${bufferedFiles.length} file PDF...`, files: [] };
      await ensurePdfJsReady();
      const outFiles = [];
      for (const f of bufferedFiles) {
        const t0 = Date.now();
        const buf = f.buf;
        const loadTask = window.pdfjsLib.getDocument({ data: buf, disableWorker: !pdfWorkerBlobUrl });
        const pdf = await loadTask.promise;
        const paras = [];
        const scannedImgs = [];
        for (let p = 1; p <= pdf.numPages; p++) {
          pdfWordState = { ...pdfWordState, running: true, message: `Đang đọc trang ${p}/${pdf.numPages} (${f.name})...` };
          const page = await pdf.getPage(p);
          const tc = await page.getTextContent();
          let line = "";
          let lastY = null;
          let pageLines = 0;
          for (const item of tc.items) {
            const y = item.transform ? Math.round(item.transform[5]) : 0;
            if (lastY !== null && Math.abs(y - lastY) > 6) {
              if (line.trim()) { paras.push(line.trim()); pageLines++; }
              line = item.str;
            } else {
              line += (line && !line.endsWith(" ") ? " " : "") + item.str;
            }
            lastY = y;
          }
          if (line.trim()) { paras.push(line.trim()); pageLines++; }

          // Scanned PDF fallback: render page as PNG image inside DOCX (cap 15 pages for speed/RAM)
          if (pageLines === 0 && scannedImgs.length < 15) {
            try {
              const vp = page.getViewport({ scale: 1.5 });
              const canvas = document.createElement("canvas");
              canvas.width = Math.round(vp.width);
              canvas.height = Math.round(vp.height);
              const ctx = canvas.getContext("2d");
              await page.render({ canvasContext: ctx, viewport: vp }).promise;
              const pngBlob = await new Promise(res => canvas.toBlob(res, "image/png"));
              if (pngBlob) {
                const bytes = new Uint8Array(await pngBlob.arrayBuffer());
                scannedImgs.push({ bytes, width: canvas.width, height: canvas.height });
              }
            } catch (_) {}
          }
        }
        let finalParas = paras;
        if (translateToVi && paras.length) {
          pdfWordState = { ...pdfWordState, running: true, message: `Đang dịch sang Tiếng Việt (${f.name})...` };
          finalParas = [];
          for (let i = 0; i < paras.length; i += 8) {
            const chunk = paras.slice(i, i + 8).join("\n");
            const tr = await translateTextLang(chunk, "vi");
            finalParas.push(...tr.split("\n"));
          }
        }
        const blob = await buildDocxBlobFromContent(finalParas, scannedImgs);
        const outName = f.name.replace(/\.pdf$/i, "") + (translateToVi ? "_TiengViet.docx" : ".docx");
        const blobUrl = URL.createObjectURL(blob);
        window.__dvsBlobDownloads[blobUrl] = outName;
        triggerSafeDownload(blobUrl, outName);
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
      pdfWordState = {
        ok: true,
        running: false,
        message: `Đã chuyển đổi thành công ${outFiles.length} file Word (.docx)! Bấm nút Tải về nếu trình duyệt chưa tự tải.`,
        files: outFiles
      };
    } catch (err) {
      pdfWordState = { running: false, message: "Lỗi chuyển đổi PDF: " + (err?.message || err), files: [] };
    }
  }

  // Mobile-safe attached <input type="file"> picker (works on iOS Safari, Android Chrome, and Desktop)
  function openAttachedFilePicker(accept, multiple = false) {
    return new Promise((resolve) => {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = accept;
      inp.multiple = Boolean(multiple);
      inp.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;width:1px;height:1px;pointer-events:none;";
      document.body.appendChild(inp);

      let settled = false;
      const done = (files) => {
        if (settled) return;
        settled = true;
        window.removeEventListener("focus", onFocusBack);
        setTimeout(() => { try { inp.remove(); } catch (_) {} }, 400);
        resolve(files);
      };
      const onFocusBack = () => {
        setTimeout(() => {
          if (!settled && (!inp.files || !inp.files.length)) done([]);
        }, 700);
      };

      inp.addEventListener("change", () => done(Array.from(inp.files || [])));
      inp.addEventListener("cancel", () => done([]));
      window.addEventListener("focus", onFocusBack, { once: true });
      inp.click();
    });
  }

  async function convertPdfViaBrowserDialog(translateToVi = false) {
    if (pdfWordState.running) {
      return { ok: true, started: true, count: 1, message: pdfWordState.message };
    }
    const files = await openAttachedFilePicker(".pdf,application/pdf", true);
    if (!files.length) {
      return { ok: false, cancelled: true, message: "Chưa chọn file PDF." };
    }
    const preRead = [];
    for (const f of files) {
      try {
        const ab = await f.arrayBuffer();
        preRead.push({ name: f.name, size: f.size, _preBuf: ab });
      } catch (_) {
        preRead.push(f);
      }
    }
    processPdfFilesList(preRead, translateToVi);
    return { ok: true, started: true, count: preRead.length };
  }

  async function pickLocalMediaDialog(accept) {
    const files = await openAttachedFilePicker(accept, false);
    const f = files[0];
    if (!f) return null;
    const blobUrl = URL.createObjectURL(f);
    window.__dvsPickedFilesMap[blobUrl] = f;
    let durationSeconds = 120;
    if (/^(audio|video)\//i.test(f.type) || /\.(mp3|m4a|wav|mp4|mov|webm|ogg)$/i.test(f.name)) {
      durationSeconds = await new Promise((res) => {
        const el = document.createElement(f.type.startsWith("video") ? "video" : "audio");
        el.preload = "metadata";
        const t = setTimeout(() => res(120), 2500);
        el.onloadedmetadata = () => { clearTimeout(t); res(Math.max(5, Math.round(el.duration || 120))); };
        el.onerror = () => { clearTimeout(t); res(120); };
        el.src = blobUrl;
      });
    }
    return { path: blobUrl, name: f.name, size: f.size, durationSeconds };
  }

  // Parse SRT/VTT/TXT/PDF/DOCX for Real File Translation
  function parseSubtitleOrTextLines(rawText) {
    const clean = String(rawText || "").replace(/\r/g, "");
    const lines = clean.split("\n").map(l => l.trim()).filter(l => l && !/^\d+$/.test(l) && !/^\d{2}:\d{2}:\d{2}/.test(l) && !/^WEBVTT/i.test(l));
    return lines.slice(0, 120);
  }

  async function extractTextLinesFromPickedFile(fileObj) {
    const nameLow = String(fileObj.name || "").toLowerCase();
    if (/\.(srt|vtt|txt|md|csv)$/i.test(nameLow)) {
      const txt = await fileObj.text();
      return parseSubtitleOrTextLines(txt);
    }
    if (/\.pdf$/i.test(nameLow)) {
      await ensurePdfJsReady();
      const buf = await fileObj.arrayBuffer();
      const pdf = await window.pdfjsLib.getDocument({ data: buf, disableWorker: !pdfWorkerBlobUrl }).promise;
      const lines = [];
      for (let p = 1; p <= Math.min(pdf.numPages, 20); p++) {
        const page = await pdf.getPage(p);
        const tc = await page.getTextContent();
        const pageTxt = tc.items.map(it => it.str).join(" ").trim();
        if (pageTxt) lines.push(...pageTxt.split(/(?<=[.!?])\s+/).filter(s => s.length > 6));
      }
      return lines.slice(0, 100);
    }
    if (/\.docx$/i.test(nameLow)) {
      await loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js");
      const zip = await window.JSZip.loadAsync(await fileObj.arrayBuffer());
      const docXml = await zip.file("word/document.xml")?.async("string");
      if (docXml) {
        const plain = docXml.replace(/<\/w:p>/g, "\n").replace(/<[^>]+>/g, " ").replace(/[ \t]+/g, " ");
        return plain.split("\n").map(l => l.trim()).filter(l => l.length > 4).slice(0, 120);
      }
    }
    return null;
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
      if (cmd === "print_page") { window.print(); return true; }
      if (cmd === "load_notes") {
        try {
          const parsed = JSON.parse(localStorage.getItem("dvs_pwa_notes") || "null");
          if (Array.isArray(parsed)) return { notes: parsed, groups: [] };
          if (parsed && Array.isArray(parsed.notes)) return { notes: parsed.notes, groups: Array.isArray(parsed.groups) ? parsed.groups : [] };
          return { notes: [], groups: [] };
        } catch { return { notes: [], groups: [] }; }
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
      if (cmd === "watch_charge") return { ok: true, charged: 0, minutesRemaining: 99999 };
      if (cmd === "account_sign_out") {
        localStorage.removeItem("dvs_google_user");
        localStorage.removeItem("dvs_pwa_license");
        return true;
      }
      if (cmd === "voice_pack_status" || cmd === "diarization_model_status" || cmd === "browser_bridge_status") {
        return { installed: true, ready: true, enabled: false };
      }
      if (cmd === "browser_bridge_set_enabled") return { ok: true, enabled: Boolean(args.enabled) };
      if (cmd === "browser_bridge_open") {
        if (args.url) window.open(args.url, "_blank", "noopener,noreferrer");
        return { ok: true };
      }
      if (cmd === "dvtl_get_ota_status") return { version: "2026.12.18.v28", upToDate: true };
      if (cmd === "dvtl_get_device_license") {
        try {
          const parsed = JSON.parse(localStorage.getItem("dvs_pwa_license") || "null") || {};
          const norm = normalizeWebDeviceLicense(parsed, getDeviceId());
          localStorage.setItem("dvs_pwa_license", JSON.stringify(norm));
          return norm;
        } catch {
          return normalizeWebDeviceLicense({}, getDeviceId());
        }
      }
      if (cmd === "dvtl_get_payment_account") {
        return { bankId: "ACB", bankName: "ACB", bankCode: "ACB", accountNo: "27820961", accountNumber: "27820961", accountName: "TRINH DUC THINH" };
      }
      if (cmd === "dvtl_verify_account_device" || cmd === "dvtl_save_customer_profile") {
        const em = String(args.email || "").trim().toLowerCase();
        const ph = String(args.phone || args.password || "").trim();
        const nm = String(args.name || "").trim();
        const devId = getDeviceId();
        const res = await fetch(`${WEBHOOK_URL}?action=getCustomerSync&email=${encodeURIComponent(em)}&phone=${encodeURIComponent(ph)}&name=${encodeURIComponent(nm)}&deviceId=${encodeURIComponent(devId)}`);
        const data = await res.json();
        if (data && data.customer) {
          let prevCourses = [];
          try {
            const prev = JSON.parse(localStorage.getItem("dvs_pwa_license") || "null") || {};
            if (prev.email && prev.email === String(data.customer.email || em).toLowerCase()) {
              prevCourses = Array.isArray(prev.unlockedCourses) ? prev.unlockedCourses : [];
            }
          } catch (_) {}
          const normCust = normalizeWebDeviceLicense({
            ...data.customer,
            unlockedCourses: [...prevCourses, ...(Array.isArray(data.customer.unlockedCourses) ? data.customer.unlockedCourses : [])]
          }, devId);
          localStorage.setItem("dvs_pwa_license", JSON.stringify(normCust));
          data.customer = normCust;
          data.unlockedCourses = normCust.unlockedCourses;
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
            const normLic = normalizeWebDeviceLicense({
              ...lic,
              email: lic.email || String(args.customerEmail || args.email || "").trim().toLowerCase(),
              unlockedCourses: [...(lic.unlockedCourses || []), ...data.unlockedCourses]
            }, getDeviceId());
            localStorage.setItem("dvs_pwa_license", JSON.stringify(normLic));
            data.unlockedCourses = normLic.unlockedCourses;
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

      // Worker & Live Capture Controls
      if (cmd === "start_worker") {
        setTimeout(() => {
          dispatchLocalEvent("worker-message", { type: "connected", tts_available: "speechSynthesis" in window });
          dispatchLocalEvent("worker-status", "Sẵn sàng");
        }, 100);
        return { ok: true };
      }
      if (cmd === "stop_worker") {
        stopAllMicCapture();
        return { ok: true };
      }
      if (cmd === "send_worker") {
        const p = args.payload || {};
        if (p.type === "reset") {
          workerState.generation = p.generation || workerState.generation + 1;
          if (p.language) workerState.language = p.language;
        } else if (p.type === "open_source" && p.source === "microphone") {
          workerState.micEnabled = true;
        } else if (p.type === "close_source" && p.source === "microphone") {
          workerState.micEnabled = false;
        }
        return { ok: true };
      }
      if (cmd === "audio_apps") return [];
      if (cmd === "set_microphone") {
        workerState.micEnabled = Boolean(args.enabled !== undefined ? args.enabled : args);
        if (!workerState.micEnabled && speechRec) {
          try { speechRec.stop(); } catch (_) {}
        } else if (workerState.micEnabled && captureActive && !speechRec) {
          await startWorkerSpeechCapture(workerState.language, workerState.feature);
        }
        return { ok: true };
      }
      if (cmd === "set_system_audio" || cmd === "set_excluded_apps") return { ok: true };
      if (cmd === "open_permission") {
        alert("Trên trình duyệt Web / Điện thoại: bấm biểu tượng Ổ Khóa (hoặc Cài đặt trang web) bên trái thanh địa chỉ để cho phép quyền Micro.");
        return true;
      }

      // Study AI & Translation
      if (cmd === "dvtl_ask_lesson_ai") return buildStudyAiReply(args);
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
        return await translateTextLang(args.text || "", args.targetLang || "vi");
      }
      if (cmd === "translate_captions") {
        const lines = Array.isArray(args.lines) ? args.lines : [];
        const out = [];
        for (let i = 0; i < lines.length; i += 8) {
          const slice = lines.slice(i, i + 8);
          const joined = await translateTextLang(slice.join("\n"), "vi");
          const parts = joined.split("\n");
          for (let j = 0; j < slice.length; j++) out.push((parts[j] || slice[j] || "").trim());
        }
        return out;
      }
      if (cmd === "save_export" || cmd === "save_pdf") {
        const fname = args.fileName || "Diep_Vien_Study_Export.txt";
        const content = args.data || "";
        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        triggerSafeDownload(url, fname);
        return fname;
      }

      // Shadowing (Real YouTube Captions + Zero Double-Mic Conflict + Mobile TTS Fallback)
      if (cmd === "shadowing_get_presets") {
        return { ok: true, presets: [] };
      }
      if (cmd === "shadowing_load_youtube") {
        const vid = extractYouTubeId(args.url || "");
        if (!vid) return { ok: false, error: "Đường dẫn YouTube không hợp lệ. Vui lòng dán link dạng https://www.youtube.com/watch?v=..." };

        // Fetch REAL YouTube transcript & Vietnamese translations via GAS proxy
        const realYt = await fetchRealYouTubeTranscript(vid);
        if (realYt && realYt.sentences && realYt.sentences.length) {
          return {
            ok: true,
            video: {
              id: "yt-" + vid,
              videoId: vid,
              url: `https://www.youtube.com/watch?v=${vid}`,
              title: realYt.title || ("YouTube Shadowing (" + vid + ")"),
              channel: realYt.channel || "YouTube",
              level: "B1–C1",
              language: realYt.language || "en",
              accent: "us",
              duration: Number(realYt.duration) || 300,
              sentences: realYt.sentences
            }
          };
        }

        // Metadata-only fallback if video genuinely has subtitles disabled by owner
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
          ok: false,
          error: `Video "${ytTitle}" (${ytAuthor}) hiện không bật phụ đề (CC) trên YouTube. Vui lòng dán link video YouTube có bật phụ đề (CC) hoặc mở file video trên máy.`
        };
      }
      if (cmd === "open_video_file") {
        const p = String(args.path || "");
        const fObj = window.__dvsPickedFilesMap[p];
        return { ok: true, path: p, name: fObj?.name || "Video_Hoc_Tap.mp4", durationSeconds: 180 };
      }
      if (cmd === "hear_video_part") {
        const vid = extractYouTubeId(args.path || "");
        if (vid) {
          const realYt = await fetchRealYouTubeTranscript(vid);
          if (realYt && realYt.sentences && realYt.sentences.length) {
            const fromSec = Number(args.from || 0);
            const toSec = Number(args.to || 99999);
            const inRange = realYt.sentences.filter(s => s.end >= fromSec && s.start <= toSec);
            const picked = inRange.length ? inRange : realYt.sentences.slice(0, 12);
            return { ok: true, tokens: picked.map(s => ({ text: s.en || s.source || "", start: s.start || 0, end: s.end || 4 })) };
          }
        }
        return { ok: true, tokens: [] };
      }
      if (cmd === "shadowing_mic_start") {
        return await startShadowingMeterOnly();
      }
      if (cmd === "shadowing_mic_poll") {
        return { ok: true, ...shadowState };
      }
      if (cmd === "shadowing_mic_stop") {
        const snap = { ...shadowState };
        stopAllMicCapture();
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
      if (cmd === "stop_audio") {
        try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (_) {}
        return { ok: true };
      }
      if (cmd === "play_audio") {
        const chunks = Array.isArray(args.chunks) ? args.chunks : [];
        const txt = chunks.map(c => (typeof c === "string" ? c : (c?.text || ""))).join(" ").trim();
        if (txt && "speechSynthesis" in window) {
          try {
            const u = new SpeechSynthesisUtterance(txt);
            u.lang = "vi-VN";
            u.rate = Number(args.rate) || 1.0;
            window.speechSynthesis.speak(u);
          } catch (_) {}
        }
        return { ok: true };
      }
      if (cmd === "shadowing_speak_tts") {
        const text = String(args.text || "").trim();
        if (!text) return { ok: true };
        const langTag = args.language === "zh" ? "zh-CN" : (args.language === "vi" ? "vi-VN" : "en-US");
        let spoke = false;
        if ("speechSynthesis" in window) {
          try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.lang = langTag;
            u.rate = Number(args.rate) || 1.0;
            const voices = window.speechSynthesis.getVoices() || [];
            const matchV = voices.find(v => (v.lang || "").toLowerCase().startsWith(langTag.slice(0, 2)));
            if (matchV) u.voice = matchV;
            window.speechSynthesis.speak(u);
            spoke = true;
          } catch (_) {}
        }
        if (!spoke) {
          try {
            const tl = langTag.slice(0, 2);
            const au = new Audio(`https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${tl}&q=${encodeURIComponent(text.slice(0, 200))}`);
            au.playbackRate = Number(args.rate) || 1.0;
            au.play().catch(() => {});
          } catch (_) {}
        }
        return { ok: true };
      }

      // Local Pickers (Mobile-safe attached inputs)
      if (cmd === "pick_audio_file") return await pickLocalMediaDialog("audio/*,video/*,.srt,.vtt,.txt,.pdf,.docx");
      if (cmd === "pick_video_file") return await pickLocalMediaDialog("video/*");
      if (cmd === "pick_course_image") return await pickLocalMediaDialog("image/*");

      // PDF to Word & PDF Translation
      if (cmd === "convert_pdf_to_word_dialog" || cmd === "translate_pdf_dialog") {
        return await convertPdfViaBrowserDialog(cmd === "translate_pdf_dialog" || Boolean(args.translate_to_vi));
      }
      if (cmd === "pdf_to_word_status" || cmd === "pdf_translate_status") {
        return pdfWordState;
      }
      if (cmd === "download_word_file" || cmd === "open_file_or_folder" || cmd === "reveal_file") {
        if (args.path && args.path.startsWith("blob:")) {
          const fname = args.name || window.__dvsBlobDownloads[args.path] || "Tai_Lieu_Diep_Vien.docx";
          triggerSafeDownload(args.path, fname);
          return { ok: true, saved_path: fname };
        }
        return { ok: true, saved_path: args.name || "Tai_Lieu_Diep_Vien.docx" };
      }

      // Live Recording & Translation
      if (cmd === "start_capture") {
        workerState.micEnabled = true;
        return await startWorkerSpeechCapture(workerState.language, args.feature || "meeting_note");
      }
      if (cmd === "stop_capture") {
        stopAllMicCapture();
        return { ok: true };
      }
      if (cmd === "translate_speech") {
        const words = args.words || [];
        const src = words.map(w => (typeof w === "object" ? w.text : String(w))).join(" ").trim();
        if (!src) return [];
        const targetTl = looksVietnamese(src) ? "en" : "vi";
        const tr = await translateTextLang(src, targetTl);
        return [{ from: 0, source: src, translation: tr }];
      }
      if (cmd === "summarize_segments") {
        const segs = args.segments || [];
        const texts = segs.map(s => s.cleanText || s.sourceText || s.text || "").filter(Boolean);
        const fullText = texts.join("\n");
        const top = extractKeySentences(fullText, 6);
        const actionItems = texts
          .filter(t => /(cần|phải|lưu ý|ôn tập|bài tập|nộp|deadline|hạn|kiểm tra|remember|need to|must|action)/i.test(t))
          .slice(0, 4)
          .map((t, i) => ({ entryIds: [segs[i]?.id || String(i)], text: t }));
        const openQuestions = texts
          .filter(t => t.includes("?"))
          .slice(0, 4)
          .map((t, i) => ({ entryIds: [segs[i]?.id || String(i)], text: t }));
        return {
          tldr: top.slice(0, 2).join(" ") || texts.slice(0, 3).join(" "),
          keyPoints: (top.length ? top : texts.slice(0, 6)).map((t, idx) => ({ entryIds: [segs[idx]?.id || String(idx)], text: t })),
          decisions: [],
          tentativeDecisions: [],
          unresolvedTopics: [],
          actionItems,
          openQuestions,
          deferred: []
        };
      }

      // Real File & YouTube Link Transcription / Translation Pipeline
      if (cmd === "fetch_link_audio") {
        const rawUrl = String(args.url || "").trim();
        const vid = extractYouTubeId(rawUrl);
        let title = "Bài giảng / Audio từ Link";
        let durationSeconds = 180;
        if (args.onProgress?.onmessage) {
          try { args.onProgress.onmessage({ stage: "downloading", percent: 35 }); } catch (_) {}
        }
        if (vid) {
          const ytData = await fetchRealYouTubeTranscript(vid);
          if (ytData) {
            title = ytData.title || title;
            durationSeconds = Number(ytData.duration) || 180;
          }
        }
        if (title === "Bài giảng / Audio từ Link") {
          try {
            const r = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(rawUrl)}`);
            if (r.ok) { const j = await r.json(); if (j.title) title = j.title; }
          } catch (_) {}
        }
        if (args.onProgress?.onmessage) {
          try { args.onProgress.onmessage({ stage: "downloading", percent: 100 }); } catch (_) {}
        }
        return { name: title + ".mp3", path: rawUrl, sourceUrl: rawUrl, durationSeconds };
      }
      if (cmd === "cancel_link_audio" || cmd === "file_job_cancel" || cmd === "file_job_cleanup") {
        return { ok: true };
      }
      if (cmd === "file_job_start") {
        const jid = "webjob-" + Date.now();
        window.__dvsWebFileJobs = window.__dvsWebFileJobs || {};
        window.__dvsWebFileJobs[jid] = { name: args.filename || "Tai_lieu", status: "queued", tokens: [], audio_seconds: 120 };
        return { job_id: jid };
      }
      if (cmd === "file_job_upload") {
        const jid = args.jobId;
        const job = window.__dvsWebFileJobs && window.__dvsWebFileJobs[jid];
        if (!job) return { ok: false };
        job.path = args.path || "";
        job.translate = Boolean(args.translate);
        job.status = "processing";

        const sendProg = (pct) => {
          if (args.onProgress?.onmessage) {
            try { args.onProgress.onmessage(pct); } catch (_) {}
          }
        };
        sendProg(20);

        const vid = extractYouTubeId(job.path);
        const pickedFile = window.__dvsPickedFilesMap[job.path];
        const tokens = [];

        if (vid) {
          const yt = await fetchRealYouTubeTranscript(vid);
          sendProg(70);
          if (yt && Array.isArray(yt.sentences) && yt.sentences.length) {
            job.audio_seconds = Number(yt.duration) || 180;
            yt.sentences.forEach((s) => {
              const stMs = Math.round((Number(s.start) || 0) * 1000);
              const enMs = Math.round((Number(s.end) || (Number(s.start) || 0) + 4) * 1000);
              const srcTxt = String(s.en || s.source || "").trim();
              const trTxt = String(s.vi || s.translation || "").trim();
              if (srcTxt) tokens.push([srcTxt, stMs, enMs, 1, false, false]);
              if (job.translate && trTxt && trTxt !== srcTxt) tokens.push([trTxt, stMs, enMs, 1, false, true]);
            });
          } else {
            tokens.push(["Video YouTube này chưa bật phụ đề (CC) nên không thể tự trích xuất lời thoại. Bạn hãy thử video có phụ đề CC hoặc bật tính năng Phiên dịch trực tiếp khi phát video!", 0, 5000, 1, false, false]);
          }
        } else if (pickedFile) {
          const extracted = await extractTextLinesFromPickedFile(pickedFile);
          sendProg(60);
          if (extracted && extracted.length) {
            for (let i = 0; i < extracted.length; i += 6) {
              const slice = extracted.slice(i, i + 6);
              let trSlice = [];
              if (job.translate) {
                const joined = await translateTextLang(slice.join("\n"), "vi");
                trSlice = joined.split("\n");
              }
              slice.forEach((line, j) => {
                const idx = i + j;
                tokens.push([line, idx * 4000, (idx + 1) * 4000, 1, false, false]);
                if (job.translate && trSlice[j] && trSlice[j].trim() && trSlice[j].trim() !== line.trim()) {
                  tokens.push([trSlice[j].trim(), idx * 4000, (idx + 1) * 4000, 1, false, true]);
                }
              });
            }
          } else {
            // Audio/Video binary file on browser: inform clearly + offer 1-click live playback capture
            const cleanTitle = String(pickedFile.name || job.name || "File âm thanh").replace(/\.[^.]+$/, "");
            tokens.push([`Đã nạp tệp media "${cleanTitle}" (${(pickedFile.size / (1024 * 1024)).toFixed(1)} MB). Để chép lời & dịch từng câu tự động cho tệp MP3/MP4 không có phụ đề trên trình duyệt, hãy mở mục Phiên dịch trực tiếp hoặc dùng bản App Windows/macOS (Whisper AI offline)!`, 0, 5000, 1, false, false]);
          }
        }

        sendProg(100);
        job.tokens = tokens;
        job.status = "completed";
        return { ok: true };
      }
      if (cmd === "file_job_status") {
        const job = (window.__dvsWebFileJobs && window.__dvsWebFileJobs[args.jobId]) || null;
        if (!job) return { status: "completed", audio_seconds: 0, charged_seconds: 0, tokens: [] };
        return {
          status: job.status || "completed",
          audio_seconds: job.audio_seconds || 120,
          charged_seconds: 0,
          tokens: job.tokens || []
        };
      }
      if (cmd === "youtube_captions") {
        const vid = extractYouTubeId(args.url || "");
        if (vid) {
          const yt = await fetchRealYouTubeTranscript(vid);
          if (yt && Array.isArray(yt.sentences) && yt.sentences.length) {
            return {
              ok: true,
              lines: yt.sentences.map(s => ({
                start: s.start || 0,
                end: s.end || 4,
                text: s.en || s.source || "",
                translation: s.vi || s.translation || ""
              }))
            };
          }
        }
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

  // Mobile Responsive Top Bar, Bottom Thumb Dock, Slide-over Drawer, HTML5 PDF Drag-Drop & Mobile Typing Tap Focus
  function navigateStudyPage(pageKey) {
    document.body.classList.remove("dvs-mobile-menu-open");
    if (typeof window.__dvsSetPage === "function") {
      window.__dvsSetPage(pageKey);
      return;
    }
    const labelMap = {
      home: "trang chủ", watch: "khóa học", notes: "ghi chú",
      pdfword: "chuyển pdf", translate: "phiên dịch", file: "dịch file",
      typing: "luyện gõ", shadowing: "shadowing", settings: "cài đặt"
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
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (_) {}
      syncMobThemeIcon(next);
      requestAnimationFrame(() => {
        if (typeof window.__dvsSetTheme === "function") {
          window.__dvsSetTheme(next);
        }
        setTimeout(() => document.documentElement.classList.remove("dvs-theme-switching"), 200);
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
      // Mobile Typing UX: tapping anywhere on the word stage pops up the mobile keyboard immediately!
      const mobTypingInp = document.getElementById("dvsMobileTypingInput");
      if (mobTypingInp && ev.target && ev.target.closest) {
        const clickedInteractive = ev.target.closest("button, select, a, input, textarea");
        const inTypingStage = ev.target.closest(".typing-practice-panel, .main-stage .glass-card");
        if (inTypingStage && !clickedInteractive) {
          mobTypingInp.focus();
          try { inTypingStage.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (_) {}
        }
      }
    }, true);

    // Native HTML5 Drag & Drop for PDF -> Word dropzone on Desktop browsers
    document.addEventListener("dragover", (ev) => {
      const dz = ev.target && ev.target.closest && ev.target.closest(".dvs-pdfword-dropzone");
      if (dz) { ev.preventDefault(); dz.classList.add("dragging"); }
    });
    document.addEventListener("dragleave", (ev) => {
      const dz = ev.target && ev.target.closest && ev.target.closest(".dvs-pdfword-dropzone");
      if (dz) dz.classList.remove("dragging");
    });
    document.addEventListener("drop", (ev) => {
      const dz = ev.target && ev.target.closest && ev.target.closest(".dvs-pdfword-dropzone");
      if (!dz) return;
      ev.preventDefault();
      dz.classList.remove("dragging");
      const dropped = Array.from(ev.dataTransfer?.files || []).filter(f => /\.pdf$/i.test(f.name) || f.type === "application/pdf");
      if (dropped.length) processPdfFilesList(dropped, false);
    });

    function stripDocsAndBtlInAppMode() {
      document.querySelectorAll("aside.sidebar button, aside.sidebar .nav-item, aside.sidebar a").forEach(el => {
        const txt = (el.textContent || "").trim().toLowerCase();
        if (txt.includes("đề cương") || txt.includes("đặt làm btl") || txt === "btl") {
          el.style.display = "none";
          el.setAttribute("data-dvs-hidden-app-mode", "1");
        }
      });
      const inClassroom = Boolean(document.querySelector(".dvs-course-player-wrap"));
      const wasInClassroom = document.body.classList.contains("dvs-in-classroom");
      document.body.classList.toggle("dvs-in-classroom", inClassroom);
      if (inClassroom && !wasInClassroom) {
        document.querySelectorAll(".page-scroll").forEach((sc) => { sc.scrollTop = 0; });
        try { window.scrollTo(0, 0); } catch (_) {}
      }
      const hasModalOpen = Boolean(document.querySelector(".dvs-qr-modal-backdrop, .dvs-unlock-modal-backdrop, .modal-backdrop, #dvsStudyZaloModal.open"));
      document.body.classList.toggle("dvs-modal-open", hasModalOpen);
      const activeSideBtn = document.querySelector("aside.sidebar .nav-item.active");
      const activeTxt = (activeSideBtn ? activeSideBtn.textContent : "").trim().toLowerCase();
      document.body.classList.toggle("dvs-on-typing", activeTxt.includes("luyện gõ"));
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

    // Auto-route ?course=... or ?page=watch deep links directly into Khóa học classroom
    if (params.get("course") || params.get("page") === "watch") {
      let routed = false;
      const tryRouteWatch = () => {
        if (routed) return;
        const navBtns = document.querySelectorAll("aside.sidebar button.nav-item");
        if (navBtns.length > 0) {
          routed = true;
          navigateStudyPage("watch");
        }
      };
      setTimeout(tryRouteWatch, 180);
      setTimeout(tryRouteWatch, 650);
    }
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
