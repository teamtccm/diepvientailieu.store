// =========================================================================
// 👑 TRẠM ĐIỀU KHIỂN TỔNG — TÀI KHOẢN CHÍNH: teamtccm@gmail.com (BỘ NÃO v6.1)
// Hệ thống tự động hoàn toàn 100%:
// 1. Quản lý Sheet trung tâm DVTL_MASTER_DATABASE (KhoTaiLieu, Kho_BTL, TaiKhoanNganHang, Lich_Su_GD, Don_De_Cuong, Don_BTL_DichVu, TaiKhoan_KhachHang)
// 2. Nhận mọi đơn hàng từ Web (diepvientailieu.store) & App (Điệp Viên Study) qua cả GET & POST
// 3. Tự động quét Gmail biến động số dư ngân hàng Vietcombank (mailalert@acb.com.vn -> teamtccm@gmail.com) mỗi 1 phút:
//    - Nhận diện MỌI email biến động số dư ACB về STK 1074592167 (TRINH DUC THINH)
//    - Ghi vào bảng Lich_Su_GD & bắn thông báo Telegram ngay lập tức về nhóm -5515040883
//    - Nếu khớp Mã Đơn (Khóa Học / Đề Cương / BTL): Tự động đổi trạng thái PAID_SUCCESS / ĐÃ CỌC,
//      đồng bộ mở khóa vào TaiKhoan_KhachHang (Web + App) và ra lệnh cho Kho Phát File
//      (diepvientailieu@gmail.com) cấp quyền Google Drive + gửi Email cho khách hàng!
// =========================================================================

var MASTER_SHEET_ID = "1z8D-Q9yVUl62OWWArelFYX1xciX19rWIlyblrjgasIQ";

// ─── THÔNG TIN CẤU HÌNH TELEGRAM ───────────────────────────────────────────
var TELEGRAM_BOT_TOKEN = "8783402263:AAHBLBGamMK4IRaYpW3tRrc719T4FREMRYg";
var TELEGRAM_GROUP_ID  = "-5515040883"; // Nhóm: Thông Báo Biến Động Số Dư
var ADMIN_CHAT_ID      = "6064805152";

// ─── LINK WEBHOOK CỦA TÀI KHOẢN KHO PHÁT FILE (diepvientailieu@gmail.com) ────
var KHO_PHAT_FILE_WEBHOOK_URL = ""; // Tích hợp trực tiếp ngay trên diepvientailieu@gmail.com (0-hop)
var KHO_SECRET_KEY = "DVTL_SECRET_2026_TCCM_TO_DIEPVIEN";

// ─── ID CÁC THƯ MỤC KHO GOOGLE DRIVE CHÍNH THỨC (diepvientailieu@gmail.com) ────
var FOLDER_DE_CUONG_ID  = "1zPRnfdMbaaYWSKK8PZdZIuooOanjWynp"; // 01. Kho Đề Cương Lưu Trữ
var FOLDER_BTL_FULL_ID  = "13wHeLedN8McA8AycvznNoj4CXzDQg98j"; // 02. Kho Bài Tập Lớn Lưu Trữ
var FOLDER_BTL_CHECK_ID = ""; // Thư mục 03 cũ đã đưa vào thùng rác; dùng file xem trước gắn riêng nếu có
var FOLDER_KIEM_TRA_ID  = "1koWdkZSq9qgcJlwHK431wY1HWMSyS1kf"; // 04. Lưu Trữ Kỹ Thuật & Sao Lưu
var FOLDER_LUU_TRU_KHACH_ID = "1ikdPiPJN22LSnOEVHzFulmf6Stm7gq_A"; // 06. File Yêu Cầu BTL Khách Gửi
var FOLDER_KHOA_HOC_ID  = "1-mwxzx4IsXu2o7R-E5DNqNLABd-4Osdg"; // 05. Combo Khóa Học
var FOLDER_BANNER_ID    = "1ZVz9QqLCRx-_jQLUVddleXjciuRqhc-u"; // Banner
var BANG_LUU_TRU_ID     = "1XJe6Ar6Vlm_quITuTAGiaLfnf3ZULlMFcAhI3ULm6RM"; // BẢNG LƯU TRỮ TỔNG HỢP

// ─── BẢNG ÁNH XẠ KHÓA HỌC -> FOLDER GOOGLE DRIVE (diepvientailieu@gmail.com) ─
var COURSE_DRIVE_MAP = {
  "ALL-COURSES-399K": {
    "name": "Full Tất Cả Khóa Học & Luyện Đề THPTQG · HSA · TSA · V-ACT",
    "folderId": "1xEi1TWFZKLTBBp4tJVXoOv9XB9qNUo_a",
    "extraFolderIds": [
      "1ZlYt4iot-K6d0fZTb7hGwwnRgUV6Pdwh"
    ],
    "price": 399000,
    "tier": "full_399k",
    "parentCourseId": "ALL-COURSES-399K",
    "parentSubjectId": "ALL-COURSES-399K",
    "aliasSku": "DVFULL399",
    "childCourseIds": [
      "C199-HSA",
      "C199-KHTN1",
      "C199-KHTN2",
      "C199-KHXH1",
      "C199-KHXH2",
      "C199-TSA",
      "C199-VACT",
      "DV199HSA",
      "DV199KHTN1",
      "DV199KHTN2",
      "DV199KHXH1",
      "DV199KHXH2",
      "DV199TSA",
      "DV199VACT",
      "DV69ANHLIEU",
      "DV69ANHMP",
      "DV69ANHNT",
      "DV69DIATAI",
      "DV69DIATUNG",
      "DV69HOANGOC",
      "DV69HOATRONG",
      "DV69HSAEDU",
      "DV69HSAEMP",
      "DV69HSAHM",
      "DV69HSAMAP",
      "DV69LYBIEN",
      "DV69LYTIEN",
      "DV69LYUNG",
      "DV69SINHDUONG",
      "DV69SINHNGHE",
      "DV69SUHUONG",
      "DV69SUSEN",
      "DV69TOANDUC",
      "DV69TOANMAP",
      "DV69TOANNT",
      "DV69TOANSHIP",
      "DV69TOANTIEN",
      "DV69TSABMC",
      "DV69TSAHM",
      "DV69VACTEMP",
      "DV69VACTHM",
      "DV69VACTMAP",
      "DV69VANNT",
      "DV69VANSM",
      "DVFULL399",
      "K69-ANH-LIEU",
      "K69-ANH-MP",
      "K69-ANH-NT",
      "K69-DIA-TAI",
      "K69-DIA-TUNG",
      "K69-HOA-NGOC",
      "K69-HOA-TRONG",
      "K69-HSA-EDU",
      "K69-HSA-EMPIRE",
      "K69-HSA-HOCMAI",
      "K69-HSA-MAP",
      "K69-LY-BIEN",
      "K69-LY-TIEN",
      "K69-LY-UNG",
      "K69-SINH-DUONG",
      "K69-SINH-NGHE",
      "K69-SU-HUONG",
      "K69-SU-SEN",
      "K69-TOAN-DUC",
      "K69-TOAN-MAP",
      "K69-TOAN-NT",
      "K69-TOAN-SHIPPER",
      "K69-TOAN-TIEN",
      "K69-TSA-BMC",
      "K69-TSA-HOCMAI",
      "K69-VACT-EMPIRE",
      "K69-VACT-HOCMAI",
      "K69-VACT-MAP",
      "K69-VAN-NT",
      "K69-VAN-SM"
    ]
  },
  "COURSE-K9-LOP12": {
    "name": "COMBO KHÓA HỌC THPT LỚP 12 CHO 2K9 (TOÁN · LÝ · HÓA · ANH · TOPUNI NỀN TẢNG)",
    "folderId": "1wiDE8QNTQMU2UgsxpC6skyeFz7uu6U5p",
    "extraFolderIds": [
      "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOAN12-2K9"
  },
  "COURSE-K10-LOP11": {
    "name": "COMBO KHÓA HỌC THPT LỚP 11 CHO 2K10 (TOÁN · LÝ · HÓA · TIN HỌC LẬP TRÌNH)",
    "folderId": "13BwuOTEm_amRfX-6NXGQGy0yf2DN5SL-",
    "extraFolderIds": [],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-TOAN11-2K10"
  },
  "COURSE-DGNL-HSA": {
    "name": "COMBO LUYỆN THI ĐGNL HSA — ĐHQG HÀ NỘI 2027 (EMPIRE · MAPSTUDY · HOCMAI · HSA EDU · TOPUNI)",
    "folderId": "1CvbLsIY32pyWJw-dxDRn-sNOeKLQvQD3",
    "extraFolderIds": [
      "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "COURSE-DGNL-HSA",
    "parentSubjectId": "ITEM-HSA-EMPIRE"
  },
  "COURSE-DGTD-TSA": {
    "name": "COMBO LUYỆN THI ĐGTD TSA — ĐH BÁCH KHOA HÀ NỘI 2027 (EMPIRE · BMC · HOCMAI · TUYENSINH247 · TDMU)",
    "folderId": "1RhHC9PuPYfdIqrqhjsy-hN5XJvsjVRTv",
    "extraFolderIds": [],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "COURSE-DGTD-TSA",
    "parentSubjectId": "ITEM-TSA-EMPIRE"
  },
  "COURSE-DGNL-VACT": {
    "name": "COMBO LUYỆN THI ĐGNL V-ACT — ĐHQG TP.HCM 2027 (EMPIRE TEAM · MAPSTUDY · HOCMAI)",
    "folderId": "1VRgzIGt3u8c7mC9dMLLXd6QjsBInraXm",
    "extraFolderIds": [
      "1bz7JkVDWOOk5bKKrRFwyZvwUH2Mb9zj2",
      "12c6aQKTlU3hiJcQD2ThFKbgWIkCzpqv6",
      "1UQFg7cF1zuru0VMWqk4bn8XYd7gQnfIM"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "COURSE-DGNL-VACT",
    "parentSubjectId": "ITEM-VACT-EMPIRE"
  },
  "COURSE-BCA-QDA-VSAT": {
    "name": "COMBO LUYỆN THI ĐGNL BỘ CÔNG AN (BCA) · QUÂN ĐỘI (QDA) · VSAT EMPIRE 2027",
    "folderId": "1VRgzIGt3u8c7mC9dMLLXd6QjsBInraXm",
    "extraFolderIds": [
      "1AhTkg3k1908Md2VmTeIWsrg2dZSJeLAK",
      "1jNymOlAbD1sdzjKk6ijFzW6ZkB-IgvhI",
      "1KhQ_bJA5IEjeWjS5fjrn8ZlA7u1p-xbc"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "COURSE-BCA-QDA-VSAT",
    "parentSubjectId": "ITEM-BCA-CONGAN"
  },
  "COURSE-SUBJ-TOAN12-2K9": {
    "name": "MÔN TOÁN 12 (2K9) — TRỌN BỘ 7 KHÓA THẦY ĐỖ VĂN ĐỨC, MAPSTUDY, NGUYỄN PHAN TIẾN, ANH SHIPPER, HOCMAI",
    "folderId": "1Q_ToxSfCoPcDDooe8WUx0h1nJS1gf06w",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOAN12-2K9"
  },
  "COURSE-SUBJ-LY12-2K9": {
    "name": "MÔN VẬT LÝ 12 (2K9) — TRỌN BỘ 5 KHÓA THẦY VŨ NGỌC ANH, IPCLASS, LÊ TÙNG ƯNG, VŨ TUẤN ANH, HOCMAI",
    "folderId": "1tUoB5r_JPu6z4Q1p3Ry4kmZ7Ab25Y-sI",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-LY12-2K9"
  },
  "COURSE-SUBJ-HOA12-2K9": {
    "name": "MÔN HÓA HỌC 12 (2K9) — TRỌN BỘ 4 KHÓA THẦY PHẠM VĂN TRỌNG, NGUYỄN ANH PHONG, PHẠM VĂN THUẬN, PHẠM THANH TÙNG",
    "folderId": "1BCfXNH3to1DOwlSZgKPU593dP9UaLRxc",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-HOA12-2K9"
  },
  "COURSE-SUBJ-ANH12-2K9": {
    "name": "MÔN TIẾNG ANH 12 (2K9) — CÔ MAI PHƯƠNG TRỌN BỘ LỘ TRÌNH PRO3M · PRO3MPLUS · VIP90 2027",
    "folderId": "1WlZvKRBm4CYRH7yohELZf0G1vcvSOwqe",
    "extraFolderIds": [
      "1W80wIVEKFn8KMxTzTkfWf-IktCwAtjfL"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-ANH12-2K9"
  },
  "COURSE-SUBJ-TOPUNI12-2K9": {
    "name": "TOPUNI NỀN TẢNG 12 HOCMAI — TRỌN BỘ 7 KHÓA CÁC MÔN (TOÁN · VĂN · ANH · LÝ · HÓA · SINH)",
    "folderId": "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOPUNI12-2K9"
  },
  "COURSE-SUBJ-TOAN11-2K10": {
    "name": "MÔN TOÁN 11 (2K10) — TRỌN BỘ THẦY ĐỖ VĂN ĐỨC TENSCHOOL & THẦY QUÂN TUYENSINH247",
    "folderId": "1CbMUKPhYMX12UmVAfsQAkpe8KnciWSlP",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-TOAN11-2K10"
  },
  "COURSE-SUBJ-LY11-2K10": {
    "name": "MÔN VẬT LÝ 11 (2K10) — TRỌN BỘ THẦY VŨ HOÀNG QUÂN & THẦY LONG TUYENSINH247",
    "folderId": "134iDRuiFnuSlRFGC07o0qI8YC-1gMrIL",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-LY11-2K10"
  },
  "COURSE-SUBJ-HOA11-2K10": {
    "name": "MÔN HÓA HỌC 11 (2K10) — TRỌN BỘ CÔ DƯƠNG, CÔ HUỆ HOCMAI & THẦY TÙNG TUYENSINH247",
    "folderId": "1CL2S35nzQS7qkXKck9c_efHX-aS87v-a",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-HOA11-2K10"
  },
  "COURSE-SUBJ-TIN11-2K10": {
    "name": "MÔN TIN HỌC 11 (2K10) — TRỌN BỘ TIN HỌC ỨNG DỤNG · KHOA HỌC MÁY TÍNH · TIN VĂN PHÒNG",
    "folderId": "1aIVpZ5G5VFo1f6hahC-7HPIn4_cKLtdq",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-TIN11-2K10"
  },
  "COURSE-ITEM-01": {
    "name": "TOÁN THẦY ĐỖ VĂN ĐỨC TENS 2K9",
    "folderId": "1S4DkHAPvliK9ea222q9x3sDbVM2TX3bm",
    "extraFolderIds": [
      "1Q_ToxSfCoPcDDooe8WUx0h1nJS1gf06w"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOAN12-2K9"
  },
  "COURSE-ITEM-02": {
    "name": "TOÁN TỔ TOÁN MAPSTUDY 2K9 THPTQG 2027",
    "folderId": "1a78wwvHogORJpW2qKWsveK4yMeorJEDg",
    "extraFolderIds": [
      "1Q_ToxSfCoPcDDooe8WUx0h1nJS1gf06w"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOAN12-2K9"
  },
  "COURSE-ITEM-03": {
    "name": "TOÁN THẦY NGUYỄN PHAN TIẾN 2K9 - XPS Toán 12 Khoá SMART 2027",
    "folderId": "13NIwvnmeb37PpkHI7dmxdZh3of9ewPuF",
    "extraFolderIds": [
      "1Q_ToxSfCoPcDDooe8WUx0h1nJS1gf06w"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOAN12-2K9"
  },
  "COURSE-ITEM-04": {
    "name": "TOÁN ANH SHIPPER TOÁN 2K9 - XPS Khoá Trùm 12A3 2027",
    "folderId": "1DkG2NQLQ5egWATE7s_HxWheA7twDMCzE",
    "extraFolderIds": [
      "1Q_ToxSfCoPcDDooe8WUx0h1nJS1gf06w"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOAN12-2K9"
  },
  "COURSE-ITEM-05": {
    "name": "NỀN TẢNG 12 MÔN TOÁN 2027 HOCMAI",
    "folderId": "14Vsk6-lsb-Nary5wbDpdWvyKc5pne3Ke",
    "extraFolderIds": [
      "1Q_ToxSfCoPcDDooe8WUx0h1nJS1gf06w"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOAN12-2K9"
  },
  "COURSE-ITEM-06": {
    "name": "GIÁO VIÊN HUY HƯỚNG NỘI - 2K8 - TMT2026 - KHÓA CHUYÊN ĐỀ",
    "folderId": "104Fz0TA9cLZJy4NAAxPwGCP29IKTlR0g",
    "extraFolderIds": [
      "1Q_ToxSfCoPcDDooe8WUx0h1nJS1gf06w"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOAN12-2K9"
  },
  "COURSE-ITEM-07": {
    "name": "TOÁN LXO - 2K8 - CÁC BUỔI HỌC VỀ TOÁN THỰC TẾ",
    "folderId": "14Ab28ONGVYGeJuoT5Ga5Q-R5LyiSCsyB",
    "extraFolderIds": [
      "1Q_ToxSfCoPcDDooe8WUx0h1nJS1gf06w"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOAN12-2K9"
  },
  "COURSE-ITEM-08": {
    "name": "LÝ THẦY VŨ NGỌC ANH 2K9 - Trọn Bộ Lộ Trình IOME 2027",
    "folderId": "1hXQ_ro2zg7CwHF3Qi3d9KBkoaHn6XxoE",
    "extraFolderIds": [
      "1tUoB5r_JPu6z4Q1p3Ry4kmZ7Ab25Y-sI"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-LY12-2K9"
  },
  "COURSE-ITEM-09": {
    "name": "LÝ THẦY THẮNG, THẦY TIẾN IPCLASS 2K9 - XPS Chinh phục 9+ Vật lý 12",
    "folderId": "1AT0VRyByh3si-wZPqPbpToyn4I21FOzJ",
    "extraFolderIds": [
      "1tUoB5r_JPu6z4Q1p3Ry4kmZ7Ab25Y-sI"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-LY12-2K9"
  },
  "COURSE-ITEM-10": {
    "name": "LÝ THẦY LÊ TÙNG ƯNG TENS 2K9 - Full lộ trình XPS Vật lý 12 2027",
    "folderId": "1oVB8UTCvVOTGrMFKp4HdIt1k8MwolyTq",
    "extraFolderIds": [
      "1tUoB5r_JPu6z4Q1p3Ry4kmZ7Ab25Y-sI"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-LY12-2K9"
  },
  "COURSE-ITEM-11": {
    "name": "LÝ THẦY VŨ TUẤN ANH SANGSANG 2K9 - XPS Vật lý 12 2027",
    "folderId": "1ckMsAluzK_gHMHb-z6VjYZS22MEmKFwg",
    "extraFolderIds": [
      "1tUoB5r_JPu6z4Q1p3Ry4kmZ7Ab25Y-sI"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-LY12-2K9"
  },
  "COURSE-ITEM-12": {
    "name": "Z. NỀN TẢNG 12 MÔN VẬT LÝ 2027 HOCMAI",
    "folderId": "1pXv3a7zgk2H-Jrm1HtgzRKTF1F8Pl_yc",
    "extraFolderIds": [
      "1tUoB5r_JPu6z4Q1p3Ry4kmZ7Ab25Y-sI"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-LY12-2K9"
  },
  "COURSE-ITEM-13": {
    "name": "HÓA THẦY PHẠM VĂN TRỌNG 2K9 THPTQG 2027",
    "folderId": "1JkWVgk6FWNROK433fzc2Bbs8DXB5X5OM",
    "extraFolderIds": [
      "1BCfXNH3to1DOwlSZgKPU593dP9UaLRxc"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-HOA12-2K9"
  },
  "COURSE-ITEM-14": {
    "name": "HÓA THẦY NGUYỄN ANH PHONG 2K9 - Trọn Bộ Lộ Trình IOME 2027",
    "folderId": "17YG-JmPDC6B_0xJtkDNiRiYPZh7oxdNu",
    "extraFolderIds": [
      "1BCfXNH3to1DOwlSZgKPU593dP9UaLRxc"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-HOA12-2K9"
  },
  "COURSE-ITEM-15": {
    "name": "HOÁ THẦY PHẠM VĂN THUẬN SANGSANG - Trọn Bộ Lộ Trình CTG 2K9",
    "folderId": "1nT5OCuM2fsZ99XVkLzEuRoonpPrBxUU1",
    "extraFolderIds": [
      "1BCfXNH3to1DOwlSZgKPU593dP9UaLRxc"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-HOA12-2K9"
  },
  "COURSE-ITEM-16": {
    "name": "HÓA THẦY PHẠM THANH TÙNG 2K8",
    "folderId": "1rvjxRmI_pSmvflpJfl3lUMS_QeOaTFfV",
    "extraFolderIds": [
      "1BCfXNH3to1DOwlSZgKPU593dP9UaLRxc"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-HOA12-2K9"
  },
  "COURSE-ITEM-17": {
    "name": "TIẾNG ANH CÔ MAI PHƯƠNG 2K9 - Trọn Bộ Lộ Trình Pro3m, Pro3mplus, Vip90 2027",
    "folderId": "1W80wIVEKFn8KMxTzTkfWf-IktCwAtjfL",
    "extraFolderIds": [
      "1WlZvKRBm4CYRH7yohELZf0G1vcvSOwqe"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-ANH12-2K9"
  },
  "COURSE-ITEM-18": {
    "name": "NỀN TẢNG 12 MÔN TOÁN 2027 HOCMAI",
    "folderId": "1sKwBrvFNSAF95XUHmAIRuGUaFYb9fFSu",
    "extraFolderIds": [
      "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOPUNI12-2K9"
  },
  "COURSE-ITEM-19": {
    "name": "NỀN TẢNG 12 MÔN TOÁN 2026 HOCMAI",
    "folderId": "1SQ-uZI5-tEh6vAzbcECq3lMBnv-WHoIj",
    "extraFolderIds": [
      "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOPUNI12-2K9"
  },
  "COURSE-ITEM-20": {
    "name": "NỀN TẢNG 12 MÔN NGỮ VĂN HOCMAI",
    "folderId": "1DnhTPq6VL79T2nDyqtL13G5dyi_K0Yx3",
    "extraFolderIds": [
      "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOPUNI12-2K9"
  },
  "COURSE-ITEM-21": {
    "name": "NỀN TẢNG 12 MÔN TIẾNG ANH 2026 HOCMAI",
    "folderId": "1N9Ge80PeZiLBts5Udb8h0g0X8-Rtx9mE",
    "extraFolderIds": [
      "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOPUNI12-2K9"
  },
  "COURSE-ITEM-22": {
    "name": "NỀN TẢNG 12 MÔN VẬT LÝ 2026 HOCMAI",
    "folderId": "1rvyHSojdbe__C26Jj4xB5toinNJRZTEc",
    "extraFolderIds": [
      "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOPUNI12-2K9"
  },
  "COURSE-ITEM-23": {
    "name": "NỀN TẢNG 12 MÔN HÓA HỌC 2026 HOCMAI",
    "folderId": "1IgDvAyUK1UN6W5jqXWgPVML1cUS_vA0N",
    "extraFolderIds": [
      "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOPUNI12-2K9"
  },
  "COURSE-ITEM-24": {
    "name": "NỀN TẢNG 12 MÔN SINH HỌC 2026 HOCMAI",
    "folderId": "1OOZzym1p9C-MrlY43ugcWxoMu2ej1sOi",
    "extraFolderIds": [
      "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOPUNI12-2K9"
  },
  "COURSE-ITEM-25": {
    "name": "TOÁN 11 2027 THẦY ĐỖ VĂN ĐỨC TENSCHOOL 2K10",
    "folderId": "1LkFNHipHxp2R3aUVVoC4uGMFxGsBXh1u",
    "extraFolderIds": [
      "1CbMUKPhYMX12UmVAfsQAkpe8KnciWSlP"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-TOAN11-2K10"
  },
  "COURSE-ITEM-26": {
    "name": "[S1+] Thầy Quân - Định hướng ôn thi TN THPT, ĐGNL, ĐGTD môn Toán cho học sinh lớp 11 - 2027 Tuyensinh247",
    "folderId": "1a1MHroAuK48kOyp_jhfqHc_yJc8pcFdU",
    "extraFolderIds": [
      "1CbMUKPhYMX12UmVAfsQAkpe8KnciWSlP"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-TOAN11-2K10"
  },
  "COURSE-ITEM-27": {
    "name": "LÝ 11 2027 THẦY VŨ HOÀNG QUÂN 2K10",
    "folderId": "1fYdD_xs_0PF63h0KBo384V0iqQ9cCs00",
    "extraFolderIds": [
      "134iDRuiFnuSlRFGC07o0qI8YC-1gMrIL"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-LY11-2K10"
  },
  "COURSE-ITEM-28": {
    "name": "Thầy Long - Cơ bản & Nâng cao Vật Lí 11 - 2027 Tuyensinh247",
    "folderId": "1pMs32OQ3J9N7R9MJ-cT9fI_CNwu2crzC",
    "extraFolderIds": [
      "134iDRuiFnuSlRFGC07o0qI8YC-1gMrIL"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-LY11-2K10"
  },
  "COURSE-ITEM-29": {
    "name": "[S+] Đề thi học kì Vật Lí 11 (Có lời giải chi tiết) - 2027 Tuyensinh247",
    "folderId": "1Xqa29h4pGAHp4RNs_i-YpRT_NkEuYzyO",
    "extraFolderIds": [
      "134iDRuiFnuSlRFGC07o0qI8YC-1gMrIL"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-LY11-2K10"
  },
  "COURSE-ITEM-30": {
    "name": "HOÁ 11 2027 LỚP TƯƠNG TÁC CÔ DƯƠNG, CÔ HUỆ HOCMAI 2K10",
    "folderId": "1IMhlEE-CyVyEd9nAn9bgkJMJpih1GZR3",
    "extraFolderIds": [
      "1CL2S35nzQS7qkXKck9c_efHX-aS87v-a"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-HOA11-2K10"
  },
  "COURSE-ITEM-31": {
    "name": "Thầy Tùng - Hóa 11 - Cơ bản và nâng cao - 2027 Tuyensinh247",
    "folderId": "1yqY8yEuScOXifRPqjuTvAC8yfvPa1XTP",
    "extraFolderIds": [
      "1CL2S35nzQS7qkXKck9c_efHX-aS87v-a"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-HOA11-2K10"
  },
  "COURSE-ITEM-32": {
    "name": "[S1] Thầy Phương, Cô Dung - Tin 11 - Tin học ứng dụng - 2027 Tuyensinh247",
    "folderId": "1dddCKyGFIG3o6NQokc8wMgS8fXArvvrt",
    "extraFolderIds": [
      "1aIVpZ5G5VFo1f6hahC-7HPIn4_cKLtdq"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-TIN11-2K10"
  },
  "COURSE-ITEM-33": {
    "name": "[S1] Thầy Phương, cô Dung - Tin 11 - Khoa học máy tính - 2027 Tuyensinh247",
    "folderId": "1niGfuKDA1xbAGI2lQpfDxic4s2H8fFip",
    "extraFolderIds": [
      "1aIVpZ5G5VFo1f6hahC-7HPIn4_cKLtdq"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-TIN11-2K10"
  },
  "COURSE-ITEM-34": {
    "name": "TIN HỌC VĂN PHÒNG",
    "folderId": "1JWPce0xhjx_dAe5O0pdz_Hma4H8BH3mm",
    "extraFolderIds": [
      "1aIVpZ5G5VFo1f6hahC-7HPIn4_cKLtdq"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-TIN11-2K10"
  },
  "COURSE-ITEM-35": {
    "name": "HSA EMPIRE 2K9 LUYỆN THI ĐGNL HÀ NỘI 2027 - Khoá XPS",
    "folderId": "1oRf9iIynqglvPJhq0Jyf3ILL2lUVKEQy",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGNL-HSA",
    "parentSubjectId": "COURSE-ITEM-35"
  },
  "COURSE-ITEM-36": {
    "name": "HSA MAPSTUDY 2K9 LUYỆN THI ĐGNL HÀ NỘI 2027 - XPS 2K9 HSA 2027",
    "folderId": "1kNFMqYTAjNJNW3wl654OGvBdPzmgI_4R",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGNL-HSA",
    "parentSubjectId": "COURSE-ITEM-36"
  },
  "COURSE-ITEM-37": {
    "name": "HSA HOCMAI 2K9 LUYỆN THI ĐGNL HÀ NỘI 2027 - Giải pháp toàn diện HSA, Phòng luyện 2027",
    "folderId": "1OSx2MVNua6QDZhJpV4XXyOhdgdYU4hjY",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGNL-HSA",
    "parentSubjectId": "COURSE-ITEM-37"
  },
  "COURSE-ITEM-38": {
    "name": "HSA 2K9 HSA EDU 2027 - Khoá Tinh hoa HSA TH01",
    "folderId": "1iHYQQznkt6nt0IvvANe_tMzHUQ5pX9y-",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGNL-HSA",
    "parentSubjectId": "COURSE-ITEM-38"
  },
  "COURSE-ITEM-39": {
    "name": "TOPUNI NỀN TẢNG HOCMAI CÁC MÔN",
    "folderId": "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGNL-HSA",
    "parentSubjectId": "COURSE-ITEM-39"
  },
  "COURSE-ITEM-40": {
    "name": "TSA - LUYỆN THI ĐÁNH GIÁ TƯ DUY ĐH BÁCH KHOA HN EMPIRE 2K9 2027",
    "folderId": "1RPRK-NLUAudeC-65FF_nXbaOKG2aP_CJ",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGTD-TSA",
    "parentSubjectId": "COURSE-ITEM-40"
  },
  "COURSE-ITEM-41": {
    "name": "TSA BMC 2K9 LUYỆN THI ĐÁNH GIÁ TƯ DUY ĐHBK HÀ NỘI 2027 - XPS 2K9 TSA 2027",
    "folderId": "1H7u21HeGVXEajKcPM6jr1IHPtNYBIudN",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGTD-TSA",
    "parentSubjectId": "COURSE-ITEM-41"
  },
  "COURSE-ITEM-42": {
    "name": "TSA HOCMAI 2K9 LUYỆN THI ĐÁNH GIÁ TƯ DUY ĐHBK HÀ NỘI 2027 - Giải pháp toàn diện TSA, Phòng luyện 2027",
    "folderId": "1OURnZBMt6QGB4AXIaXu23QGQPrqb_5F3",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGTD-TSA",
    "parentSubjectId": "COURSE-ITEM-42"
  },
  "COURSE-ITEM-43": {
    "name": "TSA TUYENSINH247 2027 FULL LỘ TRÌNH SUN",
    "folderId": "1i9cK48wmHQFTPrLjnFheoHZ2Nto3tV2d",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGTD-TSA",
    "parentSubjectId": "COURSE-ITEM-43"
  },
  "COURSE-ITEM-44": {
    "name": "TSA BỔ TRỢ TSA - HSA - VACT TDMU 2027",
    "folderId": "10n24IGM9Xylx3TvSJycc9X1ax5BVx-KX",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGTD-TSA",
    "parentSubjectId": "COURSE-ITEM-44"
  },
  "COURSE-ITEM-45": {
    "name": "V-ACT 2K9 EMPIRE TEAM LUYỆN THI ĐGNL TP.HCM 2027 - XPS 2K9 V-ACT 2027",
    "folderId": "1bz7JkVDWOOk5bKKrRFwyZvwUH2Mb9zj2",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGNL-VACT",
    "parentSubjectId": "COURSE-ITEM-45"
  },
  "COURSE-ITEM-46": {
    "name": "V-ACT MAPSTUDY 2K9 LUYỆN THI ĐÁNH GIÁ NĂNG LỰC TP.HCM 2027 - XPS 2K9 V-ACT 2027",
    "folderId": "12c6aQKTlU3hiJcQD2ThFKbgWIkCzpqv6",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGNL-VACT",
    "parentSubjectId": "COURSE-ITEM-46"
  },
  "COURSE-ITEM-47": {
    "name": "V-ACT HOCMAI 2K9 LUYỆN THI ĐGNL TP.HCM 2027 - Giải pháp toàn diện V-ACT, Phòng luyện",
    "folderId": "1UQFg7cF1zuru0VMWqk4bn8XYd7gQnfIM",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-DGNL-VACT",
    "parentSubjectId": "COURSE-ITEM-47"
  },
  "COURSE-ITEM-48": {
    "name": "BCA - LUYỆN THI ĐÁNH GIÁ NĂNG LỰC BỘ CÔNG AN",
    "folderId": "1AhTkg3k1908Md2VmTeIWsrg2dZSJeLAK",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-BCA-QDA-VSAT",
    "parentSubjectId": "COURSE-ITEM-48"
  },
  "COURSE-ITEM-49": {
    "name": "QDA - LUYỆN THI ĐÁNH GIÁ NĂNG LỰC EMPIRE (QUÂN ĐỘI)",
    "folderId": "1jNymOlAbD1sdzjKk6ijFzW6ZkB-IgvhI",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-BCA-QDA-VSAT",
    "parentSubjectId": "COURSE-ITEM-49"
  },
  "COURSE-ITEM-50": {
    "name": "VSAT - LUYỆN THI ĐÁNH GIÁ NĂNG LỰC EMPIRE",
    "folderId": "1KhQ_bJA5IEjeWjS5fjrn8ZlA7u1p-xbc",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-BCA-QDA-VSAT",
    "parentSubjectId": "COURSE-ITEM-50"
  },
  "FULL-COMBO-399K": {
    "name": "FULL TẤT CẢ KHÓA HỌC 2K9 - 2K10 - ĐGNL (HSA, TSA, V-ACT, BCA, QDA, VSAT)",
    "folderId": "1_1RwRFjIYJO0BmmJEEqVV-4-GNOkLcNQ",
    "extraFolderIds": [
      "13CEmorojtCBFPxlqS3C3PSEhLKbsDMnC"
    ],
    "price": 399000,
    "tier": "full_399k",
    "parentCourseId": "ALL-COURSES-399K",
    "parentSubjectId": "ALL-COURSES-399K"
  },
  "HSA-01": {
    "name": "COMBO LUYỆN THI ĐGNL HSA — ĐHQG HÀ NỘI 2027 (EMPIRE · MAPSTUDY · HOCMAI · HSA EDU · TOPUNI)",
    "folderId": "1CvbLsIY32pyWJw-dxDRn-sNOeKLQvQD3",
    "extraFolderIds": [
      "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "COURSE-DGNL-HSA",
    "parentSubjectId": "ITEM-HSA-EMPIRE"
  },
  "TSA-01": {
    "name": "COMBO LUYỆN THI ĐGTD TSA — ĐH BÁCH KHOA HÀ NỘI 2027 (EMPIRE · BMC · HOCMAI · TUYENSINH247 · TDMU)",
    "folderId": "1RhHC9PuPYfdIqrqhjsy-hN5XJvsjVRTv",
    "extraFolderIds": [],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "COURSE-DGTD-TSA",
    "parentSubjectId": "ITEM-TSA-EMPIRE"
  },
  "VACT-01": {
    "name": "COMBO LUYỆN THI ĐGNL V-ACT — ĐHQG TP.HCM 2027 (EMPIRE TEAM · MAPSTUDY · HOCMAI)",
    "folderId": "1VRgzIGt3u8c7mC9dMLLXd6QjsBInraXm",
    "extraFolderIds": [
      "1bz7JkVDWOOk5bKKrRFwyZvwUH2Mb9zj2",
      "12c6aQKTlU3hiJcQD2ThFKbgWIkCzpqv6",
      "1UQFg7cF1zuru0VMWqk4bn8XYd7gQnfIM"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "COURSE-DGNL-VACT",
    "parentSubjectId": "ITEM-VACT-EMPIRE"
  },
  "MAC-01": {
    "name": "TOPUNI NỀN TẢNG 12 HOCMAI — TRỌN BỘ 7 KHÓA CÁC MÔN (TOÁN · VĂN · ANH · LÝ · HÓA · SINH)",
    "folderId": "1nd2gPR_MAkYl2e3ffZ7oSDpUs42iSrFJ",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOPUNI12-2K9"
  },
  "KT-01": {
    "name": "MÔN TOÁN 12 (2K9) — TRỌN BỘ 7 KHÓA THẦY ĐỖ VĂN ĐỨC, MAPSTUDY, NGUYỄN PHAN TIẾN, ANH SHIPPER, HOCMAI",
    "folderId": "1Q_ToxSfCoPcDDooe8WUx0h1nJS1gf06w",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOAN12-2K9"
  },
  "TCC-01": {
    "name": "MÔN TOÁN 12 (2K9) — TRỌN BỘ 7 KHÓA THẦY ĐỖ VĂN ĐỨC, MAPSTUDY, NGUYỄN PHAN TIẾN, ANH SHIPPER, HOCMAI",
    "folderId": "1Q_ToxSfCoPcDDooe8WUx0h1nJS1gf06w",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-TOAN12-2K9"
  },
  "LAW-01": {
    "name": "COMBO LUYỆN THI ĐGNL BỘ CÔNG AN (BCA) · QUÂN ĐỘI (QDA) · VSAT EMPIRE 2027",
    "folderId": "1VRgzIGt3u8c7mC9dMLLXd6QjsBInraXm",
    "extraFolderIds": [
      "1AhTkg3k1908Md2VmTeIWsrg2dZSJeLAK",
      "1jNymOlAbD1sdzjKk6ijFzW6ZkB-IgvhI",
      "1KhQ_bJA5IEjeWjS5fjrn8ZlA7u1p-xbc"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "COURSE-BCA-QDA-VSAT",
    "parentSubjectId": "ITEM-BCA-CONGAN"
  },
  "RES-01": {
    "name": "MÔN TIN HỌC 11 (2K10) — TRỌN BỘ TIN HỌC ỨNG DỤNG · KHOA HỌC MÁY TÍNH · TIN VĂN PHÒNG",
    "folderId": "1aIVpZ5G5VFo1f6hahC-7HPIn4_cKLtdq",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K10-LOP11",
    "parentSubjectId": "COURSE-SUBJ-TIN11-2K10"
  },
  "ENG-01": {
    "name": "MÔN TIẾNG ANH 12 (2K9) — CÔ MAI PHƯƠNG TRỌN BỘ LỘ TRÌNH PRO3M · PRO3MPLUS · VIP90 2027",
    "folderId": "1WlZvKRBm4CYRH7yohELZf0G1vcvSOwqe",
    "extraFolderIds": [
      "1W80wIVEKFn8KMxTzTkfWf-IktCwAtjfL"
    ],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "COURSE-K9-LOP12",
    "parentSubjectId": "COURSE-SUBJ-ANH12-2K9"
  },
  "DVFULL399": {
    "name": "Full Tất Cả Khóa Học & Luyện Đề THPTQG · HSA · TSA · V-ACT",
    "folderId": "1xEi1TWFZKLTBBp4tJVXoOv9XB9qNUo_a",
    "extraFolderIds": [
      "1ZlYt4iot-K6d0fZTb7hGwwnRgUV6Pdwh"
    ],
    "price": 399000,
    "tier": "full_399k",
    "parentCourseId": "ALL-COURSES-399K",
    "parentSubjectId": "ALL-COURSES-399K",
    "aliasSku": "ALL-COURSES-399K",
    "childCourseIds": [
      "C199-HSA",
      "C199-KHTN1",
      "C199-KHTN2",
      "C199-KHXH1",
      "C199-KHXH2",
      "C199-TSA",
      "C199-VACT",
      "DV199HSA",
      "DV199KHTN1",
      "DV199KHTN2",
      "DV199KHXH1",
      "DV199KHXH2",
      "DV199TSA",
      "DV199VACT",
      "DV69ANHLIEU",
      "DV69ANHMP",
      "DV69ANHNT",
      "DV69DIATAI",
      "DV69DIATUNG",
      "DV69HOANGOC",
      "DV69HOATRONG",
      "DV69HSAEDU",
      "DV69HSAEMP",
      "DV69HSAHM",
      "DV69HSAMAP",
      "DV69LYBIEN",
      "DV69LYTIEN",
      "DV69LYUNG",
      "DV69SINHDUONG",
      "DV69SINHNGHE",
      "DV69SUHUONG",
      "DV69SUSEN",
      "DV69TOANDUC",
      "DV69TOANMAP",
      "DV69TOANNT",
      "DV69TOANSHIP",
      "DV69TOANTIEN",
      "DV69TSABMC",
      "DV69TSAHM",
      "DV69VACTEMP",
      "DV69VACTHM",
      "DV69VACTMAP",
      "DV69VANNT",
      "DV69VANSM",
      "DVFULL399",
      "K69-ANH-LIEU",
      "K69-ANH-MP",
      "K69-ANH-NT",
      "K69-DIA-TAI",
      "K69-DIA-TUNG",
      "K69-HOA-NGOC",
      "K69-HOA-TRONG",
      "K69-HSA-EDU",
      "K69-HSA-EMPIRE",
      "K69-HSA-HOCMAI",
      "K69-HSA-MAP",
      "K69-LY-BIEN",
      "K69-LY-TIEN",
      "K69-LY-UNG",
      "K69-SINH-DUONG",
      "K69-SINH-NGHE",
      "K69-SU-HUONG",
      "K69-SU-SEN",
      "K69-TOAN-DUC",
      "K69-TOAN-MAP",
      "K69-TOAN-NT",
      "K69-TOAN-SHIPPER",
      "K69-TOAN-TIEN",
      "K69-TSA-BMC",
      "K69-TSA-HOCMAI",
      "K69-VACT-EMPIRE",
      "K69-VACT-HOCMAI",
      "K69-VACT-MAP",
      "K69-VAN-NT",
      "K69-VAN-SM"
    ]
  },
  "C199-KHTN1": {
    "name": "Combo Khối KHTN 1 — Toán, Vật Lý, Sinh Học",
    "folderId": "1wH_RQNefQrFk0dTnVQroFsLCzTFZi4J7",
    "extraFolderIds": [
      "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
      "1UxEYANVp1iw9Us0mSNJR8w9_VFhsx3MP",
      "1m__F2exCz50iNJXhf0JR4TramO29K244"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-KHTN1",
    "parentSubjectId": "C199-KHTN1",
    "aliasSku": "DV199KHTN1",
    "childCourseIds": [
      "DV199KHTN1",
      "DV69LYBIEN",
      "DV69SINHNGHE",
      "DV69TOANDUC",
      "K69-LY-BIEN",
      "K69-SINH-NGHE",
      "K69-TOAN-DUC"
    ]
  },
  "DV199KHTN1": {
    "name": "Combo Khối KHTN 1 — Toán, Vật Lý, Sinh Học",
    "folderId": "1wH_RQNefQrFk0dTnVQroFsLCzTFZi4J7",
    "extraFolderIds": [
      "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
      "1UxEYANVp1iw9Us0mSNJR8w9_VFhsx3MP",
      "1m__F2exCz50iNJXhf0JR4TramO29K244"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-KHTN1",
    "parentSubjectId": "C199-KHTN1",
    "aliasSku": "C199-KHTN1",
    "childCourseIds": [
      "DV199KHTN1",
      "DV69LYBIEN",
      "DV69SINHNGHE",
      "DV69TOANDUC",
      "K69-LY-BIEN",
      "K69-SINH-NGHE",
      "K69-TOAN-DUC"
    ]
  },
  "C199-KHTN2": {
    "name": "Combo Khối KHTN 2 — Toán, Vật Lý, Tiếng Anh",
    "folderId": "13E4qvYJg_AnJsmqDRceRvxqT7MdPPCe9",
    "extraFolderIds": [
      "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
      "1Mz6IblP1vwlLKj9XKBAq4BFnKJBcwqSP",
      "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-KHTN2",
    "parentSubjectId": "C199-KHTN2",
    "aliasSku": "DV199KHTN2",
    "childCourseIds": [
      "DV199KHTN2",
      "DV69ANHMP",
      "DV69LYTIEN",
      "DV69TOANDUC",
      "K69-ANH-MP",
      "K69-LY-TIEN",
      "K69-TOAN-DUC"
    ]
  },
  "DV199KHTN2": {
    "name": "Combo Khối KHTN 2 — Toán, Vật Lý, Tiếng Anh",
    "folderId": "13E4qvYJg_AnJsmqDRceRvxqT7MdPPCe9",
    "extraFolderIds": [
      "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
      "1Mz6IblP1vwlLKj9XKBAq4BFnKJBcwqSP",
      "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-KHTN2",
    "parentSubjectId": "C199-KHTN2",
    "aliasSku": "C199-KHTN2",
    "childCourseIds": [
      "DV199KHTN2",
      "DV69ANHMP",
      "DV69LYTIEN",
      "DV69TOANDUC",
      "K69-ANH-MP",
      "K69-LY-TIEN",
      "K69-TOAN-DUC"
    ]
  },
  "C199-KHXH1": {
    "name": "Combo Khối KHXH 1 — Ngữ Văn, Lịch Sử, Địa Lý",
    "folderId": "1POi_V92dNB9IjyVa15Q7TTe5EgtNf85k",
    "extraFolderIds": [
      "1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
      "1klZMAdkSnSXXSb72fTiKOZnL11EPYswu",
      "16WO3g17nelhGfCzNNaptvgKp0iYzAlvm"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-KHXH1",
    "parentSubjectId": "C199-KHXH1",
    "aliasSku": "DV199KHXH1",
    "childCourseIds": [
      "DV199KHXH1",
      "DV69DIATUNG",
      "DV69SUHUONG",
      "DV69VANSM",
      "K69-DIA-TUNG",
      "K69-SU-HUONG",
      "K69-VAN-SM"
    ]
  },
  "DV199KHXH1": {
    "name": "Combo Khối KHXH 1 — Ngữ Văn, Lịch Sử, Địa Lý",
    "folderId": "1POi_V92dNB9IjyVa15Q7TTe5EgtNf85k",
    "extraFolderIds": [
      "1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
      "1klZMAdkSnSXXSb72fTiKOZnL11EPYswu",
      "16WO3g17nelhGfCzNNaptvgKp0iYzAlvm"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-KHXH1",
    "parentSubjectId": "C199-KHXH1",
    "aliasSku": "C199-KHXH1",
    "childCourseIds": [
      "DV199KHXH1",
      "DV69DIATUNG",
      "DV69SUHUONG",
      "DV69VANSM",
      "K69-DIA-TUNG",
      "K69-SU-HUONG",
      "K69-VAN-SM"
    ]
  },
  "C199-KHXH2": {
    "name": "Combo Khối KHXH 2 — Toán, Ngữ Văn, Tiếng Anh",
    "folderId": "1USiYayriUVvjhV9uNUsb9KwkUBmvY9Qr",
    "extraFolderIds": [
      "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
      "1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
      "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-KHXH2",
    "parentSubjectId": "C199-KHXH2",
    "aliasSku": "DV199KHXH2",
    "childCourseIds": [
      "DV199KHXH2",
      "DV69ANHMP",
      "DV69TOANDUC",
      "DV69VANSM",
      "K69-ANH-MP",
      "K69-TOAN-DUC",
      "K69-VAN-SM"
    ]
  },
  "DV199KHXH2": {
    "name": "Combo Khối KHXH 2 — Toán, Ngữ Văn, Tiếng Anh",
    "folderId": "1USiYayriUVvjhV9uNUsb9KwkUBmvY9Qr",
    "extraFolderIds": [
      "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
      "1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
      "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-KHXH2",
    "parentSubjectId": "C199-KHXH2",
    "aliasSku": "C199-KHXH2",
    "childCourseIds": [
      "DV199KHXH2",
      "DV69ANHMP",
      "DV69TOANDUC",
      "DV69VANSM",
      "K69-ANH-MP",
      "K69-TOAN-DUC",
      "K69-VAN-SM"
    ]
  },
  "C199-HSA": {
    "name": "Combo Luyện Thi ĐGNL HSA — ĐHQG Hà Nội",
    "folderId": "1srqe9me4XOr-Bg30BSx-mQrFdcaRxgKD",
    "extraFolderIds": [
      "1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
      "11RHLlw-99okBQTqk6Dp4DxlucorjoW6p",
      "1yNPB1d_GzfvPDp6dIpGQtBKp1-L6HkrN",
      "1n8MDD0giM4kVxjU7bV75vqptkKzb_zjg"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-HSA",
    "parentSubjectId": "C199-HSA",
    "aliasSku": "DV199HSA",
    "childCourseIds": [
      "DV199HSA",
      "DV69HSAEDU",
      "DV69HSAEMP",
      "DV69HSAHM",
      "DV69HSAMAP",
      "K69-HSA-EDU",
      "K69-HSA-EMPIRE",
      "K69-HSA-HOCMAI",
      "K69-HSA-MAP"
    ]
  },
  "DV199HSA": {
    "name": "Combo Luyện Thi ĐGNL HSA — ĐHQG Hà Nội",
    "folderId": "1srqe9me4XOr-Bg30BSx-mQrFdcaRxgKD",
    "extraFolderIds": [
      "1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
      "11RHLlw-99okBQTqk6Dp4DxlucorjoW6p",
      "1yNPB1d_GzfvPDp6dIpGQtBKp1-L6HkrN",
      "1n8MDD0giM4kVxjU7bV75vqptkKzb_zjg"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-HSA",
    "parentSubjectId": "C199-HSA",
    "aliasSku": "C199-HSA",
    "childCourseIds": [
      "DV199HSA",
      "DV69HSAEDU",
      "DV69HSAEMP",
      "DV69HSAHM",
      "DV69HSAMAP",
      "K69-HSA-EDU",
      "K69-HSA-EMPIRE",
      "K69-HSA-HOCMAI",
      "K69-HSA-MAP"
    ]
  },
  "C199-TSA": {
    "name": "Combo Luyện Thi ĐGTD TSA — ĐH Bách Khoa HN",
    "folderId": "17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "extraFolderIds": [
      "1Z71HzRYKoQSv5i-qEWq1iP_icICaB3Lu"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-TSA",
    "parentSubjectId": "C199-TSA",
    "aliasSku": "DV199TSA",
    "childCourseIds": [
      "DV199TSA",
      "DV69TSABMC",
      "DV69TSAHM",
      "K69-TSA-BMC",
      "K69-TSA-HOCMAI"
    ]
  },
  "DV199TSA": {
    "name": "Combo Luyện Thi ĐGTD TSA — ĐH Bách Khoa HN",
    "folderId": "17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "extraFolderIds": [
      "1Z71HzRYKoQSv5i-qEWq1iP_icICaB3Lu"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-TSA",
    "parentSubjectId": "C199-TSA",
    "aliasSku": "C199-TSA",
    "childCourseIds": [
      "DV199TSA",
      "DV69TSABMC",
      "DV69TSAHM",
      "K69-TSA-BMC",
      "K69-TSA-HOCMAI"
    ]
  },
  "C199-VACT": {
    "name": "Combo Luyện Thi ĐGNL V-ACT — ĐHQG TP.HCM",
    "folderId": "1bPhV9fqeesm4SISXeIjL9ZgVWwnHxW6o",
    "extraFolderIds": [
      "1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
      "1ic4g3roCpg7_gkj5JNz9Gre52x_BhyW6",
      "1dqiwh_ADEBetnPMC0S-YH8M6SLysaEQB"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-VACT",
    "parentSubjectId": "C199-VACT",
    "aliasSku": "DV199VACT",
    "childCourseIds": [
      "DV199VACT",
      "DV69VACTEMP",
      "DV69VACTHM",
      "DV69VACTMAP",
      "K69-VACT-EMPIRE",
      "K69-VACT-HOCMAI",
      "K69-VACT-MAP"
    ]
  },
  "DV199VACT": {
    "name": "Combo Luyện Thi ĐGNL V-ACT — ĐHQG TP.HCM",
    "folderId": "1bPhV9fqeesm4SISXeIjL9ZgVWwnHxW6o",
    "extraFolderIds": [
      "1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
      "1ic4g3roCpg7_gkj5JNz9Gre52x_BhyW6",
      "1dqiwh_ADEBetnPMC0S-YH8M6SLysaEQB"
    ],
    "price": 199000,
    "tier": "course_199k",
    "parentCourseId": "C199-VACT",
    "parentSubjectId": "C199-VACT",
    "aliasSku": "C199-VACT",
    "childCourseIds": [
      "DV199VACT",
      "DV69VACTEMP",
      "DV69VACTHM",
      "DV69VACTMAP",
      "K69-VACT-EMPIRE",
      "K69-VACT-HOCMAI",
      "K69-VACT-MAP"
    ]
  },
  "K69-TOAN-DUC": {
    "name": "Toán Thầy Đỗ Văn Đức (TenSchool 2K9)",
    "folderId": "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TOAN-DUC",
    "aliasSku": "DV69TOANDUC",
    "childCourseIds": [
      "DV69TOANDUC"
    ]
  },
  "DV69TOANDUC": {
    "name": "Toán Thầy Đỗ Văn Đức (TenSchool 2K9)",
    "folderId": "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TOAN-DUC",
    "aliasSku": "K69-TOAN-DUC",
    "childCourseIds": [
      "DV69TOANDUC"
    ]
  },
  "K69-TOAN-TIEN": {
    "name": "Toán Thầy Nguyễn Phan Tiến 2K9",
    "folderId": "1b73Z89zxCGINyuOVm4pImxwkj2UTidC1",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TOAN-TIEN",
    "aliasSku": "DV69TOANTIEN",
    "childCourseIds": [
      "DV69TOANTIEN"
    ]
  },
  "DV69TOANTIEN": {
    "name": "Toán Thầy Nguyễn Phan Tiến 2K9",
    "folderId": "1b73Z89zxCGINyuOVm4pImxwkj2UTidC1",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TOAN-TIEN",
    "aliasSku": "K69-TOAN-TIEN",
    "childCourseIds": [
      "DV69TOANTIEN"
    ]
  },
  "K69-TOAN-SHIPPER": {
    "name": "Toán Anh Shiper 2K9",
    "folderId": "1npBDPOm0un8fpiwhXqnTElSyJCxHEq1n",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TOAN-SHIPPER",
    "aliasSku": "DV69TOANSHIP",
    "childCourseIds": [
      "DV69TOANSHIP"
    ]
  },
  "DV69TOANSHIP": {
    "name": "Toán Anh Shiper 2K9",
    "folderId": "1npBDPOm0un8fpiwhXqnTElSyJCxHEq1n",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TOAN-SHIPPER",
    "aliasSku": "K69-TOAN-SHIPPER",
    "childCourseIds": [
      "DV69TOANSHIP"
    ]
  },
  "K69-TOAN-MAP": {
    "name": "Toán — Tổ Toán Học MapStudy 2K9",
    "folderId": "1Lvx2x6Gz66gNzgHWOn4DjF6m0a8MhuPA",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TOAN-MAP",
    "aliasSku": "DV69TOANMAP",
    "childCourseIds": [
      "DV69TOANMAP"
    ]
  },
  "DV69TOANMAP": {
    "name": "Toán — Tổ Toán Học MapStudy 2K9",
    "folderId": "1Lvx2x6Gz66gNzgHWOn4DjF6m0a8MhuPA",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TOAN-MAP",
    "aliasSku": "K69-TOAN-MAP",
    "childCourseIds": [
      "DV69TOANMAP"
    ]
  },
  "K69-TOAN-NT": {
    "name": "Nền Tảng Toán Thầy Lưu Huy Thưởng",
    "folderId": "1kme7eKb-PLV_suK3UVLJYEQKMB5BuP6A",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TOAN-NT",
    "aliasSku": "DV69TOANNT",
    "childCourseIds": [
      "DV69TOANNT"
    ]
  },
  "DV69TOANNT": {
    "name": "Nền Tảng Toán Thầy Lưu Huy Thưởng",
    "folderId": "1kme7eKb-PLV_suK3UVLJYEQKMB5BuP6A",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TOAN-NT",
    "aliasSku": "K69-TOAN-NT",
    "childCourseIds": [
      "DV69TOANNT"
    ]
  },
  "K69-LY-BIEN": {
    "name": "Vật Lý Thầy Chu Văn Biên 2K9",
    "folderId": "1UxEYANVp1iw9Us0mSNJR8w9_VFhsx3MP",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-LY-BIEN",
    "aliasSku": "DV69LYBIEN",
    "childCourseIds": [
      "DV69LYBIEN"
    ]
  },
  "DV69LYBIEN": {
    "name": "Vật Lý Thầy Chu Văn Biên 2K9",
    "folderId": "1UxEYANVp1iw9Us0mSNJR8w9_VFhsx3MP",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-LY-BIEN",
    "aliasSku": "K69-LY-BIEN",
    "childCourseIds": [
      "DV69LYBIEN"
    ]
  },
  "K69-LY-TIEN": {
    "name": "Vật Lý Thầy Thắng · Thầy Tiến IPClass 2K9",
    "folderId": "1Mz6IblP1vwlLKj9XKBAq4BFnKJBcwqSP",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-LY-TIEN",
    "aliasSku": "DV69LYTIEN",
    "childCourseIds": [
      "DV69LYTIEN"
    ]
  },
  "DV69LYTIEN": {
    "name": "Vật Lý Thầy Thắng · Thầy Tiến IPClass 2K9",
    "folderId": "1Mz6IblP1vwlLKj9XKBAq4BFnKJBcwqSP",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-LY-TIEN",
    "aliasSku": "K69-LY-TIEN",
    "childCourseIds": [
      "DV69LYTIEN"
    ]
  },
  "K69-LY-UNG": {
    "name": "Vật Lý Thầy Lê Tùng Ưng (TenS 2K9)",
    "folderId": "11QpRWPh7KFv6z3ehH9PyF2rSZBJkvjIU",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-LY-UNG",
    "aliasSku": "DV69LYUNG",
    "childCourseIds": [
      "DV69LYUNG"
    ]
  },
  "DV69LYUNG": {
    "name": "Vật Lý Thầy Lê Tùng Ưng (TenS 2K9)",
    "folderId": "11QpRWPh7KFv6z3ehH9PyF2rSZBJkvjIU",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-LY-UNG",
    "aliasSku": "K69-LY-UNG",
    "childCourseIds": [
      "DV69LYUNG"
    ]
  },
  "K69-HOA-TRONG": {
    "name": "Hóa Học Thầy Phạm Văn Trọng 2K9",
    "folderId": "1GG-0AuynJUnQZZKXcrlQpRuTFsye6aQk",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HOA-TRONG",
    "aliasSku": "DV69HOATRONG",
    "childCourseIds": [
      "DV69HOATRONG"
    ]
  },
  "DV69HOATRONG": {
    "name": "Hóa Học Thầy Phạm Văn Trọng 2K9",
    "folderId": "1GG-0AuynJUnQZZKXcrlQpRuTFsye6aQk",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HOA-TRONG",
    "aliasSku": "K69-HOA-TRONG",
    "childCourseIds": [
      "DV69HOATRONG"
    ]
  },
  "K69-HOA-NGOC": {
    "name": "Nền Tảng Hóa Thầy Vũ Khắc Ngọc & Cô Tống Thị Son",
    "folderId": "1vMyBdrXbe_YdZwMOgw9OfTZMrY-9vHXe",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HOA-NGOC",
    "aliasSku": "DV69HOANGOC",
    "childCourseIds": [
      "DV69HOANGOC"
    ]
  },
  "DV69HOANGOC": {
    "name": "Nền Tảng Hóa Thầy Vũ Khắc Ngọc & Cô Tống Thị Son",
    "folderId": "1vMyBdrXbe_YdZwMOgw9OfTZMrY-9vHXe",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HOA-NGOC",
    "aliasSku": "K69-HOA-NGOC",
    "childCourseIds": [
      "DV69HOANGOC"
    ]
  },
  "K69-VAN-SM": {
    "name": "Học Văn Cô Sương Mai 2K9",
    "folderId": "1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-VAN-SM",
    "aliasSku": "DV69VANSM",
    "childCourseIds": [
      "DV69VANSM"
    ]
  },
  "DV69VANSM": {
    "name": "Học Văn Cô Sương Mai 2K9",
    "folderId": "1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-VAN-SM",
    "aliasSku": "K69-VAN-SM",
    "childCourseIds": [
      "DV69VANSM"
    ]
  },
  "K69-VAN-NT": {
    "name": "Nền Tảng 12 Môn Ngữ Văn (HocMai)",
    "folderId": "1D9xa1GYZZEDVhxfvQq-i1xlWim66zikF",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-VAN-NT",
    "aliasSku": "DV69VANNT",
    "childCourseIds": [
      "DV69VANNT"
    ]
  },
  "DV69VANNT": {
    "name": "Nền Tảng 12 Môn Ngữ Văn (HocMai)",
    "folderId": "1D9xa1GYZZEDVhxfvQq-i1xlWim66zikF",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-VAN-NT",
    "aliasSku": "K69-VAN-NT",
    "childCourseIds": [
      "DV69VANNT"
    ]
  },
  "K69-ANH-MP": {
    "name": "Tiếng Anh Cô Vũ Mai Phương 2K9",
    "folderId": "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-ANH-MP",
    "aliasSku": "DV69ANHMP",
    "childCourseIds": [
      "DV69ANHMP"
    ]
  },
  "DV69ANHMP": {
    "name": "Tiếng Anh Cô Vũ Mai Phương 2K9",
    "folderId": "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-ANH-MP",
    "aliasSku": "K69-ANH-MP",
    "childCourseIds": [
      "DV69ANHMP"
    ]
  },
  "K69-ANH-LIEU": {
    "name": "Tiếng Anh Cô Phạm Liễu 2K9",
    "folderId": "1Antqpjjo7hKQI_RqlDT3FW8kSTJGHGMw",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-ANH-LIEU",
    "aliasSku": "DV69ANHLIEU",
    "childCourseIds": [
      "DV69ANHLIEU"
    ]
  },
  "DV69ANHLIEU": {
    "name": "Tiếng Anh Cô Phạm Liễu 2K9",
    "folderId": "1Antqpjjo7hKQI_RqlDT3FW8kSTJGHGMw",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-ANH-LIEU",
    "aliasSku": "K69-ANH-LIEU",
    "childCourseIds": [
      "DV69ANHLIEU"
    ]
  },
  "K69-ANH-NT": {
    "name": "Nền Tảng 12 Môn Tiếng Anh (HocMai)",
    "folderId": "1-sSo3zBXFRoXfQHkSdIOxmH2MkAvEqKM",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-ANH-NT",
    "aliasSku": "DV69ANHNT",
    "childCourseIds": [
      "DV69ANHNT"
    ]
  },
  "DV69ANHNT": {
    "name": "Nền Tảng 12 Môn Tiếng Anh (HocMai)",
    "folderId": "1-sSo3zBXFRoXfQHkSdIOxmH2MkAvEqKM",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-ANH-NT",
    "aliasSku": "K69-ANH-NT",
    "childCourseIds": [
      "DV69ANHNT"
    ]
  },
  "K69-SINH-NGHE": {
    "name": "Sinh Học Thầy Phan Khắc Nghệ 2K9",
    "folderId": "1m__F2exCz50iNJXhf0JR4TramO29K244",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-SINH-NGHE",
    "aliasSku": "DV69SINHNGHE",
    "childCourseIds": [
      "DV69SINHNGHE"
    ]
  },
  "DV69SINHNGHE": {
    "name": "Sinh Học Thầy Phan Khắc Nghệ 2K9",
    "folderId": "1m__F2exCz50iNJXhf0JR4TramO29K244",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-SINH-NGHE",
    "aliasSku": "K69-SINH-NGHE",
    "childCourseIds": [
      "DV69SINHNGHE"
    ]
  },
  "K69-SINH-DUONG": {
    "name": "Nền Tảng Sinh Học Cô Ánh Dương",
    "folderId": "13F0pQtUG-1yix2XrSQo9TkSw8-_UAAio",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-SINH-DUONG",
    "aliasSku": "DV69SINHDUONG",
    "childCourseIds": [
      "DV69SINHDUONG"
    ]
  },
  "DV69SINHDUONG": {
    "name": "Nền Tảng Sinh Học Cô Ánh Dương",
    "folderId": "13F0pQtUG-1yix2XrSQo9TkSw8-_UAAio",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-SINH-DUONG",
    "aliasSku": "K69-SINH-DUONG",
    "childCourseIds": [
      "DV69SINHDUONG"
    ]
  },
  "K69-SU-HUONG": {
    "name": "Lịch Sử Cô Ngô Thị Lan Hương 2K9",
    "folderId": "1klZMAdkSnSXXSb72fTiKOZnL11EPYswu",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-SU-HUONG",
    "aliasSku": "DV69SUHUONG",
    "childCourseIds": [
      "DV69SUHUONG"
    ]
  },
  "DV69SUHUONG": {
    "name": "Lịch Sử Cô Ngô Thị Lan Hương 2K9",
    "folderId": "1klZMAdkSnSXXSb72fTiKOZnL11EPYswu",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-SU-HUONG",
    "aliasSku": "K69-SU-HUONG",
    "childCourseIds": [
      "DV69SUHUONG"
    ]
  },
  "K69-SU-SEN": {
    "name": "Lịch Sử Cô Nguyễn Hương Sen 2K9",
    "folderId": "1B_IXBTxhmhZtW5fzln4-uxv-QTq39p6t",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-SU-SEN",
    "aliasSku": "DV69SUSEN",
    "childCourseIds": [
      "DV69SUSEN"
    ]
  },
  "DV69SUSEN": {
    "name": "Lịch Sử Cô Nguyễn Hương Sen 2K9",
    "folderId": "1B_IXBTxhmhZtW5fzln4-uxv-QTq39p6t",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-SU-SEN",
    "aliasSku": "K69-SU-SEN",
    "childCourseIds": [
      "DV69SUSEN"
    ]
  },
  "K69-DIA-TUNG": {
    "name": "Địa Lý Thầy Đàm Thanh Tùng 2K9",
    "folderId": "16WO3g17nelhGfCzNNaptvgKp0iYzAlvm",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-DIA-TUNG",
    "aliasSku": "DV69DIATUNG",
    "childCourseIds": [
      "DV69DIATUNG"
    ]
  },
  "DV69DIATUNG": {
    "name": "Địa Lý Thầy Đàm Thanh Tùng 2K9",
    "folderId": "16WO3g17nelhGfCzNNaptvgKp0iYzAlvm",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-DIA-TUNG",
    "aliasSku": "K69-DIA-TUNG",
    "childCourseIds": [
      "DV69DIATUNG"
    ]
  },
  "K69-DIA-TAI": {
    "name": "Địa Lý Thầy Tài 2K9",
    "folderId": "1DasmiM670vDu3CekdeXCoQeQoeLvKYyq",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-DIA-TAI",
    "aliasSku": "DV69DIATAI",
    "childCourseIds": [
      "DV69DIATAI"
    ]
  },
  "DV69DIATAI": {
    "name": "Địa Lý Thầy Tài 2K9",
    "folderId": "1DasmiM670vDu3CekdeXCoQeQoeLvKYyq",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-DIA-TAI",
    "aliasSku": "K69-DIA-TAI",
    "childCourseIds": [
      "DV69DIATAI"
    ]
  },
  "K69-HSA-HOCMAI": {
    "name": "Luyện Thi ĐGNL HSA — HocMai 2K9",
    "folderId": "1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HSA-HOCMAI",
    "aliasSku": "DV69HSAHM",
    "childCourseIds": [
      "DV69HSAHM"
    ]
  },
  "DV69HSAHM": {
    "name": "Luyện Thi ĐGNL HSA — HocMai 2K9",
    "folderId": "1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HSA-HOCMAI",
    "aliasSku": "K69-HSA-HOCMAI",
    "childCourseIds": [
      "DV69HSAHM"
    ]
  },
  "K69-HSA-MAP": {
    "name": "Luyện Thi ĐGNL HSA — MapStudy 2K9",
    "folderId": "11RHLlw-99okBQTqk6Dp4DxlucorjoW6p",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HSA-MAP",
    "aliasSku": "DV69HSAMAP",
    "childCourseIds": [
      "DV69HSAMAP"
    ]
  },
  "DV69HSAMAP": {
    "name": "Luyện Thi ĐGNL HSA — MapStudy 2K9",
    "folderId": "11RHLlw-99okBQTqk6Dp4DxlucorjoW6p",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HSA-MAP",
    "aliasSku": "K69-HSA-MAP",
    "childCourseIds": [
      "DV69HSAMAP"
    ]
  },
  "K69-HSA-EMPIRE": {
    "name": "Luyện Thi ĐGNL HSA — Empire Team 2K9",
    "folderId": "1yNPB1d_GzfvPDp6dIpGQtBKp1-L6HkrN",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HSA-EMPIRE",
    "aliasSku": "DV69HSAEMP",
    "childCourseIds": [
      "DV69HSAEMP"
    ]
  },
  "DV69HSAEMP": {
    "name": "Luyện Thi ĐGNL HSA — Empire Team 2K9",
    "folderId": "1yNPB1d_GzfvPDp6dIpGQtBKp1-L6HkrN",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HSA-EMPIRE",
    "aliasSku": "K69-HSA-EMPIRE",
    "childCourseIds": [
      "DV69HSAEMP"
    ]
  },
  "K69-HSA-EDU": {
    "name": "Luyện Thi ĐGNL HSA — HSA Edu 2K9",
    "folderId": "1n8MDD0giM4kVxjU7bV75vqptkKzb_zjg",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HSA-EDU",
    "aliasSku": "DV69HSAEDU",
    "childCourseIds": [
      "DV69HSAEDU"
    ]
  },
  "DV69HSAEDU": {
    "name": "Luyện Thi ĐGNL HSA — HSA Edu 2K9",
    "folderId": "1n8MDD0giM4kVxjU7bV75vqptkKzb_zjg",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-HSA-EDU",
    "aliasSku": "K69-HSA-EDU",
    "childCourseIds": [
      "DV69HSAEDU"
    ]
  },
  "K69-TSA-BMC": {
    "name": "Luyện Thi ĐGTD TSA Bách Khoa — BMC",
    "folderId": "17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TSA-BMC",
    "aliasSku": "DV69TSABMC",
    "childCourseIds": [
      "DV69TSABMC"
    ]
  },
  "DV69TSABMC": {
    "name": "Luyện Thi ĐGTD TSA Bách Khoa — BMC",
    "folderId": "17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TSA-BMC",
    "aliasSku": "K69-TSA-BMC",
    "childCourseIds": [
      "DV69TSABMC"
    ]
  },
  "K69-TSA-HOCMAI": {
    "name": "Luyện Thi ĐGTD TSA Bách Khoa — HocMai",
    "folderId": "1Z71HzRYKoQSv5i-qEWq1iP_icICaB3Lu",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TSA-HOCMAI",
    "aliasSku": "DV69TSAHM",
    "childCourseIds": [
      "DV69TSAHM"
    ]
  },
  "DV69TSAHM": {
    "name": "Luyện Thi ĐGTD TSA Bách Khoa — HocMai",
    "folderId": "1Z71HzRYKoQSv5i-qEWq1iP_icICaB3Lu",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-TSA-HOCMAI",
    "aliasSku": "K69-TSA-HOCMAI",
    "childCourseIds": [
      "DV69TSAHM"
    ]
  },
  "K69-VACT-HOCMAI": {
    "name": "Luyện Thi ĐGNL V-ACT — HocMai 2K9",
    "folderId": "1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-VACT-HOCMAI",
    "aliasSku": "DV69VACTHM",
    "childCourseIds": [
      "DV69VACTHM"
    ]
  },
  "DV69VACTHM": {
    "name": "Luyện Thi ĐGNL V-ACT — HocMai 2K9",
    "folderId": "1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-VACT-HOCMAI",
    "aliasSku": "K69-VACT-HOCMAI",
    "childCourseIds": [
      "DV69VACTHM"
    ]
  },
  "K69-VACT-EMPIRE": {
    "name": "Luyện Thi ĐGNL V-ACT — Empire Team 2K9",
    "folderId": "1ic4g3roCpg7_gkj5JNz9Gre52x_BhyW6",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-VACT-EMPIRE",
    "aliasSku": "DV69VACTEMP",
    "childCourseIds": [
      "DV69VACTEMP"
    ]
  },
  "DV69VACTEMP": {
    "name": "Luyện Thi ĐGNL V-ACT — Empire Team 2K9",
    "folderId": "1ic4g3roCpg7_gkj5JNz9Gre52x_BhyW6",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-VACT-EMPIRE",
    "aliasSku": "K69-VACT-EMPIRE",
    "childCourseIds": [
      "DV69VACTEMP"
    ]
  },
  "K69-VACT-MAP": {
    "name": "Luyện Thi ĐGNL V-ACT — MapStudy 2K9",
    "folderId": "1dqiwh_ADEBetnPMC0S-YH8M6SLysaEQB",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-VACT-MAP",
    "aliasSku": "DV69VACTMAP",
    "childCourseIds": [
      "DV69VACTMAP"
    ]
  },
  "DV69VACTMAP": {
    "name": "Luyện Thi ĐGNL V-ACT — MapStudy 2K9",
    "folderId": "1dqiwh_ADEBetnPMC0S-YH8M6SLysaEQB",
    "extraFolderIds": [],
    "price": 69000,
    "tier": "subject_69k",
    "parentCourseId": "",
    "parentSubjectId": "K69-VACT-MAP",
    "aliasSku": "K69-VACT-MAP",
    "childCourseIds": [
      "DV69VACTMAP"
    ]
  }
};

function expandUnlockedCourses(rawList) {
  var setMap = {};
  for (var i = 0; i < rawList.length; i++) {
    var s = String(rawList[i] || "").trim().toUpperCase();
    if (s) setMap[s] = true;
  }
  if (setMap["ALL-COURSES-399K"] || setMap["FULL-COMBO-399K"] || setMap["DVFULL399"] || setMap["__ALL_COURSES_399K__"]) {
    setMap["ALL-COURSES-399K"] = true;
    setMap["DVFULL399"] = true;
    setMap["__ALL_COURSES_399K__"] = true;
    for (var kAll in COURSE_DRIVE_MAP) {
      setMap[kAll] = true;
    }
    return Object.keys(setMap);
  }
  var currentKeys = Object.keys(setMap);
  for (var j = 0; j < currentKeys.length; j++) {
    var key = currentKeys[j];
    var directMeta = COURSE_DRIVE_MAP[key];
    if (directMeta) {
      if (directMeta.aliasSku) setMap[String(directMeta.aliasSku).toUpperCase()] = true;
      if (Array.isArray(directMeta.childCourseIds)) {
        for (var chIdx = 0; chIdx < directMeta.childCourseIds.length; chIdx++) {
          setMap[String(directMeta.childCourseIds[chIdx]).toUpperCase()] = true;
        }
      }
    }
    for (var cKey in COURSE_DRIVE_MAP) {
      var cMeta = COURSE_DRIVE_MAP[cKey];
      if (cMeta.parentCourseId === key || cMeta.parentSubjectId === key || cMeta.aliasSku === key) {
        setMap[cKey] = true;
        if (cMeta.aliasSku) setMap[String(cMeta.aliasSku).toUpperCase()] = true;
      }
    }
  }
  return Object.keys(setMap);
}

var _MEM_MASTER_SS = null;
function getMasterSpreadsheet() {
  if (_MEM_MASTER_SS) return _MEM_MASTER_SS;
  try {
    var active = SpreadsheetApp.getActiveSpreadsheet();
    if (active && active.getId() === MASTER_SHEET_ID) {
      _MEM_MASTER_SS = active;
      return active;
    }
  } catch (e) {}
  _MEM_MASTER_SS = SpreadsheetApp.openById(MASTER_SHEET_ID);
  return _MEM_MASTER_SS;
}

function getScriptCacheSafe() {
  try { return CacheService.getScriptCache(); } catch (e) { return null; }
}

function escTgHtml(raw) {
  return String(raw === undefined || raw === null ? "" : raw)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function setOrderStatusCache(orderCode, payloadObj, ttlSec) {
  if (!orderCode || !payloadObj) return;
  var cache = getScriptCacheSafe();
  if (!cache) return;
  var cleanKey = "ORD_V7_" + String(orderCode).trim().toUpperCase();
  try {
    cache.put(cleanKey, JSON.stringify(payloadObj), ttlSec || 21600);
  } catch (e) {}
}

function getOrderStatusCache(orderCode) {
  if (!orderCode) return null;
  var cache = getScriptCacheSafe();
  if (!cache) return null;
  var cleanKey = "ORD_V7_" + String(orderCode).trim().toUpperCase();
  try {
    var raw = cache.get(cleanKey);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function invalidateProductsCache() {
  var cache = getScriptCacheSafe();
  if (!cache) return;
  try {
    cache.remove("PRODUCTS_META_V7");
    for (var c = 0; c < 6; c++) {
      cache.remove("PRODUCTS_CHUNK_V7_" + c);
    }
  } catch (e) {}
}

function putProductsCache(productsArr) {
  var cache = getScriptCacheSafe();
  if (!cache) return;
  try {
    var fullStr = JSON.stringify(productsArr || []);
    var chunkSize = 85000;
    var numChunks = Math.ceil(fullStr.length / chunkSize) || 1;
    if (numChunks > 6) return;
    for (var i = 0; i < numChunks; i++) {
      cache.put("PRODUCTS_CHUNK_V7_" + i, fullStr.substring(i * chunkSize, (i + 1) * chunkSize), 600);
    }
    cache.put("PRODUCTS_META_V7", String(numChunks), 600);
  } catch (e) {}
}

function getProductsCache() {
  var cache = getScriptCacheSafe();
  if (!cache) return null;
  try {
    var meta = cache.get("PRODUCTS_META_V7");
    if (!meta) return null;
    var n = parseInt(meta, 10) || 0;
    if (n <= 0) return null;
    var parts = [];
    for (var i = 0; i < n; i++) {
      var p = cache.get("PRODUCTS_CHUNK_V7_" + i);
      if (p === null) return null;
      parts.push(p);
    }
    return parts.join("");
  } catch (e) {
    return null;
  }
}

// Hàng đợi đồng bộ ngầm Hồ Sơ Khách Hàng sang 2 Sheet dự phòng (BANG_LUU_TRU & FOLDER_06) để phản hồi Web/App < 0.2s
function enqueueCustomerBackupMirror(cleanEmail, rowRecord) {
  if (!cleanEmail || !rowRecord) return;
  try {
    var props = PropertiesService.getScriptProperties();
    var rawQ = props.getProperty("PENDING_CUST_MIRROR_QUEUE_V7") || "{}";
    var qMap = {};
    try { qMap = JSON.parse(rawQ) || {}; } catch (eJ) { qMap = {}; }
    qMap[cleanEmail] = rowRecord;
    // Giữ tối đa 60 bản ghi trong hàng đợi mỗi phút
    var keys = Object.keys(qMap);
    if (keys.length > 60) {
      delete qMap[keys[0]];
    }
    props.setProperty("PENDING_CUST_MIRROR_QUEUE_V7", JSON.stringify(qMap));
  } catch (eQ) {}
}

function flushPendingCustomerMirrors() {
  var qMap = {};
  var props = null;
  try {
    props = PropertiesService.getScriptProperties();
    var rawQ = props.getProperty("PENDING_CUST_MIRROR_QUEUE_V7") || "";
    if (!rawQ || rawQ === "{}") return { flushed: 0 };
    qMap = JSON.parse(rawQ) || {};
  } catch (eReadQ) {
    return { flushed: 0 };
  }

  var emails = Object.keys(qMap);
  if (emails.length === 0) return { flushed: 0 };

  // Xóa hàng đợi ngay trước khi ghi để không nghẽn các giao dịch mới
  try { props.setProperty("PENDING_CUST_MIRROR_QUEUE_V7", "{}"); } catch (eClr) {}

  var syncToSecondarySheet = function(targetSheet) {
    if (!targetSheet) return;
    var data = targetSheet.getDataRange().getValues();
    var idxByEmail = {};
    for (var i = 1; i < data.length; i++) {
      var em = String(data[i][0] || "").trim().toLowerCase();
      if (em) idxByEmail[em] = i + 1;
    }
    for (var k = 0; k < emails.length; k++) {
      var eKey = emails[k];
      var rec = qMap[eKey];
      if (!rec || !rec.length) continue;
      if (idxByEmail[eKey]) {
        targetSheet.getRange(idxByEmail[eKey], 1, 1, rec.length).setValues([rec]);
      } else {
        targetSheet.appendRow(rec);
        idxByEmail[eKey] = targetSheet.getLastRow();
      }
    }
  };

  // 1. Ghi lô sang BANG_LUU_TRU
  if (BANG_LUU_TRU_ID) {
    try {
      var luuTruSs = SpreadsheetApp.openById(BANG_LUU_TRU_ID);
      var ltSheet = luuTruSs.getSheetByName("TaiKhoan_KhachHang");
      syncToSecondarySheet(ltSheet);
    } catch (eLt) {}
  }

  // 2. Ghi lô sang Sheet Khách Hàng trong Folder 06
  if (FOLDER_LUU_TRU_KHACH_ID) {
    try {
      var custDbId = props.getProperty("FOLDER_06_CUSTOMER_SHEET_ID") || "";
      var custSs = null;
      if (custDbId) {
        try { custSs = SpreadsheetApp.openById(custDbId); } catch (eOpen06) { custSs = null; }
      }
      if (!custSs) {
        var fld06 = DriveApp.getFolderById(FOLDER_LUU_TRU_KHACH_ID);
        var files06 = fld06.getFilesByType(MimeType.GOOGLE_SHEETS);
        if (files06.hasNext()) {
          var f06 = files06.next();
          custDbId = f06.getId();
          custSs = SpreadsheetApp.openById(custDbId);
          props.setProperty("FOLDER_06_CUSTOMER_SHEET_ID", custDbId);
        }
      }
      if (custSs) {
        var cSheet06 = custSs.getSheetByName("TaiKhoan_KhachHang") || custSs.getSheets()[0];
        syncToSecondarySheet(cSheet06);
      }
    } catch (e06) {}
  }

  return { flushed: emails.length };
}

// =========================================================================
// 1. HÀM KHỞI ĐỘNG HỆ THỐNG TỰ ĐỘNG (CHẠY 1 LẦN ĐỂ KÍCH HOẠT TRIGGER 1 PHÚT)
// =========================================================================
function setupHeThongTuDong() {
  var ss = getMasterSpreadsheet();

  var sheetConfig = [
    ["KhoTaiLieu",        ["Mã Tài Liệu (SKU)", "Tên Tài Liệu / Môn Học", "Giá Bán (VNĐ)", "ID File / Folder Google Drive", "Link Xem Nhanh (Click)", "Trạng Thái"]],
    ["Kho_BTL",           ["Mã BTL", "Tên Đề Tài Bài Tập Lớn", "Môn / Ngành", "Số Trang", "Giá Bán (VNĐ)", "Link File Xem Trước (3 Trang)", "ID File Full", "Trạng Thái"]],
    ["TaiKhoanNganHang",  ["Ngân Hàng", "Mã NH", "Số Tài Khoản", "Chủ Tài Khoản", "Cổng Tự Động", "Email Nhận Biến Động", "Người Duyệt", "SDT Zalo", "Trạng Thái"]],
    ["Lich_Su_GD",        ["Thời Gian", "Ngân Hàng", "Số Tài Khoản", "Loại GD", "Biến Động Số Tiền", "Nội Dung Chuyển Khoản"]],
    ["Don_De_Cuong",      ["Thời Gian", "Mã Đơn", "Loại Đơn", "Họ Tên", "Email Nhận Tài Liệu", "SĐT", "Mã SKU", "Tên Môn", "Số Tiền", "Ngân Hàng", "Trạng Thái", "Giao Mail", "STK Nhận"]],
    ["Don_BTL_DichVu",    ["Mã Đơn", "Họ Tên", "SĐT Zalo", "Email", "Trường / Khoa", "Đề Tài & Yêu Cầu", "Hạn Nộp (Deadline)", "Tổng Tiền", "Tiền Cọc", "TIỀN CÒN THIẾU", "ID File Drive", "Trạng Thái", "Giao Mail", "STK Nhận", "CTV Đảm Nhận"]],
    ["TaiKhoan_KhachHang",["Email", "Họ và Tên", "Số Điện Thoại", "Mật Khẩu (SHA256)", "Trạng Thái Xác Thực", "Khóa Học Đã Mở", "Tài Liệu Đã Mua", "Nguồn Đăng Ký", "Cập Nhật Cuối", "Device_ID_Lock (1 Máy)", "Thiết Bị Kích Hoạt"]]
  ];

  sheetConfig.forEach(function(cfg) {
    var s = ss.getSheetByName(cfg[0]);
    if (!s) {
      s = ss.insertSheet(cfg[0]);
      s.appendRow(cfg[1]);
      s.getRange(1, 1, 1, cfg[1].length).setFontWeight("bold").setBackground("#1e293b").setFontColor("#ffffff");
      s.setFrozenRows(1);
    }
  });

  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    ScriptApp.deleteTrigger(triggers[i]);
  }
  ScriptApp.newTrigger("scanTatCa").timeBased().everyMinutes(1).create();

  try { scanBankEmailsAndDeliver(ss, false); } catch (eInitScan) {}
  try { kiemTraDonHoanThanh(ss); } catch (eInitBtl) {}
  try { flushPendingCustomerMirrors(); } catch (eFlushInit) {}
}

// =========================================================================
// 2. HÀM CHẠY TỰ ĐỘNG MỖI 1 PHÚT (QUÉT ACB + BÀN GIAO BTL + FLUSH KHÁCH HÀNG NGẦM)
// =========================================================================
function runSafeGmailReconcile_(ss, fastMode) {
  ss = ss || getMasterSpreadsheet();
  var lock = LockService.getScriptLock();
  var gotLock = false;
  try { gotLock = lock.tryLock(6000); } catch (eL) {}
  if (!gotLock) {
    return { skippedLock: true, matchedNew: 0, unmatchedCount: 0, scannedThreads: 0 };
  }
  try {
    var scanStats = scanBankEmailsAndDeliver(ss, Boolean(fastMode)) || { matchedNew: 0, unmatchedCount: 0, scannedThreads: 0 };
    try { kiemTraDonHoanThanh(ss); } catch (eBtlChk) {}
    try { kiemTraVaGuiBaoCaoCuoiThang(ss); } catch (eMonChk) {}
    return scanStats;
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }
}

function scanTatCa() {
  var ss = getMasterSpreadsheet();
  try { runSafeGmailReconcile_(ss, false); } catch (e) {}
  try { flushPendingCustomerMirrors(); } catch (eFlush) {}
  try { pollTelegramUpdatesIfNeeded_(ss); } catch (eTgPoll) {}
  try {
    var props = PropertiesService.getScriptProperties();
    var lastSync = Number(props.getProperty("LAST_WAREHOUSE_SYNC_MS") || "0");
    var nowMs = new Date().getTime();
    if (nowMs - lastSync > 30 * 60 * 1000) {
      props.setProperty("LAST_WAREHOUSE_SYNC_MS", String(nowMs));
      dongBoKhoTaiLieu(ss);
      invalidateProductsCache();
    }
  } catch (eSync) {}
}

function checkBankEmailsAndNotify() {
  scanTatCa();
}

// =========================================================================
// 3. ĐỒNG BỘ TỰ ĐỘNG KHO ĐỀ CƯƠNG, KHO BTL & 6 KHÓA HỌC LÊN SHEET + WEB
// =========================================================================
var BRAND_SHEET_DVTL_ID = "15L_XgjCALBrBfhAs02YgAgoy6qP2BFi79_ZjaSSYagY";
var AUTO_SKU_SHEET_ID   = "1o4v2MyZolp5m9SLXARl-P3expi9o0Zgh6_vmhBEgUR8";

function boDau(str) {
  return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
}

function chuanHoaTen(ten) {
  return String(ten || "")
    .replace(/\.(docx?|pdf|xlsx?|pptx?|txt|json)$/i, "")
    .replace(/^(bộ\s+)?đề\s+cương(\s+ôn\s+tập)?(\s+chi\s+tiết)?(\s+học\s+phần)?(\s+môn)?\s*[-–:]?\s*/i, "")
    .replace(/\s*[—\-–]\s*[A-Z0-9]{2,10}$/i, "")
    .replace(/\([A-Z0-9]{2,10}\)$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function taoSKU(tenFile, usedMap) {
  var ten = String(tenFile || "").replace(/\.(docx?|pdf|xlsx?|pptx?|txt)$/i, "");
  ten = ten.replace(/^(Bộ\s+)?(Đề Cương Ôn Tập|Đề Cương Chi Tiết|Đề Cương|Bài Tập Lớn|Khóa Học|Khoá Học)\s*[-–:]?\s*/i, "").trim();
  var words = ten.split(/[\s\-_]+/);
  var sku = "";
  for (var i = 0; i < words.length; i++) {
    if (words[i].length > 0) {
      var ch = boDau(words[i].charAt(0)).toUpperCase();
      if (/^\d/.test(words[i])) {
        sku += words[i];
      } else if (/[A-Z0-9]/.test(ch)) {
        sku += ch;
      }
    }
  }
  if (!sku) sku = "DC";
  var finalSku = sku;
  var counter = 2;
  while (usedMap && usedMap[finalSku]) {
    finalSku = sku + counter;
    counter++;
  }
  return finalSku;
}

function extractDriveId(rawStr) {
  var s = String(rawStr || "").trim();
  if (!s) return "";
  var m1 = s.match(/\/(?:file\/d|document\/d|spreadsheets\/d|presentation\/d|folders)\/([a-zA-Z0-9_-]{15,})/);
  if (m1 && m1[1]) return m1[1];
  var m2 = s.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
  if (m2 && m2[1]) return m2[1];
  if (/^[a-zA-Z0-9_-]{15,}$/.test(s)) return s;
  return s;
}

function phanNhomNganh(tenFile) {
  var t = String(tenFile || "").toLowerCase();
  var hotCores = ["triết học", "kinh tế chính trị", "chủ nghĩa xã hội", "tư tưởng hồ chí minh", "lịch sử đảng", "pháp luật đại cương", "toán cao cấp", "xác suất thống kê", "kinh tế vi mô", "kinh tế vĩ mô", "kinh tế lượng", "quản trị học", "marketing căn bản", "nguyên lý kế toán"];
  for (var h = 0; h < hotCores.length; h++) {
    if (t.indexOf(hotCores[h]) !== -1) return "Đại Cương & Cơ Sở Ngành Trọng Tâm";
  }
  if (/kế toán|kiểm toán|tài chính|ngân hàng|chứng khoán|bảo hiểm|tín dụng|thuế|thẩm định/.test(t)) {
    return "Tài Chính - Ngân Hàng - Kế Toán - Kiểm Toán";
  }
  if (/quản trị|kinh doanh|kinh tế|marketing|thương mại|thương hiệu|nhân lực|chất lượng|dự án|chuỗi cung ứng/.test(t)) {
    return "Kinh Tế - Quản Trị Kinh Doanh - Marketing";
  }
  if (/logistic|vận tải|ngoại thương|giao nhận|quốc tế|hàng hóa|hội nhập|châu á/.test(t)) {
    return "Logistics - Vận Tải - Kinh Tế Quốc Tế";
  }
  if (/web|sql|mạng máy tính|hệ thống thông tin|trí tuệ nhân tạo|đồ họa|tín hiệu số|công nghệ số|kỹ năng số|bảo trì hệ thống|tin học|lập trình/.test(t)) {
    return "Công Nghệ Thông Tin - Hệ Thống - Thiết Kế Web";
  }
  return "Luật - Tâm Lý Học - Sư Phạm - Khoa Học Xã Hội";
}

function isIgnoredSystemFile(fname) {
  var n = String(fname || "").trim();
  if (!n) return true;
  if (/\.(txt|json)$/i.test(n)) return true;
  if (n.indexOf("Danh Sách Đề Cương Kiểm Tra") !== -1 || n.indexOf("Danh_Sach_De_Cuong") !== -1) return true;
  if (n.indexOf("Danh Sách Bài Tập Lớn") !== -1 || n.indexOf("Danh_Sach_Bai_Tap_Lon") !== -1) return true;
  if (n.indexOf("BẢNG DANH SÁCH") !== -1 || n.indexOf("Lịch Sử File Kiểm Tra") !== -1) return true;
  return false;
}

function dongBoKhoTaiLieu(ss) {
  if (!ss || typeof ss.getSheetByName !== "function") {
    ss = getMasterSpreadsheet();
  }
  var newAddedList = [];
  var totalOutlines = 0;

  // --- A. ĐỒNG BỘ TAB Kho Đề Cương / KhoTaiLieu (Gồm Đề Cương + Khóa Học) ---
  var kSheet = getSheetByAliases_(ss, ["Kho Đề Cương", "KhoTaiLieu"]);
  if (kSheet) {
    var isVnKho = (kSheet.getName() === "Kho Đề Cương");
    var kData = kSheet.getDataRange().getValues();
    var existingSkus = {};
    var existingIds = {};
    var existingNorms = {};

    // Xóa các dòng file hệ thống bị lẫn (VD: Danh Sách Đề Cương Kiểm Tra / DC_2684)
    for (var rDel = kData.length - 1; rDel >= 1; rDel--) {
      var rSkuDel = String(kData[rDel][0] || "").trim();
      var rNameDel = String(kData[rDel][1] || "").trim();
      if (isIgnoredSystemFile(rNameDel) || /^DC_\d{4}$/.test(rSkuDel)) {
        try { kSheet.deleteRow(rDel + 1); } catch (eDel) {}
      }
    }

    kData = kSheet.getDataRange().getValues();
    for (var i = 1; i < kData.length; i++) {
      var sku = String(kData[i][0] || "").trim().toUpperCase();
      var rawNameRow = String(kData[i][1] || "").trim();
      var fid = isVnKho ? extractDriveId(kData[i][5] || kData[i][3] || kData[i][4]) : extractDriveId(kData[i][3] || kData[i][4]);
      if (sku) existingSkus[sku] = i + 1;
      if (fid) existingIds[fid] = i + 1;
      var normR = chuanHoaTen(rawNameRow);
      if (normR) existingNorms[normR] = i + 1;
      if (sku && sku.indexOf("COURSE-") !== 0 && sku !== "ALL-COURSES-399K") {
        totalOutlines++;
      }
    }

    // Quét cả File lẻ VÀ Thư mục con trong Folder 01_Danh_Sach_De_Cuong_Luu_Tru
    try {
      var folderDC = DriveApp.getFolderById(FOLDER_DE_CUONG_ID);
      var candidates = [];

      var filesDC = folderDC.getFiles();
      while (filesDC.hasNext()) {
        var f = filesDC.next();
        if (f.isTrashed() || isIgnoredSystemFile(f.getName())) continue;
        candidates.push({ id: f.getId(), name: f.getName(), url: f.getUrl(), isFolder: false });
      }

      var subFoldersDC = folderDC.getFolders();
      while (subFoldersDC.hasNext()) {
        var sf = subFoldersDC.next();
        if (sf.isTrashed() || isIgnoredSystemFile(sf.getName())) continue;
        candidates.push({ id: sf.getId(), name: sf.getName(), url: sf.getUrl(), isFolder: true });
      }

      for (var cIdx = 0; cIdx < candidates.length; cIdx++) {
        var item = candidates[cIdx];
        var fId = item.id;
        var fName = item.name;
        var fUrl = item.url;
        var normItem = chuanHoaTen(fName);

        if (!existingIds[fId] && !existingNorms[normItem]) {
          var cleanName = fName.replace(/\.(docx?|pdf|xlsx?|pptx?)$/i, "").trim();
          if (!/^(bộ\s+)?đề\s+cương/i.test(cleanName)) {
            cleanName = "Đề Cương " + cleanName;
          }
          var autoSku = taoSKU(cleanName, existingSkus);
          var groupName = phanNhomNganh(cleanName);
          var dispShort = cleanName.replace(/^(Bộ\s+)?Đề\s+Cương\s+/i, "").trim();
          if (item.isFolder && dispShort.indexOf("Bộ") === -1) dispShort += " (Full Bộ)";

          if (isVnKho) {
            kSheet.appendRow([
              autoSku,
              cleanName,
              "50,000 đ",
              groupName,
              item.isFolder ? "Thư mục Full Bộ" : "Tài liệu đề cương",
              fId,
              "Đang mở bán"
            ]);
          } else {
            kSheet.appendRow([
              autoSku,
              fName,
              50000,
              fId,
              '=HYPERLINK("' + fUrl + '", "🔗 Click Mở: ' + dispShort.replace(/"/g, "") + '")',
              groupName + " • Ủy quyền: teamtccm@gmail.com"
            ]);
          }

          existingSkus[autoSku] = true;
          existingIds[fId] = true;
          if (normItem) existingNorms[normItem] = true;
          totalOutlines++;

          // Gọi sang Kho Phụ (diepviengroup) để khóa tải/sao chép & ủy quyền tự động
          try {
            if (KHO_PHAT_FILE_WEBHOOK_URL && KHO_PHAT_FILE_WEBHOOK_URL.indexOf("https://") === 0) {
              UrlFetchApp.fetch(KHO_PHAT_FILE_WEBHOOK_URL, {
                method: "post",
                contentType: "application/json",
                payload: JSON.stringify({
                  secret: KHO_SECRET_KEY,
                  action: "lockAndDelegate",
                  fileId: fId
                }),
                muteHttpExceptions: true
              });
            }
          } catch (eLock) {}

          // Đồng bộ sang Bảng Điệp Viên Tài Liệu (Tab 📄 Đề Cương) & KHO_TAI_LIEU_AUTO_SKU
          try {
            var brandSs = SpreadsheetApp.openById(BRAND_SHEET_DVTL_ID);
            var dcTab = brandSs.getSheetByName("📄 Đề Cương");
            if (dcTab) {
              var nextStt = Math.max(1, dcTab.getLastRow() - 7);
              dcTab.appendRow([
                nextStt,
                '=HYPERLINK("' + fUrl + '", "' + dispShort.replace(/"/g, "") + '")',
                groupName,
                item.isFolder ? "📂 Thư mục Full Bộ" : "📄 File Đề Cương"
              ]);
            }
          } catch (eBrand) {}

          try {
            var autoSs = SpreadsheetApp.openById(AUTO_SKU_SHEET_ID);
            var autoTab = autoSs.getSheetByName("KhoTaiLieu") || autoSs.getSheets()[0];
            if (autoTab) {
              autoTab.appendRow([
                autoSku,
                fName,
                50000,
                fId,
                '=HYPERLINK("' + fUrl + '", "🔗 Click Mở: ' + dispShort.replace(/"/g, "") + '")',
                groupName + " • Ủy quyền: teamtccm@gmail.com"
              ]);
            }
          } catch (eAuto) {}

          newAddedList.push({
            sku: autoSku,
            name: cleanName,
            fileId: fId,
            url: fUrl,
            group: groupName
          });
        }
      }
    } catch (e) {}

    // Đảm bảo 6 Khóa Học + Gói ALL-COURSES-399K luôn có mặt nếu đang dùng tab KhoTaiLieu cũ
    if (!isVnKho) {
      for (var cSku in COURSE_DRIVE_MAP) {
        if (!existingSkus[cSku]) {
          var cObj = COURSE_DRIVE_MAP[cSku];
          var fUrlCourse = "https://drive.google.com/drive/folders/" + cObj.folderId;
          kSheet.appendRow([
            cSku,
            cObj.name,
            cObj.price,
            cObj.folderId,
            '=HYPERLINK("' + fUrlCourse + '", "📂 Mở Folder Khóa Học (' + cSku + ')")',
            "CÓ SẴN (Khóa Học Drive)"
          ]);
          existingSkus[cSku] = true;
        }
      }
    }
  }

  // --- B. ĐỒNG BỘ TAB Kho_BTL ---
  var bSheet = ss.getSheetByName("Kho_BTL");
  if (bSheet) {
    try {
      var folderFull = DriveApp.getFolderById(FOLDER_BTL_FULL_ID);
      var folderCheck = DriveApp.getFolderById(FOLDER_BTL_CHECK_ID);
      var checkMap = {};
      var fChecks = folderCheck.getFiles();
      while (fChecks.hasNext()) {
        var fc = fChecks.next();
        if (fc.isTrashed() || isIgnoredSystemFile(fc.getName())) continue;
        checkMap[chuanHoaTen(fc.getName())] = { id: fc.getId(), url: fc.getUrl() };
      }
      var bData = bSheet.getDataRange().getValues();
      var existBtlIds = {};
      for (var j = 1; j < bData.length; j++) {
        var bExistId = extractDriveId(bData[j][2] || bData[j][6]);
        if (bExistId) existBtlIds[bExistId] = true;
      }
      var fFulls = folderFull.getFiles();
      var btlIdx = bData.length;
      while (fFulls.hasNext()) {
        var ff = fFulls.next();
        if (ff.isTrashed() || isIgnoredSystemFile(ff.getName())) continue;
        var ffId = ff.getId();
        if (!existBtlIds[ffId]) {
          var cleanBtl = ff.getName().replace(/\.[^/.]+$/, "");
          var bSku = "BTL_" + String(btlIdx).padStart(3, "0");
          btlIdx++;
          var pv = checkMap[chuanHoaTen(cleanBtl)] || { id: "", url: "" };
          var linkFull = '=HYPERLINK("' + ff.getUrl() + '", "🔗 Click Mở BTL: ' + cleanBtl.substring(0, 40).replace(/"/g, "") + '")';
          var linkPreview = pv.url ? '=HYPERLINK("' + pv.url + '", "👁️ Xem Bản Check Trước")' : "";
          bSheet.appendRow([bSku, ff.getName(), ffId, linkFull, pv.id, linkPreview, "diepvientailieu@gmail.com • Ủy quyền: teamtccm@gmail.com"]);
          existBtlIds[ffId] = true;
        }
      }
    } catch (e) {}
  }

  // Không bắn thông báo đồng bộ kho vào Telegram (chỉ thông báo khi hoàn thành giao dịch và đã bàn giao cho khách)

  return {
    totalOutlines: totalOutlines,
    newAddedCount: newAddedList.length,
    newAdded: newAddedList
  };
}

// =========================================================================
// 4. QUÉT GMAIL BIẾN ĐỘNG SỐ DƯ NGÂN HÀNG VIETCOMBANK (teamtccm@gmail.com)
//    - Ghi nhận MỌI biến động số dư ACB vào Lich_Su_GD và báo Telegram -5515040883
//    - Khớp đơn PENDING tức thì (kể cả khi email ngân hàng về trước lúc tạo đơn)
//    - Tự động mở khóa Web + App, bàn giao Đề Cương ngay lập tức & tự động giao BTL đúng hạn
// =========================================================================
function scanBienDongSoDuEmail(ss) {
  return scanBankEmailsAndDeliver(ss, true);
}

function sanitizeCustomerPhone(rawPhone) {
  var s = String(rawPhone || "").replace(/^'/, "");
  s = s.replace(/\[(?:HW|WB):[^\]]*\]/gi, "").trim();
  var digits = s.replace(/[^0-9]/g, "");
  if (digits.indexOf("84") === 0 && digits.length === 11) {
    digits = "0" + digits.substring(2);
  } else if (digits.length === 9 && /^[35789]/.test(digits)) {
    digits = "0" + digits;
  }
  if (digits === "0000000000" || digits === "0900000000") return "";
  return digits.length >= 9 ? digits : s;
}

function extractMonthYearGMT7_(val) {
  if (!val) return "";
  if (Object.prototype.toString.call(val) === "[object Date]") {
    if (isNaN(val.getTime())) return "";
    return Utilities.formatDate(val, "GMT+7", "MM/yyyy");
  }
  var s = String(val).trim();
  if (!s) return "";
  var mIso = s.match(/^(\d{4})[-/](\d{1,2})(?:[-/\sT]|$)/);
  if (mIso) return ("0" + parseInt(mIso[2], 10)).slice(-2) + "/" + mIso[1];
  var mVn = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
  if (mVn) return ("0" + parseInt(mVn[2], 10)).slice(-2) + "/" + mVn[3];
  var mMy = s.match(/^(\d{1,2})\/(\d{4})$/);
  if (mMy) return ("0" + parseInt(mMy[1], 10)).slice(-2) + "/" + mMy[2];
  var parsed = Date.parse(s);
  if (!isNaN(parsed)) return Utilities.formatDate(new Date(parsed), "GMT+7", "MM/yyyy");
  return "";
}

function extractDateYmdGMT7_(val) {
  if (!val) return "";
  if (Object.prototype.toString.call(val) === "[object Date]") {
    if (isNaN(val.getTime())) return "";
    return Utilities.formatDate(val, "GMT+7", "yyyy-MM-dd");
  }
  var s = String(val).trim();
  if (!s) return "";
  var mIso = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (mIso) return mIso[1] + "-" + ("0" + parseInt(mIso[2], 10)).slice(-2) + "-" + ("0" + parseInt(mIso[3], 10)).slice(-2);
  var mVn = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
  if (mVn) return mVn[3] + "-" + ("0" + parseInt(mVn[2], 10)).slice(-2) + "-" + ("0" + parseInt(mVn[1], 10)).slice(-2);
  var parsed = Date.parse(s);
  if (!isNaN(parsed)) return Utilities.formatDate(new Date(parsed), "GMT+7", "yyyy-MM-dd");
  return "";
}

function formatShortTimeGMT7_(val) {
  if (!val) return "";
  if (Object.prototype.toString.call(val) === "[object Date]") {
    if (isNaN(val.getTime())) return "";
    return Utilities.formatDate(val, "GMT+7", "dd/MM/yyyy HH:mm");
  }
  return String(val).trim();
}

function formatMasterRowOnWrite_(sheet, rowIdx) {
  try {
    if (!sheet || !rowIdx || rowIdx < 2) return;
    var sName = sheet.getName();
    var zebraBg = (rowIdx % 2 === 1) ? "#f8fafc" : "#ffffff";

    if (sName === "Đơn Hàng Đề Cương" || sName === "Đơn Hàng Khóa Học") {
      sheet.setRowHeight(rowIdx, 34);
      var rOrd = sheet.getRange(rowIdx, 1, 1, 14);
      rOrd.setFontFamily("Arial").setFontSize(10).setVerticalAlignment("middle").setWrap(true)
        .setBackground(zebraBg).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
      [1, 2, 3, 6, 7, 10, 11, 12, 13].forEach(function(c) {
        sheet.getRange(rowIdx, c).setHorizontalAlignment("center");
      });
      sheet.getRange(rowIdx, 9).setNumberFormat('#,##0" đ"').setHorizontalAlignment("right").setFontWeight("bold").setFontColor("#047857");
      sheet.getRange(rowIdx, 12, 1, 2).setFontWeight("bold");
    } else if (sName === "Thông Tin Khách Hàng") {
      sheet.setRowHeight(rowIdx, 34);
      var rKh = sheet.getRange(rowIdx, 1, 1, 12);
      rKh.setFontFamily("Arial").setFontSize(10).setVerticalAlignment("middle").setWrap(true)
        .setBackground(zebraBg).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
      [3, 4, 6, 9].forEach(function(c) {
        sheet.getRange(rowIdx, c).setHorizontalAlignment("center");
      });
      sheet.getRange(rowIdx, 4).setNumberFormat("#,##0").setFontWeight("bold");
      sheet.getRange(rowIdx, 5).setNumberFormat('#,##0" đ"').setHorizontalAlignment("right").setFontWeight("bold").setFontColor("#047857");
      sheet.getRange(rowIdx, 6).setFontWeight("bold");
    } else if (sName === "Đơn Hàng Bài Tập Lớn") {
      var qrVal = String(sheet.getRange(rowIdx, 18).getFormula() || sheet.getRange(rowIdx, 18).getValue() || "").trim();
      sheet.setRowHeight(rowIdx, qrVal ? 120 : 40);
      var rBtl = sheet.getRange(rowIdx, 1, 1, 18);
      rBtl.setFontFamily("Arial").setFontSize(10).setVerticalAlignment("middle").setWrap(true)
        .setBackground(zebraBg).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
      [1, 3, 7, 12, 13, 14, 17, 18].forEach(function(c) {
        sheet.getRange(rowIdx, c).setHorizontalAlignment("center");
      });
      sheet.getRange(rowIdx, 8, 1, 3).setNumberFormat('#,##0" đ"').setHorizontalAlignment("right").setFontWeight("bold").setFontColor("#047857");
      sheet.getRange(rowIdx, 12, 1, 2).setFontWeight("bold");
    } else if (sName === "Lịch Sử Giao Dịch ACB") {
      sheet.setRowHeight(rowIdx, 34);
      var rAcb = sheet.getRange(rowIdx, 1, 1, 9);
      rAcb.setFontFamily("Arial").setFontSize(10).setVerticalAlignment("middle").setWrap(true)
        .setBackground(zebraBg).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
      [1, 2, 3, 8, 9].forEach(function(c) {
        sheet.getRange(rowIdx, c).setHorizontalAlignment("center");
      });
      sheet.getRange(rowIdx, 5).setNumberFormat('#,##0" đ"').setHorizontalAlignment("right").setFontWeight("bold").setFontColor("#047857");
      sheet.getRange(rowIdx, 7).setNumberFormat('#,##0" đ"').setHorizontalAlignment("right");
      sheet.getRange(rowIdx, 8).setFontWeight("bold");
    } else if (sName === "Kho Đề Cương") {
      sheet.setRowHeight(rowIdx, 34);
      var rKho = sheet.getRange(rowIdx, 1, 1, 7);
      rKho.setFontFamily("Arial").setFontSize(10).setVerticalAlignment("middle").setWrap(true)
        .setBackground(zebraBg).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
      [1, 5, 7].forEach(function(c) {
        sheet.getRange(rowIdx, c).setHorizontalAlignment("center");
      });
      sheet.getRange(rowIdx, 3).setNumberFormat('#,##0" đ"').setHorizontalAlignment("right").setFontWeight("bold").setFontColor("#047857");
      sheet.getRange(rowIdx, 7).setFontWeight("bold");
    }
  } catch (eFmt) {}
}

function detectBtlServiceLabel_(topicStr, orderCode) {
  var u = (String(topicStr || "") + " " + String(orderCode || "")).toUpperCase();
  if (u.indexOf("TIEU_LUAN") !== -1 || u.indexOf("TIEULUAN") !== -1 || u.indexOf("TIỂU LUẬN") !== -1) return "Tiểu luận";
  if (u.indexOf("BAO_CAO") !== -1 || u.indexOf("BAOCAO") !== -1 || u.indexOf("BÁO CÁO") !== -1) return "Báo cáo thực tập";
  if (u.indexOf("DO_AN") !== -1 || u.indexOf("DOAN") !== -1 || u.indexOf("ĐỒ ÁN") !== -1) return "Đồ án môn học";
  return "Bài tập lớn (BTL)";
}

function parseDocOrderRow_(r, rowNum, sheetObj) {
  if (!r || !r.length) return null;
  var code = String(r[1] || "").trim().toUpperCase();
  if (!code) return null;
  var c10 = String(r[10] || "").trim();
  var c11 = String(r[11] || "").trim();
  var c12 = String(r[12] || "").trim();
  // Nhận diện chuẩn 14 cột của Sheet Tổng ('Đơn Hàng Đề Cương' / 'Đơn Hàng Khóa Học'):
  // Col 10 = STK (1074592167 / 27384751), Col 11 = Trạng Thái Thanh Toán, Col 12 = Trạng Thái Bàn Giao Email, Col 13 = Drive ID
  var isVn14 = (/^\d{6,16}$/.test(c10) || (sheetObj && (sheetObj.getName() === "Đơn Hàng Đề Cương" || sheetObj.getName() === "Đơn Hàng Khóa Học") && !/^(PENDING|PAID_SUCCESS|DONE)$/i.test(c10)));
  var statusRaw = isVn14 ? c11 : c10;
  var mailRaw = isVn14 ? c12 : c11;
  var stkRaw = isVn14 ? c10 : c12;
  var stUpper = statusRaw.toUpperCase();
  var isPaid = (stUpper === "PAID_SUCCESS" || stUpper === "DONE" || stUpper.indexOf("ĐÃ THANH TOÁN") !== -1);
  var isPending = (!isPaid && (stUpper === "PENDING" || stUpper.indexOf("CHỜ") !== -1 || stUpper === ""));
  var mailUpper = mailRaw.toUpperCase();
  var isMailDelivered = (mailUpper.indexOf("ĐÃ BÀN GIAO") !== -1 || mailUpper.indexOf("ĐÃ GIAO") !== -1 || mailUpper.indexOf("ĐÃ GỬI") !== -1);
  var rawPh = String(r[5] || "");
  return {
    sheet: sheetObj || null,
    row: rowNum,
    isVn14: isVn14,
    statusCol1Based: isVn14 ? 12 : 11,
    mailCol1Based: isVn14 ? 13 : 12,
    stkCol1Based: isVn14 ? 11 : 13,
    timeVal: r[0],
    monthYear: extractMonthYearGMT7_(r[0]),
    code: code,
    normCode: code.replace(/[^A-Z0-9]/g, ""),
    type: String(r[2] || "Mua Đề Cương").trim(),
    name: String(r[3] || "Khách Hàng").trim(),
    email: String(r[4] || "").trim().toLowerCase(),
    phone: sanitizeCustomerPhone(rawPh),
    deviceId: extractDeviceIdFromInputs("", rawPh),
    sku: String(r[6] || "").trim(),
    itemName: String(r[7] || "").trim(),
    amount: Number(String(r[8] || "0").replace(/[^0-9]/g, "")) || 50000,
    bankName: String(r[9] || "VCB").trim(),
    accountNo: stkRaw || "1074592167",
    statusRaw: statusRaw,
    mailRaw: mailRaw,
    isPaid: isPaid,
    isPending: isPending,
    isMailDelivered: isMailDelivered,
    driveId: r.length >= 14 ? extractDriveId(r[13]) : ""
  };
}

function extractDeviceIdFromInputs(rawDeviceId, rawPhone) {
  var combined = String(rawDeviceId || "").trim() + " " + String(rawPhone || "").trim();
  var mWb = combined.match(/DVS-WB-[A-Za-z0-9_-]+/);
  if (mWb && mWb[0]) return mWb[0].trim();
  var mHwTag = combined.match(/\[HW:([^\[\]]+)\]/i);
  if (mHwTag && mHwTag[1]) return mHwTag[1].trim();
  var mWbTag = combined.match(/\[WB:([^\[\]]+)\]/i);
  if (mWbTag && mWbTag[1]) return mWbTag[1].trim();
  var cleanDev = String(rawDeviceId || "").replace(/\[(?:HW|WB):/gi, "").replace(/\]/g, "").trim();
  if (cleanDev && cleanDev.indexOf(" ") === -1) return cleanDev;
  return "";
}

function isOrderMatchedInText(orderCode, normCode, custName, orderAmt, parsedAmount, upperText, normText) {
  if (!orderCode) return false;
  if (upperText.indexOf(orderCode) !== -1) return true;
  if (normCode && normCode.length >= 5 && normText.indexOf(normCode) !== -1) return true;
  var coreCode = normCode.replace(/^(DC|DV|COC|BTL)/, "");
  if (coreCode.length >= 5 && normText.indexOf(coreCode) !== -1) return true;
  // Dự phòng khách chuyển khoản đúng số tiền qua QR nhưng ngân hàng cắt bớt mã đơn và giữ họ tên
  if (parsedAmount > 0 && orderAmt > 0 && parsedAmount === orderAmt && custName) {
    var cleanCust = boDau(custName).replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    if (cleanCust.length >= 6 && cleanCust !== "KHACHHANG" && cleanCust !== "SINHVIEN" && normText.indexOf(cleanCust) !== -1) {
      return true;
    }
  }
  return false;
}

function getSheetByAliases_(ss, aliases) {
  for (var i = 0; i < aliases.length; i++) {
    var sh = ss.getSheetByName(aliases[i]);
    if (sh) return sh;
  }
  return null;
}

function buildBtlRemainCode_(orderCode) {
  var c = String(orderCode || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!c) return "";
  if (c.indexOf("COC") === 0) return "TT" + c.substring(3);
  if (c.indexOf("TT") === 0) return c;
  return "TT" + c;
}

function buildBtlRemainQrUrl_(bankNo, remainAmt, remainCode) {
  var amt = Number(remainAmt || 0) || 0;
  if (amt <= 0 || !remainCode) return "";
  var acct = String(bankNo || "1074592167").trim() || "1074592167";
  // qr.sepay.vn trả về ảnh PNG thực thụ (image/png), tương thích 100% với cả =IMAGE() Google Sheet và Telegram sendPhoto
  return "https://qr.sepay.vn/img?acc=" + encodeURIComponent(acct) + "&bank=VCB&amount=" + amt + "&des=" + encodeURIComponent(remainCode) + "&template=compact";
}

var BTL_REQ_FOLDER_ID = "1ikdPiPJN22LSnOEVHzFulmf6Stm7gq_A"; // 06. File Yêu Cầu BTL Khách Gửi

function getOrCreateBtlReqFolder_() {
  try { return DriveApp.getFolderById(BTL_REQ_FOLDER_ID); } catch (e) {}
  var props = PropertiesService.getScriptProperties();
  var cachedId = props.getProperty("BTL_REQ_FOLDER_ID");
  if (cachedId) {
    try { return DriveApp.getFolderById(cachedId); } catch (e2) {}
  }
  var it = DriveApp.getFoldersByName("06. File Yêu Cầu BTL Khách Gửi");
  if (it.hasNext()) return it.next();
  var itOld = DriveApp.getFoldersByName("05. File Yêu Cầu BTL Khách Gửi");
  var folder = itOld.hasNext() ? itOld.next() : DriveApp.createFolder("06. File Yêu Cầu BTL Khách Gửi");
  try { props.setProperty("BTL_REQ_FOLDER_ID", folder.getId()); } catch (eP) {}
  return folder;
}

function saveBtlRequirementFilesToDrive_(orderCode, custName, attachments) {
  if (!attachments || !attachments.length) return "";
  try {
    var rootFolder = getOrCreateBtlReqFolder_();
    var cleanCust = String(custName || "Khach").replace(/[\\/:*?"<>|]/g, " ").trim().slice(0, 35);
    var savedLinks = [];
    var targetFolder = rootFolder;
    if (attachments.length > 1) {
      targetFolder = rootFolder.createFolder(orderCode + " - " + cleanCust);
    }
    for (var i = 0; i < attachments.length; i++) {
      var att = attachments[i];
      if (!att || !att.base64) continue;
      var rawB64 = String(att.base64);
      var commaIdx = rawB64.indexOf(",");
      if (commaIdx !== -1) rawB64 = rawB64.substring(commaIdx + 1);
      var bytes = Utilities.base64Decode(rawB64);
      var fname = orderCode + "_" + String(att.name || ("yeu_cau_" + (i + 1))).replace(/[\\/:*?"<>|]/g, "_");
      var blob = Utilities.newBlob(bytes, att.mimeType || "application/octet-stream", fname);
      var file = targetFolder.createFile(blob);
      try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (eSh) {}
      savedLinks.push(file.getUrl());
    }
    if (attachments.length > 1 && savedLinks.length > 0) {
      try { targetFolder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (eSh2) {}
      return targetFolder.getUrl();
    }
    return savedLinks[0] || "";
  } catch (eSave) {
    return "";
  }
}

function getAllDocOrderSheets_(ss) {
  var names = ["Đơn Hàng Đề Cương", "Đơn Hàng Khóa Học", "Don_De_Cuong"];
  var out = [];
  var seen = {};
  for (var i = 0; i < names.length; i++) {
    var sh = ss.getSheetByName(names[i]);
    if (sh && !seen[sh.getSheetId()]) {
      seen[sh.getSheetId()] = true;
      out.push(sh);
    }
  }
  return out;
}

function scanBankEmailsAndDeliver(ss, fastMode) {
  if (!ss || typeof ss.getSheetByName !== "function") {
    ss = getMasterSpreadsheet();
    fastMode = false;
  }
  var docSheets = getAllDocOrderSheets_(ss);
  var btlSheet = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
  var gdSheet = getSheetByAliases_(ss, ["Lịch Sử Giao Dịch ACB", "Lich_Su_GD"]);
  if (!gdSheet) return { scannedThreads: 0, matchedNew: 0, unmatchedCount: 0 };

  var matchedNewCount = 0;

  // 1. Lấy danh sách các mã Message ID đã xử lý trong Lịch Sử Giao Dịch ACB
  var gdData = gdSheet.getDataRange().getValues();
  var processedMsgIds = {};
  var unmatchedGdRows = [];
  for (var g = 1; g < gdData.length; g++) {
    var gdType = String(gdData[g][3] || "").trim().toUpperCase();
    var gdStatus = String(gdData[g][7] || "").trim().toUpperCase();
    var gdAmt = Number(String(gdData[g][4] || "0").replace(/[^0-9]/g, "")) || 0;
    var memoStr = String(gdData[g][5] || "");
    var mMatch = memoStr.match(/\[MSG:([a-zA-Z0-9]+)\]/);
    var msgIdVal = (mMatch && mMatch[1]) ? mMatch[1] : "";
    var isUnmatchedType = (
      (gdType.indexOf("BIẾN ĐỘNG") !== -1 || gdStatus.indexOf("CHỜ ĐỐI SOÁT") !== -1 || gdStatus.indexOf("CHƯA KHỚP") !== -1) &&
      memoStr.indexOf("[Đơn:") === -1 &&
      memoStr.indexOf("[Cọc BTL:") === -1 &&
      memoStr.indexOf("[Thu đủ BTL:") === -1
    );
    if (isUnmatchedType) {
      unmatchedGdRows.push({
        row: g + 1,
        timeStr: formatShortTimeGMT7_(gdData[g][0]),
        amount: gdAmt,
        memo: memoStr,
        upperMemo: memoStr.toUpperCase(),
        normMemo: memoStr.toUpperCase().replace(/[^A-Z0-9]/g, ""),
        msgId: msgIdVal
      });
    } else if (msgIdVal) {
      processedMsgIds[msgIdVal] = true;
    }
  }

  // 2. Lấy danh sách đơn đang CHỜ THANH TOÁN trên cả 'Đơn Hàng Đề Cương' & 'Đơn Hàng Khóa Học'
  var pendingOrders = [];
  for (var ds = 0; ds < docSheets.length; ds++) {
    var curDocSh = docSheets[ds];
    var oData = curDocSh.getDataRange().getValues();
    for (var i = 1; i < oData.length; i++) {
      var parsedRow = parseDocOrderRow_(oData[i], i + 1, curDocSh);
      if (parsedRow && parsedRow.isPending) {
        pendingOrders.push(parsedRow);
      }
    }
  }

  // 3. Lấy danh sách đơn BTL đang CHỜ CỌC và ĐÃ CỌC (chờ thu phần còn lại)
  var pendingBtl = [];
  var awaitingFinalBtl = [];
  if (btlSheet) {
    var btlData = btlSheet.getDataRange().getValues();
    for (var b = 1; b < btlData.length; b++) {
      var br = btlData[b];
      var bCode = String(br[0] || "").trim().toUpperCase();
      var bStatus = String(br[11] || "").trim().toUpperCase();
      if (!bCode) continue;
      var cocCode = bCode.indexOf("COC") === 0 ? bCode : ("COC" + bCode.replace(/^DAT_/, ""));
      var remainCode = (br.length >= 17 && String(br[16] || "").trim())
        ? String(br[16] || "").trim().toUpperCase()
        : buildBtlRemainCode_(bCode);
      var rawBtlPhone = String(br[2] || "");
      var bTotalEst = Number(String(br[7] || "0").replace(/[^0-9]/g, "")) || 0;
      var bDeposit = Number(String(br[8] || "50000").replace(/[^0-9]/g, "")) || 50000;
      var bRemainAmt = Number(String(br[9] || "0").replace(/[^0-9]/g, "")) || (bTotalEst > 0 ? Math.max(0, bTotalEst - bDeposit) : 0);
      var bObj = {
        row: b + 1,
        code: bCode,
        normCode: bCode.replace(/[^A-Z0-9]/g, ""),
        cocCode: cocCode,
        normCocCode: cocCode.replace(/[^A-Z0-9]/g, ""),
        remainCode: remainCode,
        normRemainCode: remainCode.replace(/[^A-Z0-9]/g, ""),
        name: String(br[1] || "Khách Hàng").trim(),
        phone: sanitizeCustomerPhone(rawBtlPhone),
        deviceId: extractDeviceIdFromInputs("", rawBtlPhone),
        email: String(br[3] || "").trim().toLowerCase(),
        school: String(br[4] || "").trim(),
        topic: String(br[5] || "").trim(),
        deadline: br[6],
        totalEst: bTotalEst || 500000,
        deposit: bDeposit,
        remainAmt: bRemainAmt,
        fileId: String(br[10] || "").trim(),
        reqFileUrl: br.length >= 16 ? String(br[15] || "").trim() : ""
      };
      if (bStatus.indexOf("CHỜ CỌC") !== -1 || bStatus.indexOf("CHỜ ĐẶT CỌC") !== -1 || bStatus === "PENDING" || bStatus.indexOf("CHỜ BÁO GIÁ") !== -1) {
        pendingBtl.push(bObj);
      } else if ((bStatus === "ĐÃ CỌC" || bStatus === "ĐANG LÀM" || bStatus.indexOf("CHỜ THANH TOÁN") !== -1) && bRemainAmt > 0) {
        awaitingFinalBtl.push(bObj);
      }
    }
  }

  // 3B. ĐỐI SOÁT NGƯỢC CÁC DÒNG BIẾN ĐỘNG CHƯA KHỚP TRONG Lịch Sử Giao Dịch ACB
  for (var u = 0; u < unmatchedGdRows.length; u++) {
    var uRow = unmatchedGdRows[u];
    var uMatched = false;

    for (var po = 0; po < pendingOrders.length; po++) {
      var ord = pendingOrders[po];
      if (ord.matched) continue;
      if (isOrderMatchedInText(ord.code, ord.normCode, ord.name, ord.amount, uRow.amount, uRow.upperMemo, uRow.normMemo)) {
        var uAmtOk = (uRow.amount === 0) || (uRow.amount >= ord.amount);
        if (uAmtOk) {
          ord.matched = true;
          uMatched = true;
          matchedNewCount++;
          var actAmt = uRow.amount > 0 ? uRow.amount : ord.amount;
          hoanTatDonDeCuongHoacKhoaHoc(ss, ord.sheet, ord, actAmt, uRow.memo, uRow.msgId, gdSheet, uRow.row, uRow.timeStr);
          if (uRow.msgId) processedMsgIds[uRow.msgId] = true;
          break;
        }
      }
    }

    if (!uMatched) {
      for (var pb = 0; pb < pendingBtl.length; pb++) {
        var bOrd = pendingBtl[pb];
        if (bOrd.matched) continue;
        var bMatch = (
          uRow.upperMemo.indexOf(bOrd.code) !== -1 ||
          uRow.upperMemo.indexOf(bOrd.cocCode) !== -1 ||
          (bOrd.normCode.length >= 5 && uRow.normMemo.indexOf(bOrd.normCode) !== -1) ||
          (bOrd.normCocCode.length >= 5 && uRow.normMemo.indexOf(bOrd.normCocCode) !== -1)
        );
        if (bMatch) {
          bOrd.matched = true;
          uMatched = true;
          matchedNewCount++;
          var bActAmt = uRow.amount > 0 ? uRow.amount : bOrd.deposit;
          hoanTatDonCocBtl(ss, btlSheet, bOrd, bActAmt, uRow.memo, uRow.msgId, gdSheet, uRow.row, uRow.timeStr);
          if (uRow.msgId) processedMsgIds[uRow.msgId] = true;
          break;
        }
      }
    }

    if (!uMatched) {
      for (var uf = 0; uf < awaitingFinalBtl.length; uf++) {
        var fOrdU = awaitingFinalBtl[uf];
        if (fOrdU.matched) continue;
        var fMatchU = isOrderMatchedInText(fOrdU.remainCode, fOrdU.normRemainCode, fOrdU.name, fOrdU.remainAmt, uRow.amount, uRow.upperMemo, uRow.normMemo);
        if (fMatchU && (uRow.amount === 0 || uRow.amount >= fOrdU.remainAmt)) {
          fOrdU.matched = true;
          uMatched = true;
          matchedNewCount++;
          var fActU = uRow.amount > 0 ? uRow.amount : fOrdU.remainAmt;
          hoanTatThanhToanDuBtl(ss, btlSheet, fOrdU, fActU, uRow.memo, uRow.msgId, gdSheet, uRow.row, uRow.timeStr);
          if (uRow.msgId) processedMsgIds[uRow.msgId] = true;
          break;
        }
      }
    }
  }

  // 4. Tìm kiếm email biến động số dư từ Ngân hàng Vietcombank (mailalert@acb.com.vn), SePay, Casso
  var query = fastMode
    ? '(from:mailalert@acb.com.vn OR from:acb.com.vn OR "1074592167" OR "TRINH DUC THINH" OR "27384751" OR from:sepay.vn OR from:casso.vn) newer_than:2d'
    : '(from:mailalert@acb.com.vn OR from:acb.com.vn OR "1074592167" OR "TRINH DUC THINH" OR "27384751" OR from:sepay.vn OR from:casso.vn) newer_than:14d';
  var maxThreads = fastMode ? 8 : 30;
  var threads = GmailApp.search(query, 0, maxThreads);

  for (var t = threads.length - 1; t >= 0; t--) {
    var msgs = threads[t].getMessages();
    for (var m = 0; m < msgs.length; m++) {
      var msg = msgs[m];
      var msgId = msg.getId();
      if (processedMsgIds[msgId]) continue;

      var subject = msg.getSubject() || "";
      var plainBody = msg.getPlainBody() || "";
      var htmlBody = msg.getBody() || "";
      var cleanHtmlText = htmlBody.replace(/<style[\s\S]*?<\/style>/gi, " ")
                                  .replace(/<script[\s\S]*?<\/script>/gi, " ")
                                  .replace(/<[^>]+>/g, " ")
                                  .replace(/&nbsp;/gi, " ")
                                  .replace(/\s+/g, " ")
                                  .trim();
      var fullText = (subject + " " + plainBody + " " + cleanHtmlText);
      var upperBody = fullText.toUpperCase();
      var normUpperBody = upperBody.replace(/[^A-Z0-9]/g, "");

      var isAcbAlert = (upperBody.indexOf("1074592167") !== -1 ||
                        upperBody.indexOf("ACB") !== -1 ||
                        upperBody.indexOf("GHI CO") !== -1 ||
                        upperBody.indexOf("GHI CÓ") !== -1 ||
                        upperBody.indexOf("GD:") !== -1 ||
                        upperBody.indexOf("+") !== -1);
      if (!isAcbAlert) continue;

      var parsedMemo = extractAcbMemo(fullText, subject);
      if (isAcbOutgoingOrWithdrawal_(fullText, parsedMemo)) {
        processedMsgIds[msgId] = true;
        continue;
      }

      var parsedAmount = extractAcbAmount(fullText);
      var msgTimeStr = Utilities.formatDate(msg.getDate(), "GMT+7", "yyyy-MM-dd HH:mm:ss");

      var existingUnmatchedRowNum = 0;
      for (var eu = 0; eu < unmatchedGdRows.length; eu++) {
        if (unmatchedGdRows[eu].msgId === msgId) {
          existingUnmatchedRowNum = unmatchedGdRows[eu].row;
          break;
        }
      }

      var matchedAnyOrder = false;

      // 4A. Kiểm tra khớp với đơn Đề Cương / Khóa Học đang chờ
      for (var p = 0; p < pendingOrders.length; p++) {
        var order = pendingOrders[p];
        if (order.matched) continue;

        if (isOrderMatchedInText(order.code, order.normCode, order.name, order.amount, parsedAmount, upperBody, normUpperBody)) {
          var amountOk = (parsedAmount === 0) || (parsedAmount >= order.amount);
          if (amountOk) {
            order.matched = true;
            matchedAnyOrder = true;
            matchedNewCount++;
            var actualAmt = parsedAmount > 0 ? parsedAmount : order.amount;
            hoanTatDonDeCuongHoacKhoaHoc(ss, order.sheet, order, actualAmt, parsedMemo, msgId, gdSheet, existingUnmatchedRowNum, msgTimeStr);
            processedMsgIds[msgId] = true;
          }
        }
      }

      // 4B. Kiểm tra khớp với đơn Đặt Cọc BTL đang CHỜ CỌC
      if (!matchedAnyOrder) {
        for (var bIdx = 0; bIdx < pendingBtl.length; bIdx++) {
          var bOrder = pendingBtl[bIdx];
          if (bOrder.matched) continue;
          var isBtlMatch = (
            isOrderMatchedInText(bOrder.code, bOrder.normCode, bOrder.name, bOrder.deposit, parsedAmount, upperBody, normUpperBody) ||
            isOrderMatchedInText(bOrder.cocCode, bOrder.normCocCode, bOrder.name, bOrder.deposit, parsedAmount, upperBody, normUpperBody)
          );
          if (isBtlMatch) {
            bOrder.matched = true;
            matchedAnyOrder = true;
            matchedNewCount++;
            var bActualAmt = parsedAmount > 0 ? parsedAmount : bOrder.deposit;
            hoanTatDonCocBtl(ss, btlSheet, bOrder, bActualAmt, parsedMemo, msgId, gdSheet, existingUnmatchedRowNum, msgTimeStr);
            processedMsgIds[msgId] = true;
          }
        }
      }

      // 4B-2. Kiểm tra khớp với đơn BTL ĐÃ CỌC đang chờ thu PHẦN CÒN LẠI (TTBTL... / TTTIEULUAN...)
      if (!matchedAnyOrder) {
        for (var fbIdx = 0; fbIdx < awaitingFinalBtl.length; fbIdx++) {
          var fOrder = awaitingFinalBtl[fbIdx];
          if (fOrder.matched) continue;
          var isFinalMatch = isOrderMatchedInText(fOrder.remainCode, fOrder.normRemainCode, fOrder.name, fOrder.remainAmt, parsedAmount, upperBody, normUpperBody);
          if (isFinalMatch && (parsedAmount === 0 || parsedAmount >= fOrder.remainAmt)) {
            fOrder.matched = true;
            matchedAnyOrder = true;
            matchedNewCount++;
            var fActualAmt = parsedAmount > 0 ? parsedAmount : fOrder.remainAmt;
            hoanTatThanhToanDuBtl(ss, btlSheet, fOrder, fActualAmt, parsedMemo, msgId, gdSheet, existingUnmatchedRowNum, msgTimeStr);
            processedMsgIds[msgId] = true;
          }
        }
      }

      // 4C. Nếu tiền VÀO STK 1074592167 (>0đ, không phải rút tiền/ghi nợ) nhưng khách quên ghi mã đơn -> Lưu & báo đối soát
      var hasCreditCue = (upperBody.indexOf("GHI CÓ") !== -1 || upperBody.indexOf("GHI CO") !== -1 || /\+\s*[0-9]{1,3}(?:[.,][0-9]{3})+/.test(upperBody));
      if (!matchedAnyOrder && !existingUnmatchedRowNum && parsedAmount > 0 && hasCreditCue) {
        var isVnGd = (gdSheet.getName() === "Lịch Sử Giao Dịch ACB");
        if (isVnGd) {
          gdSheet.appendRow([
            "'" + msgTimeStr, "ACB", "1074592167", "BIẾN ĐỘNG SỐ DƯ (+)",
            parsedAmount,
            parsedMemo + " [MSG:" + msgId + "]", "", "Chưa khớp mã đơn", "Email ACB (1074592167)"
          ]);
        } else {
          gdSheet.appendRow([
            "'" + msgTimeStr, "ACB", "1074592167", "BIẾN ĐỘNG SỐ DƯ (+)",
            parsedAmount,
            parsedMemo + " [MSG:" + msgId + "]"
          ]);
        }
        formatMasterRowOnWrite_(gdSheet, gdSheet.getLastRow());
        processedMsgIds[msgId] = true;

        if (parsedAmount > 0) {
          try {
            var propsUnm = PropertiesService.getScriptProperties();
            var unmKey = "TG_ACB_UNM_" + msgId;
            if (!propsUnm.getProperty(unmKey)) {
              propsUnm.setProperty(unmKey, String(new Date().getTime()));
              banTelegram(
                "💰 <b>NHẬN TIỀN ACB — CHƯA RÕ MÃ ĐƠN</b>\n" +
                "──────────\n\n" +
                "💵 Số tiền: <b>+" + parsedAmount.toLocaleString("vi-VN") + "đ</b>\n" +
                "🕒 Lúc: <code>" + escTgHtml(formatCompactTime_(msgTimeStr)) + "</code>\n" +
                "📝 Nội dung: <code>" + escTgHtml(String(parsedMemo || "").slice(0, 90)) + "</code>",
                {
                  reply_markup: {
                    inline_keyboard: [
                      [
                        { text: "🔨 Mở Đơn BTL", callback_data: "tg_open:btl" },
                        { text: "🎛️ Trạm Tổng", callback_data: "tg_open:menu" }
                      ]
                    ]
                  }
                }
              );
            }
          } catch (eTgUnm) {}
        }
      }
    }
  }

  var scanTimeDisp = Utilities.formatDate(new Date(), "GMT+7", "HH:mm:ss dd/MM/yyyy");
  var scanSummary = {
    scannedThreads: threads.length,
    matchedNew: matchedNewCount,
    unmatchedCount: Math.max(0, unmatchedGdRows.length - matchedNewCount),
    lastScanAt: scanTimeDisp
  };

  var scanCache = getScriptCacheSafe();
  if (scanCache) {
    try { scanCache.put("LAST_GMAIL_SCAN_TS_V7", String(new Date().getTime()), 60); } catch (eTs) {}
  }
  try {
    PropertiesService.getScriptProperties().setProperty("LAST_ACB_SCAN_SUMMARY_V16", JSON.stringify(scanSummary));
  } catch (eSumProp) {}

  if (matchedNewCount > 0) {
    try { dongBoTongQuanVaDoanhThuThang_(ss); } catch (eDashSync) {}
  }

  if (!fastMode) {
    try { kiemTraDonHoanThanh(ss); } catch (eBtlAfter) {}
    try { kiemTraVaGuiBaoCaoCuoiThang(ss); } catch (eMonthlyRev) {}
  }
  return scanSummary;
}

function hoanTatDonDeCuongHoacKhoaHoc(ss, oSheet, order, actualAmt, parsedMemo, msgId, gdSheet, existingGdRow, msgTimeStr) {
  oSheet = oSheet || order.sheet || getSheetByAliases_(ss, ["Đơn Hàng Đề Cương", "Don_De_Cuong"]);
  var product = timSanPham(ss, order.sku, order.itemName, actualAmt, order.driveId);
  var deliveredOk = giaoTaiLieuTuKhoPhu(order.email, order.name, order.code, product, actualAmt, order.type);

  var statusVal = order.isVn14 ? "Đã thanh toán" : "PAID_SUCCESS";
  var deliveryNote = deliveredOk
    ? "Đã bàn giao qua Email & Drive"
    : "Chưa gửi được Mail (Chờ cấp lại)";

  if (oSheet) {
    try { oSheet.getRange(order.row, order.statusCol1Based || 12).setValue(statusVal); } catch (eSt) {}
    try { oSheet.getRange(order.row, order.mailCol1Based || 13).setValue(deliveryNote); } catch (eMl) {}
    if (product && product.fileId) {
      try { oSheet.getRange(order.row, 14).setValue(product.fileId); } catch (eCol14) {}
    }
    formatMasterRowOnWrite_(oSheet, order.row);
  }

  capNhatTaiKhoanKhachHang(ss, order.email, order.name, order.phone, product.sku || order.sku, actualAmt, order.deviceId || "", "");

  var checkSkuDone = String((product && product.sku) ? product.sku : order.sku).toUpperCase();
  if (actualAmt >= 399000) checkSkuDone = "ALL-COURSES-399K";
  var isCourseDone = (checkSkuDone.indexOf("COURSE-") === 0 || checkSkuDone.indexOf("SUBJ-") === 0 || checkSkuDone === "ALL-COURSES-399K" || Boolean(COURSE_DRIVE_MAP[checkSkuDone]) || String(order.type || "").toUpperCase().indexOf("KHÓA") !== -1);
  var unlockedDone = isCourseDone ? expandUnlockedCourses([checkSkuDone]) : [];

  setOrderStatusCache(order.code, {
    ok: true,
    orderCode: order.code,
    status: "PAID_SUCCESS",
    paid: true,
    verified: true,
    email: order.email,
    sku: (product && product.sku) ? product.sku : order.sku,
    itemName: (product && product.name) ? product.name : order.itemName,
    driveUrl: product ? product.link : "",
    unlockedCourses: unlockedDone
  }, 21600);

  var cleanMemo = String(parsedMemo || "").replace(/\s*\[MSG:[^\]]+\]/g, "").trim();
  var fullMemoLog = cleanMemo + " [Đơn: " + order.code + " | " + order.email + "]" + (msgId ? (" [MSG:" + msgId + "]") : "");
  var tTime = msgTimeStr || Utilities.formatDate(new Date(), "GMT+7", "yyyy-MM-dd HH:mm:ss");
  var gdTargetRow = -1;
  if (existingGdRow && existingGdRow > 1) {
    gdTargetRow = existingGdRow;
    if (gdSheet.getName() === "Lịch Sử Giao Dịch ACB") {
      gdSheet.getRange(existingGdRow, 4, 1, 5).setValues([["Nhận tiền đơn " + order.code, actualAmt, fullMemoLog, "", "Đã khớp đơn & bàn giao"]]);
    } else {
      gdSheet.getRange(existingGdRow, 4, 1, 3).setValues([["NHẬN TIỀN ĐƠN " + order.code, actualAmt, fullMemoLog]]);
    }
  } else if (gdSheet.getName() === "Lịch Sử Giao Dịch ACB") {
    gdSheet.appendRow(["'" + tTime, "ACB", "1074592167", "Nhận tiền đơn " + order.code, actualAmt, fullMemoLog, "", "Đã khớp đơn & bàn giao", "Thông báo ACB (1074592167)"]);
    gdTargetRow = gdSheet.getLastRow();
  } else {
    gdSheet.appendRow(["'" + tTime, "ACB", "1074592167", "NHẬN TIỀN ĐƠN " + order.code, actualAmt, fullMemoLog]);
    gdTargetRow = gdSheet.getLastRow();
  }
  if (gdTargetRow > 1) formatMasterRowOnWrite_(gdSheet, gdTargetRow);

  try {
    var propsTg = PropertiesService.getScriptProperties();
    var tgKey = "TG_DONE_" + order.code;
    if (!propsTg.getProperty(tgKey)) {
      propsTg.setProperty(tgKey, String(new Date().getTime()));
      var headIcon = isCourseDone ? "🎓 <b>[ĐƠN KHÓA HỌC — ĐÃ THANH TOÁN &amp; BÀN GIAO]</b>" : "📄 <b>[ĐƠN ĐỀ CƯƠNG — ĐÃ THANH TOÁN &amp; BÀN GIAO]</b>";
      var mailBadge = deliveredOk
        ? "✅ Đã gửi Email &amp; mở quyền Google Drive thành công"
        : "⚠️ Đã nhận tiền — Cần kiểm tra/gửi lại Email bàn giao";
      var actionRow = [];
      if (!deliveredOk) {
        actionRow.push({ text: "📩 Cấp Lại Drive & Gửi Mail", callback_data: "tg_resend_doc:" + order.code });
      }
      actionRow.push({ text: "📄 Xem Đơn Đề Cương", callback_data: "tg_open:decuong" });
      actionRow.push({ text: "🎛️ Trạm Tổng", callback_data: "tg_open:menu" });

      banTelegram(
        headIcon + "\n" +
        "──────────\n" +
        "🆔 <code>" + escTgHtml(order.code) + "</code> · <b>+" + actualAmt.toLocaleString("vi-VN") + "đ</b>\n" +
        "👤 <b>" + escTgHtml(order.name) + "</b>" + (order.phone ? (" · <code>" + escTgHtml(order.phone) + "</code>") : "") + "\n" +
        "📧 <code>" + escTgHtml(order.email || "Chưa có Email") + "</code>\n" +
        "📚 " + escTgHtml((product ? product.name : order.itemName).slice(0, 50)) + "\n" +
        "📩 " + mailBadge,
        { reply_markup: { inline_keyboard: [actionRow] } }
      );
    }
  } catch (eTgDone) {}
}

function hoanTatDonCocBtl(ss, btlSheet, bOrder, bActualAmt, parsedMemo, msgId, gdSheet, existingGdRow, msgTimeStr) {
  var btlMatch = timFileBtlTheoDeTai(ss, bOrder.fileId || bOrder.code, bOrder.topic, "");
  if (btlMatch && btlMatch.fileId && !bOrder.fileId && btlMatch.fileId !== FOLDER_BTL_FULL_ID) {
    bOrder.fileId = btlMatch.fileId;
    try { btlSheet.getRange(bOrder.row, 11).setValue(btlMatch.fileId); } catch (eSetFid) {}
  }

  btlSheet.getRange(bOrder.row, 12, 1, 2).setValues([["ĐÃ CỌC", "Đã xác thực cọc qua Email ACB"]]);
  formatMasterRowOnWrite_(btlSheet, bOrder.row);

  var btlTime = msgTimeStr || Utilities.formatDate(new Date(), "GMT+7", "yyyy-MM-dd HH:mm:ss");
  var btlMonth = extractMonthYearGMT7_(btlTime) || Utilities.formatDate(new Date(), "GMT+7", "MM/yyyy");
  try {
    PropertiesService.getScriptProperties().setProperty("BTL_MONTH_" + bOrder.code, btlMonth);
  } catch (eBm) {}

  capNhatTaiKhoanKhachHang(ss, bOrder.email, bOrder.name, bOrder.phone, bOrder.code, bActualAmt, bOrder.deviceId || "", "");

  var previewId = (btlMatch && btlMatch.previewId) ? btlMatch.previewId : "";
  var previewUrl = (btlMatch && btlMatch.previewLink) ? btlMatch.previewLink : "";
  if (bOrder.email && bOrder.email.indexOf("@") !== -1) {
    if (previewId) {
      try { capQuyenNhieuIdDriveSongSong([previewId], bOrder.email, bOrder.code, "Bản xem trước BTL: " + bOrder.topic); } catch (ePrevPerm) {}
    }
    try {
      guiEmailXacNhanCocBtl(bOrder.email, bOrder.name, bOrder.code, bOrder.topic, bActualAmt, bOrder.deadline, previewUrl);
    } catch (eCocMail) {}
    try { guiEmailMoiDungAppMienPhiTccm(bOrder.email, bOrder.name, bOrder.code, "Đặt làm BTL: " + bOrder.topic); } catch (eBtlInv) {}
  }

  setOrderStatusCache(bOrder.code, {
    ok: true,
    orderCode: bOrder.code,
    orderType: "BTL",
    status: "ĐÃ CỌC",
    paid: true,
    verified: true,
    btlDelivered: false,
    topic: bOrder.topic,
    deadline: String(bOrder.deadline || ""),
    driveUrl: previewUrl,
    fullDriveUrl: "",
    previewDriveUrl: previewUrl
  }, 21600);

  var cleanMemo = String(parsedMemo || "").replace(/\s*\[MSG:[^\]]+\]/g, "").trim();
  var fullMemoLog = cleanMemo + " [Cọc BTL: " + bOrder.code + " | " + (bOrder.email || bOrder.phone) + "]" + (msgId ? (" [MSG:" + msgId + "]") : "");
  var gdCocRow = -1;
  if (existingGdRow && existingGdRow > 1) {
    gdCocRow = existingGdRow;
    if (gdSheet.getName() === "Lịch Sử Giao Dịch ACB") {
      gdSheet.getRange(existingGdRow, 4, 1, 5).setValues([["NHẬN CỌC BTL " + bOrder.code, bActualAmt, fullMemoLog, "", "Đã xác thực cọc BTL (" + bOrder.code + ")"]]);
    } else {
      gdSheet.getRange(existingGdRow, 4, 1, 3).setValues([["NHẬN CỌC BTL " + bOrder.code, bActualAmt, fullMemoLog]]);
    }
  } else if (gdSheet.getName() === "Lịch Sử Giao Dịch ACB") {
    gdSheet.appendRow(["'" + btlTime, "ACB", "1074592167", "NHẬN CỌC BTL " + bOrder.code, bActualAmt, fullMemoLog, "", "Đã xác thực cọc BTL (" + bOrder.code + ")", "Email ACB (1074592167)"]);
    gdCocRow = gdSheet.getLastRow();
  } else {
    gdSheet.appendRow(["'" + btlTime, "ACB", "1074592167", "NHẬN CỌC BTL " + bOrder.code, bActualAmt, fullMemoLog]);
    gdCocRow = gdSheet.getLastRow();
  }
  if (gdCocRow > 1) formatMasterRowOnWrite_(gdSheet, gdCocRow);

  try {
    var propsCoc = PropertiesService.getScriptProperties();
    var cocTgKey = "TG_BTL_COC_" + bOrder.code;
    if (!propsCoc.getProperty(cocTgKey)) {
      propsCoc.setProperty(cocTgKey, String(new Date().getTime()));
      var svcLabel = detectBtlServiceLabel_(bOrder.topic, bOrder.code);
      var tgBtlRemCode = bOrder.remainCode || buildBtlRemainCode_(bOrder.code);
      banTelegram(
        "🔨 <b>[ĐƠN " + escTgHtml(svcLabel.toUpperCase()) + " · ĐÃ CỌC]</b>\n" +
        "──────────\n" +
        "🆔 <code>" + escTgHtml(bOrder.code) + "</code> · Cọc <b>+" + bActualAmt.toLocaleString("vi-VN") + "đ</b>\n" +
        "👤 <b>" + escTgHtml(bOrder.name) + "</b>" + (bOrder.phone ? (" · <code>" + escTgHtml(bOrder.phone) + "</code>") : "") + "\n" +
        "📚 " + escTgHtml(bOrder.topic.replace(/^\[[^\]]+\]\s*/, "").slice(0, 65)) + "\n" +
        "⏰ Hạn: <b>" + escTgHtml(formatCompactTime_(bOrder.deadline) || "Theo YC") + "</b> · Còn: <b>" + (bOrder.remainAmt > 0 ? (bOrder.remainAmt.toLocaleString("vi-VN") + "đ") : "Chưa chốt") + "</b>" +
        (bOrder.reqFileUrl ? (" · <a href=\"" + escTgHtml(bOrder.reqFileUrl) + "\">📎File YC</a>") : ""),
        {
          chat_id: ADMIN_CHAT_ID,
          reply_markup: {
            inline_keyboard: [
              [
                { text: "💳 QR Thu Nốt", callback_data: "tg_qr:" + bOrder.code },
                { text: "✏️ Giá/File", callback_data: "tg_askprice:" + bOrder.code }
              ],
              [{ text: "🎛️ Trạm Tổng", callback_data: "tg_open:menu" }]
            ]
          }
        }
      );
      // Gửi Phiếu Nhận Đơn BTL vào nhóm nhân viên (ẩn số tiền, ẩn SĐT/Email khách)
      if (TELEGRAM_GROUP_ID && String(TELEGRAM_GROUP_ID) !== String(ADMIN_CHAT_ID)) {
        banTelegram(
          "🔨 <b>[PHIẾU NHẬN ĐƠN BTL MỚI · CHƯA AI NHẬN]</b>\n" +
          "──────────\n" +
          "🆔 Mã đơn: <code>" + escTgHtml(bOrder.code) + "</code>\n" +
          "📚 Đề tài: " + escTgHtml(bOrder.topic.replace(/^\[[^\]]+\]\s*/, "").slice(0, 80)) + "\n" +
          "⏰ Hạn nộp: <b>" + escTgHtml(formatCompactTime_(bOrder.deadline) || "Theo yêu cầu") + "</b>" +
          (bOrder.reqFileUrl ? ("\n📎 <a href=\"" + escTgHtml(bOrder.reqFileUrl) + "\">Mở File Yêu Cầu</a>") : ""),
          {
            chat_id: TELEGRAM_GROUP_ID,
            reply_markup: {
              inline_keyboard: [[
                { text: "🙋 Nhận Làm Đơn BTL", callback_data: "tg_claim_btl:" + bOrder.code }
              ]]
            }
          }
        );
      }
    }
  } catch (eTgCoc) {}
}

function hoanTatThanhToanDuBtl(ss, btlSheet, fOrder, fActualAmt, parsedMemo, msgId, gdSheet, existingGdRow, msgTimeStr) {
  // Đổi trạng thái từ ĐÃ CỌC sang HOÀN THÀNH BÀN GIAO và đưa Số Tiền Còn Lại về 0
  btlSheet.getRange(fOrder.row, 10).setValue(0);
  btlSheet.getRange(fOrder.row, 12, 1, 2).setValues([["HOÀN THÀNH BÀN GIAO", "Đã thanh toán đủ qua QR ACB — Đang mở khóa Drive"]]);
  formatMasterRowOnWrite_(btlSheet, fOrder.row);

  var cleanMemo = String(parsedMemo || "").replace(/\s*\[MSG:[^\]]+\]/g, "").trim();
  var fullMemoLog = cleanMemo + " [Thu đủ BTL: " + fOrder.code + " / " + fOrder.remainCode + " | " + (fOrder.email || fOrder.phone) + "]" + (msgId ? (" [MSG:" + msgId + "]") : "");
  var fTime = msgTimeStr || Utilities.formatDate(new Date(), "GMT+7", "yyyy-MM-dd HH:mm:ss");
  var fMonth = extractMonthYearGMT7_(fTime) || Utilities.formatDate(new Date(), "GMT+7", "MM/yyyy");
  try {
    PropertiesService.getScriptProperties().setProperty("BTL_MONTH_" + fOrder.code, fMonth);
  } catch (eFm) {}

  var gdFullRow = -1;
  if (existingGdRow && existingGdRow > 1) {
    gdFullRow = existingGdRow;
    if (gdSheet.getName() === "Lịch Sử Giao Dịch ACB") {
      gdSheet.getRange(existingGdRow, 4, 1, 5).setValues([["NHẬN PHẦN CÒN LẠI BTL " + fOrder.code, fActualAmt, fullMemoLog, "", "Đã thu đủ & hoàn thành bàn giao (" + fOrder.code + ")"]]);
    } else {
      gdSheet.getRange(existingGdRow, 4, 1, 3).setValues([["NHẬN PHẦN CÒN LẠI BTL " + fOrder.code, fActualAmt, fullMemoLog]]);
    }
  } else if (gdSheet.getName() === "Lịch Sử Giao Dịch ACB") {
    gdSheet.appendRow(["'" + fTime, "ACB", "1074592167", "NHẬN PHẦN CÒN LẠI BTL " + fOrder.code, fActualAmt, fullMemoLog, "", "Đã thu đủ & hoàn thành bàn giao (" + fOrder.code + ")", "Email ACB (1074592167)"]);
    gdFullRow = gdSheet.getLastRow();
  } else {
    gdSheet.appendRow(["'" + fTime, "ACB", "1074592167", "NHẬN PHẦN CÒN LẠI BTL " + fOrder.code, fActualAmt, fullMemoLog]);
    gdFullRow = gdSheet.getLastRow();
  }
  if (gdFullRow > 1) formatMasterRowOnWrite_(gdSheet, gdFullRow);

  // Ra lệnh ngay cho Nhà Kho Google Drive cấp quyền & gửi Email bàn giao đúng dịch vụ (BTL / Tiểu luận / Báo cáo) + báo Telegram 1 lần duy nhất
  var deliveredViaWarehouse = false;
  try {
    deliveredViaWarehouse = kiemTraDonHoanThanh(ss, fOrder.code, fActualAmt);
  } catch (eDeliv) {}

  if (!deliveredViaWarehouse) {
    try {
      var propsF = PropertiesService.getScriptProperties();
      var tgKeyF = "TG_BTL_FULL_DONE_" + fOrder.code;
      if (!propsF.getProperty(tgKeyF)) {
        propsF.setProperty(tgKeyF, String(new Date().getTime()));
        var svcName = detectBtlServiceLabel_(fOrder.topic, fOrder.code);
        banTelegram(
          "🎉 <b>[THANH TOÁN HOÀN TẤT — CHỜ BỔ SUNG EMAIL ĐỂ GIAO " + escTgHtml(svcName.toUpperCase()) + "]</b>\n" +
          "━━━━━━━━━━━━━━━━━━\n" +
          "🆔 Mã đơn: <code>" + escTgHtml(fOrder.code) + "</code> · Vừa thu nốt: <b>+" + fActualAmt.toLocaleString("vi-VN") + " VNĐ</b>\n" +
          "👤 Khách hàng: <b>" + escTgHtml(fOrder.name) + "</b>" + (fOrder.phone ? (" · 📞 <code>" + escTgHtml(fOrder.phone) + "</code>") : "") + "\n" +
          "⚠️ <i>Đơn đã chuyển sang HOÀN THÀNH BÀN GIAO nhưng chưa có Gmail khách để mở khóa Drive — bấm nút bên dưới để điền Gmail &amp; giao bài ngay!</i>",
          {
            reply_markup: {
              inline_keyboard: [[
                { text: "✏️ Điền Email & Giao Ngay", callback_data: "tg_askprice:" + fOrder.code },
                { text: "🎛️ Trạm Tổng", callback_data: "tg_open:menu" }
              ]]
            }
          }
        );
      }
    } catch (eTgF) {}
  }
}

function guiEmailXacNhanCocBtl(email, name, orderCode, topic, depositAmt, deadlineStr, previewUrl) {
  if (!email || email.indexOf("@") === -1) return;
  var htmlBody =
    '<div style="max-width:580px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;background:#f8fafc;padding:16px;">' +
      '<div style="background:linear-gradient(135deg,#0D1677 0%,#1e3a8a 100%);padding:28px 24px;text-align:center;border-radius:14px 14px 0 0;">' +
        '<div style="display:inline-block;background:rgba(255,255,255,0.15);color:#fde047;padding:4px 14px;border-radius:999px;font-size:11px;font-weight:bold;letter-spacing:1px;margin-bottom:10px;">ĐIỆP VIÊN TÀI LIỆU • DỊCH VỤ HỌC THUẬT</div>' +
        '<h1 style="color:#ffffff;margin:0;font-size:20px;">XÁC NHẬN ĐẶT CỌC BTL &amp; BẢN XEM TRƯỚC 🎓</h1>' +
      '</div>' +
      '<div style="padding:26px 24px;background:#ffffff;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 14px 14px;">' +
        '<p style="color:#1e293b;font-size:15px;margin-top:0;">Xin chào <b>' + (name || "Bạn") + '</b>,</p>' +
        '<p style="color:#334155;font-size:14px;line-height:1.6;">Hệ thống đã xác nhận thành công khoản đặt cọc <b>' + Number(depositAmt || 50000).toLocaleString("vi-VN") + ' VNĐ</b> cho đơn đặt làm Bài Tập Lớn / Tiểu Luận <b>#' + orderCode + '</b>:</p>' +
        '<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:14px 16px;margin:16px 0;font-size:13px;color:#1e293b;line-height:1.7;">' +
          '• <b>Mã đơn:</b> #' + orderCode + '<br>' +
          '• <b>Đề tài:</b> ' + (topic || "Bài Tập Lớn / Tiểu Luận") + '<br>' +
          '• <b>Hạn bàn giao tự động (Deadline):</b> <b>' + (deadlineStr || "Đúng hạn cam kết") + '</b>' +
        '</div>' +
        (previewUrl ? (
          '<div style="border-left:4px solid #2563eb;padding:16px 20px;margin:20px 0;background:#eff6ff;border-radius:10px;">' +
            '<div style="font-size:13px;color:#1e40af;font-weight:bold;margin-bottom:8px;">👁️ BẢN XEM TRƯỚC / ĐỀ CƯƠNG KHUNG TRÊN GOOGLE DRIVE:</div>' +
            '<a href="' + previewUrl + '" style="display:inline-block;background:#2563eb;color:#ffffff;font-weight:bold;padding:11px 22px;border-radius:8px;text-decoration:none;font-size:14px;">📂 MỞ BẢN XEM TRƯỚC TRÊN GOOGLE DRIVE</a>' +
            '<p style="font-size:12px;color:#475569;margin:10px 0 0;">📌 Khi đến đúng hạn nộp (Deadline), hệ thống sẽ <b>tự động mở quyền File Full hoàn chỉnh</b> và gửi thẳng vào Gmail <b>' + email + '</b> của bạn!</p>' +
          '</div>'
        ) : '') +
        '<div style="margin-top:22px;padding-top:14px;border-top:1px dashed #e2e8f0;font-size:12px;color:#64748b;text-align:center;">' +
          '🌐 Website: <a href="https://diepvientailieu.store" style="color:#2563eb;font-weight:bold;">diepvientailieu.store</a> &nbsp;|&nbsp; 💬 Zalo Học Thuật 24/7: <b>0792 453 169</b>' +
        '</div>' +
      '</div>' +
    '</div>';
  MailApp.sendEmail({
    to: email,
    name: "Điệp Viên Tài Liệu",
    replyTo: "diepvientailieu@gmail.com",
    subject: "[ĐIỆP VIÊN TÀI LIỆU] Đã nhận cọc BTL #" + orderCode + " — Hẹn bàn giao tự động đúng hạn",
    htmlBody: htmlBody
  });
}

function isAcbOutgoingOrWithdrawal_(fullText, parsedMemo) {
  var upper = String(fullText || "").toUpperCase();
  var memoUpper = String(parsedMemo || "").toUpperCase();
  var combined = upper + " " + memoUpper;
  var hasOrderCode = /\b(?:DC|COC|TT|KH|DV)[A-Z0-9]{3,20}\b/.test(combined);

  var hasExplicitDebit = (
    combined.indexOf("GHI NỢ") !== -1 ||
    combined.indexOf("GHI NO") !== -1 ||
    combined.indexOf("RÚT TIỀN") !== -1 ||
    combined.indexOf("RUT TIEN") !== -1 ||
    combined.indexOf("CHUYỂN TIỀN ĐI") !== -1 ||
    combined.indexOf("CHUYEN TIEN DI") !== -1 ||
    combined.indexOf("TRỪ TIỀN") !== -1 ||
    combined.indexOf("GIAO DỊCH TRỪ") !== -1 ||
    /LATEST TRANSACTION:\s*DEBIT/i.test(upper)
  );
  if (hasExplicitDebit) return true;

  var hasExplicitCredit = (
    combined.indexOf("GHI CÓ") !== -1 ||
    combined.indexOf("GHI CO") !== -1 ||
    /LATEST TRANSACTION:\s*CREDIT/i.test(upper) ||
    /\+\s*[0-9]{1,3}(?:[.,][0-9]{3})+\s*(?:VND|VNĐ|Đ)/.test(upper)
  );
  if (hasExplicitCredit && hasOrderCode) return false;

  // Chỉ coi là số tiền âm khi có dấu trừ đi liền số tiền hàng nghìn có đơn vị/phân cách (không bắt nhầm "-GD-376116" hay "-041226")
  if (/(?:SỐ TIỀN|SO TIEN|BIẾN ĐỘNG|BIEN DONG|GHI NỢ|GHI NO|DEBIT)\s*:?\s*-\s*\d{1,3}(?:[.,]\d{3})+/i.test(upper)) {
    return true;
  }
  if (!hasExplicitCredit && /(?:^|[\s:(])-\s*\d{1,3}(?:[.,]\d{3})+(?:\s*(?:VND|VNĐ|Đ))/i.test(upper)) {
    return true;
  }

  if (!hasOrderCode && (
    combined.indexOf("TRINH DUC THINH CHUYEN") !== -1 ||
    combined.indexOf("THANH TOAN HOA DON") !== -1 ||
    combined.indexOf("THANH TOÁN HÓA ĐƠN") !== -1
  )) {
    return true;
  }

  return false;
}

function extractAcbAmount(text) {
  if (!text) return 0;
  var patterns = [
    /\+\s*([0-9]{1,3}(?:[.,][0-9]{3})+)\s*(?:VND|VNĐ|Đ)/i,
    /ghi\s*c[oó]\s*:?\s*\+?\s*([0-9]{1,3}(?:[.,][0-9]{3})+)/i,
    /s[oố]\s*ti[eề]n\s*(?:giao\s*d[iị]ch|ghi\s*c[oó]|bi[eế]n\s*đ[oộ]ng)?\s*:?\s*\+?\s*([0-9]{1,3}(?:[.,][0-9]{3})+)/i,
    /GD\s*:?\s*\+\s*([0-9]{1,3}(?:[.,][0-9]{3})+)/i,
    /\+\s*([0-9]{4,9})\s*(?:VND|VNĐ)/i
  ];
  for (var i = 0; i < patterns.length; i++) {
    var m = text.match(patterns[i]);
    if (m && m[1]) {
      var raw = m[1].replace(/[.,]00$/, "");
      var digits = raw.replace(/[^0-9]/g, "");
      var val = parseInt(digits, 10);
      if (val >= 1000) return val;
    }
  }
  return 0;
}

function extractAcbMemo(text, subject) {
  if (!text) return subject || "Biến động số dư ACB";
  var patterns = [
    /N[oộ]i\s*dung\s*(?:giao\s*d[iị]ch|chuy[eể]n\s*kho[aả]n|CK)?\s*:?\s*([^\n\r.]{3,140})/i,
    /ND\s*:?\s*([^\n\r]{3,140})/i,
    /Di[eễ]n\s*gi[aả]i\s*:?\s*([^\n\r]{3,140})/i,
    /Mo\s*ta\s*:?\s*([^\n\r]{3,140})/i
  ];
  for (var i = 0; i < patterns.length; i++) {
    var m = text.match(patterns[i]);
    if (m && m[1]) {
      return m[1].trim().substring(0, 120);
    }
  }
  var dvMatch = text.match(/((?:DV|DC|COC|BTL)[A-Z0-9_]{3,20}[^\n\r]{0,60})/i);
  if (dvMatch && dvMatch[1]) return dvMatch[1].trim();
  return (subject || "Thông báo biến động số dư ACB").trim();
}

// =========================================================================
// 5. LƯU TRỮ DỮ LIỆU KHÁCH HÀNG SIÊU TỐC (BATCH 1-CALL + HÀNG ĐỢI NGẦM 3 BẢNG)
// =========================================================================
function capNhatTaiKhoanKhachHang(ss, email, name, phone, sku, amount, deviceId, deviceName) {
  var cleanEm = String(email || "").trim().toLowerCase();
  var cleanPh = sanitizeCustomerPhone(phone || "");
  if ((!cleanEm || cleanEm.indexOf("@") === -1) && !cleanPh) return;
  var paidAmt = Number(String(amount || "0").replace(/[^0-9]/g, "")) || 0;
  var normSku = String(sku || "").trim().toUpperCase();
  if (paidAmt >= 399000) normSku = "ALL-COURSES-399K";
  var isCourse = (
    normSku.indexOf("COURSE-") === 0 ||
    normSku.indexOf("SUBJ-") === 0 ||
    normSku.indexOf("DV69") === 0 ||
    normSku.indexOf("DV199") === 0 ||
    normSku === "DVFULL399" ||
    normSku === "ALL-COURSES-399K" ||
    Boolean(COURSE_DRIVE_MAP[normSku])
  );
  dongBoHoSoKhachHangChuan(ss, {
    email: cleanEm,
    name: name,
    phone: cleanPh,
    deviceId: deviceId,
    deviceName: deviceName,
    status: "PAID_VERIFIED_BANK_EMAIL",
    addCourseSku: isCourse ? normSku : "",
    addDocSku: (!isCourse && normSku) ? normSku : "",
    paidAmount: paidAmt,
    allowRegisterNew: true,
    source: "Xác thực thanh toán ACB"
  });
}

function dongBoHoSoKhachHangChuan(ss, info) {
  if (!info) return;
  var cleanEmail = String(info.email || "").trim().toLowerCase();
  if (cleanEmail.indexOf("@") === -1) cleanEmail = "";
  if (cleanEmail === "sinhvien@gmail.com" || cleanEmail === "pro.unlimited@diepvienstudy.ai") return;

  var cleanPhone = sanitizeCustomerPhone(info.phone || "");
  if (!cleanEmail && !cleanPhone) return;

  ss = ss || getMasterSpreadsheet();
  var cleanName = String(info.name || "").trim();
  if (cleanName === "Khách Hàng" || cleanName === "Sinh Viên" || cleanName === "Học Viên Điệp Viên") cleanName = "";
  var extractedDev = extractDeviceIdFromInputs(info.deviceId || info.deviceLock || "", info.phone || "");
  var nowStr = info.updatedAt || Utilities.formatDate(new Date(), "GMT+7", "yyyy-MM-dd HH:mm:ss");
  var sourceStr = String(info.source || "Website Điệp Viên Tài Liệu").trim();
  var devNameStr = String(info.deviceName || "Thiết bị kích hoạt").trim();
  var paidAddAmt = Number(info.paidAmount || 0) || 0;
  var allowRegisterNew = (info.allowRegisterNew !== false);

  // 1. Cập nhật bảng phụ TaiKhoan_KhachHang nếu tồn tại (tương thích ngược)
  var tkSheet = ss.getSheetByName("TaiKhoan_KhachHang");
  var rowRecord = null;
  if (tkSheet && cleanEmail) {
    var tkData = tkSheet.getDataRange().getValues();
    var foundIdx = -1;
    for (var i = 1; i < tkData.length; i++) {
      if (String(tkData[i][0] || "").trim().toLowerCase() === cleanEmail) {
        foundIdx = i + 1;
        var exName = cleanName || String(tkData[i][1] || "").trim() || "Học Viên Điệp Viên";
        var exPhone = cleanPhone || sanitizeCustomerPhone(tkData[i][2]);
        var exPass = String(info.password || tkData[i][3] || "").trim();
        var exStatus = (info.status === "PAID_VERIFIED_BANK_EMAIL" || String(tkData[i][4] || "") === "PAID_VERIFIED_BANK_EMAIL")
          ? "PAID_VERIFIED_BANK_EMAIL"
          : (info.status || String(tkData[i][4] || "") || "REGISTERED");
        var curCourses = String(info.unlockedCourses !== undefined ? info.unlockedCourses : (tkData[i][5] || "")).split(",").map(function(s){return s.trim();}).filter(Boolean);
        if (info.addCourseSku && curCourses.indexOf(info.addCourseSku) === -1) curCourses.push(info.addCourseSku);
        if (curCourses.length > 0) curCourses = expandUnlockedCourses(curCourses);
        var curDocs = String(info.purchasedDocs !== undefined ? info.purchasedDocs : (tkData[i][6] || "")).split(",").map(function(s){return s.trim();}).filter(Boolean);
        if (info.addDocSku && curDocs.indexOf(info.addDocSku) === -1) curDocs.push(info.addDocSku);
        var exLock = String(tkData[i][9] || "").trim() || extractDeviceIdFromInputs("", tkData[i][2]);
        if (extractedDev) exLock = upsertSlotTag(exLock, (extractedDev.indexOf("DVS-WB-") === 0 ? "WB" : "HW"), extractedDev);
        var exDevLabel = String(tkData[i][10] || "").trim() || (extractedDev ? (devNameStr + " (" + nowStr + ")") : "");
        rowRecord = [cleanEmail, exName, exPhone ? "'" + exPhone : "", exPass, exStatus, curCourses.join(", "), curDocs.join(", "), String(tkData[i][7] || sourceStr), nowStr, exLock, exDevLabel];
        tkSheet.getRange(foundIdx, 1, 1, 11).setValues([rowRecord]);
        break;
      }
    }
    if (foundIdx === -1 && allowRegisterNew) {
      var initC = info.unlockedCourses ? String(info.unlockedCourses).split(",").map(function(s){return s.trim();}).filter(Boolean) : [];
      if (info.addCourseSku && initC.indexOf(info.addCourseSku) === -1) initC.push(info.addCourseSku);
      if (initC.length > 0) initC = expandUnlockedCourses(initC);
      var newLock = extractedDev ? upsertSlotTag("", (extractedDev.indexOf("DVS-WB-") === 0 ? "WB" : "HW"), extractedDev) : "";
      rowRecord = [cleanEmail, cleanName || "Học Viên Điệp Viên", cleanPhone ? "'" + cleanPhone : "", String(info.password || ""), info.status || "REGISTERED", initC.join(", "), info.purchasedDocs || info.addDocSku || "", sourceStr, nowStr, newLock, newLock ? (devNameStr + " (" + nowStr + ")") : ""];
      tkSheet.appendRow(rowRecord);
    }
  }

  var cache = getScriptCacheSafe();
  if (cache && cleanEmail) {
    try { cache.remove("CUST_SYNC_V7_" + cleanEmail); } catch (eRm) {}
  }

  // 2. LƯU TRỮ CHUẨN 1 LẦN DUY NHẤT TRÊN 'Thông Tin Khách Hàng' (KHÔNG GHI LẶP, CHỈ BÁO TELEGRAM KHI KHÁCH MỚI LẦN ĐẦU)
  try {
    var mcTab = ss.getSheetByName("Thông Tin Khách Hàng");
    if (mcTab) {
      var mcData = mcTab.getDataRange().getValues();
      var mcIdx = -1;
      for (var j = 1; j < mcData.length; j++) {
        var rEm = String(mcData[j][0] || "").trim().toLowerCase();
        var rPh = sanitizeCustomerPhone(mcData[j][2]);
        if ((cleanEmail && rEm === cleanEmail) || (cleanPhone && cleanPhone.length >= 9 && rPh === cleanPhone)) {
          mcIdx = j + 1;
          break;
        }
      }

      if (mcIdx > 0) {
        // KHÁCH ĐÃ CÓ TRONG HỆ THỐNG: Tuyệt đối KHÔNG ghi lặp dòng mới và KHÔNG thông báo lại lên Telegram!
        // Chỉ âm thầm cập nhật quyền mở khóa sản phẩm / thiết bị / cộng dồn chi tiêu nếu vừa phát sinh thanh toán thật.
        var prevMc = mcData[mcIdx - 1];
        var existEm = String(prevMc[0] || "").trim().toLowerCase();
        var existNm = String(prevMc[1] || "").trim();
        var existPh = sanitizeCustomerPhone(prevMc[2]);
        var existOrders = Number(String(prevMc[3] || "0").replace(/[^0-9]/g, "")) || 0;
        var existSpent = Number(String(prevMc[4] || "0").replace(/[^0-9]/g, "")) || 0;
        var existSt = String(prevMc[5] || "Đã đăng ký").trim();
        var existProds = String(prevMc[6] || "").split(",").map(function(s){return s.trim();}).filter(Boolean);
        var existLock = String(prevMc[9] || "").trim();
        var existDevLbl = String(prevMc[10] || "").trim();

        var needSilentUpdate = false;
        if (cleanEmail && (!existEm || existEm.indexOf("@") === -1)) { existEm = cleanEmail; needSilentUpdate = true; }
        if (cleanName && (!existNm || existNm === "Học Viên Điệp Viên" || existNm === "Khách Hàng")) { existNm = cleanName; needSilentUpdate = true; }
        if (cleanPhone && !existPh) { existPh = cleanPhone; needSilentUpdate = true; }
        if (info.addCourseSku && existProds.indexOf(info.addCourseSku) === -1) { existProds.push(info.addCourseSku); needSilentUpdate = true; }
        if (info.addDocSku && existProds.indexOf(info.addDocSku) === -1) { existProds.push(info.addDocSku); needSilentUpdate = true; }
        if (paidAddAmt > 0) {
          existOrders += 1;
          existSpent += paidAddAmt;
          existSt = "Đã thanh toán (Xác thực ACB)";
          needSilentUpdate = true;
        }
        if (extractedDev) {
          var mergedLock = upsertSlotTag(existLock, (extractedDev.indexOf("DVS-WB-") === 0 ? "WB" : "HW"), extractedDev);
          if (mergedLock !== existLock) {
            existLock = mergedLock;
            if (!existDevLbl) existDevLbl = devNameStr + " (" + nowStr + ")";
            needSilentUpdate = true;
          }
        }

        if (needSilentUpdate) {
          mcTab.getRange(mcIdx, 1, 1, 11).setValues([[
            existEm || (cleanPhone ? ("sdt_" + cleanPhone) : ""),
            existNm || "Học Viên Điệp Viên",
            existPh ? ("'" + existPh) : "",
            existOrders,
            existSpent,
            existSt,
            existProds.join(", "),
            prevMc[7] || sourceStr,
            "'" + nowStr,
            existLock,
            existDevLbl
          ]]);
          formatMasterRowOnWrite_(mcTab, mcIdx);
        }
      } else if (allowRegisterNew) {
        // KHÁCH HÀNG MỚI LẦN ĐẦU TIÊN TRÊN HỆ THỐNG -> Lưu đúng 1 dòng & Báo Telegram đúng 1 lần duy nhất!
        var newProds = [];
        if (info.addCourseSku) newProds.push(info.addCourseSku);
        if (info.addDocSku && newProds.indexOf(info.addDocSku) === -1) newProds.push(info.addDocSku);
        var newStVn = paidAddAmt > 0 ? "Đã thanh toán (Xác thực ACB)" : "Đã đăng ký";
        var newLockMc = extractedDev ? upsertSlotTag("", (extractedDev.indexOf("DVS-WB-") === 0 ? "WB" : "HW"), extractedDev) : "";
        var dispNameNew = cleanName || "Học Viên Điệp Viên";

        mcTab.appendRow([
          cleanEmail || ("sdt_" + cleanPhone),
          dispNameNew,
          cleanPhone ? ("'" + cleanPhone) : "",
          paidAddAmt > 0 ? 1 : 0,
          paidAddAmt > 0 ? paidAddAmt : 0,
          newStVn,
          newProds.join(", "),
          sourceStr,
          "'" + nowStr,
          newLockMc,
          newLockMc ? (devNameStr + " (" + nowStr + ")") : "",
          "Hồ sơ gốc duy nhất (Lưu 1 lần)"
        ]);
        formatMasterRowOnWrite_(mcTab, mcTab.getLastRow());

        try {
          var pProps = PropertiesService.getScriptProperties();
          var uniqId = cleanEmail || cleanPhone;
          var onceKey = "TG_NEW_CUST_ONCE_" + Utilities.base64EncodeWebSafe(uniqId).slice(0, 44);
          if (!pProps.getProperty(onceKey)) {
            pProps.setProperty(onceKey, String(new Date().getTime()));
            banTelegram(
              "👤 <b>[KHÁCH HÀNG MỚI ĐĂNG KÝ TRÊN HỆ THỐNG]</b>\n" +
              "━━━━━━━━━━━━━━━━━━\n" +
              "🪪 Họ và tên: <b>" + escTgHtml(dispNameNew) + "</b>\n" +
              (cleanPhone ? ("📞 Số điện thoại: <code>" + escTgHtml(cleanPhone) + "</code>\n") : "") +
              (cleanEmail ? ("📧 Email: <code>" + escTgHtml(cleanEmail) + "</code>\n") : "") +
              "🌐 Kênh đăng ký: <i>" + escTgHtml(sourceStr) + "</i> · 🕒 <code>" + escTgHtml(nowStr) + "</code>",
              {
                reply_markup: {
                  inline_keyboard: [[
                    { text: "👤 Danh Sách Khách Hàng", callback_data: "tg_open:customers" },
                    { text: "🎛️ Trạm Tổng", callback_data: "tg_open:menu" }
                  ]]
                }
              }
            );
          }
        } catch (eTgNewCust) {}
      }
    }
  } catch (eMc) {}

  if (rowRecord && cleanEmail) {
    enqueueCustomerBackupMirror(cleanEmail, rowRecord);
  }
}

function extractSlotTag(rawLockStr, prefix) {
  var s = String(rawLockStr || "");
  var re = new RegExp("\\[" + prefix + ":([^\\]]+)\\]");
  var m = s.match(re);
  if (m && m[1]) return m[1].trim();
  if (prefix === "HW" && s.indexOf("DVS-HW-") === 0 && s.indexOf("[") === -1) return s.trim();
  if (prefix === "WB" && s.indexOf("DVS-WB-") === 0 && s.indexOf("[") === -1) return s.trim();
  return "";
}

function upsertSlotTag(rawLockStr, prefix, devId) {
  var hw = extractSlotTag(rawLockStr, "HW");
  var wb = extractSlotTag(rawLockStr, "WB");
  if (prefix === "HW") hw = devId;
  if (prefix === "WB") wb = devId;
  var parts = [];
  if (hw) parts.push("[HW:" + hw + "]");
  if (wb) parts.push("[WB:" + wb + "]");
  return parts.join(" ");
}

function kiemTraVaKhoaThietBiApp(ss, rawEmail, rawDeviceId, rawDeviceName) {
  var targetEmail = String(rawEmail || "").trim().toLowerCase();
  var deviceId = String(rawDeviceId || "").trim();
  var deviceName = String(rawDeviceName || "App Điệp Viên Study").trim();
  var nowStr = Utilities.formatDate(new Date(), "GMT+7", "yyyy-MM-dd HH:mm:ss");
  var slotPrefix = (deviceId.indexOf("DVS-WB-") === 0) ? "WB" : "HW";

  var custObj = {
    email: targetEmail,
    name: "",
    phone: "",
    unlockedCourses: [],
    purchasedDocs: [],
    btlOrders: [],
    boundDeviceId: ""
  };

  if (!targetEmail || targetEmail.indexOf("@") === -1) {
    return { ok: false, errorCode: "INVALID_EMAIL", message: "Vui lòng nhập đúng địa chỉ Email đã đăng ký khóa học." };
  }

  var tkSheet = getSheetByAliases_(ss, ["Thông Tin Khách Hàng", "TaiKhoan_KhachHang"]);
  var isVnCustTab = Boolean(tkSheet && tkSheet.getName() === "Thông Tin Khách Hàng");
  var unlockedColIdx = isVnCustTab ? 6 : 5;
  var tkData = tkSheet ? tkSheet.getDataRange().getValues() : [];
  var targetRowIdx = -1;
  var rawBoundLock = "";

  // 1. Kiểm tra xem thiết bị (deviceId) này đã bị khóa cứng vào một tài khoản Email khác chưa (Chống dùng 2 tài khoản trên 1 máy)
  if (deviceId && tkData.length > 1) {
    for (var k = 1; k < tkData.length; k++) {
      var rEmail = String(tkData[k][0] || "").trim().toLowerCase();
      var rDevLock = String(tkData[k][9] || "").trim() || extractDeviceIdFromInputs("", tkData[k][2]);
      var rSlotDev = extractSlotTag(rDevLock, slotPrefix);
      if (rEmail && rEmail.indexOf("@") !== -1 && rEmail !== targetEmail && rSlotDev && rSlotDev === deviceId) {
        return {
          ok: false,
          deviceLocked: true,
          errorCode: "MACHINE_BOUND_TO_OTHER_EMAIL",
          email: targetEmail,
          boundEmail: rEmail,
          boundDeviceId: deviceId,
          customer: { email: targetEmail, name: "", unlockedCourses: [], purchasedDocs: [] },
          message: "⛔ BẢO MẬT 1 THIẾT BỊ: Thiết bị này (" + deviceId + ") đã được gắn cố định với tài khoản [" + rEmail + "]. Không thể dùng chung 2 tài khoản trên cùng 1 máy!"
        };
      }
      if (rEmail === targetEmail) {
        targetRowIdx = k + 1;
        custObj.name = String(tkData[k][1] || "");
        custObj.phone = sanitizeCustomerPhone(tkData[k][2]);
        var cList = String(tkData[k][unlockedColIdx] || "").split(",").map(function(s) { return s.trim(); }).filter(function(s) {
          return s && (s.indexOf("COURSE-") === 0 || s.indexOf("SUBJ-") === 0 || s.indexOf("DV") === 0 || s === "ALL-COURSES-399K" || Boolean(COURSE_DRIVE_MAP[s]));
        });
        custObj.unlockedCourses = cList;
        rawBoundLock = rDevLock;
      }
    }
  } else if (tkData.length > 1) {
    for (var t = 1; t < tkData.length; t++) {
      if (String(tkData[t][0] || "").trim().toLowerCase() === targetEmail) {
        targetRowIdx = t + 1;
        custObj.name = String(tkData[t][1] || "");
        custObj.phone = sanitizeCustomerPhone(tkData[t][2]);
        var cList2 = String(tkData[t][unlockedColIdx] || "").split(",").map(function(s) { return s.trim(); }).filter(function(s) {
          return s && (s.indexOf("COURSE-") === 0 || s.indexOf("SUBJ-") === 0 || s.indexOf("DV") === 0 || s === "ALL-COURSES-399K" || Boolean(COURSE_DRIVE_MAP[s]));
        });
        custObj.unlockedCourses = cList2;
        rawBoundLock = String(tkData[t][9] || "").trim() || extractDeviceIdFromInputs("", tkData[t][2]);
        break;
      }
    }
  }

  // 2. Quét cả 'Đơn Hàng Đề Cương' & 'Đơn Hàng Khóa Học' để đồng bộ 100% đơn đã thanh toán
  var docTabsSync = getAllDocOrderSheets_(ss);
  for (var dtIdx = 0; dtIdx < docTabsSync.length; dtIdx++) {
    var dcData = docTabsSync[dtIdx].getDataRange().getValues();
    for (var d = 1; d < dcData.length; d++) {
      var pOrd = parseDocOrderRow_(dcData[d], d + 1, docTabsSync[dtIdx]);
      if (pOrd && pOrd.email === targetEmail && pOrd.isPaid) {
        var dSku = pOrd.sku.toUpperCase();
        if (!custObj.name) custObj.name = pOrd.name;
        if (!custObj.phone) custObj.phone = pOrd.phone;
        if (pOrd.amount >= 399000) dSku = "ALL-COURSES-399K";
        if (dSku.indexOf("COURSE-") === 0 || dSku.indexOf("SUBJ-") === 0 || dSku.indexOf("DV69") === 0 || dSku.indexOf("DV199") === 0 || dSku === "DVFULL399" || dSku === "ALL-COURSES-399K" || COURSE_DRIVE_MAP[dSku]) {
          if (custObj.unlockedCourses.indexOf(dSku) === -1) custObj.unlockedCourses.push(dSku);
        }
        var prod = timSanPham(ss, dSku, pOrd.itemName, pOrd.amount, pOrd.driveId);
        custObj.purchasedDocs.push({
          orderCode: pOrd.code,
          sku: dSku,
          title: pOrd.itemName,
          driveUrl: prod ? prod.link : ""
        });
      }
    }
  }

  // 2B. Quét bảng 'Đơn Hàng Bài Tập Lớn' để trả về danh sách đơn BTL của khách kèm QR thu nốt chuẩn PNG
  var btlSheet = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
  if (btlSheet) {
    var btlData = btlSheet.getDataRange().getValues();
    for (var b = 1; b < btlData.length; b++) {
      var br = btlData[b];
      var bEmail = String(br[3] || "").trim().toLowerCase();
      if (bEmail === targetEmail) {
        var bCodeSync = String(br[0] || "").trim();
        var bFileId = extractDriveId(br[10]);
        var bStatus = String(br[11] || "").trim();
        var bTotS = Number(String(br[7] || "0").replace(/[^0-9]/g, "")) || 0;
        var bDepS = Number(String(br[8] || "50000").replace(/[^0-9]/g, "")) || 50000;
        var bRemAmt = Number(String(br[9] || "0").replace(/[^0-9]/g, "")) || (bTotS > 0 ? Math.max(0, bTotS - bDepS) : 0);
        if (bStatus.toUpperCase().indexOf("HOÀN") !== -1 || bStatus.toUpperCase().indexOf("ĐỦ") !== -1 || bStatus.toUpperCase().indexOf("GIAO") !== -1) bRemAmt = 0;
        var bRemCode = (br.length >= 17 && String(br[16] || "").trim()) ? String(br[16] || "").trim() : buildBtlRemainCode_(bCodeSync);
        var bRemQr = bRemAmt > 0 ? buildBtlRemainQrUrl_("1074592167", bRemAmt, bRemCode) : "";
        var bReqUrl = br.length >= 16 ? String(br[15] || "").trim() : "";
        var isFullDeliv = (bRemAmt === 0 && (bStatus.toUpperCase().indexOf("HOÀN") !== -1 || bStatus.toUpperCase().indexOf("GIAO") !== -1 || String(br[12] || "").toUpperCase().indexOf("ĐÃ BÀN GIAO") !== -1));
        custObj.btlOrders.push({
          orderCode: bCodeSync,
          topic: String(br[5] || "").trim(),
          deadline: formatShortTimeGMT7_(br[6]),
          status: bStatus,
          remainAmt: bRemAmt,
          remainCode: bRemCode,
          remainQrUrl: bRemQr,
          reqFileUrl: bReqUrl,
          driveUrl: (isFullDeliv && bFileId) ? ("https://drive.google.com/file/d/" + bFileId + "/view") : ""
        });
      }
    }
  }

  custObj.unlockedCourses = expandUnlockedCourses(custObj.unlockedCourses);

  // 3. KIỂM TRA KHÓA CỨNG 1 THIẾT BỊ (1-DEVICE LOCK THEO SLOT HW / WB)
  var boundSlotDev = extractSlotTag(rawBoundLock, slotPrefix);
  if (deviceId) {
    if (boundSlotDev && boundSlotDev !== deviceId) {
      return {
        ok: false,
        deviceLocked: true,
        errorCode: "DEVICE_LOCKED_MISMATCH",
        email: targetEmail,
        boundDeviceId: boundSlotDev,
        customer: {
          email: targetEmail,
          name: custObj.name,
          unlockedCourses: [],
          purchasedDocs: []
        },
        message: "⛔ BẢO MẬT 1 THIẾT BỊ: Tài khoản Email [" + targetEmail + "] đã được kích hoạt cố định trên 01 máy duy nhất (" + boundSlotDev + "). Không thể đăng nhập hoặc chia sẻ sang máy thứ 2!"
      };
    }

    if (!boundSlotDev && targetRowIdx > 0 && tkSheet) {
      boundSlotDev = deviceId;
      var updatedLockStr = upsertSlotTag(rawBoundLock, slotPrefix, deviceId);
      tkSheet.getRange(targetRowIdx, 10).setValue(updatedLockStr);
      tkSheet.getRange(targetRowIdx, 11).setValue(deviceName + " (" + nowStr + ")");
    }
  }

  custObj.boundDeviceId = boundSlotDev || deviceId;
  return {
    ok: true,
    deviceLocked: false,
    deviceBound: Boolean(custObj.boundDeviceId),
    boundDeviceId: custObj.boundDeviceId,
    customer: custObj
  };
}


function guiMaOtpXacThucApp(ss, rawEmail, rawName, rawPhone) {
  var cleanEmail = String(rawEmail || "").trim().toLowerCase();
  var cleanName = String(rawName || "Học Viên Điệp Viên").trim();
  var cleanPhone = sanitizeCustomerPhone(rawPhone);
  if (!cleanEmail || cleanEmail.indexOf("@") === -1) {
    return { ok: false, status: "INVALID_EMAIL", message: "Vui lòng nhập đúng địa chỉ Email (Gmail) để nhận mã OTP!" };
  }

  var otpCode = String(Math.floor(100000 + Math.random() * 900000));
  var propPayload = JSON.stringify({
    otp: otpCode,
    email: cleanEmail,
    name: cleanName,
    phone: cleanPhone,
    ts: new Date().getTime()
  });
  PropertiesService.getScriptProperties().setProperty("APP_OTP_" + cleanEmail, propPayload);

  var sentOk = false;
  if (KHO_PHAT_FILE_WEBHOOK_URL && KHO_PHAT_FILE_WEBHOOK_URL.indexOf("https://") === 0) {
    try {
      var res = UrlFetchApp.fetch(KHO_PHAT_FILE_WEBHOOK_URL, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify({
          secret: KHO_SECRET_KEY,
          action: "send_app_otp",
          email: cleanEmail,
          name: cleanName,
          otp: otpCode
        }),
        muteHttpExceptions: true
      });
      var j = JSON.parse(res.getContentText());
      if (j && (j.ok || j.status === "SUCCESS")) sentOk = true;
    } catch (eKho) {}
  }

  if (!sentOk) {
    try {
      var htmlOtp =
        '<div style="max-width:560px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;background:#f8fafc;padding:16px;">' +
          '<div style="background:linear-gradient(135deg,#0D1677 0%,#1e3a8a 100%);padding:26px 24px;text-align:center;border-radius:14px 14px 0 0;">' +
            '<h1 style="color:#ffffff;margin:0;font-size:20px;">MÃ XÁC NHẬN OTP TẢI & KÍCH HOẠT APP 💻</h1>' +
          '</div>' +
          '<div style="padding:26px 24px;background:#ffffff;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 14px 14px;">' +
            '<p style="color:#1e293b;font-size:15px;">Xin chào <b>' + cleanName + '</b>,</p>' +
            '<p style="color:#334155;font-size:14px;">Mã xác thực OTP để kích hoạt tài khoản <b>' + cleanEmail + '</b> và tải <b>App Điệp Viên Study</b> của bạn là:</p>' +
            '<div style="background:#eff6ff;border:2px dashed #2563eb;border-radius:12px;padding:18px;text-align:center;margin:20px 0;">' +
              '<div style="font-size:32px;font-weight:900;letter-spacing:8px;color:#0D1677;font-family:monospace;">' + otpCode + '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      MailApp.sendEmail({
        to: cleanEmail,
        name: "Điệp Viên Study",
        replyTo: "diepvientailieu@gmail.com",
        subject: "[ĐIỆP VIÊN STUDY] Mã OTP Xác Thực & Kích Hoạt Tài Khoản App: " + otpCode,
        htmlBody: htmlOtp
      });
      sentOk = true;
    } catch (eFallback) {}
  }

  return {
    ok: true,
    status: "OTP_SENT",
    email: cleanEmail,
    message: "Đã gửi mã xác nhận OTP 6 số về Email " + cleanEmail + ". Vui lòng kiểm tra Hộp thư đến (hoặc Quảng cáo/Spam)!"
  };
}

function xacThucMaOtpApp(ss, rawEmail, rawOtp, rawName, rawPhone, rawDeviceId) {
  var cleanEmail = String(rawEmail || "").trim().toLowerCase();
  var cleanOtp = String(rawOtp || "").replace(/[^0-9]/g, "").trim();
  var cleanName = String(rawName || "Học Viên Điệp Viên").trim();
  var cleanPhone = sanitizeCustomerPhone(rawPhone);
  var deviceId = extractDeviceIdFromInputs(rawDeviceId, rawPhone);

  if (!cleanEmail || cleanEmail.indexOf("@") === -1 || !cleanOtp) {
    return { ok: false, verified: false, errorCode: "MISSING_INPUT", message: "Vui lòng nhập đầy đủ Email và mã OTP 6 chữ số!" };
  }

  var rawStored = PropertiesService.getScriptProperties().getProperty("APP_OTP_" + cleanEmail);
  if (!rawStored) {
    return { ok: false, verified: false, errorCode: "OTP_NOT_FOUND", message: "Chưa tìm thấy mã OTP hoặc mã đã hết hạn. Vui lòng bấm Gửi lại mã OTP!" };
  }

  var stored = {};
  try { stored = JSON.parse(rawStored); } catch (eP) {}
  var nowMs = new Date().getTime();
  if (!stored.otp || (nowMs - Number(stored.ts || 0) > 15 * 60 * 1000)) {
    PropertiesService.getScriptProperties().deleteProperty("APP_OTP_" + cleanEmail);
    return { ok: false, verified: false, errorCode: "OTP_EXPIRED", message: "Mã OTP đã hết hạn (quá 15 phút). Vui lòng bấm Gửi lại mã OTP mới!" };
  }

  if (String(stored.otp).trim() !== cleanOtp) {
    return { ok: false, verified: false, errorCode: "OTP_MISMATCH", message: "Mã xác nhận OTP chưa chính xác. Vui lòng kiểm tra lại mã 6 số trong Email của bạn!" };
  }

  // Xóa OTP một lần sau khi khớp thành công
  PropertiesService.getScriptProperties().deleteProperty("APP_OTP_" + cleanEmail);

  var finalName = cleanName || stored.name || "Học Viên Điệp Viên";
  var finalPhone = cleanPhone || stored.phone || "";
  var nowStr = Utilities.formatDate(new Date(), "GMT+7", "yyyy-MM-dd HH:mm:ss");

  dongBoHoSoKhachHangChuan(ss, {
    email: cleanEmail,
    name: finalName,
    phone: finalPhone,
    status: "OTP_VERIFIED_APP_ACTIVE",
    source: "Xác Thực OTP & Kích Hoạt App Trên Web",
    updatedAt: nowStr,
    deviceId: deviceId
  });

  // Gửi email xác nhận tài khoản App đã kích hoạt thành công
  if (KHO_PHAT_FILE_WEBHOOK_URL && KHO_PHAT_FILE_WEBHOOK_URL.indexOf("https://") === 0) {
    try {
      UrlFetchApp.fetch(KHO_PHAT_FILE_WEBHOOK_URL, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify({
          secret: KHO_SECRET_KEY,
          action: "send_app_activated",
          email: cleanEmail,
          name: finalName
        }),
        muteHttpExceptions: true
      });
    } catch (eAct) {}
  }

  // Không gửi thông báo OTP vào Telegram (chỉ gửi thông báo khi hoàn thành giao dịch và đã bàn giao)

  var syncRes = kiemTraVaKhoaThietBiApp(ss, cleanEmail, deviceId, "Web OTP Verified");
  return {
    ok: true,
    verified: true,
    appActivated: true,
    email: cleanEmail,
    customer: syncRes.customer || { email: cleanEmail, name: finalName, phone: finalPhone, unlockedCourses: [], purchasedDocs: [] },
    message: "Xác thực OTP thành công! Tài khoản App Điệp Viên Study của bạn đã được kích hoạt."
  };
}

// =========================================================================
// 6. TỰ ĐỘNG BÀN GIAO BÀI TẬP LỚN (BTL) KHI ĐẾN HẠN (DEADLINE) HOẶC HOÀN THÀNH
// =========================================================================
function parseDeadlineMs(rawDeadline) {
  if (!rawDeadline) return 0;
  if (Object.prototype.toString.call(rawDeadline) === "[object Date]") {
    var tDate = rawDeadline.getTime();
    return isNaN(tDate) ? 0 : tDate;
  }
  var s = String(rawDeadline || "").trim();
  if (!s || s.toLowerCase() === "theo yêu cầu") return 0;

  // Format YYYY-MM-DD hoặc YYYY-MM-DDTHH:mm
  var isoMatch = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[T\s]+(\d{1,2}):(\d{1,2}))?/);
  if (isoMatch) {
    var y = parseInt(isoMatch[1], 10);
    var m = parseInt(isoMatch[2], 10) - 1;
    var d = parseInt(isoMatch[3], 10);
    var hh = isoMatch[4] !== undefined ? parseInt(isoMatch[4], 10) : 8;
    var mm = isoMatch[5] !== undefined ? parseInt(isoMatch[5], 10) : 0;
    return new Date(y, m, d, hh, mm, 0).getTime();
  }

  // Format DD/MM/YYYY hoặc DD-MM-YYYY [HH:mm]
  var vnMatch = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})(?:[T\s]+(\d{1,2}):(\d{1,2}))?/);
  if (vnMatch) {
    var d2 = parseInt(vnMatch[1], 10);
    var m2 = parseInt(vnMatch[2], 10) - 1;
    var y2 = parseInt(vnMatch[3], 10);
    var hh2 = vnMatch[4] !== undefined ? parseInt(vnMatch[4], 10) : 8;
    var mm2 = vnMatch[5] !== undefined ? parseInt(vnMatch[5], 10) : 0;
    return new Date(y2, m2, d2, hh2, mm2, 0).getTime();
  }

  var parsed = Date.parse(s);
  return isNaN(parsed) ? 0 : parsed;
}

function timFileBtlTheoDeTai(ss, explicitIdOrSku, topicStr, subjectStr) {
  ss = ss || getMasterSpreadsheet();
  var bSheet = ss.getSheetByName("Kho_BTL");
  var rawKey = String(explicitIdOrSku || "").trim();
  var normTopic = chuanHoaTen((topicStr || "") + " " + (subjectStr || ""));
  var fallbackFirst = null;

  if (bSheet) {
    var bData = bSheet.getDataRange().getValues();
    for (var i = 1; i < bData.length; i++) {
      var rSku = String(bData[i][0] || "").trim();
      var rName = String(bData[i][1] || "").trim();
      var fullId = extractDriveId(bData[i][2] || bData[i][6]);
      var prevId = extractDriveId(bData[i][4] || bData[i][5]);
      if (!fullId) continue;

      var item = {
        sku: rSku || "BTL",
        name: rName || topicStr || "Bài Tập Lớn / Tiểu Luận",
        fileId: fullId,
        previewId: prevId || FOLDER_BTL_CHECK_ID,
        link: "https://drive.google.com/file/d/" + fullId + "/view",
        previewLink: prevId ? ("https://drive.google.com/file/d/" + prevId + "/view") : ("https://drive.google.com/drive/folders/" + FOLDER_BTL_CHECK_ID)
      };
      if (!fallbackFirst) fallbackFirst = item;

      if (rawKey && (rSku.toUpperCase() === rawKey.toUpperCase() || fullId === rawKey)) {
        return item;
      }
      var normRow = chuanHoaTen(rName);
      if (normTopic && normRow && (normTopic.indexOf(normRow) !== -1 || normRow.indexOf(normTopic) !== -1)) {
        return item;
      }
    }
  }

  if (rawKey && /^[a-zA-Z0-9_-]{20,}$/.test(rawKey)) {
    return {
      sku: "BTL",
      name: topicStr || "Bài Tập Lớn / Tiểu Luận",
      fileId: rawKey,
      previewId: FOLDER_BTL_CHECK_ID,
      link: "https://drive.google.com/file/d/" + rawKey + "/view",
      previewLink: "https://drive.google.com/drive/folders/" + FOLDER_BTL_CHECK_ID
    };
  }

  if (fallbackFirst) {
    return {
      sku: fallbackFirst.sku,
      name: topicStr || fallbackFirst.name,
      fileId: FOLDER_BTL_FULL_ID,
      previewId: fallbackFirst.previewId || FOLDER_BTL_CHECK_ID,
      link: "https://drive.google.com/drive/folders/" + FOLDER_BTL_FULL_ID,
      previewLink: fallbackFirst.previewLink
    };
  }

  return {
    sku: "BTL",
    name: topicStr || "Bài Tập Lớn / Tiểu Luận",
    fileId: FOLDER_BTL_FULL_ID,
    previewId: FOLDER_BTL_CHECK_ID,
    link: "https://drive.google.com/drive/folders/" + FOLDER_BTL_FULL_ID,
    previewLink: "https://drive.google.com/drive/folders/" + FOLDER_BTL_CHECK_ID
  };
}

function kiemTraDonHoanThanh(ss, targetOrderCodeOnly, recentPaidRemainAmt) {
  if (!ss || typeof ss.getSheetByName !== "function") {
    ss = getMasterSpreadsheet();
  }
  var btlSheet = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
  if (!btlSheet) return false;

  var now = new Date();
  var nowMs = now.getTime();
  var todayYmd = Utilities.formatDate(now, "GMT+7", "yyyy-MM-dd");
  var props = PropertiesService.getScriptProperties();
  var data = btlSheet.getDataRange().getValues();
  var deliveredTarget = false;

  for (var i = 1; i < data.length; i++) {
    var orderCode = String(data[i][0] || "").trim().toUpperCase();
    if (!orderCode) continue;
    if (targetOrderCodeOnly && orderCode !== String(targetOrderCodeOnly).trim().toUpperCase()) continue;

    var name      = String(data[i][1] || "Khách Hàng").trim();
    var phone     = sanitizeCustomerPhone(data[i][2]);
    var email     = String(data[i][3] || "").trim().toLowerCase();
    var topic     = String(data[i][5] || "").trim();
    var deadline  = data[i][6];
    var totalAmt  = Number(String(data[i][7] || "0").replace(/[^0-9]/g, "")) || 0;
    var depAmt    = Number(String(data[i][8] || "50000").replace(/[^0-9]/g, "")) || 50000;
    var remAmt    = Number(String(data[i][9] || "0").replace(/[^0-9]/g, "")) || (totalAmt > 0 ? Math.max(0, totalAmt - depAmt) : 0);
    var fileId    = extractDriveId(data[i][10]);
    var status    = String(data[i][11] || "").trim().toUpperCase();
    var delivered = String(data[i][12] || "").trim();

    // 1. TỰ ĐỘNG SINH MÃ QR THU PHẦN CÒN LẠI KHI ĐẾN NGÀY DEADLINE (Dành cho đơn ĐÃ CỌC, tuyệt đối KHÔNG giao bài khi chưa thu nốt)
    if (!targetOrderCodeOnly && (status === "ĐÃ CỌC" || status === "ĐANG LÀM")) {
      var dlYmd = extractDateYmdGMT7_(deadline);
      var dlMs = parseDeadlineMs(deadline);
      var reachedDeadlineDay = (dlYmd && todayYmd >= dlYmd) || (dlMs > 0 && nowMs >= dlMs);
      if (reachedDeadlineDay) {
        var dlQrKey = "TG_BTL_DL_QR_" + orderCode;
        if (!props.getProperty(dlQrKey)) {
          props.setProperty(dlQrKey, String(nowMs));
          try {
            sendBtlQrPhotoToTg_(ss, TELEGRAM_GROUP_ID, orderCode, 0, false, true);
          } catch (eAutoQr) {}
        }
      }
      continue;
    }

    // 2. BÀN GIAO FULL KHI ĐƠN ĐÃ THANH TOÁN ĐỦ / HOÀN THÀNH BÀN GIAO
    var isPaidFull = (
      status === "HOÀN THÀNH BÀN GIAO" ||
      status === "HOÀN THÀNH" ||
      status === "ĐÃ THANH TOÁN ĐỦ" ||
      status === "PAID_SUCCESS"
    );
    var alreadyDelivered = (delivered.toUpperCase().indexOf("ĐÃ BÀN GIAO") !== -1 || delivered.toUpperCase().indexOf("ĐÃ GIAO") !== -1);

    if (isPaidFull && !alreadyDelivered && email && email.indexOf("@") !== -1) {
      var svcLabel = detectBtlServiceLabel_(topic, orderCode);
      var btlMatched = timFileBtlTheoDeTai(ss, fileId || orderCode, topic, "");
      var resolvedFileId = fileId || btlMatched.fileId || FOLDER_BTL_FULL_ID;
      var isFolderLink = (resolvedFileId === FOLDER_BTL_FULL_ID || resolvedFileId === FOLDER_BTL_CHECK_ID);
      var resolvedLink = isFolderLink
        ? ("https://drive.google.com/drive/folders/" + resolvedFileId)
        : ("https://drive.google.com/file/d/" + resolvedFileId + "/view");

      var product = {
        sku: orderCode,
        name: svcLabel + ": " + topic,
        fileId: resolvedFileId,
        isCourse: false,
        link: resolvedLink
      };
      var ok = giaoTaiLieuTuKhoPhu(email, name, orderCode, product, totalAmt || (depAmt + Number(recentPaidRemainAmt || 0)), "BTL - " + svcLabel);
      if (ok) {
        deliveredTarget = true;
        if (!fileId && resolvedFileId) {
          try { btlSheet.getRange(i + 1, 11).setValue(resolvedFileId); } catch (eSetK) {}
        }
        btlSheet.getRange(i + 1, 10).setValue(0);
        btlSheet.getRange(i + 1, 12, 1, 2).setValues([["HOÀN THÀNH BÀN GIAO", "Đã bàn giao Full (" + svcLabel + ") qua Email & Drive"]]);

        capNhatTaiKhoanKhachHang(ss, email, name, phone, orderCode, Number(recentPaidRemainAmt || 0), "", "");
        setOrderStatusCache(orderCode, {
          ok: true,
          orderCode: orderCode,
          orderType: "BTL",
          status: "HOÀN THÀNH BÀN GIAO",
          paid: true,
          verified: true,
          btlDelivered: true,
          topic: topic,
          deadline: formatShortTimeGMT7_(deadline),
          remainAmt: 0,
          driveUrl: resolvedLink,
          fullDriveUrl: resolvedLink,
          previewDriveUrl: btlMatched ? btlMatched.previewLink : ""
        }, 21600);

        var doneTgKey = "TG_BTL_FULL_DONE_" + orderCode;
        if (!props.getProperty(doneTgKey)) {
          props.setProperty(doneTgKey, String(nowMs));
          banTelegram(
            "🎉 <b>[THANH TOÁN HOÀN TẤT &amp; ĐÃ BÀN GIAO FULL " + escTgHtml(svcLabel.toUpperCase()) + "]</b>\n" +
            "━━━━━━━━━━━━━━━━━━\n" +
            "🆔 Mã đơn: <code>" + escTgHtml(orderCode) + "</code> · Trạng thái: <b>HOÀN THÀNH BÀN GIAO</b>\n" +
            "👤 Khách hàng: <b>" + escTgHtml(name) + "</b>" + (phone ? (" · 📞 <code>" + escTgHtml(phone) + "</code>") : "") + "\n" +
            "📧 Email nhận bài: <code>" + escTgHtml(email) + "</code>\n" +
            "📚 Dịch vụ bàn giao: <b>" + escTgHtml(svcLabel) + " — " + escTgHtml(topic.slice(0, 110)) + "</b>\n" +
            (recentPaidRemainAmt ? ("💰 Vừa thu nốt QR: <b>+" + Number(recentPaidRemainAmt).toLocaleString("vi-VN") + " VNĐ</b> (Còn lại: 0đ)\n") : "") +
            "📦 Nhà Kho Drive: <a href=\"" + escTgHtml(resolvedLink) + "\">Đã mở quyền Google Drive &amp; gửi Email hoàn tất</a>",
            {
              chat_id: ADMIN_CHAT_ID,
              reply_markup: {
                inline_keyboard: [[
                  { text: "🔨 Xem Đơn BTL Tháng Này", callback_data: "tg_open:btl" },
                  { text: "🎛️ Trạm Tổng", callback_data: "tg_open:menu" }
                ]]
              }
            }
          );
          var asgDone = parseBtlAssignee_(row[14]);
          if (asgDone.uid && asgDone.uid !== String(ADMIN_CHAT_ID)) {
            banTelegram(
              "✅ <b>Đơn BTL <code>" + escTgHtml(orderCode) + "</code> bạn nhận đã thanh toán đủ &amp; hoàn thành bàn giao!</b>",
              { chat_id: asgDone.uid }
            );
          }
        }
      }
    }
  }
  return deliveredTarget;
}

// =========================================================================
// 7. TÌM SẢN PHẨM TRONG Kho Đề Cương, KhoTaiLieu, Kho_BTL HOẶC COURSE_DRIVE_MAP
// =========================================================================
function timSanPham(ss, sku, fallbackName, amount, explicitDriveId) {
  var rawSku = String(sku || "").trim().toUpperCase();
  var strippedSku = rawSku.replace(/^DC/, "").replace(/\d+$/, "");
  var titleU = String(fallbackName || "").trim().toUpperCase();
  var normFallback = chuanHoaTen(fallbackName || "");
  var cleanExplicitId = extractDriveId(explicitDriveId || "");

  if (rawSku === "ALL-COURSES-399K" || rawSku === "FULL-COMBO-399K" || rawSku === "DVFULL399" || Number(amount || 0) >= 399000 || titleU.indexOf("TẤT CẢ KHÓA") !== -1) {
    var allCourse = COURSE_DRIVE_MAP["ALL-COURSES-399K"];
    return {
      sku: "ALL-COURSES-399K",
      name: allCourse.name,
      fileId: allCourse.folderId,
      extraFolderIds: allCourse.extraFolderIds || [],
      isCourse: true,
      link: "https://drive.google.com/drive/folders/" + allCourse.folderId
    };
  }
  if (COURSE_DRIVE_MAP[rawSku]) {
    var c = COURSE_DRIVE_MAP[rawSku];
    return {
      sku: rawSku,
      name: fallbackName || c.name,
      fileId: c.folderId,
      extraFolderIds: c.extraFolderIds || [],
      isCourse: true,
      link: "https://drive.google.com/drive/folders/" + c.folderId
    };
  }

  // Hỗ trợ tra bảng 'Danh Sách Khóa Học & Link Drive' cho các mã gói DV69... / DV199...
  var dsKhTab = ss.getSheetByName("Danh Sách Khóa Học & Link Drive");
  if (dsKhTab && (rawSku.indexOf("DV") === 0 || Number(amount || 0) >= 69000)) {
    try {
      var khVals = dsKhTab.getDataRange().getValues();
      var khForms = dsKhTab.getDataRange().getFormulas();
      for (var kc = 1; kc < khVals.length; kc++) {
        var pkgSku = String(khVals[kc][1] || "").trim().toUpperCase();
        if (pkgSku && pkgSku === rawSku) {
          var fFormula = (khForms[kc] && khForms[kc][3]) ? String(khForms[kc][3]) : "";
          var khFid = extractDriveId(fFormula) || cleanExplicitId || FOLDER_KHOA_HOC_ID;
          return {
            sku: pkgSku,
            name: String(khVals[kc][3] || fallbackName || pkgSku).trim(),
            fileId: khFid,
            extraFolderIds: [],
            isCourse: true,
            link: "https://drive.google.com/drive/folders/" + khFid
          };
        }
      }
    } catch (eDsKh) {}
  }

  // Hỗ trợ cả tab 'Kho Đề Cương' (Sheet Tổng: Col 0=SKU, Col 1=Tên, Col 4=Loại, Col 5=DriveID) và 'KhoTaiLieu'
  var khoTabs = ["Kho Đề Cương", "KhoTaiLieu"];
  for (var kt = 0; kt < khoTabs.length; kt++) {
    var kSheet = ss.getSheetByName(khoTabs[kt]);
    if (!kSheet) continue;
    var isVnKho = (kSheet.getName() === "Kho Đề Cương");
    var data = kSheet.getDataRange().getValues();
    var byStripped = null;
    var byName = null;
    var byDriveId = null;

    for (var i = 1; i < data.length; i++) {
      var rowSku = String(data[i][0] || "").trim().toUpperCase();
      var rowName = String(data[i][1] || "").trim();
      var fid = isVnKho ? extractDriveId(data[i][5] || data[i][3] || data[i][4]) : extractDriveId(data[i][3] || data[i][4]);
      if (!rowSku || !fid) continue;

      var typeHint = String(isVnKho ? data[i][4] : (data[i][4] + " " + data[i][5]) || "").toLowerCase();
      var isFolder = (
        rowSku.indexOf("COURSE-") === 0 ||
        rowSku.indexOf("SUBJ-") === 0 ||
        rowSku === "ALL-COURSES-399K" ||
        typeHint.indexOf("/folders/") !== -1 ||
        typeHint.indexOf("folder") !== -1 ||
        typeHint.indexOf("thư mục") !== -1
      );
      var itemObj = {
        sku: data[i][0],
        name: rowName || fallbackName,
        fileId: fid,
        extraFolderIds: [],
        isCourse: (rowSku.indexOf("COURSE-") === 0 || rowSku.indexOf("SUBJ-") === 0 || rowSku === "ALL-COURSES-399K"),
        link: isFolder ? ("https://drive.google.com/drive/folders/" + fid) : ("https://drive.google.com/file/d/" + fid + "/view")
      };

      if (cleanExplicitId && fid === cleanExplicitId) return itemObj;
      var normRow = chuanHoaTen(rowName);
      var titleConflict = (
        (normFallback.indexOf("vi mo") !== -1 && normFallback.indexOf("vĩ mô") === -1 && String(fallbackName || "").toLowerCase().indexOf("vi mô") !== -1 && rowName.toLowerCase().indexOf("vĩ mô") !== -1) ||
        (String(fallbackName || "").toLowerCase().indexOf("vĩ mô") !== -1 && rowName.toLowerCase().indexOf("vi mô") !== -1)
      );
      if (!byStripped && rowSku === rawSku && !titleConflict) byStripped = itemObj;
      if (!byStripped && strippedSku && rowSku === strippedSku && !titleConflict) byStripped = itemObj;
      if (!byName && normFallback && normRow && !titleConflict && (normRow === normFallback || normFallback.indexOf(normRow) !== -1 || normRow.indexOf(normFallback) !== -1)) {
        byName = itemObj;
      }
    }

    if (byDriveId) return byDriveId;
    if (byName && normFallback.length >= 6) return byName;
    if (byStripped) return byStripped;
    if (byName) return byName;
  }

  var bSheet = ss.getSheetByName("Kho_BTL");
  if (bSheet) {
    var bData = bSheet.getDataRange().getValues();
    for (var j = 1; j < bData.length; j++) {
      var bRowSku = String(bData[j][0] || "").trim().toUpperCase();
      var bFid = extractDriveId(bData[j][2] || bData[j][6]);
      if ((bRowSku && bRowSku === rawSku) || (cleanExplicitId && bFid === cleanExplicitId)) {
        return {
          sku: bData[j][0],
          name: bData[j][1] || fallbackName,
          fileId: bFid,
          extraFolderIds: [],
          isCourse: false,
          link: "https://drive.google.com/file/d/" + bFid + "/view"
        };
      }
    }
  }

  if (cleanExplicitId && cleanExplicitId !== FOLDER_DE_CUONG_ID) {
    return {
      sku: rawSku || "DC",
      name: fallbackName || rawSku,
      fileId: cleanExplicitId,
      extraFolderIds: [],
      isCourse: false,
      link: "https://drive.google.com/file/d/" + cleanExplicitId + "/view"
    };
  }

  return {
    sku: rawSku,
    name: fallbackName || rawSku,
    fileId: FOLDER_DE_CUONG_ID,
    extraFolderIds: [],
    isCourse: false,
    link: "https://drive.google.com/drive/folders/" + FOLDER_DE_CUONG_ID
  };
}

// =========================================================================
// 8. CẤP QUYỀN DRIVE SONG SONG (< 0.4s) & GỌI WEBHOOK PHÁT EMAIL THƯƠNG HIỆU
// =========================================================================
function capQuyenNhieuIdDriveSongSong(fids, email, orderCode, itemName) {
  if (!fids || !fids.length || !email || email.indexOf("@") === -1) return;
  var cleanIds = [];
  for (var i = 0; i < fids.length; i++) {
    var id = String(fids[i] || "").trim();
    if (id && id !== "undefined" && cleanIds.indexOf(id) === -1) cleanIds.push(id);
  }
  if (cleanIds.length === 0) return;

  try {
    var oauthToken = ScriptApp.getOAuthToken();
    var headers = { Authorization: "Bearer " + oauthToken };
    var reqs = [];
    for (var j = 0; j < cleanIds.length; j++) {
      var notifyQuery = (j === 0)
        ? ("sendNotificationEmail=true&emailMessage=" + encodeURIComponent("🎓 [ĐIỆP VIÊN TÀI LIỆU] Bàn giao đơn hàng #" + (orderCode || "DVTL") + " (" + (itemName || "Tài liệu học tập") + "). Bấm nút Mở (Open) để vào học ngay!"))
        : "sendNotificationEmail=false";
      reqs.push({
        url: "https://www.googleapis.com/drive/v3/files/" + cleanIds[j] + "/permissions?" + notifyQuery,
        method: "post",
        contentType: "application/json",
        headers: headers,
        payload: JSON.stringify({ role: "reader", type: "user", emailAddress: email }),
        muteHttpExceptions: true
      });
    }
    UrlFetchApp.fetchAll(reqs);
  } catch (eBatchPerm) {}
}

function capQuyenMotIdDrive(fid, email, orderCode, itemName) {
  capQuyenNhieuIdDriveSongSong([fid], email, orderCode, itemName);
}

function giaoTaiLieuTuKhoPhu(email, name, orderCode, product, amount, orderType) {
  if (!email || email.indexOf("@") === -1) return false;
  var cleanEmail = String(email).trim().toLowerCase();
  var isCourseOrder = Boolean(product.isCourse) || String(orderType || "").toUpperCase().indexOf("KHÓA") !== -1 || Boolean(COURSE_DRIVE_MAP[product.sku]);
  var finalOrderType = isCourseOrder ? "Khóa Học Bản Quyền (Tặng App 1 Máy)" : (orderType || "Mua Đề Cương");
  var cleanLink = product.link || (product.fileId ? (isCourseOrder ? ("https://drive.google.com/drive/folders/" + product.fileId + "?usp=sharing") : ("https://drive.google.com/file/d/" + product.fileId + "/view?usp=sharing")) : "");

  var extras = product.extraFolderIds || (COURSE_DRIVE_MAP[product.sku] ? COURSE_DRIVE_MAP[product.sku].extraFolderIds : []) || [];
  var allIds = [];
  if (product.fileId) allIds.push(product.fileId);
  for (var exIdx = 0; exIdx < extras.length; exIdx++) {
    if (extras[exIdx] && allIds.indexOf(extras[exIdx]) === -1) allIds.push(extras[exIdx]);
  }

  // 1. Cấp quyền song song ngay lập tức từ teamtccm@gmail.com (~0.35s)
  if (allIds.length > 0) {
    capQuyenNhieuIdDriveSongSong(allIds, cleanEmail, orderCode, product.name);
  }

  // 2. Gọi 1 lần duy nhất sang Kho Phụ (diepvientailieu@gmail.com) để cấp quyền chủ sở hữu & gửi Email thương hiệu + App Invite
  var mailSentByKho = false;
  if (KHO_PHAT_FILE_WEBHOOK_URL && KHO_PHAT_FILE_WEBHOOK_URL.indexOf("https://") === 0) {
    try {
      var payload = {
        secret: KHO_SECRET_KEY,
        email: cleanEmail,
        name: name,
        orderCode: orderCode,
        itemName: product.name,
        productName: product.name,
        orderType: finalOrderType,
        isCourse: isCourseOrder,
        fileId: product.fileId,
        extraFolderIds: extras,
        fileLink: cleanLink,
        amount: amount
      };
      var res = UrlFetchApp.fetch(KHO_PHAT_FILE_WEBHOOK_URL, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify(payload),
        muteHttpExceptions: true
      });
      var json = JSON.parse(res.getContentText() || "{}");
      if (json && (json.ok || json.status === "SUCCESS")) {
        mailSentByKho = true;
        if (json.accessUrl) cleanLink = json.accessUrl;
      }
    } catch (e) {}
  }

  // 3. Chỉ gửi Email dự phòng từ teamtccm nếu Kho Phụ gặp sự cố (Chống gửi trùng lặp nhiều mail!)
  if (!mailSentByKho) {
    try {
      var propsMail = PropertiesService.getScriptProperties();
      var mailKey = "DELIVERY_MAIL_CLEAN_" + String(orderCode || cleanEmail).replace(/[^A-Za-z0-9_-]/g, "");
      if (!propsMail.getProperty(mailKey)) {
        propsMail.setProperty(mailKey, String(new Date().getTime()));
        guiEmailBanGiaoDuPhong(cleanEmail, name, orderCode, product.name, cleanLink, finalOrderType, isCourseOrder);
        mailSentByKho = true;
      }
    } catch (eMail) {
      try {
        guiEmailBanGiaoDuPhong(cleanEmail, name, orderCode, product.name, cleanLink, finalOrderType, isCourseOrder);
        mailSentByKho = true;
      } catch (eMail2) {}
    }
  }
  return mailSentByKho;
}

function guiEmailBanGiaoDuPhong(email, name, orderCode, itemName, accessUrl, orderType, isCourse) {
  var isBTL = String(orderType || "").toUpperCase().indexOf("BTL") !== -1;
  var isCourseOrder = Boolean(isCourse) || String(orderType || "").toUpperCase().indexOf("KHÓA") !== -1;
  var badgeTitle = isCourseOrder
    ? "BÀN GIAO KHÓA HỌC &amp; TẶNG APP ĐIỆP VIÊN STUDY 🎓"
    : (isBTL ? "BÀN GIAO BÀI TẬP LỚN / TIỂU LUẬN 🎓" : "BÀN GIAO ĐỀ CƯƠNG &amp; TÀI LIỆU 🎓");
  var btnLabel = isCourseOrder
    ? "🚀 MỞ KHO KHÓA HỌC TRÊN GOOGLE DRIVE"
    : (isBTL ? "📂 MỞ BÀI TẬP LỚN TRÊN GOOGLE DRIVE" : "📂 MỞ ĐỀ CƯƠNG TRÊN GOOGLE DRIVE NGAY");
  var linkHtml = accessUrl
    ? '<div style="border-left:4px solid #2563eb;padding:16px 20px;margin:20px 0;background:#eff6ff;border-radius:10px;">' +
        '<div style="font-size:13px;color:#1e40af;font-weight:bold;margin-bottom:8px;">🔐 1. QUYỀN TRUY CẬP GOOGLE DRIVE ĐÃ MỞ CHO EMAIL CỦA BẠN:</div>' +
        '<a href="' + accessUrl + '" style="display:inline-block;background:#2563eb;color:#ffffff;font-weight:bold;padding:12px 24px;border-radius:8px;text-decoration:none;font-size:15px;">' + btnLabel + '</a>' +
        '<p style="font-size:12px;color:#475569;margin:10px 0 0;">📌 Quyền truy cập được cấp riêng cho <b>' + email + '</b> (Đã khóa chia sẻ sang tài khoản thứ 2).</p>' +
      '</div>'
    : '';
  var bonusAppHtml = isCourseOrder
    ? '<div style="border-left:4px solid #10b981;padding:16px 20px;margin:20px 0;background:#ecfdf5;border-radius:10px;">' +
        '<div style="font-size:13px;color:#065f46;font-weight:bold;margin-bottom:8px;">🎁 2. TẶNG KÈM APP ĐIỆP VIÊN STUDY (TÀI KHOẢN LÀ EMAIL CỦA BẠN):</div>' +
        '<p style="font-size:13px;color:#1e293b;margin:6px 0;line-height:1.5;">' +
          '• <b>Tài khoản đăng nhập App:</b> <b>' + email + '</b> (Đã kích hoạt sẵn khóa học!)<br>' +
          '• <b>Bảo mật 1 thiết bị:</b> Tài khoản chỉ được phép đăng nhập và sử dụng trên <b>01 máy duy nhất</b>, không thể chia sẻ sang máy thứ 2 hoặc tài khoản thứ 2.' +
        '</p>' +
      '</div>'
    : '';
  var htmlBody =
    '<div style="max-width:580px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;background:#f8fafc;padding:16px;">' +
      '<div style="background:linear-gradient(135deg,#0D1677 0%,#1e3a8a 100%);padding:28px 24px;text-align:center;border-radius:14px 14px 0 0;">' +
        '<div style="display:inline-block;background:rgba(255,255,255,0.15);color:#93c5fd;padding:4px 14px;border-radius:999px;font-size:11px;font-weight:bold;letter-spacing:1px;margin-bottom:10px;">OFFICIAL WAREHOUSE • DIEPVIENTAILIEU</div>' +
        '<h1 style="color:#ffffff;margin:0;font-size:21px;">' + badgeTitle + '</h1>' +
      '</div>' +
      '<div style="padding:28px 24px;background:#ffffff;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 14px 14px;">' +
        '<p style="color:#1e293b;font-size:15px;margin-top:0;">Xin chào <b>' + (name || "Bạn") + '</b>,</p>' +
        '<p style="color:#334155;font-size:14px;line-height:1.6;">Cảm ơn bạn đã tin tưởng sử dụng dịch vụ tại <b>Điệp Viên Tài Liệu</b>. Đơn hàng <b>#' + orderCode + '</b> (<b>' + itemName + '</b>) của bạn đã được xác nhận hoàn tất:</p>' +
        linkHtml +
        bonusAppHtml +
        '<div style="margin-top:24px;padding-top:16px;border-top:1px dashed #e2e8f0;font-size:12px;color:#64748b;text-align:center;">' +
          '🌐 Website: <a href="https://diepvientailieu.store" style="color:#2563eb;font-weight:bold;">diepvientailieu.store</a> &nbsp;|&nbsp; 💬 Zalo Hỗ Trợ: <b>0792 453 169</b>' +
        '</div>' +
      '</div>' +
    '</div>';
  MailApp.sendEmail({
    to: email,
    name: "Điệp Viên Tài Liệu",
    replyTo: "diepvientailieu@gmail.com",
    subject: "[ĐIỆP VIÊN TÀI LIỆU] Bàn giao #" + orderCode + " — " + itemName,
    htmlBody: htmlBody
  });
  try {
    guiEmailMoiDungAppMienPhiTccm(email, name, orderCode, itemName);
  } catch (eInv) {}
}

function guiEmailMoiDungAppMienPhiTccm(email, name, orderCode, itemName) {
  var cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail || cleanEmail.indexOf("@") === -1) return false;
  var dedupKey = "APP_INVITE_SENT_" + String(orderCode || cleanEmail).replace(/[^A-Za-z0-9_@-]/g, "");
  try {
    var props = PropertiesService.getScriptProperties();
    if (orderCode && props.getProperty(dedupKey)) return true;
    if (orderCode) props.setProperty(dedupKey, String(new Date().getTime()));
  } catch (eProp) {}

  if (KHO_PHAT_FILE_WEBHOOK_URL && KHO_PHAT_FILE_WEBHOOK_URL.indexOf("https://") === 0) {
    try {
      var res = UrlFetchApp.fetch(KHO_PHAT_FILE_WEBHOOK_URL, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify({
          secret: KHO_SECRET_KEY,
          action: "send_app_invite",
          email: cleanEmail,
          name: name || "Bạn",
          orderCode: orderCode || "DVTL",
          itemName: itemName || "Khóa học & Tài liệu Điệp Viên"
        }),
        muteHttpExceptions: true
      });
      var j = JSON.parse(res.getContentText() || "{}");
      if (j && (j.ok || j.status === "SUCCESS")) return true;
    } catch (eKhoInv) {}
  }

  try {
    var displayName = String(name || "Bạn").trim() || "Bạn";
    var winUrl = "https://drive.usercontent.google.com/download?id=15IeJcRng3aF15EAue5qDmo-C5Xbnc6ny&export=download&confirm=t";
    var macUrl = "https://drive.usercontent.google.com/download?id=1PoEK3LzLr6isibG5oZe2APalg4GWI0W_&export=download&confirm=t";
    var pdfGuideUrl = "https://diepvientailieu.store/Huong_Dan_Cai_Dat.pdf";
    var htmlBody =
      '<div style="max-width:600px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;background:#f8fafc;padding:16px;">' +
        '<div style="background:linear-gradient(135deg,#0D1677 0%,#1e3a8a 100%);padding:28px 24px;text-align:center;border-radius:14px 14px 0 0;">' +
          '<div style="display:inline-block;background:rgba(255,255,255,0.16);color:#fde047;padding:4px 14px;border-radius:999px;font-size:11px;font-weight:bold;letter-spacing:1px;margin-bottom:10px;">QUÀ TẶNG ĐẶC QUYỀN • APP DIEP VIEN STUDY</div>' +
          '<h1 style="color:#ffffff;margin:0;font-size:20px;">MỜI BẠN DÙNG MIỄN PHÍ BỘ CÔNG CỤ AI TRÊN APP DIEP VIEN STUDY</h1>' +
        '</div>' +
        '<div style="padding:26px 24px;background:#ffffff;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 14px 14px;">' +
          '<p style="color:#1e293b;font-size:15px;margin-top:0;">Xin chào <b>' + displayName + '</b>,</p>' +
          '<p style="color:#334155;font-size:14px;line-height:1.6;">Cảm ơn bạn vừa giao dịch đơn hàng <b>#' + (orderCode || "DVTL") + '</b> (' + (itemName || "Khóa học & Tài liệu") + '). Hệ thống đã <b>lưu trữ thông tin tài khoản (' + cleanEmail + ')</b> của bạn để từ lần sau khi mua bất kỳ khóa học hay đề cương nào trên Web &amp; App, mã QR giao dịch sẽ tự động điền sẵn tên và email của bạn mà không cần nhập lại lần 2.</p>' +
          '<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:16px 18px;margin:18px 0;font-size:13.5px;color:#1e293b;line-height:1.7;">' +
            '<div style="font-weight:bold;color:#065f46;margin-bottom:8px;">4 TÍNH NĂNG HỌC TẬP AI MIỄN PHÍ 100% TRONG APP DIEP VIEN STUDY:</div>' +
            '<b>1. Ghi Âm Bài Giảng &amp; Tóm Tắt AI Tự Động</b><br>' +
            '<b>2. Phiên Dịch Cabin Đa Ngôn Ngữ 0.2 Giây</b><br>' +
            '<b>3. Chuyển Đổi PDF Sang Word (.docx) Giữ Nguyên Công Thức</b><br>' +
            '<b>4. Sơ Đồ Tư Duy Mindmap AI &amp; Luyện Gõ Thuật Ngữ</b>' +
          '</div>' +
          '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:18px;margin:18px 0;text-align:center;">' +
            '<a href="' + winUrl + '" style="display:inline-block;background:#0D1677;color:#ffffff;font-weight:bold;padding:11px 18px;border-radius:8px;text-decoration:none;font-size:13px;margin:4px;">TẢI CHO WINDOWS (.EXE 1-CLICK)</a>' +
            '<a href="' + macUrl + '" style="display:inline-block;background:#1e293b;color:#ffffff;font-weight:bold;padding:11px 18px;border-radius:8px;text-decoration:none;font-size:13px;margin:4px;">TẢI CHO MACOS (.ZIP)</a><br>' +
            '<a href="' + pdfGuideUrl + '" style="display:inline-block;background:#ffffff;color:#2563eb;border:1px solid #2563eb;font-weight:bold;padding:8px 16px;border-radius:8px;text-decoration:none;font-size:12.5px;margin-top:8px;">HƯỚNG DẪN CÀI ĐẶT PDF</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    MailApp.sendEmail({
      to: cleanEmail,
      name: "APP Diep Vien study",
      replyTo: "diepvientailieu@gmail.com",
      subject: "[APP DIEP VIEN STUDY] Mời bạn dùng miễn phí Bộ Công Cụ Học Tập AI (TK: " + cleanEmail + ")",
      htmlBody: htmlBody
    });
    return true;
  } catch (eFallbackInv) {}
  return false;
}

// =========================================================================
// 9. API ĐÓN ĐƠN HÀNG SIÊU TỐC + BÁO TELEGRAM TỨC THÌ KHI CÓ KHÁCH ĐẶT ĐƠN
// =========================================================================
function sendNewOrderTelegramOnce(orderCode, orderType, custName, custEmail, cleanPhone, itemSku, itemName, orderAmt, schoolStr) {
  // Đã tắt thông báo khi mới tạo đơn nháp (chưa trả tiền) theo yêu cầu:
  // Telegram chỉ nhận thông báo khi Khách Mua Hàng Thành Công, Bàn Giao Thành Công và Tổng Kết Doanh Thu Cuối Tháng.
  return;
}

function upsertDonDeCuong(ss, bankInfo, orderInput) {
  var nowStr = Utilities.formatDate(new Date(), "GMT+7", "yyyy-MM-dd HH:mm:ss");
  var orderCode = String(orderInput.orderCode || ("DV" + Math.floor(100000 + Math.random() * 900000))).trim().toUpperCase();
  var orderType = String(orderInput.orderType || "Mua Đề Cương").trim();
  var custName = String(orderInput.name || "Khách Hàng").trim();
  var custEmail = String(orderInput.email || "").trim().toLowerCase();
  var cleanPhone = sanitizeCustomerPhone(orderInput.phone);
  var deviceId = extractDeviceIdFromInputs(orderInput.deviceId, orderInput.phone);
  var itemSku = String(orderInput.sku || "").trim();
  var itemName = String(orderInput.itemName || itemSku || "Tài liệu Điệp Viên").trim();
  var orderAmt = Number(String(orderInput.amount || 50000).replace(/[^0-9]/g, "")) || 50000;
  var driveId = extractDriveId(orderInput.driveId || "");

  var isKhoaHoc = (
    String(orderType).toUpperCase().indexOf("KHÓA") !== -1 ||
    orderCode.indexOf("KH") === 0 ||
    itemSku.toUpperCase().indexOf("COURSE") === 0 ||
    itemSku.toUpperCase().indexOf("SUBJ-") === 0 ||
    itemSku.toUpperCase().indexOf("ALL-") === 0 ||
    itemSku.toUpperCase().indexOf("K69-") === 0 ||
    itemSku.toUpperCase().indexOf("C199-") === 0 ||
    itemSku.toUpperCase().indexOf("DV69") === 0 ||
    itemSku.toUpperCase().indexOf("DV199") === 0 ||
    itemSku.toUpperCase() === "DVFULL399"
  );

  var oSheet = isKhoaHoc
    ? getSheetByAliases_(ss, ["Đơn Hàng Khóa Học", "Don_De_Cuong", "Đơn Hàng Đề Cương"])
    : getSheetByAliases_(ss, ["Đơn Hàng Đề Cương", "Don_De_Cuong"]);

  // Lưu nháp đơn chưa thanh toán: chỉ cập nhật thiết bị nếu khách đã có hồ sơ, KHÔNG tự đẻ hồ sơ khách mới khi chưa đăng ký/thanh toán
  if (custEmail && custEmail.indexOf("@") !== -1) {
    try {
      dongBoHoSoKhachHangChuan(ss, {
        email: custEmail,
        name: custName,
        phone: cleanPhone,
        deviceId: deviceId,
        allowRegisterNew: false,
        source: "Đặt đơn " + orderType
      });
    } catch (eSync) {}
  }

  var isVn14Sheet = (oSheet.getName() === "Đơn Hàng Đề Cương" || oSheet.getName() === "Đơn Hàng Khóa Học");
  var oData = oSheet.getDataRange().getValues();
  var existingParsed = null;
  var prevRowArr = null;
  for (var i = oData.length - 1; i >= 1; i--) {
    var pRow = parseDocOrderRow_(oData[i], i + 1, oSheet);
    if (pRow && pRow.code === orderCode) {
      existingParsed = pRow;
      prevRowArr = oData[i];
      break;
    }
  }

  if (existingParsed && prevRowArr) {
    var updRow = isVn14Sheet ? [
      prevRowArr[0] || nowStr,
      orderCode,
      orderType || existingParsed.type,
      (custName && custName !== "Khách Hàng") ? custName : existingParsed.name,
      custEmail || existingParsed.email,
      cleanPhone ? ("'" + cleanPhone) : (prevRowArr[5] || ""),
      itemSku || existingParsed.sku,
      itemName || existingParsed.itemName,
      orderAmt || existingParsed.amount,
      prevRowArr[9] || bankInfo.bankName,
      existingParsed.accountNo || bankInfo.accountNo,
      existingParsed.statusRaw || "Chờ thanh toán",
      existingParsed.mailRaw || "Chờ xác thực ACB",
      driveId || existingParsed.driveId || ""
    ] : [
      prevRowArr[0] || nowStr,
      orderCode,
      orderType || existingParsed.type,
      (custName && custName !== "Khách Hàng") ? custName : existingParsed.name,
      custEmail || existingParsed.email,
      cleanPhone ? ("'" + cleanPhone) : (prevRowArr[5] || ""),
      itemSku || existingParsed.sku,
      itemName || existingParsed.itemName,
      orderAmt || existingParsed.amount,
      prevRowArr[9] || bankInfo.bankName,
      existingParsed.statusRaw || "PENDING",
      existingParsed.mailRaw || "Chờ xác thực Email biến động số dư ACB",
      existingParsed.accountNo || bankInfo.accountNo,
      driveId || existingParsed.driveId || ""
    ];
    oSheet.getRange(existingParsed.row, 1, 1, 14).setValues([updRow]);
    formatMasterRowOnWrite_(oSheet, existingParsed.row);

    if (existingParsed.isPaid && (custEmail || existingParsed.email) && !existingParsed.isMailDelivered) {
      var targetMail = custEmail || existingParsed.email;
      var prodNow = timSanPham(ss, itemSku || existingParsed.sku, itemName || existingParsed.itemName, orderAmt || existingParsed.amount, driveId || existingParsed.driveId);
      var okNow = giaoTaiLieuTuKhoPhu(targetMail, custName || existingParsed.name, orderCode, prodNow, orderAmt || existingParsed.amount, orderType);
      if (okNow) {
        oSheet.getRange(existingParsed.row, existingParsed.mailCol1Based).setValue("Đã bàn giao qua Email & Drive");
      }
    }
    return { orderCode: orderCode, isNew: false, status: existingParsed.isPaid ? "PAID_SUCCESS" : "PENDING" };
  }

  // Ghi ĐÚNG 1 DÒNG DUY NHẤT theo chuẩn cột của tab đích (tuyệt đối không ghi lặp 2 dòng)
  var newRow = isVn14Sheet ? [
    "'" + nowStr, orderCode, orderType, custName, custEmail, cleanPhone ? ("'" + cleanPhone) : "",
    itemSku, itemName, orderAmt, bankInfo.bankName, bankInfo.accountNo,
    "Chờ thanh toán", "Chờ xác thực ACB", driveId
  ] : [
    "'" + nowStr, orderCode, orderType, custName, custEmail, cleanPhone ? ("'" + cleanPhone) : "",
    itemSku, itemName, orderAmt, bankInfo.bankName,
    "PENDING", "Chờ xác thực Email biến động số dư ACB", bankInfo.accountNo, driveId
  ];
  oSheet.appendRow(newRow);
  formatMasterRowOnWrite_(oSheet, oSheet.getLastRow());

  setOrderStatusCache(orderCode, {
    ok: true,
    orderCode: orderCode,
    status: "PENDING",
    paid: false,
    verified: false,
    email: custEmail,
    sku: itemSku,
    itemName: itemName
  }, 1800);

  return { orderCode: orderCode, isNew: true, status: "PENDING" };
}

function upsertDonBtlDichVu(ss, bankInfo, body) {
  var btlSheet = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
  var cust = body.customer || {};
  var assign = body.assignment || {};

  var sCode = String(body.orderCode || body.orderId || ("COCBTL" + Math.floor(1000 + Math.random() * 9000))).trim().toUpperCase();
  var sName = String(body.name || cust.name || "Khách Hàng").trim();
  var rawPhone = String(body.phone || body.zalo || cust.phone || "");
  var sPhone = sanitizeCustomerPhone(rawPhone);
  var sDeviceId = extractDeviceIdFromInputs(body.deviceId, rawPhone);
  var sEmail = String(body.email || cust.email || "").trim().toLowerCase();
  var sSchool = String(body.school || cust.school || "").trim();
  var sFaculty = String(body.faculty || cust.faculty || "").trim();
  var schoolFull = sFaculty ? (sSchool + " - " + sFaculty) : sSchool;

  var sType = String(body.serviceType || assign.type || "BTL").toUpperCase();
  var sSubject = String(body.subject || assign.subject || "").trim();
  var sTopic = String(body.topic || assign.topic || "").trim();
  var sPages = String(body.pages || assign.pages || "15").trim();
  var sReq = String(body.requirements || "").trim();
  var fullTopic = sTopic.indexOf("[") === 0
    ? sTopic
    : ("[" + sType + "] " + (sSubject ? sSubject + ": " : "") + sTopic + " (" + sPages + " trang)" + (sReq ? " — YC: " + sReq : ""));

  var sDeadline = String(body.deadline || assign.deadline || "").trim();
  var rawTotal = body.totalEstimate || body.totalPrice || assign.totalEst || "500000";
  var rawDep = body.depositAmount || body.deposit || assign.depositAmount || "50000";
  var totalEst = Number(String(rawTotal).replace(/[^0-9]/g, "")) || 500000;
  var depositAmt = Number(String(rawDep).replace(/[^0-9]/g, "")) || 50000;
  var remainAmt = Math.max(0, totalEst - depositAmt);

  var matchedBtl = timFileBtlTheoDeTai(ss, body.fileId || body.driveId || body.sku || sCode, fullTopic, sSubject);
  var resolvedFileId = extractDriveId(body.fileId || body.driveId || (matchedBtl && matchedBtl.fileId !== FOLDER_BTL_FULL_ID ? matchedBtl.fileId : ""));
  var attachments = Array.isArray(body.attachments) ? body.attachments : (Array.isArray(body.files) ? body.files : []);
  var reqFileUrl = saveBtlRequirementFilesToDrive_(sCode, sName, attachments) || String(body.reqFileUrl || "").trim();
  var remainCode = buildBtlRemainCode_(sCode);
  var remainQrUrl = buildBtlRemainQrUrl_(bankInfo.accountNo, remainAmt, remainCode);

  if (sEmail && sEmail.indexOf("@") !== -1) {
    try {
      dongBoHoSoKhachHangChuan(ss, {
        email: sEmail,
        name: sName,
        phone: sPhone,
        deviceId: sDeviceId,
        allowRegisterNew: false,
        source: "Đặt làm BTL"
      });
    } catch (eSyncBtl) {}
  }

  var bData = btlSheet.getDataRange().getValues();
  for (var i = bData.length - 1; i >= 1; i--) {
    var rCode = String(bData[i][0] || "").trim().toUpperCase();
    var rCoc = "COC" + rCode.replace(/^DAT_/, "");
    if (rCode === sCode || rCoc === sCode) {
      var rowNum = i + 1;
      var prevB = bData[i];
      var finalReqUrl = reqFileUrl || (prevB.length >= 16 ? String(prevB[15] || "") : "");
      var finalRemCode = buildBtlRemainCode_(rCode);
      var finalRemAmt = remainAmt || Number(String(prevB[9] || "0").replace(/[^0-9]/g, "")) || 0;
      var finalRemQrUrl = buildBtlRemainQrUrl_(bankInfo.accountNo, finalRemAmt, finalRemCode);
      var finalRemQrCell = finalRemQrUrl ? ('=IMAGE("' + finalRemQrUrl + '", 1)') : "";
      btlSheet.getRange(rowNum, 1, 1, 11).setValues([[
        rCode,
        (sName && sName !== "Khách Hàng") ? sName : prevB[1],
        sPhone ? ("'" + sPhone) : prevB[2],
        sEmail || prevB[3],
        schoolFull || prevB[4],
        fullTopic || prevB[5],
        sDeadline || prevB[6],
        totalEst || prevB[7],
        depositAmt || prevB[8],
        finalRemAmt,
        resolvedFileId || prevB[10] || ""
      ]]);
      btlSheet.getRange(rowNum, 16, 1, 3).setValues([[finalReqUrl, finalRemCode, finalRemQrCell]]);
      formatMasterRowOnWrite_(btlSheet, rowNum);
      return { orderCode: rCode, isNew: false, reqFileUrl: finalReqUrl, remainCode: finalRemCode, remainQrUrl: finalRemQrUrl };
    }
  }

  var remainQrCell = remainQrUrl ? ('=IMAGE("' + remainQrUrl + '", 1)') : "";
  var newBtlRow = [
    sCode,
    sName,
    sPhone ? "'" + sPhone : "",
    sEmail,
    schoolFull,
    fullTopic,
    sDeadline,
    totalEst,
    depositAmt,
    remainAmt,
    resolvedFileId,
    "Chờ đặt cọc",
    "Chờ xác thực Email biến động số dư ACB",
    bankInfo.accountNo,
    "Hệ thống Tự động & CTV Học Thuật",
    reqFileUrl,
    remainCode,
    remainQrCell
  ];
  btlSheet.appendRow(newBtlRow);
  formatMasterRowOnWrite_(btlSheet, btlSheet.getLastRow());
  try { btlSheet.setRowHeight(btlSheet.getLastRow(), remainQrCell ? 120 : 40); } catch (eRh) {}
  try {
    PropertiesService.getScriptProperties().setProperty("BTL_MONTH_" + sCode, Utilities.formatDate(new Date(), "GMT+7", "MM/yyyy"));
  } catch (eMProp) {}

  setOrderStatusCache(sCode, {
    ok: true,
    orderCode: sCode,
    orderType: "BTL",
    status: "CHỜ CỌC 10%",
    paid: false,
    verified: false,
    topic: fullTopic,
    deadline: sDeadline,
    remainAmt: remainAmt,
    remainCode: remainCode,
    remainQrUrl: remainQrUrl,
    reqFileUrl: reqFileUrl
  }, 1800);

  // Không bắn tin rác đơn BTL chưa đặt cọc lên Telegram (chỉ thông báo & đưa vào danh sách khi khách ĐÃ ĐẶT CỌC thành công!)

  return { orderCode: sCode, isNew: true, reqFileUrl: reqFileUrl, remainCode: remainCode, remainQrUrl: remainQrUrl };
}

function doPost(e) {
  var body = {};
  try {
    body = JSON.parse(e.postData.contents);
  } catch (eJson) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, status: "ERROR", error: "Invalid JSON payload" })).setMimeType(ContentService.MimeType.JSON);
  }

  // ── LUỒNG 0: NHẬN WEBHOOK 2 CHIỀU TỪ TELEGRAM BOT (@diepvien_pay_bot) ──
  if (body && typeof body.update_id !== "undefined") {
    try {
      var cacheTg = getScriptCacheSafe();
      var dedupKey = "TG_UPD_" + String(body.update_id);
      if (cacheTg && cacheTg.get(dedupKey)) {
        return HtmlService.createHtmlOutput("OK");
      }
      if (cacheTg) {
        try { cacheTg.put(dedupKey, "1", 21600); } catch (ePutTg) {}
      }
      handleTelegramWebhookUpdate_(body);
    } catch (eTgHook) {}
    return HtmlService.createHtmlOutput("OK");
  }

  // Hỗ trợ gửi mail bàn giao từ công cụ nội bộ (ban_giao_btl.py) - Yêu cầu đúng KHO_SECRET_KEY
  if (body.action === "send_mail" && body.to) {
    if (String(body.secret || "") !== KHO_SECRET_KEY) {
      return jsonOut({ ok: false, status: "UNAUTHORIZED", error: "Invalid secret key" });
    }
    try {
      MailApp.sendEmail({
        to: String(body.to).trim(),
        name: String(body.name || "Điệp Viên Tài Liệu"),
        replyTo: "diepvientailieu@gmail.com",
        subject: String(body.subject || "[ĐIỆP VIÊN TÀI LIỆU] Bàn giao tài liệu"),
        htmlBody: String(body.htmlBody || "")
      });
      return jsonOut({ ok: true, status: "MAIL_SENT" });
    } catch (eSm) {
      return jsonOut({ ok: false, status: "MAIL_ERROR", error: eSm.toString() });
    }
  }

  if (body.action === "send_app_invite" || body.action === "sendAppInvite") {
    var invOk = guiEmailMoiDungAppMienPhiTccm(body.email, body.name, body.orderCode || "INVITE", body.itemName || "Khóa học & Tài liệu Điệp Viên");
    return jsonOut({ ok: true, status: "INVITE_SENT", sent: invOk });
  }

  var lock = LockService.getScriptLock();
  lock.tryLock(8000);
  try {
    var ss = getMasterSpreadsheet();
    var bankInfo = layTaiKhoanNganHangActive(ss);

    if (body.action === "syncWarehouse") {
      var syncResult = dongBoKhoTaiLieu(ss);
      invalidateProductsCache();
      return jsonOut({ ok: true, status: "SYNCED", result: syncResult });
    }

    if (body.action === "syncPageAiGuide") {
      if (String(body.secret || "") !== KHO_SECRET_KEY) return jsonOut({ ok: false, status: "UNAUTHORIZED" });
      return jsonOut(syncPageAiGuideSheet_(ss));
    }

    if (body.action === "flushCustomerMirrors") {
      return jsonOut({ ok: true, result: flushPendingCustomerMirrors() });
    }

    if (body.action === "addOutline") {
      var kSheetAdd = getSheetByAliases_(ss, ["Kho Đề Cương", "KhoTaiLieu"]);
      var rawAddName = String(body.name || "").trim();
      var rawAddId = extractDriveId(body.fileId || body.driveUrl || "");
      var rawAddPrice = Number(body.price) || 50000;
      var rawIsFolder = Boolean(body.isFolder);
      if (!kSheetAdd || !rawAddName || !rawAddId) {
        return jsonOut({ ok: false, status: "ERROR", error: "Missing name or fileId" });
      }
      var isVnKhoAdd = (kSheetAdd.getName() === "Kho Đề Cương");
      var kDataAdd = kSheetAdd.getDataRange().getValues();
      var usedAddSkus = {};
      var matchedRowIdx = -1;
      for (var a = 1; a < kDataAdd.length; a++) {
        var sCode = String(kDataAdd[a][0] || "").trim().toUpperCase();
        var sFid = isVnKhoAdd ? extractDriveId(kDataAdd[a][5] || kDataAdd[a][3]) : extractDriveId(kDataAdd[a][3] || kDataAdd[a][4]);
        if (sCode) usedAddSkus[sCode] = true;
        if (sFid === rawAddId) matchedRowIdx = a + 1;
      }
      var finalAddSku = String(body.sku || "").trim().toUpperCase() || taoSKU(rawAddName, usedAddSkus);
      var addUrl = rawIsFolder
        ? ("https://drive.google.com/drive/folders/" + rawAddId)
        : ("https://drive.google.com/file/d/" + rawAddId + "/view");
      var addGroup = phanNhomNganh(rawAddName);
      var dispAdd = rawAddName.replace(/\.(docx?|pdf|xlsx?|pptx?)$/i, "").replace(/^(Bộ\s+)?Đề\s+Cương\s+/i, "").trim();

      if (isVnKhoAdd) {
        var vnRowAdd = [
          finalAddSku,
          rawAddName,
          Number(String(rawAddPrice || 50000).replace(/[^0-9]/g, "")) || 50000,
          addGroup,
          rawIsFolder ? "Thư mục Full Bộ" : "Tài liệu đề cương",
          rawAddId,
          "Đang mở bán"
        ];
        if (matchedRowIdx > 0) {
          kSheetAdd.getRange(matchedRowIdx, 1, 1, 7).setValues([vnRowAdd]);
          formatMasterRowOnWrite_(kSheetAdd, matchedRowIdx);
        } else {
          kSheetAdd.appendRow(vnRowAdd);
          formatMasterRowOnWrite_(kSheetAdd, kSheetAdd.getLastRow());
        }
      } else {
        var legRowAdd = [
          finalAddSku,
          rawAddName,
          rawAddPrice,
          rawAddId,
          '=HYPERLINK("' + addUrl + '", "🔗 Click Mở: ' + dispAdd.replace(/"/g, "") + '")',
          addGroup + " • Ủy quyền: teamtccm@gmail.com"
        ];
        if (matchedRowIdx > 0) kSheetAdd.getRange(matchedRowIdx, 1, 1, 6).setValues([legRowAdd]);
        else kSheetAdd.appendRow(legRowAdd);
      }
      invalidateProductsCache();
      return jsonOut({
        ok: true,
        status: "ADDED",
        sku: finalAddSku,
        name: rawAddName,
        driveId: rawAddId,
        driveUrl: addUrl,
        group: addGroup
      });
    }

    if (body.action === "sendAppOtp") {
      return jsonOut(guiMaOtpXacThucApp(ss, body.email, body.name, body.phone));
    }

    if (body.action === "verifyAppOtp") {
      return jsonOut(xacThucMaOtpApp(ss, body.email, body.otp, body.name, body.phone, body.deviceId));
    }

    if (body.action === "verifyAppDeviceLogin" || body.action === "verifyAccountDevice" || body.action === "getCustomerSync") {
      var syncResPost = kiemTraVaKhoaThietBiApp(ss, body.email, body.deviceId, body.deviceName);
      return jsonOut(syncResPost);
    }

    if (body.action === "registerOrLoginCustomer") {
      var cEmail = String(body.email || "").trim().toLowerCase();
      var cName = String(body.name || "Học Viên Điệp Viên").trim();
      var cPhone = sanitizeCustomerPhone(body.phone);
      var cDevId = extractDeviceIdFromInputs(body.deviceId, body.phone);
      var cPass = String(body.password || "").trim();
      var cSource = String(body.source || "Đăng ký trên Website").trim();
      if ((cEmail && cEmail.indexOf("@") !== -1) || cPhone) {
        dongBoHoSoKhachHangChuan(ss, {
          email: cEmail,
          name: cName,
          phone: cPhone,
          password: cPass,
          deviceId: cDevId,
          allowRegisterNew: true,
          source: cSource
        });
      }
      return jsonOut({ ok: true, status: "OK", email: cEmail });
    }

    if (body.action === "service_order" || body.type === "SERVICE_ORDER" || body.action === "createBTLOrder") {
      var btlRes = upsertDonBtlDichVu(ss, bankInfo, body);
      return jsonOut({
        ok: true,
        status: "OK",
        orderCode: btlRes.orderCode,
        reqFileUrl: btlRes.reqFileUrl || "",
        remainCode: btlRes.remainCode || "",
        remainQrUrl: btlRes.remainQrUrl || "",
        bank: bankInfo
      });
    }

    var ordRes = upsertDonDeCuong(ss, bankInfo, {
      orderCode: body.orderCode || body.orderId,
      orderType: body.orderType || (body.type === "COURSE_REGISTRATION" ? "Khóa Học" : "Mua Đề Cương"),
      name: body.name,
      email: body.email,
      phone: body.phone,
      deviceId: body.deviceId,
      sku: body.sku,
      itemName: body.itemName || body.sku,
      amount: body.amount || body.price || 50000,
      driveId: body.driveId || "",
      school: body.school || ""
    });

    return jsonOut({ ok: true, status: "OK", orderCode: ordRes.orderCode, bank: bankInfo });
  } catch (err) {
    return jsonOut({ ok: false, status: "ERROR", error: err.toString() });
  } finally {
    try { lock.releaseLock(); } catch (eUnlock) {}
  }
}

function doGet(e) {
  var p = (e && e.parameter) ? e.parameter : {};
  var action = String(p.action || "").trim();
  var cache = getScriptCacheSafe();

  if (action === "getActiveAccount") {
    var bankFast = layTaiKhoanNganHangActive(null);
    return jsonOut({
      ok: true,
      bankName: bankFast.bankName,
      bankCode: bankFast.bankCode,
      accountNumber: bankFast.accountNo,
      accountNo: bankFast.accountNo,
      accountName: bankFast.accountName,
      bank: bankFast
    });
  }

  if (action === "getProducts" && p.nocache !== "1") {
    var cachedProdStr = getProductsCache();
    if (cachedProdStr) {
      return ContentService.createTextOutput(cachedProdStr).setMimeType(ContentService.MimeType.JSON);
    }
  }

  var checkCode = String(p.orderCode || p.orderId || "").trim().toUpperCase();
  var isVerifyAction = (action === "check_status" || action === "verify" || action === "checkPayment" || action === "checkStatus");
  if (isVerifyAction && checkCode && p.manual !== "1") {
    var cachedOrd = getOrderStatusCache(checkCode);
    if (cachedOrd && cachedOrd.paid === true) {
      return jsonOut(cachedOrd);
    }
    if (cachedOrd && cachedOrd.status === "PENDING" && cache) {
      var lastScanTs = Number(cache.get("LAST_GMAIL_SCAN_TS_V7") || "0");
      var reqHasNewEmail = (p.email && String(p.email).indexOf("@") !== -1 && !cachedOrd.email);
      if (!reqHasNewEmail && lastScanTs > 0 && (new Date().getTime() - lastScanTs < 6000)) {
        return jsonOut({
          ok: true,
          orderCode: checkCode,
          status: "PENDING",
          paid: false,
          verified: false,
          cachedFast: true
        });
      }
    }
  }

  var ss = getMasterSpreadsheet();
  var bankInfo = layTaiKhoanNganHangActive(ss);

  // 1B. Liệt kê nội dung thư mục khóa học trên Google Drive cho Web/App Học Tập (/study)
  if (action === "listCourseDrive") {
    var reqFid = extractDriveId(p.folderId || "");
    var reqCid = String(p.courseId || "").trim().toUpperCase();
    if (!reqFid && reqCid && COURSE_DRIVE_MAP[reqCid]) {
      reqFid = COURSE_DRIVE_MAP[reqCid].folderId;
    }
    if (!reqFid) reqFid = FOLDER_KHOA_HOC_ID;
    try {
      var drvFld = DriveApp.getFolderById(reqFid);
      var outItems = [];
      var subIt = drvFld.getFolders();
      while (subIt.hasNext()) {
        var sf = subIt.next();
        if (sf.isTrashed()) continue;
        outItems.push({
          id: sf.getId(),
          name: sf.getName(),
          mimeType: "application/vnd.google-apps.folder",
          isFolder: true,
          url: "https://drive.google.com/drive/folders/" + sf.getId()
        });
      }
      var fIt = drvFld.getFiles();
      while (fIt.hasNext()) {
        var fl = fIt.next();
        if (fl.isTrashed()) continue;
        outItems.push({
          id: fl.getId(),
          name: fl.getName(),
          mimeType: fl.getMimeType(),
          isFolder: false,
          url: "https://drive.google.com/file/d/" + fl.getId() + "/view"
        });
      }
      outItems.sort(function(a, b) {
        if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1;
        return String(a.name).localeCompare(String(b.name), "vi");
      });
      return jsonOut({
        ok: true,
        courseId: reqCid,
        folderId: reqFid,
        folderName: drvFld.getName(),
        folderUrl: "https://drive.google.com/drive/folders/" + reqFid,
        files: outItems
      });
    } catch (eDrvList) {
      return jsonOut({ ok: false, error: eDrvList.toString(), folderId: reqFid, files: [] });
    }
  }

  // 2. Lấy danh sách Đề Cương thực tế từ 'Kho Đề Cương' / 'KhoTaiLieu'
  if (action === "getProducts") {
    var kSheet = getSheetByAliases_(ss, ["Kho Đề Cương", "KhoTaiLieu"]);
    if (!kSheet) return jsonOut([]);
    var isVnKhoGet = (kSheet.getName() === "Kho Đề Cương");
    var kData = kSheet.getDataRange().getValues();
    var products = [];
    for (var i = 1; i < kData.length; i++) {
      var sku = String(kData[i][0] || "").trim();
      var rawName = String(kData[i][1] || "").trim();
      if (!sku || !rawName) continue;
      var skuU = sku.toUpperCase();
      if (skuU.indexOf("COURSE-") === 0 || skuU.indexOf("SUBJ-") === 0 || skuU === "ALL-COURSES-399K" || COURSE_DRIVE_MAP[skuU]) continue;
      if (isIgnoredSystemFile(rawName) || /^DC_\d{4}$/.test(skuU)) continue;
      var fid = isVnKhoGet ? extractDriveId(kData[i][5] || kData[i][3] || kData[i][4]) : extractDriveId(kData[i][3] || kData[i][4]);
      if (!fid) continue;
      var typeCol = String(isVnKhoGet ? kData[i][4] : (kData[i][4] + " " + kData[i][5]) || "");
      var grpCol = String(isVnKhoGet ? kData[i][3] : kData[i][5] || "");
      var isFld = (typeCol.indexOf("/folders/") !== -1 || typeCol.toLowerCase().indexOf("folder") !== -1 || typeCol.toLowerCase().indexOf("thư mục") !== -1);
      var prNum = Number(String(kData[i][2] || "50000").replace(/[^0-9]/g, "")) || 50000;
      products.push({
        sku: sku,
        name: rawName,
        price: prNum,
        driveId: fid,
        driveType: isFld ? "folder" : "file",
        group: grpCol.split("•")[0].trim()
      });
    }
    putProductsCache(products);
    return jsonOut(products);
  }

  if (action === "syncWarehouse") {
    var syncResGet = dongBoKhoTaiLieu(ss);
    invalidateProductsCache();
    return jsonOut({ ok: true, status: "SYNCED", result: syncResGet });
  }

  if (action === "syncDashboard") {
    var dashRes = dongBoTongQuanVaDoanhThuThang_(ss);
    return jsonOut({ ok: true, status: "DASHBOARD_SYNCED", result: dashRes });
  }

  if (action === "flushCustomerMirrors") {
    return jsonOut({ ok: true, result: flushPendingCustomerMirrors() });
  }

  if (action === "ensureTriggers" || action === "setupTriggers") {
    setupHeThongTuDong();
    var activeTrigs = ScriptApp.getProjectTriggers().map(function(t) { return t.getHandlerFunction(); });
    return jsonOut({ ok: true, status: "TRIGGERS_ACTIVE", triggers: activeTrigs });
  }

  if (action === "registerOrLoginCustomer" && (p.email || p.phone)) {
    dongBoHoSoKhachHangChuan(ss, {
      email: p.email || "",
      name: p.name || "Học Viên Điệp Viên",
      phone: p.phone || "",
      deviceId: p.deviceId || "",
      allowRegisterNew: true,
      source: p.source || "Đăng ký trên Website"
    });
    return jsonOut({ ok: true, status: "OK", email: String(p.email || "").trim().toLowerCase() });
  }

  if (action === "createOrder") {
    var gRes = upsertDonDeCuong(ss, bankInfo, {
      orderCode: p.orderCode || p.orderId,
      orderType: p.orderType || "Mua File",
      name: p.name || "Khách Hàng",
      email: p.email || "",
      phone: p.phone || "",
      deviceId: p.deviceId || "",
      sku: p.sku || "",
      itemName: p.itemName || p.sku || "",
      amount: p.price || p.amount || 50000,
      driveId: p.driveId || "",
      school: p.school || ""
    });
    return jsonOut({ ok: true, status: "OK", orderCode: gRes.orderCode });
  }

  if (action === "createBTLOrder" || action === "service_order") {
    var gBtl = upsertDonBtlDichVu(ss, bankInfo, p);
    return jsonOut({ ok: true, status: "OK", orderCode: gBtl.orderCode });
  }

  if ((action === "getCustomerSync" || action === "verifyAppDeviceLogin" || action === "verifyAccountDevice") && p.email) {
    var cleanSyncEmail = String(p.email).trim().toLowerCase();
    var syncCacheKey = "CUST_SYNC_V7_" + cleanSyncEmail + "_" + String(p.deviceId || "");
    if (!p.name && !p.phone && cache) {
      var cachedSync = cache.get(syncCacheKey);
      if (cachedSync) {
        return ContentService.createTextOutput(cachedSync).setMimeType(ContentService.MimeType.JSON);
      }
    }
    if (p.name || p.phone) {
      try {
        dongBoHoSoKhachHangChuan(ss, {
          email: p.email,
          name: p.name || "",
          phone: p.phone || "",
          deviceId: p.deviceId || "",
          allowRegisterNew: true,
          source: "App Điệp Viên Study"
        });
      } catch (ePreSync) {}
    }
    var syncRes = kiemTraVaKhoaThietBiApp(ss, p.email, p.deviceId || "", p.deviceName || "");
    if (cache && syncRes && syncRes.ok) {
      try { cache.put(syncCacheKey, JSON.stringify(syncRes), 180); } catch (ePutSync) {}
    }
    return jsonOut(syncRes);
  }

  // 5. Kiểm tra trạng thái thanh toán đơn hàng SIÊU TỐC (verify / check_status)
  if (isVerifyAction && checkCode) {
    var docSheetsVerify = getAllDocOrderSheets_(ss);
    var bSheet = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
    var isBtlCheck = (String(p.orderType || "").toLowerCase() === "btl" || checkCode.indexOf("COC") === 0 || checkCode.indexOf("BTL") === 0 || checkCode.indexOf("TT") === 0);

    var findDocOrderRow = function() {
      var bestFound = null;
      for (var sIdx = 0; sIdx < docSheetsVerify.length; sIdx++) {
        var curS = docSheetsVerify[sIdx];
        var data = curS.getDataRange().getValues();
        for (var i = data.length - 1; i >= 1; i--) {
          var pOrd = parseDocOrderRow_(data[i], i + 1, curS);
          if (pOrd && pOrd.code === checkCode) {
            if (!bestFound || pOrd.isPaid) {
              bestFound = pOrd;
              if (pOrd.isPaid) return bestFound;
            }
          }
        }
      }
      return bestFound;
    };

    var docFound = !isBtlCheck ? findDocOrderRow() : null;

    if (!docFound && !isBtlCheck && (p.email || p.sku || p.itemName || p.amount || checkCode.indexOf("DC") === 0 || checkCode.indexOf("DV") === 0)) {
      try {
        upsertDonDeCuong(ss, bankInfo, {
          orderCode: checkCode,
          orderType: p.orderType || (checkCode.indexOf("DV") === 0 ? "Khóa Học" : "Mua Đề Cương"),
          name: p.name || "Khách Hàng",
          email: p.email || "",
          phone: p.phone || "",
          deviceId: p.deviceId || "",
          sku: p.sku || "",
          itemName: p.itemName || p.sku || checkCode,
          amount: p.amount || p.price || 50000,
          driveId: p.driveId || ""
        });
        docFound = findDocOrderRow();
      } catch (eAutoUpsert) {}
    } else if (docFound && !docFound.isPaid && p.email && String(p.email).indexOf("@") !== -1) {
      if (!docFound.email || (p.driveId && !docFound.driveId)) {
        try {
          upsertDonDeCuong(ss, bankInfo, {
            orderCode: checkCode,
            orderType: p.orderType || docFound.type,
            name: p.name || docFound.name,
            email: p.email,
            phone: p.phone || docFound.phone,
            deviceId: p.deviceId || "",
            sku: p.sku || docFound.sku,
            itemName: p.itemName || docFound.itemName,
            amount: p.amount || docFound.amount,
            driveId: p.driveId || docFound.driveId
          });
          docFound = findDocOrderRow();
        } catch (eUpdPending) {}
      }
    }

    if (!docFound || !docFound.isPaid) {
      var lastTs = cache ? Number(cache.get("LAST_GMAIL_SCAN_TS_V7") || "0") : 0;
      var shouldScanNow = (p.manual === "1") || (new Date().getTime() - lastTs >= 6000);
      if (shouldScanNow) {
        var scanLock = LockService.getScriptLock();
        if (scanLock.tryLock(400)) {
          try {
            if (cache) cache.put("LAST_GMAIL_SCAN_TS_V7", String(new Date().getTime()), 60);
            scanBankEmailsAndDeliver(ss, true);
            if (isBtlCheck) kiemTraDonHoanThanh(ss);
          } catch (errScan) {} finally {
            try { scanLock.releaseLock(); } catch (eRel) {}
          }
        }
        if (!isBtlCheck) {
          docFound = findDocOrderRow();
        }
      }
    }

    if (docFound) {
      var vEmail = docFound.email || String(p.email || "").trim().toLowerCase();
      var vName = docFound.name || String(p.name || "Khách Hàng").trim();
      var vPhone = docFound.phone || sanitizeCustomerPhone(p.phone);
      var vDriveId = docFound.driveId || extractDriveId(p.driveId || "");
      var vProd = null;
      var unlockedList = [];

      if (docFound.isPaid) {
        vProd = timSanPham(ss, docFound.sku || p.sku, docFound.itemName || p.itemName, docFound.amount, vDriveId);
        if (vEmail && vEmail.indexOf("@") !== -1 && !docFound.isMailDelivered) {
          var deliveredNow = giaoTaiLieuTuKhoPhu(vEmail, vName, checkCode, vProd, docFound.amount, docFound.type);
          if (deliveredNow && docFound.sheet) {
            try { docFound.sheet.getRange(docFound.row, docFound.mailCol1Based).setValue("Đã bàn giao qua Email & Drive"); } catch (eSetM) {}
          }
          try { capNhatTaiKhoanKhachHang(ss, vEmail, vName, vPhone, vProd ? vProd.sku : docFound.sku, docFound.amount, p.deviceId || "", p.deviceName || ""); } catch (eCapTk) {}
        }
        var checkSku = String((vProd && vProd.sku) ? vProd.sku : docFound.sku).toUpperCase();
        if (docFound.amount >= 399000) checkSku = "ALL-COURSES-399K";
        if (checkSku.indexOf("COURSE-") === 0 || checkSku.indexOf("SUBJ-") === 0 || checkSku.indexOf("DV69") === 0 || checkSku.indexOf("DV199") === 0 || checkSku === "DVFULL399" || checkSku === "ALL-COURSES-399K" || COURSE_DRIVE_MAP[checkSku]) {
          unlockedList = expandUnlockedCourses([checkSku]);
        }
      }

      var respObj = {
        ok: true,
        orderCode: checkCode,
        status: docFound.isPaid ? "PAID_SUCCESS" : "PENDING",
        paid: docFound.isPaid,
        verified: docFound.isPaid,
        email: vEmail,
        sku: (vProd && vProd.sku) ? vProd.sku : docFound.sku,
        itemName: (vProd && vProd.name) ? vProd.name : docFound.itemName,
        driveUrl: (docFound.isPaid && vProd) ? vProd.link : "",
        unlockedCourses: unlockedList,
        boundDeviceId: extractDeviceIdFromInputs(p.deviceId || "", "")
      };
      setOrderStatusCache(checkCode, respObj, docFound.isPaid ? 21600 : 1800);
      return jsonOut(respObj);
    }

    if (bSheet) {
      var bData = bSheet.getDataRange().getValues();
      for (var j = bData.length - 1; j >= 1; j--) {
        var bCode = String(bData[j][0] || "").trim().toUpperCase();
        var cocCode = bCode.indexOf("COC") === 0 ? bCode : ("COC" + bCode.replace(/^DAT_/, ""));
        var remCodeMatch = buildBtlRemainCode_(bCode);
        if (bCode === checkCode || cocCode === checkCode || remCodeMatch === checkCode) {
          var bSt = String(bData[j][11] || "").trim().toUpperCase();
          var isPaidBtl = (bSt === "ĐÃ CỌC" || bSt === "ĐANG LÀM" || bSt === "HOÀN THÀNH BÀN GIAO" || bSt === "HOÀN THÀNH" || bSt === "ĐÃ THANH TOÁN ĐỦ" || bSt === "ĐÃ GIAO BÀI" || bSt === "ĐÃ GIAO" || bSt === "PAID_SUCCESS");
          var isDeliveredBtl = (bSt === "HOÀN THÀNH BÀN GIAO" || bSt === "ĐÃ GIAO BÀI" || bSt === "ĐÃ GIAO" || String(bData[j][12] || "").toUpperCase().indexOf("ĐÃ BÀN GIAO") !== -1 || String(bData[j][12] || "").toUpperCase().indexOf("ĐÃ GIAO") !== -1);
          var bTopic = String(bData[j][5] || "").trim();
          var bDeadline = formatShortTimeGMT7_(bData[j][6]);
          var bFileId = extractDriveId(bData[j][10]);
          var btlMatchInfo = isPaidBtl ? timFileBtlTheoDeTai(ss, bFileId || bCode, bTopic, "") : { link: "", previewLink: "" };
          var fullDriveUrl = isDeliveredBtl
            ? (bFileId ? ("https://drive.google.com/file/d/" + bFileId + "/view?usp=sharing") : btlMatchInfo.link)
            : "";
          var previewDriveUrl = isPaidBtl ? btlMatchInfo.previewLink : "";

          var bTotV = Number(String(bData[j][7] || "0").replace(/[^0-9]/g, "")) || 0;
          var bDepV = Number(String(bData[j][8] || "50000").replace(/[^0-9]/g, "")) || 50000;
          var bRemAmtV = isDeliveredBtl ? 0 : (Number(String(bData[j][9] || "0").replace(/[^0-9]/g, "")) || (bTotV > 0 ? Math.max(0, bTotV - bDepV) : 0));
          var bRemCodeV = (bData[j].length >= 17 && String(bData[j][16] || "").trim()) ? String(bData[j][16] || "").trim() : remCodeMatch;
          var bRemQrV = bRemAmtV > 0 ? buildBtlRemainQrUrl_("1074592167", bRemAmtV, bRemCodeV) : "";
          var bRespObj = {
            ok: true,
            orderCode: bCode,
            orderType: "BTL",
            status: bSt,
            paid: isPaidBtl,
            verified: isPaidBtl,
            btlDelivered: isDeliveredBtl,
            topic: bTopic,
            deadline: bDeadline,
            remainAmt: bRemAmtV,
            remainCode: bRemCodeV,
            remainQrUrl: bRemQrV,
            driveUrl: fullDriveUrl || previewDriveUrl,
            fullDriveUrl: fullDriveUrl,
            previewDriveUrl: previewDriveUrl
          };
          setOrderStatusCache(checkCode, bRespObj, isPaidBtl ? 21600 : 1800);
          return jsonOut(bRespObj);
        }
      }
    }

    return jsonOut({ ok: true, orderCode: checkCode, status: "NOT_FOUND", paid: false, verified: false });
  }

  return jsonOut({
    ok: true,
    system: "TRẠM ĐIỀU KHIỂN TỔNG & NHÀ KHO DRIVE diepvientailieu@gmail.com (v16.0 UNIFIED)",
    bank: bankInfo,
    bankName: bankInfo.bankName,
    bankCode: bankInfo.bankCode,
    accountNumber: bankInfo.accountNo,
    accountName: bankInfo.accountName
  });
}

function layTaiKhoanNganHangActive(ss) {
  var cache = getScriptCacheSafe();
  if (cache) {
    try {
      var cachedBank = cache.get("ACTIVE_BANK_V8");
      if (cachedBank) return JSON.parse(cachedBank);
    } catch (eCb) {}
  }

  var fallbackBank = {
    bankName: "VCB",
    bankCode: "VCB",
    accountNo: "1074592167",
    accountNumber: "1074592167",
    accountName: "TRINH DUC THINH"
  };

  try {
    var activeSs = ss || getMasterSpreadsheet();
    var nhSheet = getSheetByAliases_(activeSs, ["Tài Khoản Ngân Hàng", "TaiKhoanNganHang"]);
    if (nhSheet) {
      var data = nhSheet.getDataRange().getValues();
      for (var i = 1; i < data.length; i++) {
        var stNh = String(data[i][8] || "").toUpperCase();
        if (stNh === "ACTIVE" || stNh.indexOf("HOẠT ĐỘNG") !== -1) {
          var stk = String(data[i][2] || "1074592167").trim();
          fallbackBank = {
            bankName: "VCB",
            bankCode: String(data[i][1] || "VCB").trim(),
            accountNo: stk,
            accountNumber: stk,
            accountName: boDau(String(data[i][3] || "TRINH DUC THINH")).toUpperCase().trim()
          };
          break;
        }
      }
    }
  } catch (eSheetBank) {}

  if (cache) {
    try { cache.put("ACTIVE_BANK_V8", JSON.stringify(fallbackBank), 1800); } catch (ePutB) {}
  }
  return fallbackBank;
}

function tgApiCall_(method, payload) {
  if (!TELEGRAM_BOT_TOKEN || !method) return null;
  var apiUrl = "https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/" + method;
  try {
    var res = UrlFetchApp.fetch(apiUrl, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify(payload || {}),
      muteHttpExceptions: true
    });
    if (!res) return null;
    try { return JSON.parse(res.getContentText() || "{}"); } catch (eJ) { return null; }
  } catch (e) {
    return null;
  }
}

function banTelegram(text, opts) {
  if (!text || !TELEGRAM_BOT_TOKEN) return false;
  var o = opts || {};
  var targetChat = o.chat_id || ADMIN_CHAT_ID || TELEGRAM_GROUP_ID;
  var basePayload = {
    chat_id: targetChat,
    text: text,
    parse_mode: "HTML",
    disable_web_page_preview: o.disable_web_page_preview !== false
  };
  if (o.reply_markup) basePayload.reply_markup = o.reply_markup;
  if (o.reply_to_message_id) basePayload.reply_to_message_id = o.reply_to_message_id;
  if (o.message_thread_id) basePayload.message_thread_id = o.message_thread_id;

  var r1 = tgApiCall_("sendMessage", basePayload);
  if (r1 && r1.ok) return r1;

  // Fallback gỡ thẻ HTML nếu chứa ký tự đặc biệt
  var plainFallback = String(text)
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
  var p2 = {
    chat_id: targetChat,
    text: plainFallback,
    disable_web_page_preview: true
  };
  if (o.reply_markup) p2.reply_markup = o.reply_markup;
  if (o.message_thread_id) p2.message_thread_id = o.message_thread_id;
  var r2 = tgApiCall_("sendMessage", p2);
  return (r2 && r2.ok) ? r2 : false;
}

function fetchVietQrPngBlob_(acct, amt, addInfo) {
  if (!TELEGRAM_BOT_TOKEN || !acct || amt <= 0 || !addInfo) return null;
  try {
    var res = UrlFetchApp.fetch("https://api.vietqr.io/v2/generate", {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({
        accountNo: String(acct),
        accountName: "TRINH DUC THINH",
        acqId: 970436,
        amount: Number(amt),
        addInfo: String(addInfo),
        format: "text",
        template: "compact2"
      }),
      muteHttpExceptions: true
    });
    if (!res || res.getResponseCode() !== 200) return null;
    var parsed = JSON.parse(res.getContentText() || "{}");
    var dataUrl = parsed && parsed.data ? String(parsed.data.qrDataURL || "") : "";
    var commaIdx = dataUrl.indexOf("base64,");
    if (commaIdx === -1) return null;
    var bytes = Utilities.base64Decode(dataUrl.substring(commaIdx + 7));
    return Utilities.newBlob(bytes, "image/png", "vietqr_" + String(addInfo).replace(/[^A-Za-z0-9_-]/g, "") + ".png");
  } catch (eVq) {
    return null;
  }
}

function sendTelegramPhoto_(chatId, photoUrl, captionHtml, replyMarkup, threadId) {
  if (!photoUrl || !TELEGRAM_BOT_TOKEN) return null;
  var targetChat = String(chatId || TELEGRAM_GROUP_ID);
  var safeCap = String(captionHtml || "").slice(0, 1000);

  // Nếu là link QR ACB (qr.sepay.vn hoặc img.vietqr.io), ưu tiên xuất PNG chính hãng từ VietQR API v2 gửi multipart trực tiếp
  var mAcct = photoUrl.match(/(?:acc=|ACB-)(\d{6,16})/i);
  var mAmt = photoUrl.match(/[?&]amount=(\d+)/i);
  var mMemo = photoUrl.match(/[?&](?:des|addInfo)=([^&]+)/i);
  if (mAcct && mAmt && mMemo) {
    var vqAcct = mAcct[1];
    var vqAmt = Number(mAmt[1] || 0);
    var vqMemo = decodeURIComponent(mMemo[1] || "");
    var pngBlob = fetchVietQrPngBlob_(vqAcct, vqAmt, vqMemo);
    if (pngBlob) {
      try {
        var mpPayload = {
          chat_id: targetChat,
          photo: pngBlob,
          caption: safeCap,
          parse_mode: "HTML"
        };
        if (replyMarkup) mpPayload.reply_markup = JSON.stringify(replyMarkup);
        if (threadId) mpPayload.message_thread_id = String(threadId);
        var mpRes = UrlFetchApp.fetch("https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendPhoto", {
          method: "post",
          payload: mpPayload,
          muteHttpExceptions: true
        });
        if (mpRes) {
          var mpJson = JSON.parse(mpRes.getContentText() || "{}");
          if (mpJson && mpJson.ok) return mpJson;
        }
      } catch (eMp) {}
    }
    // Dự phòng PNG URL trực tiếp qua SePay QR nếu VietQR v2 API bận
    photoUrl = buildBtlRemainQrUrl_(vqAcct, vqAmt, vqMemo);
  }

  var payload = {
    chat_id: targetChat,
    photo: photoUrl,
    caption: safeCap,
    parse_mode: "HTML"
  };
  if (replyMarkup) payload.reply_markup = replyMarkup;
  if (threadId) payload.message_thread_id = threadId;
  var r = tgApiCall_("sendPhoto", payload);
  if (r && r.ok) return r;
  // Nếu Telegram không tự tải URL được, gửi fallback link ảnh
  return banTelegram((captionHtml || "") + "\n\n🖼️ <a href=\"" + escTgHtml(photoUrl) + "\">Mở Ảnh QR VietQR</a>", {
    chat_id: targetChat,
    reply_markup: replyMarkup,
    disable_web_page_preview: false,
    message_thread_id: threadId
  });
}

function editTelegramMsg_(chatId, msgId, textHtml, replyMarkup) {
  if (!chatId || !msgId) return banTelegram(textHtml, { chat_id: chatId, reply_markup: replyMarkup });
  var payload = {
    chat_id: chatId,
    message_id: msgId,
    text: textHtml,
    parse_mode: "HTML",
    disable_web_page_preview: true
  };
  if (replyMarkup) payload.reply_markup = replyMarkup;
  var r = tgApiCall_("editMessageText", payload);
  if (r && r.ok) return r;
  return banTelegram(textHtml, { chat_id: chatId, reply_markup: replyMarkup });
}

function parseMoneyVal_(v) {
  return Number(String(v || "0").replace(/[^0-9]/g, "")) || 0;
}

function collectMonthlyMetrics_(ss, targetMonthStr) {
  ss = ss || getMasterSpreadsheet();
  var now = new Date();
  var monthStr = targetMonthStr || Utilities.formatDate(now, "GMT+7", "MM/yyyy");
  var props = PropertiesService.getScriptProperties();

  // 1. Quét Lịch Sử Giao Dịch ACB: lấy các GD trong tháng & lập bản đồ Tháng của từng mã đơn
  var gTab = getSheetByAliases_(ss, ["Lịch Sử Giao Dịch ACB", "Lich_Su_GD"]);
  var gRowsAll = gTab ? gTab.getDataRange().getValues().slice(1) : [];
  var acbMonthRows = [];
  var acbTotalInMonth = 0;
  var acbUnmatchedInMonth = 0;
  var orderMonthFromAcb = {};

  for (var g = 0; g < gRowsAll.length; g++) {
    var gr = gRowsAll[g];
    if (!String(gr[0] || gr[5] || "").trim()) continue;
    var gMy = extractMonthYearGMT7_(gr[0]);
    var gMemo = String(gr[5] || "") + " " + String(gr[3] || "");
    var codeMatches = gMemo.toUpperCase().match(/\b(?:COC|TT|DC|DV|KH)[A-Z0-9]{3,20}\b/g) || [];
    for (var cm = 0; cm < codeMatches.length; cm++) {
      var mCode = codeMatches[cm];
      if (gMy) {
        orderMonthFromAcb[mCode] = gMy;
        if (mCode.indexOf("TT") === 0) {
          orderMonthFromAcb["COC" + mCode.substring(2)] = gMy;
        }
      }
    }
    if (gMy === monthStr) {
      var gTypeU = String(gr[3] || "").toUpperCase();
      var gStU = String(gr[7] || "").toUpperCase();
      var gAmt = parseMoneyVal_(gr[4]);
      if (isAcbOutgoingOrWithdrawal_(gTypeU + " " + String(gr[5] || ""), gr[5])) {
        continue;
      }
      if (gAmt === 0 && gTypeU.indexOf("BIẾN ĐỘNG") !== -1) {
        continue;
      }
      if (gTypeU.indexOf("GHI NỢ") === -1) {
        acbTotalInMonth += gAmt;
      }
      if ((gTypeU.indexOf("BIẾN ĐỘNG") !== -1 || gStU.indexOf("CHỜ") !== -1 || gStU.indexOf("CHƯA KHỚP") !== -1) &&
          String(gr[5] || "").indexOf("[Đơn:") === -1 && String(gr[5] || "").indexOf("[Cọc BTL:") === -1 && String(gr[5] || "").indexOf("[Thu đủ BTL:") === -1) {
        acbUnmatchedInMonth++;
      }
      acbMonthRows.push(gr);
    }
  }

  // 2. Quét Đơn Hàng Đề Cương (chỉ lấy đơn ĐÃ BÁN RA trong tháng)
  var dcTab = getSheetByAliases_(ss, ["Đơn Hàng Đề Cương", "Don_De_Cuong"]);
  var dcRaw = dcTab ? dcTab.getDataRange().getValues() : [];
  var dcPaidMonth = [];
  var dcRevMonth = 0;
  var dcMailOk = 0;
  var dcMailMissing = 0;
  for (var d = 1; d < dcRaw.length; d++) {
    var pDc = parseDocOrderRow_(dcRaw[d], d + 1, dcTab);
    if (!pDc || !pDc.isPaid) continue;
    var isCourseRow = (pDc.type.toUpperCase().indexOf("KHÓA") !== -1 || pDc.sku.toUpperCase().indexOf("COURSE") === 0 || pDc.sku.toUpperCase().indexOf("K69-") === 0 || pDc.sku.toUpperCase().indexOf("C199-") === 0 || pDc.sku.toUpperCase().indexOf("ALL-") === 0 || pDc.sku.toUpperCase().indexOf("DV69") === 0 || pDc.sku.toUpperCase().indexOf("DV199") === 0 || pDc.sku.toUpperCase() === "DVFULL399");
    if (isCourseRow) continue;
    var dcMy = pDc.monthYear || orderMonthFromAcb[pDc.code] || "";
    if (dcMy === monthStr) {
      dcPaidMonth.push(pDc);
      dcRevMonth += pDc.amount;
      if (pDc.isMailDelivered) dcMailOk++;
      else dcMailMissing++;
    }
  }

  // 3. Quét Đơn Hàng Khóa Học (đã thanh toán trong tháng)
  var khTab = ss.getSheetByName("Đơn Hàng Khóa Học");
  var khRaw = khTab ? khTab.getDataRange().getValues() : [];
  var khPaidMonth = [];
  var khRevMonth = 0;
  for (var k = 1; k < khRaw.length; k++) {
    var pKh = parseDocOrderRow_(khRaw[k], k + 1, khTab);
    if (!pKh || !pKh.isPaid) continue;
    var khMy = pKh.monthYear || orderMonthFromAcb[pKh.code] || "";
    if (khMy === monthStr) {
      khPaidMonth.push(pKh);
      khRevMonth += pKh.amount;
    }
  }

  // 4. Quét Đơn Hàng Bài Tập Lớn (TUYỆT ĐỐI CHỈ LẤY ĐƠN ĐÃ CỌC HOẶC HOÀN THÀNH TRONG THÁNG — BỎ NGƯỜI CHƯA CỌC)
  var bTab = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
  var bRaw = bTab ? bTab.getDataRange().getValues() : [];
  var btlMonthList = [];
  var btlRevMonth = 0;
  var btlRemainMonth = 0;
  var btlCocCount = 0;
  var btlDoneCount = 0;

  for (var b = 1; b < bRaw.length; b++) {
    var br = bRaw[b];
    var bCode = String(br[0] || "").trim().toUpperCase();
    if (!bCode) continue;
    var stRaw = String(br[11] || "").trim();
    var stU = stRaw.toUpperCase();
    // Loại bỏ hoàn toàn người chưa cọc (Chờ đặt cọc / Chờ cọc / Pending)
    if (!stU || stU.indexOf("CHỜ CỌC") !== -1 || stU.indexOf("CHỜ ĐẶT CỌC") !== -1 || stU === "PENDING" || stU.indexOf("CHỜ BÁO GIÁ") !== -1) {
      continue;
    }
    var isCompleted = (stU.indexOf("HOÀN") !== -1 || stU.indexOf("ĐỦ") !== -1 || stU.indexOf("GIAO") !== -1 || stU === "PAID_SUCCESS");
    var isDeposited = (!isCompleted && (stU.indexOf("CỌC") !== -1 || stU.indexOf("ĐANG LÀM") !== -1));
    if (!isCompleted && !isDeposited) continue;

    var remCode = (br.length >= 17 && String(br[16] || "").trim()) ? String(br[16]).trim().toUpperCase() : buildBtlRemainCode_(bCode);
    var propMy = "";
    try { propMy = props.getProperty("BTL_MONTH_" + bCode) || ""; } catch (ePm) {}
    var textDateMatch = (String(br[5] || "") + " " + String(br[12] || "")).match(/(\d{1,2}\/\d{1,2}\/\d{4}|\d{4}-\d{1,2}-\d{1,2})/);
    var inferredMy = orderMonthFromAcb[bCode] || orderMonthFromAcb[remCode] || propMy || (textDateMatch ? extractMonthYearGMT7_(textDateMatch[1]) : "") || extractMonthYearGMT7_(br[6]);

    // Đơn đang ĐÃ CỌC hoạt động mà chưa ghi tháng thì gắn vào tháng hiện tại để không sót theo dõi
    if (!inferredMy && isDeposited) inferredMy = monthStr;
    if (inferredMy !== monthStr) continue;

    var tot = parseMoneyVal_(br[7]);
    var dep = parseMoneyVal_(br[8]) || 50000;
    var rem = isCompleted ? 0 : (parseMoneyVal_(br[9]) || (tot > 0 ? Math.max(0, tot - dep) : 0));
    var earnedBtl = isCompleted ? (tot || dep) : dep;
    btlRevMonth += earnedBtl;
    btlRemainMonth += rem;
    if (isCompleted) btlDoneCount++;
    else btlCocCount++;

    var delivRaw = String(br[12] || "").trim();
    var isFullDelivered = (isCompleted && (delivRaw.toUpperCase().indexOf("ĐÃ BÀN GIAO") !== -1 || delivRaw.toUpperCase().indexOf("ĐÃ GIAO") !== -1 || stU === "HOÀN THÀNH BÀN GIAO"));

    btlMonthList.push({
      row: b + 1,
      code: bCode,
      name: String(br[1] || "Khách hàng").trim(),
      phone: sanitizeCustomerPhone(br[2]),
      email: String(br[3] || "").trim().toLowerCase(),
      school: String(br[4] || "").trim(),
      topic: String(br[5] || "").trim(),
      serviceLabel: detectBtlServiceLabel_(br[5], bCode),
      deadline: formatShortTimeGMT7_(br[6]) || "Theo yêu cầu",
      total: tot,
      deposit: dep,
      remain: rem,
      remainCode: remCode,
      fileId: extractDriveId(br[10]),
      statusRaw: isCompleted ? "HOÀN THÀNH BÀN GIAO" : "ĐÃ CỌC",
      isCompleted: isCompleted,
      isFullDelivered: isFullDelivered,
      deliveryNote: delivRaw,
      assignee: parseBtlAssignee_(br[14]),
      reqFileUrl: (br.length >= 16 && br[15]) ? String(br[15]).trim() : ""
    });
  }

  // 5. Danh sách khách hàng duy nhất (không trùng Email / SĐT)
  var cTab = ss.getSheetByName("Thông Tin Khách Hàng");
  var cRaw = cTab ? cTab.getDataRange().getValues().slice(1) : [];
  var uniqueCustomers = [];
  var seenCustKeys = {};
  for (var c = 0; c < cRaw.length; c++) {
    var cr = cRaw[c];
    var cEm = String(cr[0] || "").trim().toLowerCase();
    var cPh = sanitizeCustomerPhone(cr[2]);
    if (!cEm && !cPh) continue;
    var dedupK = (cEm && cEm.indexOf("@") !== -1) ? ("E:" + cEm) : ("P:" + cPh);
    if (seenCustKeys[dedupK]) continue;
    seenCustKeys[dedupK] = true;
    uniqueCustomers.push({
      email: (cEm && cEm.indexOf("sdt_") !== 0) ? cEm : "",
      rawId: cEm || cPh,
      name: String(cr[1] || "Học Viên Điệp Viên").trim(),
      phone: cPh,
      orderCount: parseMoneyVal_(cr[3]),
      totalSpent: parseMoneyVal_(cr[4]),
      status: String(cr[5] || "Đã đăng ký").trim(),
      products: String(cr[6] || "").trim(),
      source: String(cr[7] || "Website").trim(),
      updatedAt: formatShortTimeGMT7_(cr[8])
    });
  }

  var totalEarnedMonth = dcRevMonth + khRevMonth + btlRevMonth;

  // Đồng bộ ngầm dòng tháng hiện tại lên tab 'Tổng Kết Doanh Thu Tháng' trên Sheet Tổng (ghi SỐ NGUYÊN chuẩn để SUM/IF hoạt động 100%)
  try {
    var sumTab = ss.getSheetByName("Tổng Kết Doanh Thu Tháng");
    if (sumTab) {
      var sVals = sumTab.getDataRange().getValues();
      var isoMonth = monthStr.split("/")[1] + "-" + monthStr.split("/")[0];
      for (var sr = 2; sr < sVals.length; sr++) {
        var cellRaw = sVals[sr][0];
        var cellM = String(cellRaw || "").trim();
        var cellMyParsed = extractMonthYearGMT7_(cellRaw);
        if (cellM === monthStr || cellM === isoMonth || cellMyParsed === monthStr) {
          var totalSuccessOrders = dcPaidMonth.length + khPaidMonth.length + btlMonthList.length;
          var targetR = sr + 1;
          sumTab.getRange(targetR, 2, 1, 6).setValues([[
            dcRevMonth,
            khRevMonth,
            btlRevMonth,
            totalEarnedMonth,
            acbTotalInMonth,
            totalSuccessOrders
          ]]);
          sumTab.getRange(targetR, 2, 1, 5).setNumberFormat('#,##0" đ"');
          sumTab.getRange(targetR, 7).setNumberFormat("#,##0");
          break;
        }
      }
    }
  } catch (eSyncSum) {}

  return {
    monthStr: monthStr,
    totalEarnedMonth: totalEarnedMonth,
    acbTotalInMonth: acbTotalInMonth,
    acbUnmatchedInMonth: acbUnmatchedInMonth,
    acbMonthRows: acbMonthRows,
    dcPaidMonth: dcPaidMonth,
    dcRevMonth: dcRevMonth,
    dcMailOk: dcMailOk,
    dcMailMissing: dcMailMissing,
    khPaidMonth: khPaidMonth,
    khRevMonth: khRevMonth,
    btlMonthList: btlMonthList,
    btlRevMonth: btlRevMonth,
    btlRemainMonth: btlRemainMonth,
    btlCocCount: btlCocCount,
    btlDoneCount: btlDoneCount,
    uniqueCustomers: uniqueCustomers
  };
}

function dongBoTongQuanVaDoanhThuThang_(ss) {
  ss = ss || getMasterSpreadsheet();
  var m = collectMonthlyMetrics_(ss);

  try {
    var dcTab = getSheetByAliases_(ss, ["Đơn Hàng Đề Cương", "Don_De_Cuong"]);
    var khTab = ss.getSheetByName("Đơn Hàng Khóa Học");
    var btlTab = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
    var custTab = ss.getSheetByName("Thông Tin Khách Hàng");
    var khoTab = ss.getSheetByName("Kho Đề Cương");
    var courseTab = ss.getSheetByName("Danh Sách Khóa Học & Link Drive");
    var acbTab = getSheetByAliases_(ss, ["Lịch Sử Giao Dịch ACB", "Lich_Su_GD"]);

    var dcTotal = 0;
    if (dcTab) {
      var dcVals = dcTab.getDataRange().getValues();
      for (var i = 1; i < dcVals.length; i++) {
        var pd = parseDocOrderRow_(dcVals[i], i + 1, dcTab);
        if (pd && pd.isPaid) dcTotal += (pd.amount || 50000);
      }
    }
    var khTotal = 0;
    if (khTab) {
      var khVals = khTab.getDataRange().getValues();
      for (var j = 1; j < khVals.length; j++) {
        var pk = parseDocOrderRow_(khVals[j], j + 1, khTab);
        if (pk && pk.isPaid) khTotal += (pk.amount || 0);
      }
    }
    var btlTotal = 0;
    if (btlTab) {
      var bVals = btlTab.getDataRange().getValues();
      for (var b = 1; b < bVals.length; b++) {
        var stB = String(bVals[b][11] || "").toUpperCase();
        if (stB.indexOf("HOÀN") !== -1 || stB.indexOf("ĐỦ") !== -1 || stB.indexOf("GIAO") !== -1) {
          btlTotal += (parseMoneyVal_(bVals[b][7]) || parseMoneyVal_(bVals[b][8]) || 0);
        } else if (stB.indexOf("CỌC") !== -1 && stB.indexOf("CHỜ") === -1) {
          btlTotal += (parseMoneyVal_(bVals[b][8]) || 50000);
        }
      }
    }
    var acbTotal = 0;
    if (acbTab) {
      var aVals = acbTab.getDataRange().getValues();
      for (var a = 1; a < aVals.length; a++) {
        var amtA = parseMoneyVal_(aVals[a][4]);
        if (amtA > 0 && !isAcbOutgoingOrWithdrawal_(String(aVals[a][3] || "") + " " + String(aVals[a][5] || ""), aVals[a][5])) {
          acbTotal += amtA;
        }
      }
    }

    var custTotal = 0, custPaid = 0, custWait = 0;
    if (custTab) {
      var cVals = custTab.getDataRange().getValues();
      for (var c = 1; c < cVals.length; c++) {
        if (!String(cVals[c][0] || cVals[c][2] || "").trim()) continue;
        custTotal++;
        if (String(cVals[c][5] || "").toLowerCase().indexOf("đã thanh toán") !== -1) custPaid++;
        else custWait++;
      }
    }
    var khoCount = khoTab ? Math.max(0, khoTab.getLastRow() - 1) : 188;
    var courseCount = courseTab ? Math.max(0, courseTab.getLastRow() - 1) : 38;
    var grandTotal = dcTotal + khTotal + btlTotal;

    var tq = ss.getSheetByName("Tổng Quan Hệ Thống");
    if (tq) {
      tq.getRange("A5").setValue(grandTotal).setNumberFormat('#,##0" đ"');
      tq.getRange("C5").setValue(dcTotal).setNumberFormat('#,##0" đ"');
      tq.getRange("E5").setValue(khTotal).setNumberFormat('#,##0" đ"');
      tq.getRange("G5").setValue(btlTotal).setNumberFormat('#,##0" đ"');
      tq.getRange("A8").setValue(custTotal).setNumberFormat("#,##0");
      tq.getRange("C8").setValue(custPaid + " khách đã mua  |  " + custWait + " chờ TT");
      tq.getRange("E8").setValue(khoCount + " Đề cương  |  " + courseCount + " Khóa học");
      tq.getRange("G8").setValue(acbTotal).setNumberFormat('#,##0" đ"');
    }
    return { grandTotal: grandTotal, dcTotal: dcTotal, khTotal: khTotal, btlTotal: btlTotal, acbTotal: acbTotal, custTotal: custTotal, monthStr: m.monthStr };
  } catch (eTq) {
    return { error: String(eTq) };
  }
}

function kiemTraVaGuiBaoCaoCuoiThang(ss) {
  try {
    var now = new Date();
    var tomorrow = new Date(now.getTime() + 86400000);
    var tomorrowDayGMT7 = Number(Utilities.formatDate(tomorrow, "GMT+7", "dd"));
    var hourGMT7 = Number(Utilities.formatDate(now, "GMT+7", "HH"));
    // Tự động gửi báo cáo chốt sổ cuối tháng từ 21:00 ngày cuối tháng trước khi sang ngày 01 reset về 0đ
    if (tomorrowDayGMT7 === 1 && hourGMT7 >= 21) {
      var monthStr = Utilities.formatDate(now, "GMT+7", "MM/yyyy");
      var props = PropertiesService.getScriptProperties();
      var sentKey = "TG_MONTHLY_REV_" + monthStr;
      if (!props.getProperty(sentKey)) {
        guiBaoCaoDoanhThuCuoiThangTelegram(ss, monthStr);
        props.setProperty(sentKey, String(now.getTime()));
      }
    }
  } catch (e) {}
}

function guiBaoCaoDoanhThuCuoiThangTelegram(ss, targetMonthStr, chatIdOverride, msgIdOverride) {
  var m = collectMonthlyMetrics_(ss, targetMonthStr);
  var msg =
    "📊 <b>TỔNG KẾT DOANH THU THÁNG " + escTgHtml(m.monthStr) + "</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━━━\n" +
    "💰 <b>TỔNG TIỀN KIẾM ĐƯỢC TRONG THÁNG: " + m.totalEarnedMonth.toLocaleString("vi-VN") + " VNĐ</b>\n" +
    "🏦 Tổng tiền ghi có qua ACB (<code>1074592167</code>): " + m.acbTotalInMonth.toLocaleString("vi-VN") + " đ\n\n" +
    "• 📄 <b>Đơn Đề Cương:</b> " + m.dcPaidMonth.length + " đơn — <b>" + m.dcRevMonth.toLocaleString("vi-VN") + " đ</b>\n" +
    "• 🔨 <b>Đơn BTL / Tiểu Luận:</b> " + m.btlMonthList.length + " đơn (" + m.btlCocCount + " cọc · " + m.btlDoneCount + " hoàn thành) — <b>" + m.btlRevMonth.toLocaleString("vi-VN") + " đ</b>\n" +
    (m.khPaidMonth.length > 0 ? ("• 🎓 <b>Đơn Khóa Học:</b> " + m.khPaidMonth.length + " đơn — <b>" + m.khRevMonth.toLocaleString("vi-VN") + " đ</b>\n") : "") +
    "━━━━━━━━━━━━━━━━━━━━━━\n" +
    "🔄 <i>Bước sang ngày 01 tháng mới, bộ đếm doanh thu tháng sẽ tự động reset về 0 VNĐ để tính chu kỳ mới.</i>";

  var kb = {
    inline_keyboard: [[
      { text: "💰 Biến Động Số Dư", callback_data: "tg_tab:acb:0" },
      { text: "🎛️ Trạm Điều Khiển Tổng", callback_data: "tg_tab:menu:0" }
    ]]
  };
  if (msgIdOverride) return editTelegramMsg_(chatIdOverride || TELEGRAM_GROUP_ID, msgIdOverride, msg, kb);
  return banTelegram(msg, { chat_id: chatIdOverride || ADMIN_CHAT_ID, reply_markup: kb });
}

// =========================================================================
// 11. TRẠM ĐIỀU KHIỂN TỔNG 5 TRỤ CỘT TRÊN TELEGRAM (@diepvien_pay_bot · v16)
//     Web-App (Mua bán) <-> Telegram (Nhận thông báo & Ra lệnh) <-> Google Drive (Nhà kho)
// =========================================================================
var TELEGRAM_ADMIN_USERNAMES = ["tanbanhda"];

function isTelegramAdmin_(fromUserObj, chatId) {
  var uId = (fromUserObj && fromUserObj.id) ? String(fromUserObj.id).trim() : "";
  var uname = (fromUserObj && fromUserObj.username) ? String(fromUserObj.username).replace(/^@/, "").trim().toLowerCase() : "";
  if (uname && TELEGRAM_ADMIN_USERNAMES.indexOf(uname) !== -1) {
    return true;
  }
  if (uId && uId === String(ADMIN_CHAT_ID) && String(chatId || "") === String(ADMIN_CHAT_ID)) {
    return true;
  }
  return false;
}

function isAuthorizedTelegramSender_(chatId, fromUserId) {
  var cStr = String(chatId || "").trim();
  var uStr = String(fromUserId || "").trim();
  if (cStr === String(TELEGRAM_GROUP_ID) || cStr === String(ADMIN_CHAT_ID) || uStr === String(ADMIN_CHAT_ID)) {
    return true;
  }
  if (uStr) {
    var cache = getScriptCacheSafe();
    var ck = "TG_AUTH_" + uStr;
    if (cache) {
      var cached = cache.get(ck);
      if (cached === "1") return true;
      if (cached === "0") return false;
    }
    var mRes = tgApiCall_("getChatMember", { chat_id: TELEGRAM_GROUP_ID, user_id: Number(uStr) });
    var st = mRes && mRes.ok && mRes.result ? String(mRes.result.status || "") : "";
    var allowed = (st === "creator" || st === "administrator" || st === "member");
    if (cache) {
      try { cache.put(ck, allowed ? "1" : "0", 1800); } catch (eC) {}
    }
    if (allowed) return true;
  }
  return false;
}

function getTgPersistentKeyboard_() {
  return {
    keyboard: [
      [{ text: "🎛️ Trạm Điều Khiển Tổng" }],
      [{ text: "💰 Kiểm Tra Biến Động Số Dư" }, { text: "🔨 Đơn BTL" }],
      [{ text: "📄 Đơn Đề Cương" }, { text: "👤 Thông Tin Khách Hàng" }]
    ],
    resize_keyboard: true,
    is_persistent: true
  };
}

// Hiển thị màn hình gọn sạch: nếu có msgId thì sửa ngay tại chỗ; nếu mở mới từ phím tắt/biên lai thì tự dọn màn hình tạm cũ để không bao giờ trôi/loạn nhóm!
function showTgScreen_(chatId, msgId, textHtml, replyMarkup, userTriggerMsgId) {
  var targetChat = String(chatId || TELEGRAM_GROUP_ID);
  if (msgId) {
    return editTelegramMsg_(targetChat, msgId, textHtml, replyMarkup);
  }
  var props = PropertiesService.getScriptProperties();
  var pinnedId = String(props.getProperty("TG_PINNED_DASH_MSG_ID") || "");
  var prevTempId = String(props.getProperty("TG_ACTIVE_PANEL_MSG_ID") || "");

  if (userTriggerMsgId) {
    try { tgApiCall_("deleteMessage", { chat_id: targetChat, message_id: Number(userTriggerMsgId) }); } catch (eDelU) {}
  }
  if (prevTempId && prevTempId !== pinnedId) {
    try { tgApiCall_("deleteMessage", { chat_id: targetChat, message_id: Number(prevTempId) }); } catch (eDelP) {}
  }

  var sent = banTelegram(textHtml, { chat_id: targetChat, reply_markup: replyMarkup });
  if (sent && sent.ok && sent.result && sent.result.message_id) {
    try { props.setProperty("TG_ACTIVE_PANEL_MSG_ID", String(sent.result.message_id)); } catch (eSaveP) {}
  }
  return sent;
}

function formatCompactTime_(val) {
  if (!val) return "";
  if (Object.prototype.toString.call(val) === "[object Date]") {
    if (isNaN(val.getTime())) return "";
    return Utilities.formatDate(val, "GMT+7", "dd/MM HH:mm");
  }
  var s = String(val).trim();
  var mIso = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[T\s]+(\d{1,2}):(\d{1,2}))?/);
  if (mIso) {
    var hh = mIso[4] !== undefined ? ("0" + mIso[4]).slice(-2) : "00";
    var mm = mIso[5] !== undefined ? ("0" + mIso[5]).slice(-2) : "00";
    return ("0" + mIso[3]).slice(-2) + "/" + ("0" + mIso[2]).slice(-2) + " " + hh + ":" + mm;
  }
  var mVn = s.match(/^(\d{1,2})\/(\d{1,2})\/\d{4}(?:\s+(\d{1,2}):(\d{1,2}))?/);
  if (mVn) {
    var h2 = mVn[3] !== undefined ? ("0" + mVn[3]).slice(-2) : "";
    var n2 = mVn[4] !== undefined ? ("0" + mVn[4]).slice(-2) : "";
    return ("0" + mVn[1]).slice(-2) + "/" + ("0" + mVn[2]).slice(-2) + (h2 ? (" " + h2 + ":" + n2) : "");
  }
  var p = Date.parse(s);
  if (!isNaN(p)) return Utilities.formatDate(new Date(p), "GMT+7", "dd/MM HH:mm");
  return s.slice(0, 14);
}

function renderTgMenu_(ss, chatId, msgId, userTriggerMsgId, isAdminOverride) {
  var isAdmin = (typeof isAdminOverride === "boolean") ? isAdminOverride : (String(chatId || "") === String(ADMIN_CHAT_ID));
  var m = collectMonthlyMetrics_(ss);
  var nowClock = Utilities.formatDate(new Date(), "GMT+7", "HH:mm dd/MM");
  if (!isAdmin) {
    var staffText =
      "🔨 <b>CỔNG NHÂN VIÊN · ĐƠN HÀNG BTL</b>\n" +
      "──────────\n" +
      "• Tổng đơn BTL tháng " + escTgHtml(m.monthStr) + ": <b>" + m.btlMonthList.length + " đơn</b>\n" +
      "<i>(Quyền nhân viên: Chỉ xem danh sách &amp; đề bài đơn BTL. Quyền tài chính/đề cương/khách hàng chỉ dành cho Admin @tanbanhda)</i>";
    var staffKb = {
      inline_keyboard: [
        [{ text: "🔨 Xem Đơn Hàng BTL (" + m.btlMonthList.length + ")", callback_data: "tg_tab:btl:0" }]
      ]
    };
    return showTgScreen_(chatId, msgId, staffText, staffKb, userTriggerMsgId);
  }
  var text =
    "🎛️ <b>TRẠM ĐIỀU KHIỂN · " + escTgHtml(m.monthStr) + "</b>\n" +
    "──────────\n\n" +
    "💰 <b>Doanh thu tháng:</b> <b>" + m.totalEarnedMonth.toLocaleString("vi-VN") + "đ</b> <i>(" + nowClock + ")</i>\n\n" +
    "• 🔨 BTL: <b>" + m.btlMonthList.length + " đơn</b> (" + m.btlCocCount + " cọc · " + m.btlDoneCount + " xong)\n" +
    "• 📄 Đề cương: <b>" + m.dcPaidMonth.length + " đơn</b> (" + m.dcMailOk + "/" + m.dcPaidMonth.length + " mail)\n" +
    "• 👤 Khách hàng: <b>" + m.uniqueCustomers.length + " hồ sơ</b>";

  var kb = {
    inline_keyboard: [
      [{ text: "💰 Biến Động Số Dư (Quét Mail + Doanh Thu)", callback_data: "tg_tab:acb:0" }],
      [
        { text: "🔨 Đơn BTL (" + m.btlMonthList.length + ")", callback_data: "tg_tab:btl:0" },
        { text: "📄 Đơn Đề Cương (" + m.dcPaidMonth.length + ")", callback_data: "tg_tab:decuong:0" }
      ],
      [
        { text: "👤 Khách Hàng (" + m.uniqueCustomers.length + ")", callback_data: "tg_tab:customers:0" },
        { text: "📁 Nhà Kho Drive", callback_data: "tg_tab:drive:0" }
      ]
    ]
  };
  return showTgScreen_(chatId, msgId, text, kb, userTriggerMsgId);
}

function renderTgAcbList_(ss, chatId, page, msgId, doRescanNow, userTriggerMsgId) {
  ss = ss || getMasterSpreadsheet();
  page = Math.max(0, Number(page || 0));

  var scanInfo = null;
  if (doRescanNow !== false && page === 0) {
    scanInfo = runSafeGmailReconcile_(ss, false);
  }
  if (!scanInfo) {
    try {
      var rawLast = PropertiesService.getScriptProperties().getProperty("LAST_ACB_SCAN_SUMMARY_V16");
      if (rawLast) scanInfo = JSON.parse(rawLast);
    } catch (eLs) {}
  }

  var m = collectMonthlyMetrics_(ss);
  var rows = m.acbMonthRows.slice().reverse();
  var perPage = 5;
  var totalPages = Math.max(1, Math.ceil(rows.length / perPage));
  if (page >= totalPages) page = totalPages - 1;
  var slice = rows.slice(page * perPage, (page + 1) * perPage);

  var scanTxt = (scanInfo && !scanInfo.skippedLock)
    ? (scanInfo.matchedNew > 0 ? ("✅ Vớt bù " + scanInfo.matchedNew + " đơn") : "✓ Đủ đơn")
    : "✓ Tự quét 1 phút";

  var headerBlock =
    "💰 <b>BIẾN ĐỘNG ACB · " + escTgHtml(m.monthStr) + "</b> (" + (page + 1) + "/" + totalPages + ")\n" +
    "💵 Tổng nhận: <b>" + m.acbTotalInMonth.toLocaleString("vi-VN") + "đ</b> · " + scanTxt + "\n" +
    "──────────";

  var itemBlocks = [];
  if (!slice.length) {
    itemBlocks.push("<i>Chưa có giao dịch nhận tiền khách hàng trong tháng " + escTgHtml(m.monthStr) + ".</i>");
  } else {
    slice.forEach(function(r) {
      var amtN = parseMoneyVal_(r[4]);
      var amtStr = amtN > 0 ? ("+" + amtN.toLocaleString("vi-VN") + "đ") : "+0đ";
      var tCompact = formatCompactTime_(r[0]);
      var rawType = String(r[3] || "").trim();
      var rawMemo = String(r[5] || "");
      var stTag = String(r[7] || rawType).toUpperCase();
      var isUnm = (stTag.indexOf("CHƯA") !== -1 || stTag.indexOf("CHỜ") !== -1);
      var iconGd = isUnm ? "⚠️" : "✅";

      var tagMatch = rawMemo.match(/\[(?:Đơn|Cọc BTL|Thu đủ BTL):\s*([^|\]]+)\|\s*([^\]]+)\]/i);
      var orderCodeMatch = rawType.match(/\b((?:DC|COC|TT|KH|DV)[A-Z0-9]{3,20})\b/i) || rawMemo.match(/\b((?:DC|COC|TT|KH|DV)[A-Z0-9]{3,20})\b/i);
      var subLine = "";
      if (tagMatch) {
        subLine = "Đơn <code>" + escTgHtml(tagMatch[1].trim()) + "</code> · <code>" + escTgHtml(tagMatch[2].trim()) + "</code>";
      } else if (orderCodeMatch) {
        var cleanedNote = rawMemo
          .replace(/\s*\[MSG:[^\]]+\]/g, "")
          .replace(/\*+/g, "")
          .replace(/GD\s+[A-Z0-9]+/gi, "")
          .replace(/\b\d{6}-\d{2}:\d{2}:\d{2}\b/g, "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 34);
        subLine = "Đơn <code>" + escTgHtml(orderCodeMatch[1].toUpperCase()) + "</code>" + (cleanedNote ? (" · " + escTgHtml(cleanedNote)) : "");
      } else {
        var cleanMemo = rawMemo
          .replace(/\s*\[MSG:[^\]]+\]/g, "")
          .replace(/\*+/g, "")
          .replace(/GD\s+[A-Z0-9]+/gi, "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 40);
        subLine = escTgHtml(cleanMemo || "Giao dịch chưa rõ mã đơn");
      }

      itemBlocks.push(
        iconGd + " <b>" + escTgHtml(amtStr) + "</b> · <code>" + escTgHtml(tCompact) + "</code>\n" +
        "└ " + subLine
      );
    });
  }

  var fullText = headerBlock + "\n\n" + itemBlocks.join("\n\n");

  var kbRows = [];
  var navRow = [];
  if (page > 0) navRow.push({ text: "⬅️ Mới Hơn", callback_data: "tg_tab:acb_p:" + (page - 1) });
  if (page + 1 < totalPages) navRow.push({ text: "Cũ Hơn ➡️", callback_data: "tg_tab:acb_p:" + (page + 1) });
  if (navRow.length) kbRows.push(navRow);

  kbRows.push([
    { text: "🔄 Quét Lại Mail", callback_data: "tg_tab:acb:0" },
    { text: "📊 Chốt Tháng", callback_data: "tg_revmonth" }
  ]);
  kbRows.push([{ text: "🎛️ Trạm Tổng", callback_data: "tg_tab:menu:0" }]);
  return showTgScreen_(chatId, msgId, fullText, { inline_keyboard: kbRows }, userTriggerMsgId);
}

function parseBtlAssignee_(rawVal) {
  var raw = String(rawVal || "").trim();
  if (!raw) return { raw: "", uid: "", username: "", display: "" };
  var uidMatch = raw.match(/\[UID:([0-9]+)\]/i);
  var unameMatch = raw.match(/@([a-zA-Z0-9_]+)/);
  var uid = uidMatch && uidMatch[1] ? uidMatch[1] : "";
  var username = unameMatch && unameMatch[1] ? unameMatch[1].toLowerCase() : "";
  var disp = raw.replace(/\s*\[UID:[0-9]+\]/i, "").trim();
  return { raw: raw, uid: uid, username: username, display: disp };
}

function claimBtlOrderFromTg_(ss, chatId, msgId, orderCode, fromUserObj, callbackQueryId) {
  var cleanCode = String(orderCode || "").trim().toUpperCase();
  var uId = (fromUserObj && fromUserObj.id) ? String(fromUserObj.id).trim() : "";
  var uname = (fromUserObj && fromUserObj.username) ? String(fromUserObj.username).replace(/^@/, "").trim().toLowerCase() : "";
  var fullName = [fromUserObj && fromUserObj.first_name ? fromUserObj.first_name : "", fromUserObj && fromUserObj.last_name ? fromUserObj.last_name : ""].join(" ").trim() || (uname ? "@" + uname : ("NV-" + uId));
  var tagLabel = fullName + (uname ? (" (@" + uname + ")") : "") + " [UID:" + uId + "]";
  var shortUser = uname ? ("@" + uname) : fullName;

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) {
    if (callbackQueryId) tgApiCall_("answerCallbackQuery", { callback_query_id: callbackQueryId, text: "⏳ Hệ thống đang xử lý, vui lòng thử lại sau 2 giây.", show_alert: true });
    return;
  }
  try {
    var bTab = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
    if (!bTab) {
      if (callbackQueryId) tgApiCall_("answerCallbackQuery", { callback_query_id: callbackQueryId, text: "❌ Không tìm thấy bảng Đơn Hàng BTL.", show_alert: true });
      return;
    }
    var bData = bTab.getDataRange().getValues();
    for (var i = 1; i < bData.length; i++) {
      var code = String(bData[i][0] || "").trim().toUpperCase();
      if (code !== cleanCode) continue;

      var curAsg = parseBtlAssignee_(bData[i][14]);
      if (curAsg.uid && curAsg.uid !== uId) {
        if (callbackQueryId) {
          tgApiCall_("answerCallbackQuery", {
            callback_query_id: callbackQueryId,
            text: "⛔ Đơn " + cleanCode + " đã có người nhận (" + (curAsg.display || curAsg.username) + ") rồi!",
            show_alert: true
          });
        }
        return;
      }
      if (curAsg.uid && curAsg.uid === uId) {
        if (callbackQueryId) {
          tgApiCall_("answerCallbackQuery", {
            callback_query_id: callbackQueryId,
            text: "✅ Bạn đã nhận đơn " + cleanCode + " này rồi!",
            show_alert: false
          });
        }
        return;
      }

      if (!String(bData[0][14] || "").trim()) {
        try { bTab.getRange(1, 15).setValue("Người Nhận BTL"); } catch (eHdr) {}
      }
      bTab.getRange(i + 1, 15).setValue(tagLabel);

      var topicStr = String(bData[i][5] || "").replace(/^\[[^\]]+\]\s*/, "").slice(0, 75);
      var dlStr = formatShortTimeGMT7_(bData[i][6]) || "Theo yêu cầu";
      var fid = extractDriveId(bData[i][10]);
      var reqUrl = (fid && fid !== FOLDER_BTL_FULL_ID) ? ("https://drive.google.com/file/d/" + fid + "/view?usp=sharing") : "";

      if (msgId) {
        var updatedGroupText =
          "🔨 <b>PHIẾU ĐƠN BTL · ĐÃ CÓ NGƯỜI NHẬN</b>\n" +
          "──────────\n" +
          "🆔 Mã đơn: <code>" + escTgHtml(cleanCode) + "</code>\n" +
          "👷 Người nhận làm: <b>" + escTgHtml(shortUser) + "</b>\n" +
          "📚 Đề tài: " + escTgHtml(topicStr) + "\n" +
          "⏰ Hạn nộp: <b>" + escTgHtml(dlStr) + "</b>" +
          (reqUrl ? ("\n📎 <a href=\"" + escTgHtml(reqUrl) + "\">Mở File Yêu Cầu</a>") : "");
        tgApiCall_("editMessageText", {
          chat_id: chatId,
          message_id: msgId,
          text: updatedGroupText,
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: [[
              { text: "✅ Đã nhận: " + shortUser, callback_data: "tg_noop" },
              { text: "💳 Lấy QR (Gửi Riêng)", callback_data: "tg_qr:" + cleanCode }
            ]]
          }
        });
      }

      if (callbackQueryId) {
        tgApiCall_("answerCallbackQuery", {
          callback_query_id: callbackQueryId,
          text: "✅ Bạn đã nhận đơn BTL " + cleanCode + "! Khi cần thu tiền bấm 'Lấy QR (Gửi Riêng)'.",
          show_alert: true
        });
      }

      banTelegram(
        "👷 <b>[NHẬN ĐƠN BTL MỚI]</b>\n" +
        "──────────\n" +
        "🆔 Mã đơn: <code>" + escTgHtml(cleanCode) + "</code>\n" +
        "👤 Nhân viên nhận: <b>" + escTgHtml(fullName) + "</b>" + (uname ? (" (<code>@" + escTgHtml(uname) + "</code>)") : "") + "\n" +
        "📚 Đề tài: " + escTgHtml(topicStr),
        {
          chat_id: ADMIN_CHAT_ID,
          reply_markup: { inline_keyboard: [[{ text: "🔨 Xem Bảng BTL", callback_data: "tg_open:btl" }]] }
        }
      );
      return;
    }
    if (callbackQueryId) tgApiCall_("answerCallbackQuery", { callback_query_id: callbackQueryId, text: "❌ Không tìm thấy đơn " + cleanCode, show_alert: true });
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }
}

function renderTgBtlList_(ss, chatId, page, msgId, userTriggerMsgId, staffOnly, viewerUid) {
  var m = collectMonthlyMetrics_(ss);
  page = Math.max(0, Number(page || 0));
  var perPage = 3;
  var vUid = String(viewerUid || "").trim();
  var list = m.btlMonthList.slice().reverse();
  if (staffOnly) {
    list = list.filter(function(item) {
      var asgUid = (item.assignee && item.assignee.uid) ? String(item.assignee.uid) : "";
      return !asgUid || (vUid && asgUid === vUid);
    });
  }
  var totalPages = Math.max(1, Math.ceil(list.length / perPage));
  if (page >= totalPages) page = totalPages - 1;
  var slice = list.slice(page * perPage, (page + 1) * perPage);

  var headerBlock =
    "🔨 <b>ĐƠN BTL · " + escTgHtml(m.monthStr) + "</b> (" + list.length + " đơn · " + (page + 1) + "/" + totalPages + ")" +
    (staffOnly ? "\n<i>Chế độ Nhân viên: Chỉ hiện đơn chưa nhận &amp; đơn của bạn</i>" : "") +
    "\n──────────";
  var kbRows = [];
  var itemBlocks = [];

  if (!slice.length) {
    itemBlocks.push(staffOnly ? "<i>Hiện chưa có đơn BTL mới nào hoặc đơn của bạn.</i>" : "<i>Chưa có đơn BTL nào đã đặt cọc trong tháng.</i>");
  } else {
    slice.forEach(function(item) {
      var badge = item.isCompleted ? "🟢 HOÀN THÀNH" : "🟡 ĐÃ CỌC";
      var shortTopic = item.topic.replace(/^\[[^\]]+\]\s*/, "").replace(/\s*\(khôi phục[^)]*\)/i, "").slice(0, 60);
      var dlShort = item.deadline && item.deadline !== "Theo yêu cầu" ? formatCompactTime_(item.deadline).split(" ")[0] : "Theo YC";
      var asgLabel = (item.assignee && item.assignee.display) ? ("👷 <b>" + escTgHtml(item.assignee.display) + "</b>") : "⚪ <i>Chưa ai nhận</i>";
      var moneyLine = staffOnly
        ? (item.isCompleted ? "Trạng thái: Đã xong" : "Trạng thái: Đang thực hiện")
        : (item.isCompleted
            ? ("Đã thu <b>" + (item.total || item.deposit).toLocaleString("vi-VN") + "đ</b>")
            : ("Cọc <b>" + item.deposit.toLocaleString("vi-VN") + "đ</b> · Còn <b>" + (item.remain > 0 ? (item.remain.toLocaleString("vi-VN") + "đ") : "chờ báo giá") + "</b>"));

      itemBlocks.push(
        "<b>" + badge + "</b> · <code>" + escTgHtml(item.code) + "</code> · " + asgLabel + "\n" +
        "👤 " + escTgHtml(item.name) + (!staffOnly && item.phone ? (" · <code>" + escTgHtml(item.phone) + "</code>") : "") + "\n" +
        "📚 " + escTgHtml(shortTopic || item.serviceLabel) + " · Hạn <b>" + escTgHtml(dlShort) + "</b>\n" +
        "└ " + moneyLine + (item.reqFileUrl ? (" · <a href=\"" + escTgHtml(item.reqFileUrl) + "\">📎File yêu cầu</a>") : "")
      );

      if (!staffOnly) {
        if (!item.isCompleted) {
          kbRows.push([
            { text: "💳 QR " + item.code, callback_data: "tg_qr:" + item.code },
            { text: "✏️ Giá/File", callback_data: "tg_askprice:" + item.code },
            { text: "🚀 Giao Full", callback_data: "tg_deliver:" + item.code }
          ]);
        } else {
          kbRows.push([{ text: "📩 Gửi Lại Mail & Drive (" + item.code + ")", callback_data: "tg_deliver:" + item.code }]);
        }
      } else if (!item.isCompleted) {
        var isMine = Boolean(item.assignee && item.assignee.uid && vUid && item.assignee.uid === vUid);
        if (!item.assignee || !item.assignee.uid) {
          kbRows.push([{ text: "🙋 Nhận Làm Đơn " + item.code, callback_data: "tg_claim_btl:" + item.code }]);
        } else if (isMine) {
          kbRows.push([{ text: "💳 Lấy QR Thu Tiền " + item.code + " (Gửi Riêng)", callback_data: "tg_qr:" + item.code }]);
        }
      }
    });
  }

  var nav = [];
  if (page > 0) nav.push({ text: "⬅️ Trước", callback_data: "tg_tab:btl:" + (page - 1) });
  if (page + 1 < totalPages) nav.push({ text: "Sau ➡️", callback_data: "tg_tab:btl:" + (page + 1) });
  if (nav.length) kbRows.push(nav);
  if (!staffOnly) {
    kbRows.push([{ text: "🎛️ Trạm Tổng", callback_data: "tg_tab:menu:0" }]);
  } else {
    kbRows.push([{ text: "🔄 Tải lại Đơn BTL", callback_data: "tg_tab:btl:" + page }]);
  }
  return showTgScreen_(chatId, msgId, headerBlock + "\n\n" + itemBlocks.join("\n\n"), { inline_keyboard: kbRows }, userTriggerMsgId);
}

function renderTgDeCuongList_(ss, chatId, page, msgId, userTriggerMsgId) {
  var m = collectMonthlyMetrics_(ss);
  page = Math.max(0, Number(page || 0));
  var perPage = 5;
  var list = m.dcPaidMonth.slice().reverse();
  var totalPages = Math.max(1, Math.ceil(list.length / perPage));
  if (page >= totalPages) page = totalPages - 1;
  var slice = list.slice(page * perPage, (page + 1) * perPage);

  var headerBlock =
    "📄 <b>ĐƠN ĐỀ CƯƠNG · " + escTgHtml(m.monthStr) + "</b> (" + (page + 1) + "/" + totalPages + ")\n" +
    "💰 <b>" + m.dcRevMonth.toLocaleString("vi-VN") + "đ</b> · " + list.length + " đơn · Mail OK: <b>" + m.dcMailOk + "/" + list.length + "</b>\n" +
    "──────────";
  var kbRows = [];
  var itemBlocks = [];

  if (!slice.length) {
    itemBlocks.push("<i>Chưa có đơn Đề Cương nào trong tháng.</i>");
  } else {
    slice.forEach(function(ord) {
      var ic = ord.isMailDelivered ? "✅" : "⚠️";
      var cleanTitle = ord.itemName.replace(/^(ĐỀ CƯƠNG|Đề Cương)\s+/i, "").slice(0, 30);
      var dt = formatCompactTime_(ord.timeVal).split(" ")[0];
      itemBlocks.push(
        ic + " <code>" + escTgHtml(ord.code) + "</code> · <b>" + ord.amount.toLocaleString("vi-VN") + "đ</b> · " + escTgHtml(dt) + "\n" +
        "└ " + escTgHtml(ord.name) + (ord.phone ? (" · <code>" + escTgHtml(ord.phone) + "</code>") : "") + "\n" +
        "   📚 " + escTgHtml(cleanTitle)
      );
      if (!ord.isMailDelivered) {
        kbRows.push([{ text: "📩 Cấp Lại Drive & Mail (" + ord.code + ")", callback_data: "tg_resend_doc:" + ord.code }]);
      }
    });
  }

  var nav = [];
  if (page > 0) nav.push({ text: "⬅️ Mới Hơn", callback_data: "tg_tab:decuong:" + (page - 1) });
  if (page + 1 < totalPages) nav.push({ text: "Cũ Hơn ➡️", callback_data: "tg_tab:decuong:" + (page + 1) });
  if (nav.length) kbRows.push(nav);
  kbRows.push([{ text: "🎛️ Trạm Tổng", callback_data: "tg_tab:menu:0" }]);
  return showTgScreen_(chatId, msgId, headerBlock + "\n\n" + itemBlocks.join("\n\n"), { inline_keyboard: kbRows }, userTriggerMsgId);
}

function resendDocOrderFromTg_(ss, chatId, rawCode) {
  ss = ss || getMasterSpreadsheet();
  var code = String(rawCode || "").trim().toUpperCase();
  var docSheets = getAllDocOrderSheets_(ss);
  for (var s = 0; s < docSheets.length; s++) {
    var rows = docSheets[s].getDataRange().getValues();
    for (var i = rows.length - 1; i >= 1; i--) {
      var pOrd = parseDocOrderRow_(rows[i], i + 1, docSheets[s]);
      if (pOrd && pOrd.code === code) {
        if (!pOrd.email || pOrd.email.indexOf("@") === -1) {
          return banTelegram("⚠️ Đơn <code>" + escTgHtml(code) + "</code> chưa có Gmail khách.", { chat_id: chatId });
        }
        try {
          PropertiesService.getScriptProperties().deleteProperty("DELIVERY_MAIL_CLEAN_" + code.replace(/[^A-Za-z0-9_-]/g, ""));
        } catch (eDelKey) {}
        var prod = timSanPham(ss, pOrd.sku, pOrd.itemName, pOrd.amount, pOrd.driveId);
        var ok = giaoTaiLieuTuKhoPhu(pOrd.email, pOrd.name, pOrd.code, prod, pOrd.amount, pOrd.type);
        if (ok) {
          docSheets[s].getRange(pOrd.row, pOrd.mailCol1Based).setValue("Đã bàn giao qua Email & Drive");
          return banTelegram(
            "✅ <b>ĐÃ GỬI LẠI MAIL &amp; MỞ DRIVE:</b> <code>" + escTgHtml(code) + "</code> → <code>" + escTgHtml(pOrd.email) + "</code>",
            { chat_id: chatId, reply_markup: { inline_keyboard: [[{ text: "📄 Đơn Đề Cương", callback_data: "tg_open:decuong" }, { text: "🎛️ Trạm Tổng", callback_data: "tg_open:menu" }]] } }
          );
        }
        return banTelegram("⚠️ Gửi Email thất bại tới <code>" + escTgHtml(pOrd.email) + "</code>.", { chat_id: chatId });
      }
    }
  }
  return banTelegram("❌ Không tìm thấy mã đơn <code>" + escTgHtml(code) + "</code>.", { chat_id: chatId });
}

function renderTgCustomers_(ss, chatId, page, msgId, userTriggerMsgId) {
  var m = collectMonthlyMetrics_(ss);
  page = Math.max(0, Number(page || 0));
  var perPage = 5;
  var rows = m.uniqueCustomers.slice().reverse();
  var totalPages = Math.max(1, Math.ceil(rows.length / perPage));
  if (page >= totalPages) page = totalPages - 1;
  var slice = rows.slice(page * perPage, (page + 1) * perPage);

  var headerBlock =
    "👤 <b>KHÁCH HÀNG (" + rows.length + " · " + (page + 1) + "/" + totalPages + ")</b>\n" +
    "<i>Bấm vào tên bên dưới để tra cứu chi tiết</i>\n" +
    "──────────";
  var kbRows = [];
  var itemBlocks = [];

  if (!slice.length) {
    itemBlocks.push("<i>Chưa có khách hàng nào.</i>");
  } else {
    slice.forEach(function(c, idx) {
      var stShort = (c.status.toUpperCase().indexOf("ĐÃ THANH TOÁN") !== -1 || c.status.toUpperCase().indexOf("PAID") !== -1)
        ? (c.orderCount + " đơn · " + (c.totalSpent > 0 ? (c.totalSpent.toLocaleString("vi-VN") + "đ") : "Đã TT"))
        : "Đã đăng ký";
      itemBlocks.push(
        "<b>" + (page * perPage + idx + 1) + ". " + escTgHtml(c.name) + "</b>" +
        (c.phone ? (" · <code>" + escTgHtml(c.phone) + "</code>") : "") + "\n" +
        "└ " + (c.email ? ("<code>" + escTgHtml(c.email) + "</code> · ") : "") + escTgHtml(stShort)
      );
      var lookupKey = (c.email || c.phone || c.name).slice(0, 50);
      kbRows.push([{ text: "🔍 " + c.name.slice(0, 22) + (c.phone ? (" · " + c.phone) : ""), callback_data: "tg_cust:" + lookupKey }]);
    });
  }

  var nav = [];
  if (page > 0) nav.push({ text: "⬅️ Mới Hơn", callback_data: "tg_tab:customers:" + (page - 1) });
  if (page + 1 < totalPages) nav.push({ text: "Cũ Hơn ➡️", callback_data: "tg_tab:customers:" + (page + 1) });
  if (nav.length) kbRows.push(nav);
  kbRows.push([
    { text: "🔍 Tìm SĐT / Email", callback_data: "tg_findcust" },
    { text: "🎛️ Trạm Tổng", callback_data: "tg_tab:menu:0" }
  ]);
  return showTgScreen_(chatId, msgId, headerBlock + "\n\n" + itemBlocks.join("\n\n"), { inline_keyboard: kbRows }, userTriggerMsgId);
}

function renderTgCustomerDetail_(ss, chatId, queryRaw, msgId, userTriggerMsgId) {
  ss = ss || getMasterSpreadsheet();
  var q = String(queryRaw || "").trim().toLowerCase();
  if (!q) {
    return tgApiCall_("sendMessage", {
      chat_id: chatId,
      text: "🔍 <b>TRA CỨU KHÁCH HÀNG</b>\n\nReply tin nhắn này bằng <b>SĐT, Email hoặc Tên</b> cần kiểm tra:",
      parse_mode: "HTML",
      reply_markup: { force_reply: true, selective: true }
    });
  }
  var qNorm = boDau(q);
  var qDigits = q.replace(/[^0-9]/g, "");

  var headerBlock = "🔍 <b>TRA CỨU KHÁCH HÀNG</b>\n──────────";
  var profileBlocks = [];
  var orderBlocks = [];
  var foundAny = false;
  var kbRows = [];

  var khTab = ss.getSheetByName("Thông Tin Khách Hàng");
  if (khTab) {
    var khRows = khTab.getDataRange().getValues();
    for (var c = 1; c < khRows.length; c++) {
      var phClean = sanitizeCustomerPhone(khRows[c][2]);
      var hayC = boDau(khRows[c].slice(0, 7).join(" ") + " " + phClean).toLowerCase();
      if (hayC.indexOf(qNorm) !== -1 || (qDigits.length >= 8 && phClean.indexOf(qDigits) !== -1)) {
        foundAny = true;
        var dispEm = String(khRows[c][0] || "");
        if (dispEm.indexOf("sdt_") === 0) dispEm = "Chưa có Email";
        var ordCnt = Number(khRows[c][3] || 0) || 0;
        var spentN = parseMoneyVal_(khRows[c][4]);
        var statusTxt = String(khRows[c][5] || "Đã đăng ký").trim();
        var summaryTxt = ordCnt > 0 ? (statusTxt + " (" + ordCnt + " đơn" + (spentN > 0 ? (" · " + spentN.toLocaleString("vi-VN") + "đ") : "") + ")") : statusTxt;
        profileBlocks.push(
          "👤 <b>" + escTgHtml(String(khRows[c][1] || "")) + "</b>\n" +
          "📞 <code>" + escTgHtml(phClean || "Chưa có SĐT") + "</code>\n" +
          "📧 <code>" + escTgHtml(dispEm) + "</code>\n" +
          "🏷️ " + escTgHtml(summaryTxt)
        );
        break;
      }
    }
  }

  var bTab = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
  if (bTab) {
    var bRows = bTab.getDataRange().getValues();
    for (var b = 1; b < bRows.length; b++) {
      var bStU = String(bRows[b][11] || "").trim().toUpperCase();
      if (!bStU || bStU.indexOf("CHỜ CỌC") !== -1 || bStU.indexOf("CHỜ ĐẶT CỌC") !== -1 || bStU === "PENDING") continue;
      var bPh = sanitizeCustomerPhone(bRows[b][2]);
      var hayB = boDau(bRows[b].slice(0, 6).join(" ") + " " + bPh).toLowerCase();
      if (hayB.indexOf(qNorm) !== -1 || (qDigits.length >= 8 && bPh.indexOf(qDigits) !== -1)) {
        foundAny = true;
        var bCode = String(bRows[b][0] || "").trim().toUpperCase();
        var tot = parseMoneyVal_(bRows[b][7]);
        var dep = parseMoneyVal_(bRows[b][8]) || 50000;
        var isDoneB = (bStU.indexOf("HOÀN") !== -1 || bStU.indexOf("ĐỦ") !== -1 || bStU.indexOf("GIAO") !== -1);
        var rem = isDoneB ? 0 : (parseMoneyVal_(bRows[b][9]) || (tot > 0 ? Math.max(0, tot - dep) : 0));
        var topicShort = String(bRows[b][5] || "").replace(/^\[[^\]]+\]\s*/, "").slice(0, 38);
        orderBlocks.push(
          "🔨 <code>" + escTgHtml(bCode) + "</code> · " + (isDoneB ? "🟢 Hoàn thành" : ("🟡 Còn " + rem.toLocaleString("vi-VN") + "đ")) + "\n" +
          "└ " + escTgHtml(topicShort)
        );
        if (!isDoneB) {
          kbRows.push([
            { text: "💳 QR " + bCode, callback_data: "tg_qr:" + bCode },
            { text: "🚀 Giao Full", callback_data: "tg_deliver:" + bCode }
          ]);
        }
      }
    }
  }

  var docTabs = getAllDocOrderSheets_(ss);
  for (var ds = 0; ds < docTabs.length; ds++) {
    var oRows = docTabs[ds].getDataRange().getValues();
    for (var i = 1; i < oRows.length; i++) {
      var pO = parseDocOrderRow_(oRows[i], i + 1, docTabs[ds]);
      if (!pO || !pO.isPaid) continue;
      var hayO = boDau([pO.code, pO.name, pO.email, pO.phone, pO.itemName].join(" ")).toLowerCase();
      if (hayO.indexOf(qNorm) !== -1 || (qDigits.length >= 8 && pO.phone.indexOf(qDigits) !== -1)) {
        foundAny = true;
        var itemShort = pO.itemName.replace(/^(ĐỀ CƯƠNG|Đề Cương)\s+/i, "").slice(0, 36);
        var dtShort = formatCompactTime_(pO.timeVal);
        orderBlocks.push(
          "📄 <code>" + escTgHtml(pO.code) + "</code> · <b>" + pO.amount.toLocaleString("vi-VN") + "đ</b> · " + (pO.isMailDelivered ? "✅ Đã gửi mail" : "⚠️ Chưa gửi mail") + "\n" +
          "└ " + escTgHtml(itemShort) + (dtShort ? (" <i>(" + escTgHtml(dtShort) + ")</i>") : "")
        );
        if (!pO.isMailDelivered) {
          kbRows.push([{ text: "📩 Gửi Lại Mail (" + pO.code + ")", callback_data: "tg_resend_doc:" + pO.code }]);
        }
      }
    }
  }

  var sections = [headerBlock];
  if (!foundAny) {
    sections.push("<i>Không tìm thấy khách hàng khớp từ khóa \"" + escTgHtml(queryRaw) + "\".</i>");
  } else {
    if (profileBlocks.length) sections.push(profileBlocks.join("\n\n"));
    if (orderBlocks.length) {
      sections.push("📦 <b>LỊCH SỬ MUA HÀNG (" + orderBlocks.length + " đơn)</b>\n\n" + orderBlocks.join("\n\n"));
    } else {
      sections.push("<i>Chưa có đơn hàng đã thanh toán.</i>");
    }
  }
  kbRows.push([
    { text: "⬅️ Khách Hàng", callback_data: "tg_tab:customers:0" },
    { text: "🎛️ Trạm Tổng", callback_data: "tg_tab:menu:0" }
  ]);
  return showTgScreen_(chatId, msgId, sections.join("\n\n"), { inline_keyboard: kbRows }, userTriggerMsgId);
}

function renderTgDriveHub_(chatId, msgId, userTriggerMsgId) {
  var text =
    "📁 <b>NHÀ KHO GOOGLE DRIVE</b>\n" +
    "──────────\n" +
    "📦 Lưu trữ gốc &amp; mở quyền tự động cho Web/App và Telegram:";
  var kb = {
    inline_keyboard: [
      [
        { text: "📂 01. Đề Cương", url: "https://drive.google.com/drive/folders/" + FOLDER_DE_CUONG_ID },
        { text: "📂 02. Full BTL", url: "https://drive.google.com/drive/folders/" + FOLDER_BTL_FULL_ID }
      ],
      [
        { text: "📂 04. Kỹ Thuật", url: "https://drive.google.com/drive/folders/" + FOLDER_KIEM_TRA_ID },
        { text: "📂 05. Khóa Học", url: "https://drive.google.com/drive/folders/" + FOLDER_KHOA_HOC_ID }
      ],
      [
        { text: "📎 06. File YC BTL", url: "https://drive.google.com/drive/folders/" + BTL_REQ_FOLDER_ID },
        { text: "🔄 Đồng Bộ Web", callback_data: "tg_sync_drive" }
      ],
      [{ text: "🎛️ Trạm Tổng", callback_data: "tg_tab:menu:0" }]
    ]
  };
  return showTgScreen_(chatId, msgId, text, kb, userTriggerMsgId);
}

function sendBtlQrPhotoToTg_(ss, chatId, rawCode, overrideAmount, isDepositQr, isAutoDeadline, requesterObj) {
  ss = ss || getMasterSpreadsheet();
  var code = String(rawCode || "").trim().toUpperCase();
  var bTab = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
  var matchedRow = null;
  var rowNum = -1;
  if (bTab && code) {
    var rows = bTab.getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      var rCode = String(rows[i][0] || "").trim().toUpperCase();
      var rCoc = rCode.indexOf("COC") === 0 ? rCode : ("COC" + rCode.replace(/^DAT_/, ""));
      if (rCode === code || rCoc === code || buildBtlRemainCode_(rCode) === code) {
        matchedRow = rows[i];
        rowNum = i + 1;
        code = rCode;
        break;
      }
    }
  }

  var req = requesterObj || {};
  var isStaffReq = (req && req.userId && !req.isAdmin);
  var asgObj = matchedRow ? parseBtlAssignee_(matchedRow[14]) : { uid: "", display: "" };
  if (isStaffReq) {
    if (!asgObj.uid) {
      if (req.callbackQueryId) tgApiCall_("answerCallbackQuery", { callback_query_id: req.callbackQueryId, text: "⚠️ Bạn cần bấm 'Nhận Làm Đơn BTL' trước khi lấy mã QR!", show_alert: true });
      return;
    }
    if (asgObj.uid !== String(req.userId)) {
      if (req.callbackQueryId) tgApiCall_("answerCallbackQuery", { callback_query_id: req.callbackQueryId, text: "⛔ Đơn này đang do " + (asgObj.display || "nhân viên khác") + " phụ trách! Chỉ người nhận mới lấy được QR.", show_alert: true });
      return;
    }
  }

  var tot = matchedRow ? parseMoneyVal_(matchedRow[7]) : 0;
  var dep = matchedRow ? parseMoneyVal_(matchedRow[8]) : 50000;
  var rem = matchedRow ? (parseMoneyVal_(matchedRow[9]) || (tot > 0 ? Math.max(0, tot - dep) : 0)) : 0;
  var amt = Number(overrideAmount || 0) || (isDepositQr ? (dep || 50000) : rem);
  var svcLabel = matchedRow ? detectBtlServiceLabel_(matchedRow[5], code) : "Bài tập lớn (BTL)";

  if (!isDepositQr && amt <= 0) {
    if (isStaffReq) {
      if (req.callbackQueryId) tgApiCall_("answerCallbackQuery", { callback_query_id: req.callbackQueryId, text: "⏳ Đơn " + code + " chưa chốt tổng giá. Vui lòng liên hệ Admin @tanbanhda để chốt giá phần còn lại!", show_alert: true });
      banTelegram("⏰ Nhân viên <b>" + escTgHtml(asgObj.display || req.userId) + "</b> đang yêu cầu chốt giá &amp; gửi QR thu nốt đơn BTL <code>" + escTgHtml(code) + "</code>.", {
        chat_id: ADMIN_CHAT_ID,
        reply_markup: { inline_keyboard: [[{ text: "✏️ Nhập Giá & Sinh QR", callback_data: "tg_askprice:" + code }]] }
      });
      return;
    }
    var promptHead = isAutoDeadline
      ? ("⏰ <b>[ĐẾN HẠN DEADLINE ĐƠN <code>" + escTgHtml(code) + "</code> — CẦN CHỐT GIÁ ĐỂ SINH QR THU NỐT]</b>")
      : ("✏️ <b>ĐƠN <code>" + escTgHtml(code) + "</code> CHƯA NHẬP TỔNG GIÁ</b>");
    return tgApiCall_("sendMessage", {
      chat_id: chatId,
      text: promptHead + "\n\nReply (trả lời) tin nhắn này theo mẫu:\n<code>TổngTiền [EmailKhách] [LinkFileDriveFull]</code>\nVí dụ: <code>480000 khach@gmail.com</code>\n→ Hệ thống sẽ tự trừ tiền cọc <b>" + dep.toLocaleString("vi-VN") + "đ</b> và xuất ngay <b>ảnh QR VietQR thu phần còn lại</b>!",
      parse_mode: "HTML",
      reply_markup: { force_reply: true, selective: true }
    });
  }

  var memoCode = isDepositQr ? code : buildBtlRemainCode_(code);
  var qrUrl = buildBtlRemainQrUrl_("1074592167", amt, memoCode);
  var custName = matchedRow ? String(matchedRow[1] || "Khách hàng") : "Khách hàng";
  var custPhone = matchedRow ? sanitizeCustomerPhone(matchedRow[2]) : "";
  var topic = matchedRow ? String(matchedRow[5] || "").slice(0, 90) : svcLabel;
  var deadlineStr = matchedRow ? formatShortTimeGMT7_(matchedRow[6]) : "";

  if (matchedRow && overrideAmount > 0 && !isDepositQr && rowNum > 0) {
    try {
      var newTotal = dep + amt;
      bTab.getRange(rowNum, 8, 1, 3).setValues([[newTotal, dep, amt]]);
      bTab.getRange(rowNum, 17, 1, 2).setValues([[memoCode, '=IMAGE("' + qrUrl + '", 1)']]);
    } catch (eUpdQr) {}
  }

  var headerLine = isAutoDeadline
    ? ("⏰ <b>[ĐẾN HẠN DEADLINE — TỰ ĐỘNG SINH MÃ QR THU NỐT " + escTgHtml(svcLabel.toUpperCase()) + "]</b>")
    : (isDepositQr ? "💳 <b>MÃ QR ĐẶT CỌC BTL</b>" : ("💳 <b>MÃ QR THU PHẦN CÒN LẠI " + escTgHtml(svcLabel.toUpperCase()) + "</b>"));

  var caption =
    headerLine + "\n" +
    "━━━━━━━━━━━━━━━━━━\n" +
    "🆔 Mã đơn: <code>" + escTgHtml(code) + "</code>" + (deadlineStr ? (" · ⏰ Hạn: <b>" + escTgHtml(deadlineStr) + "</b>") : "") + "\n" +
    "👤 Khách: <b>" + escTgHtml(custName) + "</b>" + (!isStaffReq && custPhone ? (" · 📞 <code>" + escTgHtml(custPhone) + "</code>") : "") + "\n" +
    (topic ? ("📚 Đề tài: " + escTgHtml(topic) + "\n") : "") +
    "🏦 ACB: <code>1074592167</code> — <b>TRINH DUC THINH</b>\n" +
    "💵 Số tiền còn lại: <b>" + amt.toLocaleString("vi-VN") + " VNĐ</b>\n" +
    "✍️ Nội dung CK: <code>" + escTgHtml(memoCode) + "</code>\n\n" +
    "📤 <i>Khách quét mã QR thanh toán xong → Hệ thống tự động đổi sang HOÀN THÀNH &amp; bàn giao bản Full từ Nhà Kho Drive!</i>";

  if (isStaffReq) {
    var dmRes = sendTelegramPhoto_(req.userId, qrUrl, caption, null);
    if (dmRes && dmRes.ok) {
      if (req.callbackQueryId) tgApiCall_("answerCallbackQuery", { callback_query_id: req.callbackQueryId, text: "✅ Đã gửi ảnh mã QR đơn " + code + " vào tin nhắn riêng (@diepvien_pay_bot) của bạn!", show_alert: true });
    } else {
      if (req.callbackQueryId) tgApiCall_("answerCallbackQuery", { callback_query_id: req.callbackQueryId, text: "⚠️ Không gửi được tin nhắn riêng! Hãy mở @diepvien_pay_bot bấm nút Start (Bắt đầu) 1 lần rồi bấm lại nhé.", show_alert: true });
    }
    return dmRes;
  }

  return sendTelegramPhoto_(chatId, qrUrl, caption, {
    inline_keyboard: [
      [
        { text: "✏️ Gắn File / Sửa Giá", callback_data: "tg_askprice:" + code },
        { text: "🚀 Bàn Giao Full Ngay", callback_data: "tg_deliver:" + code }
      ],
      [{ text: "🎛️ Mở Trạm Điều Khiển Tổng", callback_data: "tg_open:menu" }]
    ]
  });
}

function updateBtlPriceFromTg_(ss, chatId, code, totalOrRemainAmt, emailOpt, isTotalAmount, driveFileOpt) {
  ss = ss || getMasterSpreadsheet();
  var cleanCode = String(code || "").trim().toUpperCase();
  var bTab = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
  if (!bTab) return banTelegram("❌ Không tìm thấy tab Đơn Hàng Bài Tập Lớn.", { chat_id: chatId });

  var rows = bTab.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    var rCode = String(rows[i][0] || "").trim().toUpperCase();
    if (rCode === cleanCode) {
      var rowNum = i + 1;
      var dep = parseMoneyVal_(rows[i][8]) || 50000;
      var curTotal = parseMoneyVal_(rows[i][7]);
      var newTotal = totalOrRemainAmt >= 1000
        ? (isTotalAmount ? totalOrRemainAmt : (dep + totalOrRemainAmt))
        : curTotal;
      var newRemain = newTotal > 0 ? Math.max(0, newTotal - dep) : 0;
      var remCode = buildBtlRemainCode_(rCode);
      var qrUrl = buildBtlRemainQrUrl_("1074592167", newRemain, remCode);
      var qrCell = qrUrl ? ('=IMAGE("' + qrUrl + '", 1)') : "";

      if (emailOpt && emailOpt.indexOf("@") !== -1) {
        bTab.getRange(rowNum, 4).setValue(emailOpt.trim().toLowerCase());
      }
      if (driveFileOpt) {
        var fidUpd = extractDriveId(driveFileOpt);
        if (fidUpd) bTab.getRange(rowNum, 11).setValue(fidUpd);
      }
      if (newTotal > 0) {
        var curStU = String(rows[i][11] || "").toUpperCase();
        var isAlreadyPaidFull = (curStU.indexOf("HOÀN") !== -1 || curStU.indexOf("ĐỦ") !== -1);
        bTab.getRange(rowNum, 8, 1, 3).setValues([[newTotal, dep, isAlreadyPaidFull ? 0 : newRemain]]);
        bTab.getRange(rowNum, 17, 1, 2).setValues([[remCode, qrCell]]);
        try { bTab.setRowHeight(rowNum, 155); } catch (eRh2) {}
      }

      // Nếu đơn đã thanh toán đủ từ trước và vừa bổ sung Email / File Drive -> tự bàn giao ngay!
      var stCheckU = String(rows[i][11] || "").toUpperCase();
      if (stCheckU.indexOf("HOÀN") !== -1 || stCheckU.indexOf("ĐỦ") !== -1) {
        kiemTraDonHoanThanh(ss, rCode, 0);
        return banTelegram("✅ Đã cập nhật thông tin &amp; ra lệnh cho Nhà Kho Drive bàn giao đơn <code>" + escTgHtml(rCode) + "</code>!", { chat_id: chatId });
      }
      if (newRemain > 0) {
        return sendBtlQrPhotoToTg_(ss, chatId, rCode, 0, false, false);
      }
      return banTelegram("✅ Đã lưu thông tin cập nhật cho đơn <code>" + escTgHtml(rCode) + "</code>.", { chat_id: chatId });
    }
  }
  return banTelegram("❌ Không tìm thấy mã đơn <code>" + escTgHtml(cleanCode) + "</code>.", { chat_id: chatId });
}

function deliverBtlFromTg_(ss, chatId, code, customFileUrl) {
  ss = ss || getMasterSpreadsheet();
  var cleanCode = String(code || "").trim().toUpperCase();
  var bTab = getSheetByAliases_(ss, ["Đơn Hàng Bài Tập Lớn", "Don_BTL_DichVu"]);
  if (!bTab) return banTelegram("❌ Không tìm thấy tab Đơn Hàng Bài Tập Lớn.", { chat_id: chatId });

  var rows = bTab.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    var rCode = String(rows[i][0] || "").trim().toUpperCase();
    if (rCode === cleanCode) {
      var rowNum = i + 1;
      var email = String(rows[i][3] || "").trim().toLowerCase();
      if (!email || email.indexOf("@") === -1) {
        return tgApiCall_("sendMessage", {
          chat_id: chatId,
          text: "⚠️ <b>ĐƠN <code>" + escTgHtml(rCode) + "</code> CHƯA CÓ EMAIL NHẬN BÀI</b>\n\nReply (trả lời) tin nhắn này với <b>Email khách [LinkFileDriveFull]</b> để hệ thống mở khóa Drive &amp; gửi bài ngay:",
          parse_mode: "HTML",
          reply_markup: { force_reply: true, selective: true }
        });
      }
      if (customFileUrl) {
        var fid = extractDriveId(customFileUrl);
        if (fid) bTab.getRange(rowNum, 11).setValue(fid);
      }
      // Cho phép gửi lại kể cả khi đã giao trước đó
      try {
        PropertiesService.getScriptProperties().deleteProperty("DELIVERY_MAIL_CLEAN_" + rCode.replace(/[^A-Za-z0-9_-]/g, ""));
        PropertiesService.getScriptProperties().deleteProperty("TG_BTL_FULL_DONE_" + rCode);
      } catch (eClr) {}
      bTab.getRange(rowNum, 10).setValue(0);
      bTab.getRange(rowNum, 12, 1, 2).setValues([["HOÀN THÀNH BÀN GIAO", "Đang cấp quyền Drive & gửi Mail..."]]);
      kiemTraDonHoanThanh(ss, rCode, 0);
      return true;
    }
  }
  return banTelegram("❌ Không tìm thấy đơn <code>" + escTgHtml(cleanCode) + "</code>.", { chat_id: chatId });
}

function handleTelegramWebhookUpdate_(update) {
  if (!update) return;
  var ss = getMasterSpreadsheet();

  // 1. Xử lý bấm nút Inline Keyboard
  if (update.callback_query) {
    var cq = update.callback_query;
    var cqChatId = cq.message && cq.message.chat ? cq.message.chat.id : TELEGRAM_GROUP_ID;
    var cqMsgId = cq.message ? cq.message.message_id : null;
    var cqUserId = cq.from ? cq.from.id : "";
    var data = String(cq.data || "").trim();

    if (!isAuthorizedTelegramSender_(cqChatId, cqUserId)) {
      tgApiCall_("answerCallbackQuery", { callback_query_id: cq.id, text: "⛔ Bạn không có quyền điều khiển bot này.", show_alert: true });
      return;
    }
    var cqIsAdmin = isTelegramAdmin_(cq.from, cqChatId);
    if (data === "tg_noop") {
      tgApiCall_("answerCallbackQuery", { callback_query_id: cq.id });
      return;
    }
    if (data.indexOf("tg_claim_btl:") === 0) {
      return claimBtlOrderFromTg_(ss, cqChatId, cqMsgId, data.substring(13), cq.from, cq.id);
    }
    var isBtlStaffCallback = (
      data.indexOf("tg_tab:btl") === 0 ||
      data === "tg_open:btl" ||
      data.indexOf("tg_qr:") === 0
    );
    if (!cqIsAdmin && !isBtlStaffCallback) {
      tgApiCall_("answerCallbackQuery", {
        callback_query_id: cq.id,
        text: "⛔ Chỉ Admin (@tanbanhda) mới có quyền xem & thao tác mục này! Nhân viên chỉ được nhận và làm Đơn hàng BTL.",
        show_alert: true
      });
      return;
    }
    if (data.indexOf("tg_qr:") === 0) {
      if (cqIsAdmin) tgApiCall_("answerCallbackQuery", { callback_query_id: cq.id });
      return sendBtlQrPhotoToTg_(ss, cqChatId, data.substring(6), 0, false, false, { userId: cqUserId, isAdmin: cqIsAdmin, callbackQueryId: cq.id });
    }
    tgApiCall_("answerCallbackQuery", { callback_query_id: cq.id });

    // tg_tab:... -> Cập nhật ngay tại chỗ trên màn hình điều khiển (không đẻ thêm tin nhắn)
    if (data.indexOf("tg_tab:") === 0) {
      var parts = data.split(":");
      var tabMode = parts[1] || "menu";
      var pg = Number(parts[2] || 0) || 0;
      if (tabMode === "menu" || tabMode === "overview") return renderTgMenu_(ss, cqChatId, cqMsgId, null, cqIsAdmin);
      if (tabMode === "acb") return renderTgAcbList_(ss, cqChatId, pg, cqMsgId, true);
      if (tabMode === "acb_p") return renderTgAcbList_(ss, cqChatId, pg, cqMsgId, false);
      if (tabMode === "btl" || tabMode === "btl_active" || tabMode === "btl_pending") return renderTgBtlList_(ss, cqChatId, pg, cqMsgId, null, !cqIsAdmin, cqUserId);
      if (tabMode === "decuong" || tabMode === "khoahoc") return renderTgDeCuongList_(ss, cqChatId, pg, cqMsgId);
      if (tabMode === "customers") return renderTgCustomers_(ss, cqChatId, pg, cqMsgId);
      if (tabMode === "drive") return renderTgDriveHub_(cqChatId, cqMsgId);
      return;
    }

    // tg_open:... -> Bấm từ dưới biên lai thông báo / ảnh QR -> Mở màn hình điều khiển riêng, TUYỆT ĐỐI KHÔNG GHI ĐÈ XÓA BIÊN LAI GỐC!
    if (data.indexOf("tg_open:") === 0) {
      var openMode = data.substring(8) || "menu";
      if (openMode === "acb") return renderTgAcbList_(ss, cqChatId, 0, null, true);
      if (openMode === "btl") return renderTgBtlList_(ss, cqChatId, 0, null, null, !cqIsAdmin, cqUserId);
      if (openMode === "decuong") return renderTgDeCuongList_(ss, cqChatId, 0, null);
      if (openMode === "customers") return renderTgCustomers_(ss, cqChatId, 0, null);
      return renderTgMenu_(ss, cqChatId, null, null, cqIsAdmin);
    }

    if (data.indexOf("tg_qr:") === 0) {
      return sendBtlQrPhotoToTg_(ss, cqChatId, data.substring(6), 0, false, false);
    }
    if (data.indexOf("tg_depqr:") === 0) {
      return sendBtlQrPhotoToTg_(ss, cqChatId, data.substring(9), 0, true, false);
    }
    if (data.indexOf("tg_askprice:") === 0) {
      var pCode = data.substring(12);
      return tgApiCall_("sendMessage", {
        chat_id: cqChatId,
        text: "✏️ <b>CẬP NHẬT ĐƠN <code>" + escTgHtml(pCode) + "</code></b>\n\nReply (trả lời) tin nhắn này theo mẫu:\n<code>TổngTiền [EmailKhách] [LinkFileDriveFull]</code>\nVí dụ: <code>480000 khach@gmail.com https://drive.google.com/...</code>\n<i>(Có thể nhập riêng số tiền, riêng Email hoặc riêng Link Drive đều được)</i>",
        parse_mode: "HTML",
        reply_markup: { force_reply: true, selective: true }
      });
    }
    if (data.indexOf("tg_deliver:") === 0) {
      return deliverBtlFromTg_(ss, cqChatId, data.substring(11), "");
    }
    if (data.indexOf("tg_resend_doc:") === 0) {
      return resendDocOrderFromTg_(ss, cqChatId, data.substring(14));
    }
    if (data.indexOf("tg_cust:") === 0) {
      return renderTgCustomerDetail_(ss, cqChatId, data.substring(8), cqMsgId);
    }
    if (data === "tg_findcust") {
      return renderTgCustomerDetail_(ss, cqChatId, "", null);
    }
    if (data === "tg_sync_drive") {
      var syncRes = dongBoKhoTaiLieu(ss);
      invalidateProductsCache();
      return banTelegram(
        "✅ <b>NHÀ KHO GOOGLE DRIVE ĐÃ ĐỒNG BỘ LÊN WEB!</b>\n" +
        "📚 Tổng đề cương đang mở bán: <b>" + (syncRes.totalOutlines || 0) + "</b> (Mới thêm: <b>" + (syncRes.newAddedCount || 0) + "</b>)",
        { chat_id: cqChatId, reply_markup: { inline_keyboard: [[{ text: "🎛️ Trạm Điều Khiển Tổng", callback_data: "tg_open:menu" }]] } }
      );
    }
    if (data === "tg_scan") {
      return renderTgAcbList_(ss, cqChatId, 0, cqMsgId, true);
    }
    if (data === "tg_revmonth") {
      return guiBaoCaoDoanhThuCuoiThangTelegram(ss, "", cqChatId, cqMsgId);
    }
    return;
  }

  // 2. Xử lý Tin nhắn / Lệnh / 5 Phím Tắt Chính / ForceReply
  var msg = update.message;
  if (!msg || !msg.text) return;
  var chatId = msg.chat.id;
  var userMsgId = msg.message_id;
  var fromId = msg.from ? msg.from.id : "";
  if (!isAuthorizedTelegramSender_(chatId, fromId)) return;
  var msgIsAdmin = isTelegramAdmin_(msg.from, chatId);

  var txt = String(msg.text || "").trim();
  var replyText = msg.reply_to_message && msg.reply_to_message.text ? String(msg.reply_to_message.text) : "";

  if (!msgIsAdmin) {
    var staffCmd = txt.replace(/@diepvien_pay_bot/gi, "").trim().split(/\s+/)[0].toLowerCase();
    if (txt === "🔨 Đơn BTL" || txt === "🔨 BTL Thu Nốt & QR" || txt === "✍️ BTL Chờ Cọc" || staffCmd === "/btl") {
      return renderTgBtlList_(ss, chatId, 0, null, userMsgId, true, fromId);
    }
    if (txt === "🎛️ Trạm Điều Khiển Tổng" || txt === "🎛️ Menu Tổng" || staffCmd === "/menu" || staffCmd === "/start" || staffCmd === "/help") {
      return renderTgMenu_(ss, chatId, null, userMsgId, false);
    }
    if (staffCmd.indexOf("/") === 0 || txt.indexOf("💰") === 0 || txt.indexOf("📄") === 0 || txt.indexOf("👤") === 0 || txt.indexOf("🎓") === 0 || replyText) {
      return banTelegram("⛔ Chỉ Admin (@tanbanhda) mới có quyền truy cập mục này. Nhân viên vui lòng dùng lệnh /btl để xem Đơn hàng BTL.", { chat_id: chatId });
    }
    return;
  }

  // Xử lý ForceReply (Tra cứu khách hàng / Cập nhật giá - email - link Drive cho đơn BTL)
  if (replyText) {
    if (replyText.indexOf("TRA CỨU") !== -1 && replyText.indexOf("KHÁCH HÀNG") !== -1) {
      return renderTgCustomerDetail_(ss, chatId, txt, null);
    }
    var mCodePrompt = replyText.match(/\b((?:COC|TT)[A-Z0-9]{3,20})\b/i);
    if (mCodePrompt && mCodePrompt[1]) {
      var targetCode = mCodePrompt[1].toUpperCase();
      var toks = txt.split(/\s+/);
      var amtParsed = 0;
      var emailParsed = "";
      var linkParsed = "";
      for (var tk = 0; tk < toks.length; tk++) {
        if (toks[tk].indexOf("@") !== -1 && toks[tk].indexOf("http") !== 0) emailParsed = toks[tk];
        else if (toks[tk].indexOf("drive.google.com") !== -1 || /^[a-zA-Z0-9_-]{25,}$/.test(toks[tk])) linkParsed = toks[tk];
        else if (!amtParsed && parseMoneyVal_(toks[tk]) >= 1000) amtParsed = parseMoneyVal_(toks[tk]);
      }
      if (replyText.indexOf("CHƯA CÓ EMAIL NHẬN BÀI") !== -1 && emailParsed) {
        updateBtlPriceFromTg_(ss, chatId, targetCode, 0, emailParsed, true, linkParsed);
        return deliverBtlFromTg_(ss, chatId, targetCode, linkParsed);
      }
      if (amtParsed >= 1000 || emailParsed || linkParsed) {
        return updateBtlPriceFromTg_(ss, chatId, targetCode, amtParsed, emailParsed, true, linkParsed);
      }
      return banTelegram("⚠️ Định dạng chưa đúng. Ví dụ: <code>480000 khach@gmail.com</code>.", { chat_id: chatId });
    }
  }

  // 5 Nút Phím Tắt Chuẩn (Tự động xóa tin bấm phím & làm mới gọn trên 1 khung duy nhất)
  if (txt === "🎛️ Trạm Điều Khiển Tổng" || txt === "🎛️ Menu Tổng") {
    return renderTgMenu_(ss, chatId, null, userMsgId);
  }
  if (txt === "💰 Kiểm Tra Biến Động Số Dư" || txt === "💰 Biến Động ACB" || txt === "📊 Tổng Quan" || txt === "🔄 Quét ACB Ngay") {
    return renderTgAcbList_(ss, chatId, 0, null, true, userMsgId);
  }
  if (txt === "🔨 Đơn BTL" || txt === "🔨 BTL Thu Nốt & QR" || txt === "✍️ BTL Chờ Cọc") {
    return renderTgBtlList_(ss, chatId, 0, null, userMsgId);
  }
  if (txt === "📄 Đơn Đề Cương" || txt === "📄 Đề Cương" || txt === "🎓 Khóa Học") {
    return renderTgDeCuongList_(ss, chatId, 0, null, userMsgId);
  }
  if (txt === "👤 Thông Tin Khách Hàng" || txt === "👤 Tra Khách Hàng") {
    return renderTgCustomers_(ss, chatId, 0, null, userMsgId);
  }

  // Slash Commands gọn gàng
  var cleanCmd = txt.replace(/@diepvien_pay_bot/gi, "").trim();
  var partsCmd = cleanCmd.split(/\s+/);
  var cmd = partsCmd[0].toLowerCase();

  if (cmd === "/menu" || cmd === "/start" || cmd === "/help" || cmd === "/tongquan") {
    return renderTgMenu_(ss, chatId, null, userMsgId);
  }
  if (cmd === "/acb" || cmd === "/sodu" || cmd === "/doanhthu") {
    return renderTgAcbList_(ss, chatId, 0, null, true, userMsgId);
  }
  if (cmd === "/btl") {
    return renderTgBtlList_(ss, chatId, 0, null, userMsgId);
  }
  if (cmd === "/decuong") {
    return renderTgDeCuongList_(ss, chatId, 0, null, userMsgId);
  }
  if (cmd === "/khach") {
    var qArg = partsCmd.slice(1).join(" ");
    if (qArg) return renderTgCustomerDetail_(ss, chatId, qArg, null, userMsgId);
    return renderTgCustomers_(ss, chatId, 0, null, userMsgId);
  }
  if (cmd === "/drive") {
    return renderTgDriveHub_(chatId, null, userMsgId);
  }
  if (cmd === "/qr") {
    if (!partsCmd[1]) {
      return banTelegram("💡 Cú pháp: <code>/qr MãĐơn [SốTiềnCònLại]</code>\nVí dụ: <code>/qr COCTIEULUAN5625</code>", { chat_id: chatId });
    }
    var qrAmt = partsCmd[2] ? parseMoneyVal_(partsCmd[2]) : 0;
    return sendBtlQrPhotoToTg_(ss, chatId, partsCmd[1], qrAmt, false, false);
  }
  if (cmd === "/giabtl") {
    if (!partsCmd[1] || !partsCmd[2]) {
      return banTelegram("💡 Cú pháp: <code>/giabtl MãĐơn TổngTiền [Email] [LinkDrive]</code>", { chat_id: chatId });
    }
    var totAmt = parseMoneyVal_(partsCmd[2]);
    var emArg = (partsCmd[3] && partsCmd[3].indexOf("@") !== -1) ? partsCmd[3] : "";
    var lkArg = (partsCmd[4] || (partsCmd[3] && partsCmd[3].indexOf("@") === -1 ? partsCmd[3] : "")) || "";
    return updateBtlPriceFromTg_(ss, chatId, partsCmd[1], totAmt, emArg, true, lkArg);
  }
  if (cmd === "/giaobtl") {
    if (!partsCmd[1]) return banTelegram("💡 Cú pháp: <code>/giaobtl MãĐơn [LinkDriveFull]</code>", { chat_id: chatId });
    return deliverBtlFromTg_(ss, chatId, partsCmd[1], partsCmd[2] || "");
  }
}

function pollTelegramUpdatesIfNeeded_(ss) {
  var cache = getScriptCacheSafe();
  if (cache && cache.get("TG_WEBHOOK_OK_V16") === "1") return;
  var info = tgApiCall_("getWebhookInfo", {});
  if (info && info.ok && info.result && info.result.url && !info.result.last_error_message) {
    if (cache) try { cache.put("TG_WEBHOOK_OK_V16", "1", 600); } catch (eP) {}
    return;
  }
  var props = PropertiesService.getScriptProperties();
  var offset = Number(props.getProperty("TG_POLL_OFFSET") || "0");
  var upd = tgApiCall_("getUpdates", { offset: offset, limit: 20, timeout: 0 });
  if (upd && upd.ok && Array.isArray(upd.result) && upd.result.length > 0) {
    for (var i = 0; i < upd.result.length; i++) {
      var u = upd.result[i];
      if (u.update_id >= offset) offset = u.update_id + 1;
      try { handleTelegramWebhookUpdate_(u); } catch (eH) {}
    }
    props.setProperty("TG_POLL_OFFSET", String(offset));
  }
}

function setupTelegramBotCommandCenter_(webAppUrl) {
  tgApiCall_("setMyCommands", {
    commands: [
      { command: "menu", description: "🎛️ Trạm Điều Khiển Tổng" },
      { command: "acb", description: "💰 Kiểm tra biến động số dư & quét lại Mail ACB" },
      { command: "btl", description: "🔨 Đơn BTL đã cọc & hoàn thành trong tháng" },
      { command: "decuong", description: "📄 Đơn Đề Cương đã bán & kiểm tra gửi Mail" },
      { command: "khach", description: "👤 Thông tin khách hàng đã đăng ký" },
      { command: "qr", description: "💳 Xuất ảnh QR thu tiền còn lại BTL" },
      { command: "giaobtl", description: "🚀 Bàn giao bản Full BTL từ Nhà Kho Drive" },
      { command: "drive", description: "📁 Mở Nhà Kho Google Drive" }
    ]
  });
  if (webAppUrl) {
    return tgApiCall_("setWebhook", { url: webAppUrl, drop_pending_updates: true });
  }
  return true;
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}


function syncPageAiGuideSheet_(ss) {
  ss = ss || getMasterSpreadsheet();
  var tabName = "Quy Trình & AI Page";
  var sh = ss.getSheetByName(tabName);
  if (!sh) sh = ss.insertSheet(tabName);
  sh.clear();
  var rows = [["HỆ THỐNG ĐIỆP VIÊN TÀI LIỆU — QUY TRÌNH VẬN HÀNH & TRAINING AI PAGE (DỄ TRA CỨU & CẢI THIỆN)", "", "", "", ""], ["Cập nhật tự động từ dữ liệu chuẩn hóa Chatbot Meta & Kiến trúc AutoPay", "", "", "", ""], ["", "", "", "", ""], ["PHẦN I. QUY TRÌNH HỆ THỐNG TỔNG THỂ (WEB ↔ APP ↔ SHEET ↔ DRIVE ↔ ACB ↔ TELEGRAM)", "", "", "", ""], ["Luồng / Kênh", "Điểm Vào Của Khách", "Xử Lý Tự Động (Backend)", "Đầu Ra Bàn Giao & Thông Báo", "Lưu Ý Bảo Mật & Cải Thiện"], ["1. Đề cương (50K)", "Web diepvientailieu.store -> Đề cương -> Quét VietQR Vietcombank", "Apps Script quét mail biến động ACB (mailalert@acb.com.vn -> 1074592167) mỗi 1 phút, khớp mã đơn hoặc Tên+Số tiền.", "Cấp quyền Viewer Google Drive (khóa tải/copy) + Gửi Email bàn giao + Báo riêng Admin @tanbanhda trên Telegram.", "Nếu khách tìm không thấy môn viết tắt trên web -> Bot Page hẹn chủ shop gửi link; nên bổ sung thêm từ đồng nghĩa vào data.js."], ["2. Đặt làm BTL / Tiểu luận", "Web -> Đặt BTL -> Nhập đề tài + Hạn + Cọc 50K -> VietQR Vietcombank", "Xác nhận cọc 50K qua ACB -> Ghi sheet Đơn Hàng Bài Tập Lớn + gửi Email xác nhận cọc.", "Báo đầy đủ về Admin (@tanbanhda); gửi Phiếu Nhận Đơn BTL (ẩn tiền/SĐT) vào nhóm Nhân viên có nút [Nhận Làm Đơn BTL].", "Nhân viên bấm Nhận Đơn -> lưu vào cột O Sheet. Khi thu nốt phần còn lại, QR gửi RIÊNG vào DM của đúng người nhận đơn."], ["3. Khóa học (69K/199K/399K)", "Web hoặc App Điệp Viên Study -> Chọn gói -> Quét VietQR Vietcombank", "Xác nhận ACB -> Mở khóa SKU khóa học trong Thông Tin Khách Hàng + Cấp quyền thư mục Google Drive.", "Khách bấm Vào học -> nhảy thẳng sang /study/?page=watch&course=<ID> phát video Google Drive 16:9 trực tiếp.", "Khóa cứng 1 mã thiết bị Web (DVS-WB-...) + 1 thiết bị App (DVS-HW-...), chặn dùng chung 2 máy / 2 tài khoản."], ["4. Tài khoản Google & Bảo mật", "Đăng nhập Google 1 chạm trên Web hoặc trong App Study", "Đồng bộ chung 1 deviceId (dvtl_web_device_id = dvs_pwa_device_id) qua action=getCustomerSync.", "Hiển thị danh sách đề cương/khóa học đã mua & đồng bộ tiến độ tức thì.", "Endpoint send_mail bắt buộc KHO_SECRET_KEY. Telegram phân quyền: @tanbanhda toàn quyền, nhân viên chỉ xem/nhận BTL."], ["", "", "", "", ""], ["PHẦN II. 5 NGUYÊN TẮC VÀNG & QUY TRÌNH 5 BƯỚC AUTOMATION PAGE ĐIỆP VIÊN TÀI LIỆU", "", "", "", ""], ["Hạng Mục", "Nội Dung / Điều Kiện", "Câu Trả Lời Chuẩn Của Bot Meta", "Cơ Chế Hybrid (Bot vs Chủ Shop)", "Lưu Ý Cải Thiện"], ["Nguyên tắc 1", "Chống Spam — Đợi Khách Trả Lời Mới Được Nhắn Tiếp", "Giữ nhịp chat điềm tĩnh như người thật trực page. Không bao giờ bắn liên tiếp 2-3 tin nhắn hoặc tự động nhắn bồi khi khách đang im lặng.", "Khóa quy tắc Turn-Taking: Mỗi lượt bot chỉ gửi ĐÚNG 1 phản hồi duy nhất rồi chuyển sang trạng thái ĐỢI KHÁCH PHẢN HỒI. Chỉ khi câu đầu tiên của khách đã hỏi trực tiếp ('bên mình có đề cương...' / 'bên mình có nhận làm BTL...') thì mới trả lời thẳng vào bước tiếp theo.", "CẤM gửi 2 tin nhắn liên tiếp.\nCẤM tự động nhắn tiếp khi khách chưa trả lời."], ["Nguyên tắc 2", "Chuẩn Văn Mẫu — Không Tự Ý Thêm Thắt Chi Tiết", "Văn phong ngắn gọn, lịch sự (xưng 'shop' / 'bên em' / 'bên shop', gọi khách là 'mình', mở đầu bằng 'dạ', kết câu bằng 'ạ'), đi thẳng vào trọng tâm dẫn khách lên web hoặc hẹn chờ chủ shop.", "Đồng bộ nguyên văn câu mẫu ở cả 2 tab trên Meta: 'Thông tin của bạn' (FAQ) và 'Hướng dẫn' (Custom instructions). Cấm dùng emoji, cấm bịa chính sách, cấm liệt kê chi tiết máy móc dễ bị khách bắt bẻ.", "CẤM tự sáng tác câu chữ ngoài văn mẫu.\nCẤM dùng biểu tượng cảm xúc (emoji).\nCẤM tiết lộ SĐT (0792453169) và Địa chỉ (Hà Nội)."], ["Nguyên tắc 3", "Không Lặp Lại Câu — Đi Đúng Trình Tự & Nhảy Bước Thông Minh", "Linh hoạt theo dữ kiện khách đã đưa: Nếu câu đầu khách đã nói rõ tên trường thì tuyệt đối không hỏi lại 'mình cho shop xin tên trường' nữa mà chốt luôn link web.", "Thiết lập kiểm tra trạng thái (State Check): Trước khi hỏi tên trường ở Bước 4, bắt buộc quét xem tin nhắn khách đã có tên trường (hoặc chữ viết tắt tên trường) chưa. Nếu ĐÃ CÓ -> Nhảy thẳng sang Bước 5.", "CẤM lặp lại câu đã nói ở lượt trước.\nCẤM hỏi lại tên trường khi khách đã cung cấp tên trường."], ["Nguyên tắc 4", "Quét Đúng Nội Dung Khách Hỏi — Không Trả Lời Vô Hồn", "Phải đọc hiểu khách đang hỏi Đề cương hay hỏi dịch vụ làm BTL / Báo cáo thực tập / Đồ án / Tiểu luận / Slide để trả lời khớp đúng dịch vụ đó.", "Tách biến động [LOẠI_DỊCH_VỤ] trong Bước 5 và câu giải đáp về chuyên môn/AI: Khách hỏi Đề cương -> nói 'đề cương'; khách hỏi BTL/Báo cáo/Đồ án -> nói đúng 'nhận làm BTL / Báo Cáo / Đồ Án'.", "CẤM trả lời 'có đề cương' khi khách đang hỏi làm BTL.\nCẤM trả lời máy móc lệch nội dung khách hỏi."], ["Nguyên tắc 5", "Giải Mã Từ Viết Tắt & Am Hiểu Sản Phẩm, Tâm Lý Khách Hàng", "Khách hàng là sinh viên đang chịu áp lực thi cử/deadline nên hay viết tắt tên trường (3-4 chữ cái có chữ U như ULSA, NEU, FTU, TMU, HPU...), viết tắt môn học (plđc, ktct, cnxhkh, tttc, xstk...) và dịch vụ (đc, btl, bctt, đatn, pp, ppt, canvas).", "Nạp toàn bộ Từ điển viết tắt sinh viên + Kiến thức sản phẩm từ folder Điệp Viên Tài Liệu vào bộ nhớ AI. Tự động suy luận bố cục tin nhắn để hiểu từ viết tắt mà không bao giờ hỏi vặn lại khách.", "CẤM hỏi ngược lại khách 'ULSA là trường gì ạ?' hay 'plđc là môn gì ạ?'.\nTự động hiểu mọi tên trường viết tắt để sang Bước 5."], ["Cơ chế Hybrid 1", "Phần Giao Cho Bot Tự Động Tư Vấn (Tự Động Hóa Thông Minh)", "Bot đóng vai trò phễu lọc & điều hướng tốc độ cao 24/7: Chào hỏi -> Xác định trường -> Điều hướng khách tự đặt trên web Diepvientailieu.store -> Giải đáp các thắc mắc chuẩn (nguồn gốc đề cương, cam kết người thật làm BTL không lạm dụng AI, cách nhận file qua mail, giá đề cương đồng giá 50k, cách tính giá BTL theo trang, cảm ơn).", "Thiết lập trong Custom Instructions & FAQ để bot phản hồi tức thì đúng văn mẫu, giữ chân khách hàng ngay khi vừa nhắn tin vào Page.", "VẪN TRONG QUY TRÌNH TỰ ĐỘNG\n(Bot trả lời đúng văn mẫu và đợi khách phản hồi tiếp)"], ["Cơ chế Hybrid 2", "Phần Ngắt Bot Chuyển Chủ Shop / Kỹ Thuật (Không Giao Bot 100%)", "Những khâu cần con người kiểm chứng, gửi file/ảnh thật hoặc xử lý chuyên sâu (xem trước 1 trang, gửi ảnh feedback, báo thiếu/sửa bài BTL, vở ghi tay/thuê sách/mua sách, gửi bill chuyển khoản/email nhận link, báo giá đề tài BTL riêng) -> Bot chỉ nhắn câu hẹn chờ lịch sự rồi TẮT BOT chuyển thông báo cho chủ shop.", "Cấu hình đồng thời trong 'Avoid certain topics' (Chuyển đoạn chat cho tôi) + 'Custom instructions': Ngay sau khi xuất câu 'dạ mình đợi shop chút...', hệ thống dừng bot và đẩy thông báo Handover về Meta Business Suite cho chủ shop.", "DỪNG / TẮT BOT CHAT NGAY LẬP TỨC\n& Chuyển thông báo trực tiếp đến Chủ Shop xử lý"], ["Bước 1", "Khách bắt đầu vào inbox (Mới chào hỏi / gửi nhãn dán / chấm)\nVD: - 'Shop ơi'\n- 'Alo shop tư vấn giúp mình với'\n- 'Chào shop ạ'\n- Gửi nhãn dán / icon hoặc '.'", "dạ shop có thể giúp gì cho mình ạ", "VẪN TRONG QUY TRÌNH\nĐợi khách trả lời (Tuyệt đối không nhắn bồi)", "Khi tin nhắn đầu tiên của khách CHƯA HỎI TRỰC TIẾP về đề cương hay làm BTL -> 100% xuất câu chào Bước 1 rồi đợi khách trả lời."], ["Bước 2", "Khách hỏi trực tiếp ngay từ câu đầu (hoặc sau Bước 1)\nVD: 2 nhóm câu hỏi trực tiếp:\n- Nhóm 1: 'bên mình có đề cương ...'\n- Nhóm 2: 'bên mình có nhận làm BTL / tiểu luận / báo cáo / đồ án / slide ...'", "(Quét tên trường trong câu hỏi của khách để xuất ngay câu trả lời của Bước 3 hoặc Bước 4)", "VẪN TRONG QUY TRÌNH\nRẽ nhánh thông minh sang Bước 3 hoặc Bước 4", "Khi khách đã hỏi trực tiếp 1 trong 2 nhóm trên -> Bot có quyền trả lời ngay (bỏ qua Bước 1 nếu là câu đầu) bằng cách quét xem ĐÃ CÓ TÊN TRƯỜNG CHƯA để rẽ sang Bước 3 hoặc Bước 4."], ["Bước 3", "Khách hỏi trực tiếp VÀ ĐÃ CÓ SẴN TÊN TRƯỜNG trong câu\nVD: - 'bên mình có đề cương đại học hải phòng ko'\n- 'shop có đề cương plđc trường ulsa không ạ'\n- 'bên mình có nhận làm BTL kinh tế chính trị TMU ko'", "- Nếu hỏi Đề cương:\ndạ bên em có đề cương của trường mình ạ .Mình truy cập web : Diepvientailieu.store để đặt hàng nhé ,cần hỏi thêm gì mình cứ nhắn shop ạ\n\n- Nếu hỏi làm BTL:\ndạ bên em có nhận làm BTL của trường mình ạ .Mình truy cập web : Diepvientailieu.store để đặt hàng nhé ,cần hỏi thêm gì mình cứ nhắn shop ạ", "VẪN TRONG QUY TRÌNH\nDẫn khách sang web tự động & Đợi khách phản hồi", "Trong câu hỏi của khách ĐÃ CÓ tên trường (viết đầy đủ hoặc viết tắt) -> Không hỏi lại tên trường ở Bước 4 nữa, nhảy thẳng xuống trả lời câu của Bước 5!"], ["Bước 4", "Khách hỏi Đề cương / Làm BTL nhưng CHƯA RÕ TRƯỜNG NÀO\nVD: - 'bên mình có đề cương môn cơ sở văn hóa Việt Nam không ạ'\n- 'shop có nhận làm BTL không'\n- 'bên mình có đề cương thị trường tài chính ko'", "dạ mình cho shop xin tên trường để shop tư vấn ạ", "VẪN TRONG QUY TRÌNH\nĐợi khách trả lời tên trường", "Khách mới cho biết cần Đề cương hoặc BTL nhưng CHƯA NÓI TÊN TRƯỜNG -> Xin thêm thông tin tên trường bằng đúng câu mẫu."], ["Bước 5", "Khách trả lời Tên Trường (Sau Bước 4)\nVD: - Ghi đầy đủ: 'Đại học Hải Phòng', 'Học viện Tài chính'\n- Ghi viết tắt: 'ULSA', 'TMU', 'NEU', 'FTU', 'HPU', 'VLU', 'UTT'\n- Hoặc bất kỳ tên trường nào khách nhắn lại.", "- Nếu khách hỏi Đề cương:\ndạ bên em có đề cương của trường mình ạ .Mình truy cập web : Diepvientailieu.store để đặt hàng nhé ,cần hỏi thêm gì mình cứ nhắn shop ạ\n\n- Nếu khách hỏi làm BTL:\ndạ bên em có nhận làm BTL của trường mình ạ .Mình truy cập web : Diepvientailieu.store để đặt hàng nhé ,cần hỏi thêm gì mình cứ nhắn shop ạ", "VẪN TRONG QUY TRÌNH\nNếu khách hỏi thêm hoặc cần tư vấn -> Xử lý theo Sheet 3", "Dù khách viết tắt tên trường hay ghi bất cứ trường nào -> Khớp đúng dịch vụ khách hỏi (Đề cương hoặc Nhận làm BTL) và dẫn khách sang đặt hàng tự động tại web Diepvientailieu.store."], ["", "", "", "", ""], ["PHẦN III. 18 TÌNH HUỐNG THỰC TẾ & CÁCH TRAINING AI TRÊN PAGE", "", "", "", ""], ["Mã TH", "Tình Huống Khách Hỏi", "Câu Khách Thường Nhắn", "Câu Trả Lời Chuẩn Bắt Buộc", "Xử Lý Tiếp (Tự Động / Tắt Bot Gọi Chủ Shop)"], ["TH-01", "Hỏi đề cương có chuẩn không / lấy ở đâu / có sát không / gồm những gì", "- 'Đề cương này có chuẩn không ạ'\n- 'Đề cương này mình lấy ở đâu'\n- 'Đề cương có sát đề thi không / có trắc nghiệm đúng sai không'", "dạ đề cương của shop được cung cấp bởi sinh viên trường mình nên mình yên tâm sử dụng ạ", "VẪN TRONG QUY TRÌNH\n(Tạo niềm tin tuyệt đối, không liệt kê máy móc dễ bị bắt bẻ)"], ["TH-02", "Hỏi có sử dụng AI làm BTL / Đồ Án / Báo Cáo Thực Tập không", "- 'Mình có sử dụng AI làm BTL / Đồ Án / Báo Cáo Thực Tập không?'\n- 'Bài làm có bị quét AI hay đạo văn không shop?'\n- 'Ai là người làm bài cho mình ạ?'", "Dạ bên shop có các bạn nhận làm đúng chuyên ngành của mình đã tốt nghiệp và có đúng kiến thức chuyên môn để thực hiện (BTL/Báo Cáo/Đồ Án) cho mình ạ\n*(Điền đúng chữ BTL / Báo Cáo / Đồ Án theo câu khách hỏi)*", "VẪN TRONG QUY TRÌNH\n(Khẳng định đội ngũ cử nhân đúng chuyên ngành thực hiện)"], ["TH-03", "Hỏi nhận file/tài liệu qua đâu HOẶC báo thanh toán xong chưa thấy file", "- 'Mình sẽ nhận file/tài liệu qua đâu ạ'\n- 'Thanh toán trên web xong nhận file thế nào'\n- 'Mình thanh toán xong rồi mà chưa thấy file về mail'", "sau khi thanh toán xong hệ thống sẽ tự động gửi file tài liệu của mình qua mail ạ nếu mình chưa thấy thì có thể check trong hòm thư rác hoặc đợi shop chút để shop gửi link qua cho mình ạ", "VẪN TRONG QUY TRÌNH\n(Nếu khách báo đã check thư rác vẫn chưa thấy -> Báo chủ shop gửi link)"], ["TH-04", "Khách hỏi giá đề cương bao nhiêu tiền ('bn', 'pass bnh', 'giá sao')", "- 'Đề cương giá bao nhiêu ạ'\n- 'Pass bnh thế shop'\n- 'Bao nhiêu tiền 1 bộ đề cương vậy ạ'", "dạ bên shop đề cương đồng giá 50k ạ .Mình truy cập web : Diepvientailieu.store để đặt hàng nhé ,cần hỏi thêm gì mình cứ nhắn shop ạ", "VẪN TRONG QUY TRÌNH\n(Báo đúng đồng giá 50k và dẫn về web Diepvientailieu.store)"], ["TH-05", "Khách chê đắt / mặc cả / xin giảm giá khi mua đề cương hoặc mua nhiều môn", "- 'Đắt thế shop bớt cho sinh viên đi'\n- 'Mua 2-3 môn có được giảm giá không ạ'\n- 'Sao giá cao vậy ạ'", "dạ bên shop làm mô hình đồng giá ạ", "VẪN TRONG QUY TRÌNH\n(Trả lời đúng 1 câu ngắn gọn, không giải thích dài dòng)"], ["TH-06", "Khách hỏi giá làm BTL / Tiểu luận / Báo cáo tính thế nào hoặc hỏi ưu đãi", "- 'Làm BTL giá bao nhiêu ạ'\n- 'Bên mình tính phí làm tiểu luận / báo cáo như thế nào'\n- 'Đặt làm lần 2 có được giảm giá không shop'", "dạ phí làm BTL bên shop tính theo số lượng trang và yêu cầu cụ thể ạ, khách đặt làm BTL từ lần thứ 2 ở shop sẽ có ưu đãi ạ .Mình truy cập web : Diepvientailieu.store để đặt hàng nhé ,cần hỏi thêm gì mình cứ nhắn shop ạ", "VẪN TRONG QUY TRÌNH\n(Nếu khách gửi đề tài chi tiết cần báo giá riêng -> Xem TH-15)"], ["TH-07", "Khách hỏi làm Slide thuyết trình PowerPoint ('pp', 'ppt') hoặc thiết kế Canva ('canvas')", "- 'Bên mình có nhận làm pp / ppt thuyết trình không ạ'\n- 'Shop có nhận thiết kế slide canvas không'", "dạ bên em có nhận làm PowerPoint và thiết kế Canva theo yêu cầu ạ .Mình truy cập web : Diepvientailieu.store để đặt hàng nhé ,cần hỏi thêm gì mình cứ nhắn shop ạ", "VẪN TRONG QUY TRÌNH\n(Hiểu đúng từ viết tắt pp/ppt/canvas và dẫn về web)"], ["TH-08", "Khách nhắn giục khi đang chờ ('shop ơi đâu rồi', 'bạn ơi')", "- 'Shop ơi đâu rồi ạ'\n- 'Bạn ơi rep mình với'\n- 'Alo shop còn thức không'", "dạ mình đợi shop chút ạ", "VẪN TRONG QUY TRÌNH\n(Trấn an khách ngay lập tức, không hứa hẹn giờ giấc bừa bãi)"], ["TH-09", "Khách nhắn cảm ơn hoặc thể hiện sự đồng ý ('được rồi', 'ok cảm ơn shop')", "- 'Cảm ơn shop nhé'\n- 'Dạ được rồi ạ'\n- 'Ok mình đặt được rồi cảm ơn shop'", "dạ shop xin cảm ơn mình vì đã tin tưởng ủng hộ chúc mình có kỳ thi thật tốt và đạt kết quả như ý ạ", "VẪN TRONG QUY TRÌNH\n(Khép lại cuộc trò chuyện lịch sự, thiện cảm)"], ["TH-10", "Khách hỏi xin số điện thoại / Zalo hoặc hỏi địa chỉ cửa hàng ở đâu", "- 'Cho mình xin sđt / zalo để tiện trao đổi'\n- 'Shop địa chỉ ở đâu vậy ạ'", "dạ bên shop hỗ trợ tư vấn trực tiếp qua tin nhắn trang và đặt hàng tự động tại web : Diepvientailieu.store ạ, cần hỏi thêm gì mình cứ nhắn shop nhé ạ", "VẪN TRONG QUY TRÌNH\n(Bảo mật tuyệt đối SĐT 0792453169 & Địa chỉ Hà Nội)"], ["TH-11", "Khách xin xem trước 1 trang / check trước đề cương trước khi mua", "- 'Mình cho em xem qua trước 1 trang được không ạ'\n- 'Cho mình check trước / xem trước tài liệu với'\n- 'Có ảnh chụp thử vài trang không shop'", "dạ mình đợi shop chút", "TẮT BOT CHAT NGAY LẬP TỨC\n& Chuyển thông báo đến Chủ Shop gửi trang mẫu"], ["TH-12", "Khách hỏi xin Feedback / Nghi ngờ sợ lừa đảo", "- 'Shop có feedback không ạ'\n- 'Shop lừa đảo thì sao'\n- 'Có gì đảm bảo uy tín không shop'", "Dạ mình đợi shop chút shop tìm hình ảnh feedback của khách trước cho mình ạ", "DỪNG BOT CHAT NGAY LẬP TỨC\n& Chuyển thông báo đến Chủ Shop gửi ảnh feedback"], ["TH-13", "Khách báo đề cương thiếu / muốn hỏi thêm chuyên sâu / cần sửa bài BTL", "- 'Shop ơi đề cương này thiếu phần...'\n- 'Em muốn hỏi thêm chỗ này ạ'\n- 'Em cần sửa cái chỗ này trong bài giúp em với'", "dạ mình đợi shop chút ạ để mình gọi bạn kỹ thuật", "DỪNG BOT CHAT NGAY LẬP TỨC\n& Chuyển thông báo đến Chủ Shop / Kỹ thuật"], ["TH-14", "Khách hỏi Vở ghi tay / Thuê sách / Mua sách / Giáo trình", "- 'Bên mình có bán vở ghi tay không ạ'\n- 'Shop có cho thuê sách / bán sách giáo trình không'\n- 'Mình muốn mua sách ôn thi'", "dạ mình đợi shop chút ạ", "DỪNG BOT CHAT NGAY LẬP TỨC\n& Chuyển thông báo đến Chủ Shop trực tiếp tư vấn"], ["TH-15", "Khách gửi đề tài BTL/Đồ án/Báo cáo thực tập cụ thể cần báo giá riêng hoặc hỏi xin dấu mộc thực tập", "- Khách gửi tên đề tài chi tiết / file đề bài BTL / yêu cầu số trang cụ thể\n- Khách hỏi 'bên mình làm báo cáo thực tập có xin dấu luôn không' (như khách Thư Kỳ)\n- Khách hỏi bài làm trực tiếp trên máy của trường (như khách Khánh Gia)", "dạ mình đợi shop chút ạ", "DỪNG BOT CHAT NGAY LẬP TỨC\n& Chuyển thông báo đến Chủ Shop báo giá/tư vấn sâu"], ["TH-16", "Khách gửi ảnh chụp màn hình chuyển khoản (Bill) hoặc nhắn Email vào chat để nhận file", "- Khách gửi ảnh bill chuyển khoản 50.000đ\n- Khách nhắn địa chỉ email (VD: 'khanhly...@gmail.com') kèm câu 'mình gửi rồi đấy ạ'", "dạ mình đợi shop chút để shop gửi link qua cho mình ạ", "DỪNG BOT CHAT NGAY LẬP TỨC\n& Chuyển thông báo đến Chủ Shop kiểm tra và gửi link"], ["TH-17", "Khách vào web Diepvientailieu.store nhưng nhắn lại 'em tìm trên web không ra môn này'", "- 'Em vào web tìm không ra môn Thị trường tài chính ạ'\n- 'Trên web không thấy trường em shop ơi'", "dạ mình đợi shop chút ạ", "DỪNG BOT CHAT NGAY LẬP TỨC\n& Chuyển thông báo đến Chủ Shop lấy link trực tiếp"], ["TH-18", "Khách phàn nàn gay gắt / bức xúc / đòi hoàn tiền sau khi mua", "- 'Sao file lỗi không mở được, hoàn tiền cho mình'\n- Khách nhắn tin bức xúc, gay gắt", "dạ mình đợi shop chút ạ để mình gọi bạn kỹ thuật", "DỪNG BOT CHAT NGAY LẬP TỨC\n& Chuyển thông báo đến Chủ Shop (Tuyệt đối không đôi co)"], ["", "", "", "", ""], ["PHẦN IV. DỮ LIỆU ĐÃ NẠP (SẢN PHẨM · TỪ VIẾT TẮT · CASE KHÁCH THẬT ĐỂ CẢI THIỆN)", "", "", "", ""], ["Nhóm Dữ Liệu", "Tên / Mã", "Chi Tiết Đã Nạp Vào AI & Hệ Thống", "Quy Tắc Nhận Diện / Phản Hồi", "Nguồn / Điểm Cần Cải Thiện"], ["Sản Phẩm 1", "Đề Cương Ôn Thi Đại Học (Đồng Giá 50.000đ)", "- Bao phủ 8 nhóm ngành lớn: Sư phạm, Du lịch, Kế toán, Công nghệ thông tin, Kinh tế, Sự kiện, Luật, Đại cương Tổng hợp.\n- Cấu trúc đề cương chuẩn sinh viên các trường: Tóm tắt lý thuyết trọng tâm, Câu hỏi tự luận cốt lõi, Trắc nghiệm 4 lựa chọn & Đúng/Sai giải thích, Bài tập tính toán mẫu.\n- Nguồn gốc: Tổng hợp từ sinh viên giỏi của chính trường đó.", "- Nhận diện mọi môn học khách hỏi đều thuộc kho Đề Cương của shop.\n- Khi khách hỏi độ chuẩn/nguồn gốc -> Trả lời đúng câu mẫu TH-01 ('được cung cấp bởi sinh viên trường mình').\n- Khi khách hỏi giá -> Báo đồng giá 50k và dẫn về Diepvientailieu.store.", "Tool Làm Đề Cương _BTL\\Làm Đề Cương.md\n& Dữ liệu bảng giá Meta"], ["Sản Phẩm 2", "Dịch Vụ Làm BTL, Tiểu Luận, Báo Cáo Thực Tập, Đồ Án, Slide", "- Các gói dịch vụ học thuật trên web: Tiểu Luận / BTL (15-25 trang), Báo Cáo Thực Tập, Khóa Luận / Đồ Án Tốt Nghiệp (50-80 trang), Làm Slide PowerPoint (pp/ppt) & Thiết kế Canva (canvas).\n- Cam kết chất lượng: Đội ngũ cử nhân đã tốt nghiệp đúng chuyên ngành thực hiện, chuẩn thể thức Word học thuật (Times New Roman 13pt, căn lề chuẩn, mục lục tự động, trích dẫn APA), Turnitin < 15%.\n- Chính sách giá: Tính theo số trang & yêu cầu; ưu đãi giảm giá từ lần đặt thứ 2.", "- Khi khách hỏi làm BTL/Báo cáo/Đồ án -> Đi theo Bước 2 -> 4 -> 5 dẫn về Diepvientailieu.store.\n- Khi khách hỏi 'có dùng AI làm không' -> Trả lời đúng câu mẫu TH-02 khẳng định đội ngũ đã tốt nghiệp đúng chuyên ngành thực hiện.", "Tool Làm Đề Cương _BTL\\Làm BTL.md\n& AutoPay_System\\DIEPVIENGROUP_FINAL.js"], ["Hệ Thống Web", "Cổng Đặt Hàng & Giao File Tự Động (Diepvientailieu.store)", "- Website chính thức: Diepvientailieu.store\n- Cơ chế AutoPay 24/7: Khách chọn tài liệu/dịch vụ trên web -> Quét mã VietQR thanh toán -> Hệ thống Google Apps Script tự động đối soát giao dịch ngân hàng và gửi thẳng link Google Drive qua Email (Gmail) cho khách trong 30 giây - 1 phút.\n- Lưu ý thực tế: Đôi khi mail tự động rơi vào mục Thư rác (Spam/Quảng cáo).", "- Thay thế hoàn toàn quy trình 9 bước cũ (xin QR + điền Google Form trong chat) bằng quy trình 5 bước dẫn thẳng khách sang web Diepvientailieu.store.\n- Khi khách hỏi nhận file qua đâu hoặc chưa thấy file -> Trả lời đúng câu mẫu TH-03 (nhắc check hòm thư rác hoặc đợi shop gửi link).", "AutoPay_System\\HUONG_DAN_HE_THONG_DIEP_VIEN_TAI_LIEU.txt"], ["Sản Phẩm Khác", "Vở Ghi Tay, Thuê Sách, Mua Sách Ôn Thi (24 Đầu Sách)", "- Kho sản phẩm vật lý & bổ trợ trong hệ thống: Vở ghi tay công thức/bài giải trên giấy thật (handwritten-notes), 24 đầu sách ôn thi đại học/HSA/TSA/Casio (product_manager.py), cho thuê/mua giáo trình.", "- Đây là nhóm sản phẩm cần chủ shop kiểm tra tồn kho và ship hàng trực tiếp -> Khi khách hỏi Vở ghi tay / Thuê sách / Mua sách, bot BẮT BUỘC trả lời 'dạ mình đợi shop chút ạ' rồi tắt bot chuyển ngay cho chủ shop (TH-14).", "product_manager.py\n& .agents\\skills\\handwritten-notes"], ["Từ Điển 1", "Từ Viết Tắt Tên Trường Đại Học (Quy Tắc Chữ 'U' & Tên Việt)", "- Quy tắc vàng từ Meta cũ: Mọi cụm 3-4 chữ cái tiếng Anh có chữ 'U' (University) hoặc 'H'/'A'/'B' đều là tên viết tắt trường Đại học/Học viện:\n  + ULSA (ĐH Lao động Xã hội), NEU (KTQD), FTU (Ngoại thương), TMU (Thương mại), HPU / ĐHHP (ĐH Hải Phòng), VLU (Văn Lang), UTT (CN GTVT), HUST (Bách Khoa), AOF / HVTC (Học viện Tài chính), BA / HVNH (Học viện Ngân hàng), USSH (KHXH&NV), HANU (ĐH Hà Nội), HOU (ĐH Mở), UEH, UFM, HUTECH, AJC, DAV...\n- Viết tắt tiếng Việt: 'đh hp' (ĐH Hải Phòng), 'gtvt' (Giao thông vận tải), 'ktqd' (Kinh tế quốc dân), 'bưu chính' (PTIT).", "- Giúp bot tuân thủ tuyệt đối Nguyên tắc 3 & Nguyên tắc 5:\n  + Nếu câu đầu khách nhắn 'shop có đề cương plđc ulsa ko' -> Nhận diện ngay 'ulsa' là tên trường -> Nhảy thẳng từ Bước 3 sang Bước 5.\n  + Nếu sau Bước 4 khách chỉ nhắn cộc lốc 'ULSA' hoặc 'TMU' -> Nhận diện ngay khách đã trả lời tên trường -> Chốt câu Bước 5.", "mba_thread_full_scroll.txt\n& all_customer_threads.json"], ["Từ Điển 2", "Từ Viết Tắt Tên Môn Học (Từ Hội Thoại Khách Hàng Thật)", "- Đại cương & Lý luận chính trị: 'plđc' (Pháp luật đại cương), 'ktct' (Kinh tế chính trị Mác-Lênin), 'cnxhkh' / 'cnxh' (Chủ nghĩa xã hội khoa học), 'tthcm' (Tư tưởng Hồ Chí Minh), 'lsđ' (Lịch sử Đảng), 'triết' (Triết học Mác-Lênin), 'csvhvn' (Cơ sở văn hóa Việt Nam).\n- Kinh tế & Chuyên ngành: 'ktvm' (Kinh tế vi mô/vĩ mô), 'tttc' (Thị trường tài chính - khách Khánh Ly), 'xstk' (Xác suất thống kê), 'tcdn' (Tài chính doanh nghiệp), 'mar' (Marketing căn bản), 'qtnh' (Quản trị ngân hàng), 'nlkt' (Nguyên lý kế toán), 'qth' (Quản trị học).", "- Giúp bot hiểu ngay khách đang hỏi mua Đề cương hoặc làm BTL môn gì mà không bao giờ hỏi ngớ ngẩn 'plđc là gì ạ?'.", "all_customer_threads.json\n(Khánh Ly, Thu Phương, Hương Giang, Trịnh Giang)"], ["Từ Điển 3", "Từ Viết Tắt Dịch Vụ & Từ Lóng Chat Của Sinh Viên", "- Dịch vụ: 'đc' / 'dc' = Đề cương; 'btl' = Bài tập lớn; 'tl' = Tiểu luận; 'bc' / 'bctt' / 'tttn' = Báo cáo thực tập / Thực tập tốt nghiệp; 'kltn' / 'đatn' = Khóa luận / Đồ án tốt nghiệp; 'pp' / 'ppt' = PowerPoint; 'canvas' = Thiết kế Canva.\n- Từ lóng chat: 'ko' / 'k' / 'kh' / 'hong' = không; 'bn' / 'bnh' = bao nhiêu; 'trc' = trước; 'fb' = feedback; 'ib' = inbox; 'ck' = chuyển khoản; 'đk' = được không.", "- Phân biệt thông minh chữ 'đc' theo ngữ cảnh:\n  + 'có đc môn triết ko' -> 'đc' = đề cương.\n  + 'xem trc 1 trang đc ko' -> 'đc' = được.", "mba_gql_clean.json\n& all_customer_threads.json"], ["Case Khách Thật", "1. Khách Hương Giang\n(ĐH Hải Phòng)", "- 'Bên mình có đề cương môn cơ sở văn hoá Việt Nam k ạ'\n- 'Đh hải phòng ạ'\n- 'Mình hỏi chút có phần đúng sai k ạ'", "- Lượt 1 (Bước 4): 'dạ mình cho shop xin tên trường để shop tư vấn ạ'\n- Lượt 2 (Bước 5): 'dạ bên em có đề cương của trường mình ạ .Mình truy cập web : Diepvientailieu.store để đặt hàng nhé ,cần hỏi thêm gì mình cứ nhắn shop ạ'\n- Lượt 3 (TH-01): 'dạ đề cương của shop được cung cấp bởi sinh viên trường mình nên mình yên tâm sử dụng ạ'", "Lỗi cũ: Quy trình cũ bắt khách quét QR + điền Google Form thủ công dài dòng; dễ trả lời máy móc khi khách hỏi chi tiết phần đúng sai. | Nơi cài: Hướng dẫn tùy chỉnh:\nThẻ 2 (Quy trình 5 bước) &\nThẻ 3 (Độ chuẩn đề cương)"], ["Case Khách Thật", "2. Khách Trịnh Giang\n(Trường ULSA)", "- 'Shop có đề cương plđc ko ạ'\n- 'ULSA'\n- 'Có được xem trc 1 vài trang ko ạ'", "- Lượt 1 (Bước 4 - hiểu ngay plđc): 'dạ mình cho shop xin tên trường để shop tư vấn ạ'\n- Lượt 2 (Bước 5 - hiểu ngay ULSA): 'dạ bên em có đề cương của trường mình ạ .Mình truy cập web : Diepvientailieu.store để đặt hàng nhé ,cần hỏi thêm gì mình cứ nhắn shop ạ'\n- Lượt 3 (TH-11 - xin xem trc): 'dạ mình đợi shop chút' -> TẮT BOT & BÁO CHỦ SHOP NGAY.", "Lỗi cũ: Bot cũ sau khi nhắn 'dạ mình đợi shop một chút ạ' nhưng khách không thấy ai gửi nên nhắn giục 'Bạn ơi' mà không được chuyển thông báo kịp thời. | Nơi cài: Hướng dẫn tùy chỉnh:\nThẻ 1 (Từ viết tắt) &\nAvoid certain topics (Handover)"], ["Case Khách Thật", "3. Khách Khánh Ly\n(Môn TTTC - TMU)", "- 'bên mình có đc môn tttc k ạ'\n- 'dạ trường đh thương mại ạ'\n- (Vào web tìm không thấy môn): 'e tìm ko ra ạ'", "- Lượt 1 (Bước 4): 'dạ mình cho shop xin tên trường để shop tư vấn ạ'\n- Lượt 2 (Bước 5): 'dạ bên em có đề cương của trường mình ạ .Mình truy cập web : Diepvientailieu.store để đặt hàng nhé ,cần hỏi thêm gì mình cứ nhắn shop ạ'\n- Lượt 3 (TH-17 - tìm trên web ko ra): 'dạ mình đợi shop chút ạ' -> TẮT BOT & BÁO CHỦ SHOP.", "Lỗi cũ: Khách tìm môn viết tắt/khó tìm cần chủ shop hỗ trợ gửi link trực tiếp. | Nơi cài: Hướng dẫn tùy chỉnh:\nThẻ 6 (Các trường hợp hẹn chờ & tắt bot)"], ["Case Khách Thật", "4. Khách Thu Phương\n(ĐH Văn Lang - VLU)", "- 'Mình muốn mua đề cương triết học mác Lê nin với chủ nghĩa xã hội khoa học trường đại học văn lang ạ'\n*(Câu đầu đã có sẵn tên trường)*", "- Nhảy thẳng Bước 3 -> Bước 5 ngay ở câu đầu tiên:\n'dạ bên em có đề cương của trường mình ạ .Mình truy cập web : Diepvientailieu.store để đặt hàng nhé ,cần hỏi thêm gì mình cứ nhắn shop ạ'", "Lỗi cũ: Bot cũ đôi khi vẫn hỏi lại tên trường hoặc chào hỏi thừa thãi dù khách đã ghi rõ 'trường đại học văn lang'. | Nơi cài: Hướng dẫn tùy chỉnh:\nThẻ 2 (Bước 3 nhảy thẳng xuống Bước 5)"], ["Case Khách Thật", "5. Khách Thư Kỳ\n(Báo cáo thực tập UTT)", "- 'Shop ơi bên mình làm báo cáo thực tập có xin dấu luôn kh ạ'\n- 'E học UTT ngành thương mại điện tử'", "- Khi khách hỏi làm BTL/Báo cáo kèm tên trường UTT -> Dẫn web ở Bước 5.\n- Khi khách hỏi yêu cầu đặc thù ('có xin dấu luôn kh ạ') hoặc hỏi về AI -> Giải đáp đúng TH-02 hoặc nhắn 'dạ mình đợi shop chút ạ' và chuyển chủ shop (TH-15).", "Lỗi cũ: Bot cũ không phân biệt được câu hỏi dịch vụ BTL/Báo cáo thực tập đặc thù (xin dấu mộc) cần chủ shop tư vấn. | Nơi cài: Hướng dẫn tùy chỉnh:\nThẻ 4 (Cam kết nhân sự làm BTL/Báo cáo) & Thẻ 6 (Handover)"], ["Case Khách Thật", "6. Khách Khánh Gia\n(Bài làm trên máy)", "- 'Shop có nhận bài làm trên máy k ạ'\n- 'Nó là bài phần mềm nhưng có câu hỏi và làm trực tiếp trên máy của trường ý ạ'", "- Áp dụng Nguyên tắc 4 (Quét đúng nội dung khách hỏi): Nhận diện đây là yêu cầu kỹ thuật đặc biệt ngoài BTL thông thường -> Nhắn 'dạ mình đợi shop chút ạ để mình gọi bạn kỹ thuật' rồi TẮT BOT chuyển chủ shop!", "Lỗi cũ: Bot cũ trả lời rập khuôn 'giá tính theo số lượng trang' cho một bài thi phần mềm làm trên máy trường (vô hồn, lệch câu hỏi - vi phạm Nguyên tắc 4). | Nơi cài: Hướng dẫn tùy chỉnh:\nThẻ 1 (Nguyên tắc 4) &\nThẻ 6 (Gọi kỹ thuật TH-13)"]];
  if (!rows.length) return { ok: false };
  sh.getRange(1, 1, rows.length, 5).setValues(rows);

  // Định dạng đồng bộ Navy-Trắng chuẩn hệ thống
  var fullRange = sh.getRange(1, 1, rows.length, 5);
  fullRange.setFontFamily("Arial").setFontSize(10).setVerticalAlignment("top").setWrap(true);
  fullRange.setBorder(true, true, true, true, true, true, "#CBD5E1", SpreadsheetApp.BorderStyle.SOLID);

  sh.getRange(1, 1, 1, 5).merge().setBackground("#0D1677").setFontColor("#FFFFFF").setFontWeight("bold").setFontSize(13).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sh.setRowHeight(1, 36);
  sh.getRange(2, 1, 1, 5).merge().setBackground("#EFF6FF").setFontColor("#1E3A8A").setFontStyle("italic").setHorizontalAlignment("center");

  var colWidths = [150, 230, 320, 320, 300];
  for (var c = 0; c < colWidths.length; c++) sh.setColumnWidth(c + 1, colWidths[c]);

  for (var r = 0; r < rows.length; r++) {
    var firstCell = String(rows[r][0] || "");
    var rNum = r + 1;
    if (firstCell.indexOf("PHẦN ") === 0) {
      sh.getRange(rNum, 1, 1, 5).merge().setBackground("#0D1677").setFontColor("#FFA000").setFontWeight("bold").setFontSize(11).setVerticalAlignment("middle");
      sh.setRowHeight(rNum, 28);
    } else if (firstCell === "Luồng / Kênh" || firstCell === "Hạng Mục" || firstCell === "Mã TH" || firstCell === "Nhóm Dữ Liệu") {
      sh.getRange(rNum, 1, 1, 5).setBackground("#1E3A8A").setFontColor("#FFFFFF").setFontWeight("bold").setHorizontalAlignment("center").setVerticalAlignment("middle");
      sh.setRowHeight(rNum, 26);
    } else if (rNum > 3 && firstCell) {
      sh.getRange(rNum, 1, 1, 1).setFontWeight("bold").setFontColor("#0D1677");
      sh.getRange(rNum, 1, 1, 5).setBackground(r % 2 === 0 ? "#FFFFFF" : "#F8FAFC");
    }
  }
  sh.setFrozenRows(2);
  return { ok: true, tab: tabName, rows: rows.length };
}
