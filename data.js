/**
* DATA & CONFIGURATION FOR ĐIỆP VIÊN TÀI LIỆU
*/
const STANDARD_FACULTIES = [
"Tất Cả Các Khoa / Khối Ngành",
"Khoa / Khối Kinh Tế & Quản Trị",
"Khoa / Khối Sư Phạm & Giáo Dục",
"Khoa / Khối Du Lịch & Khách Sạn",
"Khoa / Khối Công Nghệ & Kỹ Thuật",
"Khoa / Khối Tâm Lý & Xã Hội",
"Khoa / Khối Luật & Pháp Lý",
"Khoa / Khối Ngoại Ngữ & Ngôn Ngữ Học",
"Khoa / Khối Tài Chính - Ngân Hàng - Kế Toán"
];
const HOT_SEARCH_KEYWORDS = [
"Toán Cao Cấp (TCC)",
"Kinh Tế Lượng (KTL)",
"Triết Học Mác - Lênin",
"Pháp Luật Đại Cương (PLDC)",
"Tài Chính Doanh Nghiệp (TCDN)",
"Kinh Tế Vi Mô (KTVM)",
"Kinh Tế Vĩ Mô (KTVM)",
"Quản Trị Học (QTH)",
"Marketing Căn Bản (MCB)",
"Xác Suất Thống Kê (XXTK)",
"Tư Tưởng Hồ Chí Minh (TTHCM)",
"Kinh Tế Số",
"Thương Mại Điện Tử (TMDT)"
];
function normalizeViSearchStr(str) {
  return String(str || "")
    .replace(/c\s*\+\+/gi, " cplusplus ")
    .replace(/c\s*#/gi, " csharp ")
    .replace(/f\s*&\s*b/gi, " fb ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
const SUBJECT_REFERENCE_CATALOG = [{"n": "Triết học Mác – Lênin", "k": "triet hoc mac lenin", "c": "THML", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["thml", "triet", "triet hoc"]}, {"n": "Triết học", "k": "triet hoc", "c": "TRIET", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Kinh tế chính trị Mác – Lênin", "k": "kinh te chinh tri mac lenin", "c": "KTCT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["kinh te chinh tri", "ktct"]}, {"n": "Kinh tế chính trị", "k": "kinh te chinh tri", "c": "KTCT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Chủ nghĩa xã hội khoa học", "k": "chu nghia xa hoi khoa hoc", "c": "CNXHKH", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["cnxh", "cnxhkh"]}, {"n": "Tư tưởng Hồ Chí Minh", "k": "tu tuong ho chi minh", "c": "TTHCM", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["tthcm"]}, {"n": "Lịch sử Đảng Cộng sản Việt Nam", "k": "lich su dang cong san viet nam", "c": "LSD", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["lich su dang", "lsd"]}, {"n": "Lịch sử Đảng", "k": "lich su dang", "c": "LSD", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Pháp luật đại cương", "k": "phap luat dai cuong", "c": "PLDC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["pldc"]}, {"n": "Toán cao cấp", "k": "toan cao cap", "c": "TCC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["tcc", "toan cao cap 1", "toan cao cap 2", "toan cao cap a1", "toan cao cap c1"]}, {"n": "Toán cao cấp 1", "k": "toan cao cap 1", "c": "TCC1", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Toán cao cấp 2", "k": "toan cao cap 2", "c": "TCC2", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Toán cao cấp A1", "k": "toan cao cap a1", "c": "TCCA", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Toán cao cấp C1", "k": "toan cao cap c1", "c": "TCCC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Toán cho các nhà kinh tế", "k": "toan cho cac nha kinh te", "c": "TKT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["mo hinh toan kinh te", "toan kinh te"]}, {"n": "Toán kinh tế", "k": "toan kinh te", "c": "TKT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Mô hình toán kinh tế", "k": "mo hinh toan kinh te", "c": "MHTKT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Giải tích", "k": "giai tich", "c": "GT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["giai tich 1", "giai tich 2", "giai tich 3"]}, {"n": "Giải tích 1", "k": "giai tich 1", "c": "GT1", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Giải tích 2", "k": "giai tich 2", "c": "GT2", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Giải tích 3", "k": "giai tich 3", "c": "GT3", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Đại số tuyến tính", "k": "dai so tuyen tinh", "c": "DSTT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["dai so", "dstt"]}, {"n": "Đại số", "k": "dai so", "c": "DS", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Xác suất thống kê", "k": "xac suat thong ke", "c": "XSTK", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["ly thuyet xac suat va thong ke toan", "xstk"]}, {"n": "Lý thuyết xác suất và thống kê toán", "k": "ly thuyet xac suat va thong ke toan", "c": "LTXSTKT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Lý thuyết thống kê", "k": "ly thuyet thong ke", "c": "LTTK", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["lttk", "nguyen ly thong ke", "thong ke kinh te"]}, {"n": "Nguyên lý thống kê", "k": "nguyen ly thong ke", "c": "NLTK", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Thống kê kinh tế", "k": "thong ke kinh te", "c": "TKKT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Vật lý đại cương", "k": "vat ly dai cuong", "c": "VLDC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["vat ly dai cuong 1", "vat ly dai cuong 2", "vldc"]}, {"n": "Vật lý đại cương 1", "k": "vat ly dai cuong 1", "c": "VLD1", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Vật lý đại cương 2", "k": "vat ly dai cuong 2", "c": "VLD2", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Hóa học đại cương", "k": "hoa hoc dai cuong", "c": "HHDC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["hhdc", "hoa dai cuong"]}, {"n": "Hóa đại cương", "k": "hoa dai cuong", "c": "HD", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Sinh học đại cương", "k": "sinh hoc dai cuong", "c": "SHDC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["shdc"]}, {"n": "Tin học đại cương", "k": "tin hoc dai cuong", "c": "THDC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["ky nang so", "thdc", "tin hoc co so", "tin hoc ung dung"]}, {"n": "Tin học ứng dụng", "k": "tin hoc ung dung", "c": "TUD", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Tin học cơ sở", "k": "tin hoc co so", "c": "TCS", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Kỹ năng số", "k": "ky nang so", "c": "KNS", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Logic học", "k": "logic hoc", "c": "LOGIC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["logic hoc dai cuong"]}, {"n": "Logic học đại cương", "k": "logic hoc dai cuong", "c": "LD", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Phương pháp nghiên cứu khoa học", "k": "phuong phap nghien cuu khoa hoc", "c": "PPNCKH", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["ppnckh"]}, {"n": "Kỹ năng mềm", "k": "ky nang mem", "c": "KNM", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["ky nang giao tiep", "ky nang lam viec nhom", "ky nang thuyet trinh"]}, {"n": "Kỹ năng giao tiếp", "k": "ky nang giao tiep", "c": "KNGT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Kỹ năng làm việc nhóm", "k": "ky nang lam viec nhom", "c": "KNLVN", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Kỹ năng thuyết trình", "k": "ky nang thuyet trinh", "c": "KNTT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Khởi nghiệp và đổi mới sáng tạo", "k": "khoi nghiep va doi moi sang tao", "c": "KNDMST", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["khoi nghiep"]}, {"n": "Khởi nghiệp", "k": "khoi nghiep", "c": "KN", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Giáo dục quốc phòng và an ninh", "k": "giao duc quoc phong va an ninh", "c": "GDQP", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["gdqp", "gdqpan"]}, {"n": "Con người và môi trường", "k": "con nguoi va moi truong", "c": "CNMT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["khoa hoc moi truong", "moi truong dai cuong"]}, {"n": "Môi trường đại cương", "k": "moi truong dai cuong", "c": "MTD", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Khoa học môi trường", "k": "khoa hoc moi truong", "c": "KMT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Cơ sở văn hóa Việt Nam", "k": "co so van hoa viet nam", "c": "CSVHVN", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["csvhvn"]}, {"n": "Tiếng Việt thực hành", "k": "tieng viet thuc hanh", "c": "TVTH", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["ky thuat soan thao van ban", "tvth"]}, {"n": "Kỹ thuật soạn thảo văn bản", "k": "ky thuat soan thao van ban", "c": "KTSTVB", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Kinh tế học đại cương", "k": "kinh te hoc dai cuong", "c": "KTHDC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["kthdc"]}, {"n": "Tâm lý học đại cương", "k": "tam ly hoc dai cuong", "c": "TLHDC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["tlhdc"]}, {"n": "Xã hội học đại cương", "k": "xa hoi hoc dai cuong", "c": "XHHDC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["xhhdc"]}, {"n": "Kinh tế vi mô", "k": "kinh te vi mo", "c": "KTVM", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["kinh te vi mo 1", "kinh te vi mo 2", "ktvm"]}, {"n": "Kinh tế vi mô 1", "k": "kinh te vi mo 1", "c": "KTVM1", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế vi mô 2", "k": "kinh te vi mo 2", "c": "KTVM2", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế lượng", "k": "kinh te luong", "c": "KTL", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["kinh te luong ung dung", "ktl"]}, {"n": "Kinh tế lượng ứng dụng", "k": "kinh te luong ung dung", "c": "KTLUD", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế quốc tế", "k": "kinh te quoc te", "c": "KTQT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["giao dich thuong mai quoc te", "ktqt", "thuong mai quoc te"]}, {"n": "Thương mại quốc tế", "k": "thuong mai quoc te", "c": "TMQT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Giao dịch thương mại quốc tế", "k": "giao dich thuong mai quoc te", "c": "GDTMQT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế phát triển", "k": "kinh te phat trien", "c": "KTPT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["ktpt"]}, {"n": "Kinh tế công cộng", "k": "kinh te cong cong", "c": "KTCC", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["ktcc"]}, {"n": "Kinh tế đầu tư", "k": "kinh te dau tu", "c": "KTDT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["ktdt", "lap va tham dinh du an dau tu", "quan tri du an"]}, {"n": "Lập và thẩm định dự án đầu tư", "k": "lap va tham dinh du an dau tu", "c": "LTDDADT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị dự án", "k": "quan tri du an", "c": "QTDA", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế số", "k": "kinh te so", "c": "KTS", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["chuyen doi so trong doanh nghiep", "kts"]}, {"n": "Chuyển đổi số trong doanh nghiệp", "k": "chuyen doi so trong doanh nghiep", "c": "CDSDN", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế lao động", "k": "kinh te lao dong", "c": "KTLD", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế tài nguyên môi trường", "k": "kinh te tai nguyen moi truong", "c": "KTTNMT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế đô thị", "k": "kinh te do thi", "c": "KTDT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế bất động sản", "k": "kinh te bat dong san", "c": "KTBDS", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế du lịch", "k": "kinh te du lich", "c": "KTDL", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị học", "k": "quan tri hoc", "c": "QTH", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["nguyen ly quan tri", "qth"]}, {"n": "Nguyên lý quản trị", "k": "nguyen ly quan tri", "c": "NLQT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị kinh doanh", "k": "quan tri kinh doanh", "c": "QTKD", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["qtkd", "quan tri doanh nghiep"]}, {"n": "Quản trị doanh nghiệp", "k": "quan tri doanh nghiep", "c": "QTDN", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị chiến lược", "k": "quan tri chien luoc", "c": "QTCL", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["qtcl"]}, {"n": "Quản trị nhân lực", "k": "quan tri nhan luc", "c": "QTNL", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["qtnl", "quan tri nguon nhan luc"]}, {"n": "Quản trị nguồn nhân lực", "k": "quan tri nguon nhan luc", "c": "QTNNL", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị vận hành", "k": "quan tri van hanh", "c": "QTVH", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["qtvh", "quan tri san xuat", "quan tri tac nghiep"]}, {"n": "Quản trị tác nghiệp", "k": "quan tri tac nghiep", "c": "QTTN", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị sản xuất", "k": "quan tri san xuat", "c": "QTSX", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị chất lượng", "k": "quan tri chat luong", "c": "QTCL", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["qtcl"]}, {"n": "Quản trị rủi ro", "k": "quan tri rui ro", "c": "QTRR", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["qtrr"]}, {"n": "Quản trị bán hàng", "k": "quan tri ban hang", "c": "QTBH", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["qtbh"]}, {"n": "Quản trị kênh phân phối", "k": "quan tri kenh phan phoi", "c": "QTKP", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị quan hệ khách hàng", "k": "quan tri quan he khach hang", "c": "CRM", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["crm"]}, {"n": "Quản trị thương hiệu", "k": "quan tri thuong hieu", "c": "QTTH", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["qtth"]}, {"n": "Quản trị sự thay đổi", "k": "quan tri su thay doi", "c": "QTSTD", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Hành vi tổ chức", "k": "hanh vi to chuc", "c": "HVTC", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["hvtc"]}, {"n": "Văn hóa doanh nghiệp", "k": "van hoa doanh nghiep", "c": "VHDN", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Đạo đức kinh doanh", "k": "dao duc kinh doanh", "c": "DDKD", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Marketing căn bản", "k": "marketing can ban", "c": "MCB", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["mcb", "nguyen ly marketing"]}, {"n": "Nguyên lý Marketing", "k": "nguyen ly marketing", "c": "NLM", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị Marketing", "k": "quan tri marketing", "c": "QTMKT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["qtmkt"]}, {"n": "Marketing số", "k": "marketing so", "c": "MS", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["content marketing", "digital marketing", "marketing truc tuyen"]}, {"n": "Digital Marketing", "k": "digital marketing", "c": "DM", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Marketing trực tuyến", "k": "marketing truc tuyen", "c": "MTT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Content Marketing", "k": "content marketing", "c": "CM", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Marketing quốc tế", "k": "marketing quoc te", "c": "MQT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Marketing dịch vụ", "k": "marketing dich vu", "c": "MDV", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Marketing B2B", "k": "marketing b2b", "c": "MB", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Nghiên cứu Marketing", "k": "nghien cuu marketing", "c": "NCM", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Truyền thông Marketing tích hợp", "k": "truyen thong marketing tich hop", "c": "IMC", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["imc"]}, {"n": "Hành vi người tiêu dùng", "k": "hanh vi nguoi tieu dung", "c": "HVNTD", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["hanh vi khach hang", "hvntd"]}, {"n": "Hành vi khách hàng", "k": "hanh vi khach hang", "c": "HVKH", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Thương mại điện tử", "k": "thuong mai dien tu", "c": "TMDT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["quan tri thuong mai dien tu", "tmdt"]}, {"n": "Quản trị thương mại điện tử", "k": "quan tri thuong mai dien tu", "c": "QTTMDT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Logistics và quản lý chuỗi cung ứng", "k": "logistics va quan ly chuoi cung ung", "c": "LQLCCU", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["logistics", "quan tri chuoi cung ung", "quan tri kho bai", "quan tri mua hang"]}, {"n": "Quản trị chuỗi cung ứng", "k": "quan tri chuoi cung ung", "c": "QTCCU", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị mua hàng", "k": "quan tri mua hang", "c": "QTMH", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị kho bãi", "k": "quan tri kho bai", "c": "QTKB", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Nghiệp vụ ngoại thương", "k": "nghiep vu ngoai thuong", "c": "NVNT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["nghiep vu hai quan", "nvnt", "van tai va bao hiem trong ngoai thuong", "xuat nhap khau"]}, {"n": "Xuất nhập khẩu", "k": "xuat nhap khau", "c": "XNK", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Nghiệp vụ hải quan", "k": "nghiep vu hai quan", "c": "NVHQ", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Vận tải và bảo hiểm trong ngoại thương", "k": "van tai va bao hiem trong ngoai thuong", "c": "VTBHNT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh doanh quốc tế", "k": "kinh doanh quoc te", "c": "KDQT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["kdqt", "quan tri da quoc gia"]}, {"n": "Quản trị đa quốc gia", "k": "quan tri da quoc gia", "c": "QTDQG", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Lý thuyết tài chính tiền tệ", "k": "ly thuyet tai chinh tien te", "c": "LTTCTT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["lttctt", "tai chinh tien te"]}, {"n": "Tài chính tiền tệ", "k": "tai chinh tien te", "c": "TCTT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Tài chính doanh nghiệp", "k": "tai chinh doanh nghiep", "c": "TCDN", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["quan tri tai chinh", "tai chinh cong ty", "tcdn"]}, {"n": "Quản trị tài chính", "k": "quan tri tai chinh", "c": "QTTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Tài chính công ty", "k": "tai chinh cong ty", "c": "TCCT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Tài chính quốc tế", "k": "tai chinh quoc te", "c": "TCQT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["tcqt"]}, {"n": "Tài chính công", "k": "tai chinh cong", "c": "TCC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["tcc"]}, {"n": "Tài chính hành vi", "k": "tai chinh hanh vi", "c": "TCHV", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Tài chính cá nhân", "k": "tai chinh ca nhan", "c": "TCCN", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Thị trường tài chính và các định chế tài chính", "k": "thi truong tai chinh va cac dinh che tai chinh", "c": "TTTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["tttc"]}, {"n": "Thị trường chứng khoán", "k": "thi truong chung khoan", "c": "TTCK", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["dau tu tai chinh", "phai sinh tai chinh", "phan tich va dau tu chung khoan", "quan tri danh muc dau tu", "ttck"]}, {"n": "Đầu tư tài chính", "k": "dau tu tai chinh", "c": "DTTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Phân tích và đầu tư chứng khoán", "k": "phan tich va dau tu chung khoan", "c": "TDTCK", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Quản trị danh mục đầu tư", "k": "quan tri danh muc dau tu", "c": "QTDMDT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Phái sinh tài chính", "k": "phai sinh tai chinh", "c": "PSTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Ngân hàng thương mại", "k": "ngan hang thuong mai", "c": "NHTM", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["ngan hang so", "ngan hang trung uong", "nghiep vu ngan hang thuong mai", "nhtm", "quan tri ngan hang thuong mai", "thanh toan quoc te", "tin dung ngan hang"]}, {"n": "Nghiệp vụ ngân hàng thương mại", "k": "nghiep vu ngan hang thuong mai", "c": "NVNHTM", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Quản trị ngân hàng thương mại", "k": "quan tri ngan hang thuong mai", "c": "QTNHTM", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Ngân hàng trung ương", "k": "ngan hang trung uong", "c": "NHTU", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Tín dụng ngân hàng", "k": "tin dung ngan hang", "c": "TDNH", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Thanh toán quốc tế", "k": "thanh toan quoc te", "c": "TTQT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Ngân hàng số", "k": "ngan hang so", "c": "NHS", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Công nghệ tài chính", "k": "cong nghe tai chinh", "c": "CNTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["fintech"]}, {"n": "Thẩm định giá", "k": "tham dinh gia", "c": "TDG", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["dinh gia doanh nghiep", "dinh gia tai san", "tdg"]}, {"n": "Định giá tài sản", "k": "dinh gia tai san", "c": "DGTS", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Định giá doanh nghiệp", "k": "dinh gia doanh nghiep", "c": "DGDN", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Bảo hiểm", "k": "bao hiem", "c": "BH", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["bao hiem thuong mai", "kinh doanh bao hiem", "nguyen ly bao hiem", "phap luat bao hiem"]}, {"n": "Bảo hiểm thương mại", "k": "bao hiem thuong mai", "c": "BHTM", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Nguyên lý bảo hiểm", "k": "nguyen ly bao hiem", "c": "NLBH", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kinh doanh bảo hiểm", "k": "kinh doanh bao hiem", "c": "KDBH", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Pháp luật bảo hiểm", "k": "phap luat bao hiem", "c": "PLBH", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Nguyên lý kế toán", "k": "nguyen ly ke toan", "c": "NLKT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["nlkt"]}, {"n": "Kế toán tài chính", "k": "ke toan tai chinh", "c": "KTTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["ke toan tai chinh 1", "ke toan tai chinh 2", "ke toan tai chinh 3", "kttc"]}, {"n": "Kế toán tài chính 1", "k": "ke toan tai chinh 1", "c": "KTTC1", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kế toán tài chính 2", "k": "ke toan tai chinh 2", "c": "KTTC2", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kế toán tài chính 3", "k": "ke toan tai chinh 3", "c": "KTTC3", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kế toán quản trị", "k": "ke toan quan tri", "c": "KTQT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["ktqt"]}, {"n": "Kế toán chi phí", "k": "ke toan chi phi", "c": "KTCP", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kế toán ngân hàng", "k": "ke toan ngan hang", "c": "KTNH", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kế toán hành chính sự nghiệp", "k": "ke toan hanh chinh su nghiep", "c": "KTHCSN", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kế toán công", "k": "ke toan cong", "c": "KTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kế toán quốc tế", "k": "ke toan quoc te", "c": "IFRS", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["ifrs"]}, {"n": "Kế toán thuế", "k": "ke toan thue", "c": "KTT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Hệ thống thông tin kế toán", "k": "he thong thong tin ke toan", "c": "AIS", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["ais"]}, {"n": "Thực hành kế toán máy", "k": "thuc hanh ke toan may", "c": "MISA", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["misa"]}, {"n": "Phân tích báo cáo tài chính", "k": "phan tich bao cao tai chinh", "c": "PTBCTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["phan tich hoat dong kinh doanh", "ptbctc"]}, {"n": "Phân tích hoạt động kinh doanh", "k": "phan tich hoat dong kinh doanh", "c": "THDKD", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kiểm toán căn bản", "k": "kiem toan can ban", "c": "KTCB", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["kiem soat noi bo", "kiem toan noi bo", "kiem toan tai chinh", "ktcb", "ly thuyet kiem toan"]}, {"n": "Lý thuyết kiểm toán", "k": "ly thuyet kiem toan", "c": "LTKT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kiểm toán tài chính", "k": "kiem toan tai chinh", "c": "KTTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kiểm toán nội bộ", "k": "kiem toan noi bo", "c": "KTNB", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kiểm soát nội bộ", "k": "kiem soat noi bo", "c": "KSNB", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Thuế", "k": "thue", "c": "THUE", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["he thong thue viet nam", "nghiep vu thue", "quan ly thue"]}, {"n": "Nghiệp vụ thuế", "k": "nghiep vu thue", "c": "NVT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Hệ thống thuế Việt Nam", "k": "he thong thue viet nam", "c": "HTTVN", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Quản lý thuế", "k": "quan ly thue", "c": "QLT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Nhập môn lập trình", "k": "nhap mon lap trinh", "c": "NLT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["ky thuat lap trinh", "lap trinh c", "lap trinh cplusplus"]}, {"n": "Lập trình C", "k": "lap trinh c", "c": "LTC", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Lập trình C++", "k": "lap trinh cplusplus", "c": "LTC", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Kỹ thuật lập trình", "k": "ky thuat lap trinh", "c": "KTLT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Lập trình hướng đối tượng", "k": "lap trinh huong doi tuong", "c": "OOP", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["lap trinh csharp", "lap trinh java", "lap trinh python", "oop"]}, {"n": "Lập trình Java", "k": "lap trinh java", "c": "LTJ", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Lập trình C#", "k": "lap trinh csharp", "c": "LTC", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Lập trình Python", "k": "lap trinh python", "c": "LTP", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Cấu trúc dữ liệu và giải thuật", "k": "cau truc du lieu va giai thuat", "c": "CTDL", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["ctdl", "ctdlgt", "phan tich va thiet ke thuat toan"]}, {"n": "Phân tích và thiết kế thuật toán", "k": "phan tich va thiet ke thuat toan", "c": "TTKTT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Toán rời rạc", "k": "toan roi rac", "c": "TRR", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["trr"]}, {"n": "Lý thuyết đồ thị", "k": "ly thuyet do thi", "c": "LTDT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Kiến trúc máy tính", "k": "kien truc may tinh", "c": "KTMT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["ktmt"]}, {"n": "Hệ điều hành", "k": "he dieu hanh", "c": "HDH", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["hdh"]}, {"n": "Lập trình hệ thống", "k": "lap trinh he thong", "c": "LTHT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Cơ sở dữ liệu", "k": "co so du lieu", "c": "CSDL", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["co so du lieu phan tan", "csdl", "he quan tri co so du lieu", "kho du lieu", "sql"]}, {"n": "Hệ quản trị cơ sở dữ liệu", "k": "he quan tri co so du lieu", "c": "HQTCSDL", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Cơ sở dữ liệu phân tán", "k": "co so du lieu phan tan", "c": "CSDLT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Kho dữ liệu", "k": "kho du lieu", "c": "KDL", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Mạng máy tính", "k": "mang may tinh", "c": "MMT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["lap trinh mang", "mang khong day", "mmt", "quan tri mang"]}, {"n": "Quản trị mạng", "k": "quan tri mang", "c": "QTM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Lập trình mạng", "k": "lap trinh mang", "c": "LTM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Mạng không dây", "k": "mang khong day", "c": "MKD", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Công nghệ phần mềm", "k": "cong nghe phan mem", "c": "CNPM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["cnpm", "kiem thu phan mem", "kien truc phan mem", "nhap mon cong nghe phan mem", "phan tich va thiet ke he thong thong tin", "quan ly du an phan mem"]}, {"n": "Nhập môn công nghệ phần mềm", "k": "nhap mon cong nghe phan mem", "c": "NCNM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Phân tích và thiết kế hệ thống thông tin", "k": "phan tich va thiet ke he thong thong tin", "c": "TTKHTTT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Kiểm thử phần mềm", "k": "kiem thu phan mem", "c": "KTM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Quản lý dự án phần mềm", "k": "quan ly du an phan mem", "c": "QLDAM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Kiến trúc phần mềm", "k": "kien truc phan mem", "c": "KTM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Lập trình Web", "k": "lap trinh web", "c": "LTW", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["android", "flutter", "ios", "lap trinh di dong", "phat trien ung dung web", "thiet ke web"]}, {"n": "Thiết kế Web", "k": "thiet ke web", "c": "TKW", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Phát triển ứng dụng Web", "k": "phat trien ung dung web", "c": "PTUDW", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Lập trình di động", "k": "lap trinh di dong", "c": "LTDD", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Trí tuệ nhân tạo", "k": "tri tue nhan tao", "c": "TTNT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["ai", "ttnt"]}, {"n": "Học máy", "k": "hoc may", "c": "MAY", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["machine learning"]}, {"n": "Machine Learning", "k": "machine learning", "c": "ML", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Học sâu", "k": "hoc sau", "c": "SAU", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["deep learning"]}, {"n": "Deep Learning", "k": "deep learning", "c": "DL", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Xử lý ngôn ngữ tự nhiên", "k": "xu ly ngon ngu tu nhien", "c": "NLP", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["nlp"]}, {"n": "Thị giác máy tính", "k": "thi giac may tinh", "c": "TGMT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["computer vision"]}, {"n": "Computer Vision", "k": "computer vision", "c": "CV", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Xử lý ảnh số", "k": "xu ly anh so", "c": "XLAS", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Khai phá dữ liệu", "k": "khai pha du lieu", "c": "KPDL", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["data mining"]}, {"n": "Data Mining", "k": "data mining", "c": "DM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Khoa học dữ liệu", "k": "khoa hoc du lieu", "c": "KDL", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["data science"]}, {"n": "Data Science", "k": "data science", "c": "DS", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Dữ liệu lớn", "k": "du lieu lon", "c": "DLL", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["big data"]}, {"n": "Big Data", "k": "big data", "c": "BD", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Điện toán đám mây", "k": "dien toan dam may", "c": "DTDM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["cloud computing"]}, {"n": "Cloud Computing", "k": "cloud computing", "c": "CC", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Chuỗi khối", "k": "chuoi khoi", "c": "CK", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["blockchain"]}, {"n": "An toàn thông tin", "k": "an toan thong tin", "c": "ATTT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["attt"]}, {"n": "An ninh mạng", "k": "an ninh mang", "c": "ANM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["anm"]}, {"n": "Mật mã học", "k": "mat ma hoc", "c": "MM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["an toan bao mat he thong thong tin", "kiem thu xam nhap"]}, {"n": "An toàn bảo mật hệ thống thông tin", "k": "an toan bao mat he thong thong tin", "c": "ATBMHTTT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Kiểm thử xâm nhập", "k": "kiem thu xam nhap", "c": "KTXN", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Tương tác người máy", "k": "tuong tac nguoi may", "c": "HCI", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["hci"]}, {"n": "Đồ họa máy tính", "k": "do hoa may tinh", "c": "DHMT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["dhmt"]}, {"n": "Hệ thống thông tin quản lý", "k": "he thong thong tin quan ly", "c": "MIS", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["mis"]}, {"n": "Thương mại điện tử kỹ thuật", "k": "thuong mai dien tu ky thuat", "c": "TMDTKT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Internet vạn vật", "k": "internet van vat", "c": "IVV", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["iot"]}, {"n": "Cơ học lý thuyết", "k": "co hoc ly thuyet", "c": "CLT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["co hoc ky thuat"]}, {"n": "Cơ học kỹ thuật", "k": "co hoc ky thuat", "c": "CKT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Sức bền vật liệu", "k": "suc ben vat lieu", "c": "SBVL", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["sbvl"]}, {"n": "Cơ học kết cấu", "k": "co hoc ket cau", "c": "CHKC", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["chkc"]}, {"n": "Cơ học đất", "k": "co hoc dat", "c": "CD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["chd"]}, {"n": "Cơ học chất lỏng", "k": "co hoc chat long", "c": "CCL", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["thuy luc"]}, {"n": "Thủy lực", "k": "thuy luc", "c": "TL", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Nhiệt động lực học", "k": "nhiet dong luc hoc", "c": "NDL", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["nhiet ky thuat"]}, {"n": "Nhiệt kỹ thuật", "k": "nhiet ky thuat", "c": "NKT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Truyền nhiệt", "k": "truyen nhiet", "c": "TN", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Hình học họa hình", "k": "hinh hoc hoa hinh", "c": "HHH", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Vẽ kỹ thuật", "k": "ve ky thuat", "c": "CAD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["autocad", "cad", "cam", "cnc"]}, {"n": "Chi tiết máy", "k": "chi tiet may", "c": "CTM", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Nguyên lý máy", "k": "nguyen ly may", "c": "NLM", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Dung sai và kỹ thuật đo", "k": "dung sai va ky thuat do", "c": "DSKTD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Công nghệ chế tạo máy", "k": "cong nghe che tao may", "c": "CNCTM", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Vật liệu cơ khí", "k": "vat lieu co khi", "c": "VLCK", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kỹ thuật ô tô", "k": "ky thuat o to", "c": "KTOT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["dien dien tu o to", "dong co dot trong", "ket cau o to", "ly thuyet o to"]}, {"n": "Lý thuyết ô tô", "k": "ly thuyet o to", "c": "LTOT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kết cấu ô tô", "k": "ket cau o to", "c": "KCOT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Động cơ đốt trong", "k": "dong co dot trong", "c": "DCD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Điện – Điện tử ô tô", "k": "dien dien tu o to", "c": "DDTOT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kỹ thuật điện", "k": "ky thuat dien", "c": "KTD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["cung cap dien", "he thong dien", "ky thuat cao ap", "luoi dien", "mach dien", "may dien", "truyen dong dien"]}, {"n": "Mạch điện", "k": "mach dien", "c": "MD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Máy điện", "k": "may dien", "c": "MD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Cung cấp điện", "k": "cung cap dien", "c": "CCD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Hệ thống điện", "k": "he thong dien", "c": "HTD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Lưới điện", "k": "luoi dien", "c": "LD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kỹ thuật cao áp", "k": "ky thuat cao ap", "c": "KTCA", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Truyền động điện", "k": "truyen dong dien", "c": "TDD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kỹ thuật điện tử", "k": "ky thuat dien tu", "c": "DSP", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["dien tu so", "dien tu tuong tu", "dsp", "ky thuat xung so", "thong tin quang", "thong tin vo tuyen", "vi dieu khien", "vi xu ly", "xu ly tin hieu so"]}, {"n": "Điện tử tương tự", "k": "dien tu tuong tu", "c": "DTTT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Điện tử số", "k": "dien tu so", "c": "DTS", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Vi xử lý", "k": "vi xu ly", "c": "VXL", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Vi điều khiển", "k": "vi dieu khien", "c": "VDK", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Xử lý tín hiệu số", "k": "xu ly tin hieu so", "c": "XLTHS", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kỹ thuật xung số", "k": "ky thuat xung so", "c": "KTXS", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Thông tin vô tuyến", "k": "thong tin vo tuyen", "c": "TTVT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Thông tin quang", "k": "thong tin quang", "c": "TTQ", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Lý thuyết điều khiển tự động", "k": "ly thuyet dieu khien tu dong", "c": "PLC", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["cam bien va do luong", "co dien tu", "dieu khien tu dong", "he thong nhung", "plc", "robot cong nghiep", "scada"]}, {"n": "Điều khiển tự động", "k": "dieu khien tu dong", "c": "DKTD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Robot công nghiệp", "k": "robot cong nghiep", "c": "RCN", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Cảm biến và đo lường", "k": "cam bien va do luong", "c": "CBDL", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Hệ thống nhúng", "k": "he thong nhung", "c": "HTN", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Cơ điện tử", "k": "co dien tu", "c": "CDT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Vật liệu xây dựng", "k": "vat lieu xay dung", "c": "VLXD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["vlxd"]}, {"n": "Trắc địa", "k": "trac dia", "c": "TD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Địa chất công trình", "k": "dia chat cong trinh", "c": "DCCT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Nền và móng", "k": "nen va mong", "c": "NM", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kết cấu bê tông cốt thép", "k": "ket cau be tong cot thep", "c": "BTCT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": ["btct"]}, {"n": "Kết cấu thép", "k": "ket cau thep", "c": "KCT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kỹ thuật thi công", "k": "ky thuat thi cong", "c": "KTTC", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Tổ chức thi công", "k": "to chuc thi cong", "c": "TCTC", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kinh tế xây dựng", "k": "kinh te xay dung", "c": "KTXD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Định giá xây dựng", "k": "dinh gia xay dung", "c": "DGXD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Quản lý dự án xây dựng", "k": "quan ly du an xay dung", "c": "QLDAXD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "BIM", "k": "bim", "c": "BIM", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Thiết kế kiến trúc", "k": "thiet ke kien truc", "c": "TKKT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Nguyên lý thiết kế kiến trúc", "k": "nguyen ly thiet ke kien truc", "c": "NLTKKT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Quy hoạch đô thị", "k": "quy hoach do thi", "c": "QHDT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Cấu tạo kiến trúc", "k": "cau tao kien truc", "c": "CTKT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Lịch sử kiến trúc", "k": "lich su kien truc", "c": "LSKT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kiến trúc cảnh quan", "k": "kien truc canh quan", "c": "KTCQ", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Thiết kế đường ô tô", "k": "thiet ke duong o to", "c": "TKDOT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kết cấu cầu", "k": "ket cau cau", "c": "KCC", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Công trình cảng – đường thủy", "k": "cong trinh cang duong thuy", "c": "CTCDT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Khai thác vận tải", "k": "khai thac van tai", "c": "KTVT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Điều độ tàu biển", "k": "dieu do tau bien", "c": "DDTB", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Lý luận chung về Nhà nước và Pháp luật", "k": "ly luan chung ve nha nuoc va phap luat", "c": "LLNNVPL", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["llnnvpl"]}, {"n": "Lịch sử Nhà nước và Pháp luật", "k": "lich su nha nuoc va phap luat", "c": "LSNNVPL", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["lich su hoc thuyet chinh tri va phap luat", "lsnnvpl"]}, {"n": "Lịch sử học thuyết chính trị và pháp luật", "k": "lich su hoc thuyet chinh tri va phap luat", "c": "LSTCTPL", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Hiến pháp", "k": "luat hien phap", "c": "LHP", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["lhp"]}, {"n": "Luật Hành chính", "k": "luat hanh chinh", "c": "LHC", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["lhc", "to tung hanh chinh"]}, {"n": "Tố tụng hành chính", "k": "to tung hanh chinh", "c": "TTHC", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Dân sự", "k": "luat dan su", "c": "LDS", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["lds", "luat dan su 1", "luat dan su 2"]}, {"n": "Luật Dân sự 1", "k": "luat dan su 1", "c": "LDS1", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Dân sự 2", "k": "luat dan su 2", "c": "LDS2", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Tố tụng dân sự", "k": "luat to tung dan su", "c": "LTTDS", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["lttds"]}, {"n": "Luật Hình sự", "k": "luat hinh su", "c": "LHS", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["lhs", "luat hinh su phan cac toi pham", "luat hinh su phan chung"]}, {"n": "Luật Hình sự phần chung", "k": "luat hinh su phan chung", "c": "LHSC", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Hình sự phần các tội phạm", "k": "luat hinh su phan cac toi pham", "c": "LHSTP", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Tố tụng hình sự", "k": "luat to tung hinh su", "c": "LTTHS", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["ltths"]}, {"n": "Tội phạm học", "k": "toi pham hoc", "c": "TP", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Khoa học điều tra hình sự", "k": "khoa hoc dieu tra hinh su", "c": "KDTHS", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Hôn nhân và Gia đình", "k": "luat hon nhan va gia dinh", "c": "LHNGD", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["lhn gd"]}, {"n": "Luật Kinh tế", "k": "luat kinh te", "c": "LKT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["lkt", "luat dau tu", "luat doanh nghiep", "luat thuong mai", "phap luat kinh te"]}, {"n": "Pháp luật kinh tế", "k": "phap luat kinh te", "c": "PLKT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Thương mại", "k": "luat thuong mai", "c": "LTM", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Doanh nghiệp", "k": "luat doanh nghiep", "c": "LDN", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Đầu tư", "k": "luat dau tu", "c": "LDT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Lao động", "k": "luat lao dong", "c": "LLD", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["lld", "luat an sinh xa hoi"]}, {"n": "Luật An sinh xã hội", "k": "luat an sinh xa hoi", "c": "LASXH", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Đất đai", "k": "luat dat dai", "c": "LDD", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["ldd"]}, {"n": "Luật Môi trường", "k": "luat moi truong", "c": "LMT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Xây dựng", "k": "luat xay dung", "c": "LXD", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Kinh doanh bất động sản", "k": "luat kinh doanh bat dong san", "c": "LKDBDS", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Tài chính", "k": "luat tai chinh", "c": "LTC", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Ngân hàng", "k": "luat ngan hang", "c": "LNH", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Thuế", "k": "luat thue", "c": "LT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Cạnh tranh", "k": "luat canh tranh", "c": "LCT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Bảo vệ quyền lợi người tiêu dùng", "k": "luat bao ve quyen loi nguoi tieu dung", "c": "LBQLNTD", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Sở hữu trí tuệ", "k": "luat so huu tri tue", "c": "LSHTT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["lshtt"]}, {"n": "Công pháp quốc tế", "k": "cong phap quoc te", "c": "CPQT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["luat quoc te"]}, {"n": "Luật Quốc tế", "k": "luat quoc te", "c": "LQT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Tư pháp quốc tế", "k": "tu phap quoc te", "c": "TPQT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Thương mại quốc tế", "k": "luat thuong mai quoc te", "c": "LTMQT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Hàng hải quốc tế", "k": "luat hang hai quoc te", "c": "LHHQT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Trọng tài thương mại", "k": "luat trong tai thuong mai", "c": "LTTM", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Công chứng", "k": "luat cong chung", "c": "LCC", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Kỹ năng hành nghề luật sư", "k": "ky nang hanh nghe luat su", "c": "KNHNLS", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Soạn thảo hợp đồng", "k": "soan thao hop dong", "c": "STHD", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Ngữ âm – Âm vị học", "k": "ngu am am vi hoc", "c": "NAAV", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["phonetics and phonology"]}, {"n": "Phonetics and Phonology", "k": "phonetics and phonology", "c": "PAP", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Hình thái – Cú pháp học", "k": "hinh thai cu phap hoc", "c": "HTCP", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["morphology and syntax"]}, {"n": "Morphology and Syntax", "k": "morphology and syntax", "c": "MAS", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Ngữ nghĩa học", "k": "ngu nghia hoc", "c": "NN", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["semantics"]}, {"n": "Ngữ dụng học", "k": "ngu dung hoc", "c": "ND", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["pragmatics"]}, {"n": "Phân tích diễn ngôn", "k": "phan tich dien ngon", "c": "TDN", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["discourse analysis"]}, {"n": "Discourse Analysis", "k": "discourse analysis", "c": "DA", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Dẫn luận ngôn ngữ học", "k": "dan luan ngon ngu hoc", "c": "DLNN", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Anh thương mại", "k": "tieng anh thuong mai", "c": "TATM", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["business english"]}, {"n": "Business English", "k": "business english", "c": "BE", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Anh chuyên ngành", "k": "tieng anh chuyen nganh", "c": "TACN", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["tacn", "english for specific purposes", "esp"]}, {"n": "Văn học Anh – Mỹ", "k": "van hoc anh my", "c": "VAM", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["british and american literature"]}, {"n": "British and American Literature", "k": "british and american literature", "c": "BAAL", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Văn hóa – Văn minh Anh – Mỹ", "k": "van hoa van minh anh my", "c": "VHVMAM", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["british and american culture"]}, {"n": "British and American Culture", "k": "british and american culture", "c": "BAAC", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Giao tiếp liên văn hóa", "k": "giao tiep lien van hoa", "c": "GTLVH", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["intercultural communication"]}, {"n": "Intercultural Communication", "k": "intercultural communication", "c": "IC", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Lý thuyết dịch", "k": "ly thuyet dich", "c": "LTD", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Biên dịch", "k": "bien dich", "c": "BD", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["translation"]}, {"n": "Phiên dịch", "k": "phien dich", "c": "PD", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["interpretation"]}, {"n": "Phương pháp giảng dạy tiếng Anh", "k": "phuong phap giang day tieng anh", "c": "ELT", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["elt", "tesol"]}, {"n": "Tiếng Trung Quốc tổng hợp", "k": "tieng trung quoc tong hop", "c": "HSK", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["hsk"]}, {"n": "Hán ngữ cổ đại", "k": "han ngu co dai", "c": "HNCD", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Đất nước học Trung Quốc", "k": "dat nuoc hoc trung quoc", "c": "DNTQ", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Trung thương mại", "k": "tieng trung thuong mai", "c": "TTTM", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Nhật tổng hợp", "k": "tieng nhat tong hop", "c": "JLPT", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["jlpt"]}, {"n": "Văn hóa Nhật Bản", "k": "van hoa nhat ban", "c": "VHNB", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Biên phiên dịch tiếng Nhật", "k": "bien phien dich tieng nhat", "c": "BPDTN", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Hàn tổng hợp", "k": "tieng han tong hop", "c": "TOPIK", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["topik"]}, {"n": "Văn hóa Hàn Quốc", "k": "van hoa han quoc", "c": "VHHQ", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Biên phiên dịch tiếng Hàn", "k": "bien phien dich tieng han", "c": "BPDTH", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Pháp", "k": "tieng phap", "c": "TP", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Đức", "k": "tieng duc", "c": "TD", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Nga chuyên ngành", "k": "tieng nga chuyen nganh", "c": "TNCN", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Giáo dục học", "k": "giao duc hoc", "c": "GDH", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": ["gdh", "giao duc hoc dai cuong"]}, {"n": "Giáo dục học đại cương", "k": "giao duc hoc dai cuong", "c": "GDD", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Tâm lý học lứa tuổi và Tâm lý học sư phạm", "k": "tam ly hoc lua tuoi va tam ly hoc su pham", "c": "TLHLT", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": ["tlhlt", "tlhsp"]}, {"n": "Lý luận dạy học", "k": "ly luan day hoc", "c": "LLDH", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": ["lldh"]}, {"n": "Phương pháp dạy học bộ môn", "k": "phuong phap day hoc bo mon", "c": "PPDB", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Quản lý giáo dục", "k": "quan ly giao duc", "c": "QLGD", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Kiểm tra đánh giá trong giáo dục", "k": "kiem tra danh gia trong giao duc", "c": "KTDGGD", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Phát triển chương trình giáo dục", "k": "phat trien chuong trinh giao duc", "c": "PTCTGD", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Giáo dục học mầm non", "k": "giao duc hoc mam non", "c": "GDMN", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Phương pháp giáo dục thể chất cho trẻ mầm non", "k": "phuong phap giao duc the chat cho tre mam non", "c": "PPGDTCTMN", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Phương pháp tổ chức hoạt động tạo hình", "k": "phuong phap to chuc hoat dong tao hinh", "c": "PPTCHDTH", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Giáo dục học tiểu học", "k": "giao duc hoc tieu hoc", "c": "GDT", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Phương pháp dạy học Tiếng Việt", "k": "phuong phap day hoc tieng viet", "c": "PPDTV", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Giáo dục đặc biệt", "k": "giao duc dac biet", "c": "GDDB", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Giáo dục hòa nhập trẻ khuyết tật", "k": "giao duc hoa nhap tre khuyet tat", "c": "GDHNTKT", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Công nghệ giáo dục", "k": "cong nghe giao duc", "c": "CNGD", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Rèn luyện nghiệp vụ sư phạm", "k": "ren luyen nghiep vu su pham", "c": "RLNVSP", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Giải phẫu học", "k": "giai phau hoc", "c": "GP", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["giai phau benh", "giai phau nguoi"]}, {"n": "Giải phẫu người", "k": "giai phau nguoi", "c": "GPN", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Giải phẫu bệnh", "k": "giai phau benh", "c": "GPB", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Sinh lý học", "k": "sinh ly hoc", "c": "SL", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["sinh ly benh", "sinh ly benh mien dich"]}, {"n": "Sinh lý bệnh", "k": "sinh ly benh", "c": "SLB", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Sinh lý bệnh – Miễn dịch", "k": "sinh ly benh mien dich", "c": "SLBMD", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Hóa sinh y học", "k": "hoa sinh y hoc", "c": "HSY", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["hoa sinh"]}, {"n": "Hóa sinh", "k": "hoa sinh", "c": "HS", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Sinh học di truyền y học", "k": "sinh hoc di truyen y hoc", "c": "SDTY", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Mô phôi học", "k": "mo phoi hoc", "c": "MP", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["mo hoc"]}, {"n": "Mô học", "k": "mo hoc", "c": "MO", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Vi sinh y học", "k": "vi sinh y hoc", "c": "VSY", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["vi sinh vat"]}, {"n": "Vi sinh vật", "k": "vi sinh vat", "c": "VSV", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Ký sinh trùng y học", "k": "ky sinh trung y hoc", "c": "KSTY", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Miễn dịch học", "k": "mien dich hoc", "c": "MD", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Dược lý học", "k": "duoc ly hoc", "c": "DL", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["duoc ly"]}, {"n": "Dược lý", "k": "duoc ly", "c": "DL", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Dược lâm sàng", "k": "duoc lam sang", "c": "DLS", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Bào chế và sinh dược học", "k": "bao che va sinh duoc hoc", "c": "BCSD", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["bao che"]}, {"n": "Bào chế", "k": "bao che", "c": "BC", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Hóa dược", "k": "hoa duoc", "c": "HD", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Dược liệu học", "k": "duoc lieu hoc", "c": "DL", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Kiểm nghiệm thuốc", "k": "kiem nghiem thuoc", "c": "KNT", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Thực vật dược", "k": "thuc vat duoc", "c": "TVD", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Quản lý và kinh tế dược", "k": "quan ly va kinh te duoc", "c": "QLKTD", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Pháp chế dược", "k": "phap che duoc", "c": "PCD", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Điều dưỡng cơ bản", "k": "dieu duong co ban", "c": "DDCB", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["ky thuat dieu duong"]}, {"n": "Kỹ thuật điều dưỡng", "k": "ky thuat dieu duong", "c": "KTDD", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Chăm sóc người bệnh nội khoa", "k": "cham soc nguoi benh noi khoa", "c": "CSNBNK", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Chăm sóc người bệnh ngoại khoa", "k": "cham soc nguoi benh ngoai khoa", "c": "CSNBNK", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Chăm sóc sức khỏe trẻ em", "k": "cham soc suc khoe tre em", "c": "CSSKTE", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Chăm sóc sức khỏe phụ nữ – sản khoa", "k": "cham soc suc khoe phu nu san khoa", "c": "CSSKPNSK", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Nội bệnh lý", "k": "noi benh ly", "c": "NBL", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["noi khoa"]}, {"n": "Nội khoa", "k": "noi khoa", "c": "NK", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Ngoại bệnh lý", "k": "ngoai benh ly", "c": "NBL", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["ngoai khoa"]}, {"n": "Ngoại khoa", "k": "ngoai khoa", "c": "NK", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Sản phụ khoa", "k": "san phu khoa", "c": "SPK", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Nhi khoa", "k": "nhi khoa", "c": "NK", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Truyền nhiễm", "k": "truyen nhiem", "c": "TN", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Thần kinh", "k": "than kinh", "c": "TK", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Tâm thần", "k": "tam than", "c": "TT", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Da liễu", "k": "da lieu", "c": "DL", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Mắt", "k": "mat", "c": "MAT", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Tai Mũi Họng", "k": "tai mui hong", "c": "TMH", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Răng Hàm Mặt", "k": "rang ham mat", "c": "RHM", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Hồi sức cấp cứu", "k": "hoi suc cap cuu", "c": "HSCC", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Gây mê hồi sức", "k": "gay me hoi suc", "c": "GMHS", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Chẩn đoán hình ảnh", "k": "chan doan hinh anh", "c": "CDHA", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["sieu am", "x quang"]}, {"n": "X-quang", "k": "x quang", "c": "XQ", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Siêu âm", "k": "sieu am", "c": "SA", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Huyết học – Truyền máu", "k": "huyet hoc truyen mau", "c": "HTM", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Xét nghiệm hóa sinh lâm sàng", "k": "xet nghiem hoa sinh lam sang", "c": "XNHSLS", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Y học cổ truyền", "k": "y hoc co truyen", "c": "YCT", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["benh hoc y hoc co truyen", "cham cuu"]}, {"n": "Châm cứu", "k": "cham cuu", "c": "CC", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Bệnh học y học cổ truyền", "k": "benh hoc y hoc co truyen", "c": "BYCT", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Phục hồi chức năng", "k": "phuc hoi chuc nang", "c": "PHCN", "d": "Y_DUOC", "cat": "Y - Dược", "a": ["vat ly tri lieu"]}, {"n": "Vật lý trị liệu", "k": "vat ly tri lieu", "c": "VLTL", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Dịch tễ học", "k": "dich te hoc", "c": "DT", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Y tế công cộng", "k": "y te cong cong", "c": "YTCC", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Sức khỏe môi trường và nghề nghiệp", "k": "suc khoe moi truong va nghe nghiep", "c": "SKMTNN", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Dinh dưỡng và an toàn thực phẩm", "k": "dinh duong va an toan thuc pham", "c": "DDATTP", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Tổ chức và quản lý y tế", "k": "to chuc va quan ly y te", "c": "TCQLYT", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Đạo đức y học", "k": "dao duc y hoc", "c": "DDY", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Tâm lý học phát triển", "k": "tam ly hoc phat trien", "c": "TLPT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Tâm lý học xã hội", "k": "tam ly hoc xa hoi", "c": "TLXH", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Tâm lý học lâm sàng", "k": "tam ly hoc lam sang", "c": "TLLS", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Tâm lý học tham vấn", "k": "tam ly hoc tham van", "c": "TLTV", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Tâm lý học ứng dụng", "k": "tam ly hoc ung dung", "c": "TLUD", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Tâm lý học quản lý", "k": "tam ly hoc quan ly", "c": "TLQL", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Tâm lý học kinh doanh", "k": "tam ly hoc kinh doanh", "c": "TLKD", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Xã hội học đô thị", "k": "xa hoi hoc do thi", "c": "XHDT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Xã hội học gia đình", "k": "xa hoi hoc gia dinh", "c": "XHGD", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Xã hội học truyền thông", "k": "xa hoi hoc truyen thong", "c": "XHTT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Phương pháp nghiên cứu xã hội học", "k": "phuong phap nghien cuu xa hoi hoc", "c": "PPNCXH", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Công tác xã hội đại cương", "k": "cong tac xa hoi dai cuong", "c": "CTXH", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": ["ctxh"]}, {"n": "Công tác xã hội cá nhân", "k": "cong tac xa hoi ca nhan", "c": "CTXHCN", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "An sinh xã hội", "k": "an sinh xa hoi", "c": "ASXH", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Chính sách xã hội", "k": "chinh sach xa hoi", "c": "CSXH", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Cơ sở lý luận báo chí truyền thông", "k": "co so ly luan bao chi truyen thong", "c": "CSLLBCTT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Báo chí điều tra", "k": "bao chi dieu tra", "c": "BCDT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Báo chí đa phương tiện", "k": "bao chi da phuong tien", "c": "BCDPT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Viết tin và bài báo", "k": "viet tin va bai bao", "c": "VTBB", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Biên tập báo chí", "k": "bien tap bao chi", "c": "BBC", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Phỏng vấn báo chí", "k": "phong van bao chi", "c": "PVBC", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Đạo đức báo chí", "k": "dao duc bao chi", "c": "DDBC", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Quan hệ công chúng", "k": "quan he cong chung", "c": "PR", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": ["hoach dinh chien luoc pr", "pr", "quan tri khung hoang truyen thong", "to chuc su kien truyen thong"]}, {"n": "Hoạch định chiến lược PR", "k": "hoach dinh chien luoc pr", "c": "HDCLP", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Quản trị khủng hoảng truyền thông", "k": "quan tri khung hoang truyen thong", "c": "QTKHTT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Tổ chức sự kiện truyền thông", "k": "to chuc su kien truyen thong", "c": "TCSKTT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Truyền thông đa phương tiện", "k": "truyen thong da phuong tien", "c": "TTDPT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Thiết kế đồ họa truyền thông", "k": "thiet ke do hoa truyen thong", "c": "TKDHTT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Sản xuất video", "k": "san xuat video", "c": "SXV", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Mỹ học", "k": "my hoc", "c": "MY", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Văn hóa học", "k": "van hoa hoc", "c": "VH", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Quản lý văn hóa", "k": "quan ly van hoa", "c": "QLVH", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Chính trị học", "k": "chinh tri hoc", "c": "CT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Quan hệ quốc tế", "k": "quan he quoc te", "c": "QHQT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": ["qhqt"]}, {"n": "Lý thuyết quan hệ quốc tế", "k": "ly thuyet quan he quoc te", "c": "LTQHQT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Chính sách đối ngoại Việt Nam", "k": "chinh sach doi ngoai viet nam", "c": "CSDNVN", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Lịch sử quan hệ quốc tế", "k": "lich su quan he quoc te", "c": "LSQHQT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Ngoại giao đa phương", "k": "ngoai giao da phuong", "c": "NGDP", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Lễ tân ngoại giao", "k": "le tan ngoai giao", "c": "LTNG", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Lưu trữ học", "k": "luu tru hoc", "c": "LT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Quản trị văn phòng", "k": "quan tri van phong", "c": "QTVP", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Thông tin – Thư viện", "k": "thong tin thu vien", "c": "TTTV", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Nhân học", "k": "nhan hoc", "c": "NHAN", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Lịch sử Việt Nam", "k": "lich su viet nam", "c": "LSVN", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Lịch sử thế giới", "k": "lich su the gioi", "c": "LSTG", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Địa lý kinh tế – xã hội", "k": "dia ly kinh te xa hoi", "c": "DLKTXH", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Văn học Việt Nam", "k": "van hoc viet nam", "c": "VVN", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Tổng quan du lịch", "k": "tong quan du lich", "c": "TQDL", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": ["nhap mon du lich"]}, {"n": "Nhập môn du lịch", "k": "nhap mon du lich", "c": "NDL", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Địa lý du lịch Việt Nam", "k": "dia ly du lich viet nam", "c": "DLDLVN", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Tuyến điểm du lịch Việt Nam", "k": "tuyen diem du lich viet nam", "c": "TDDLVN", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Văn hóa du lịch", "k": "van hoa du lich", "c": "VHDL", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Tâm lý khách du lịch", "k": "tam ly khach du lich", "c": "TLKDL", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Quản trị kinh doanh lữ hành", "k": "quan tri kinh doanh lu hanh", "c": "QTKDLH", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": ["nghiep vu huong dan du lich", "thiet ke va dieu hanh tour"]}, {"n": "Nghiệp vụ hướng dẫn du lịch", "k": "nghiep vu huong dan du lich", "c": "NVHDDL", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Thiết kế và điều hành tour", "k": "thiet ke va dieu hanh tour", "c": "TKDHT", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Quản trị khách sạn", "k": "quan tri khach san", "c": "QTKS", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": ["nghiep vu buong phong", "nghiep vu le tan"]}, {"n": "Nghiệp vụ lễ tân", "k": "nghiep vu le tan", "c": "NVLT", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Nghiệp vụ buồng phòng", "k": "nghiep vu buong phong", "c": "NVBP", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Quản trị nhà hàng và dịch vụ ăn uống", "k": "quan tri nha hang va dich vu an uong", "c": "FB", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": ["an toan ve sinh thuc pham du lich", "fb", "nghiep vu ban bar", "van hoa am thuc"]}, {"n": "Nghiệp vụ bàn – bar", "k": "nghiep vu ban bar", "c": "NVBB", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Văn hóa ẩm thực", "k": "van hoa am thuc", "c": "VHAT", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "An toàn vệ sinh thực phẩm du lịch", "k": "an toan ve sinh thuc pham du lich", "c": "ATSTPDL", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Marketing du lịch – khách sạn", "k": "marketing du lich khach san", "c": "MDLKS", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Quản trị sự kiện", "k": "quan tri su kien", "c": "MICE", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": ["mice"]}, {"n": "Du lịch bền vững", "k": "du lich ben vung", "c": "DLBV", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Khoa học đất", "k": "khoa hoc dat", "c": "KD", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": ["tho nhuong"]}, {"n": "Thổ nhưỡng", "k": "tho nhuong", "c": "TN", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Trồng trọt đại cương", "k": "trong trot dai cuong", "c": "TD", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Bảo vệ thực vật", "k": "bao ve thuc vat", "c": "BTV", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Sinh lý thực vật", "k": "sinh ly thuc vat", "c": "SLTV", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Chọn giống cây trồng", "k": "chon giong cay trong", "c": "CGC", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Nông nghiệp công nghệ cao", "k": "nong nghiep cong nghe cao", "c": "NNCNC", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Chăn nuôi đại cương", "k": "chan nuoi dai cuong", "c": "CND", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Dinh dưỡng động vật", "k": "dinh duong dong vat", "c": "DDDV", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Giải phẫu động vật", "k": "giai phau dong vat", "c": "GPDV", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Bệnh truyền nhiễm thú y", "k": "benh truyen nhiem thu y", "c": "BTNTY", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Dược lý thú y", "k": "duoc ly thu y", "c": "DLTY", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Nội khoa thú y", "k": "noi khoa thu y", "c": "NKTY", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Lâm sinh học", "k": "lam sinh hoc", "c": "LS", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Quản lý tài nguyên rừng", "k": "quan ly tai nguyen rung", "c": "QLTNR", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Công nghệ chế biến lâm sản", "k": "cong nghe che bien lam san", "c": "CNCBLS", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Nuôi trồng thủy sản", "k": "nuoi trong thuy san", "c": "NTS", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Bệnh học thủy sản", "k": "benh hoc thuy san", "c": "BTS", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Quản lý chất lượng nước ao nuôi", "k": "quan ly chat luong nuoc ao nuoi", "c": "QLCLNAN", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Công nghệ thực phẩm", "k": "cong nghe thuc pham", "c": "CNTP", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": ["cong nghe che bien thuc pham", "dam bao chat luong va haccp", "hoa hoc thuc pham", "qua trinh va thiet bi cong nghe thuc pham", "vi sinh vat thuc pham"]}, {"n": "Hóa học thực phẩm", "k": "hoa hoc thuc pham", "c": "HTP", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Vi sinh vật thực phẩm", "k": "vi sinh vat thuc pham", "c": "VSVTP", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Quá trình và thiết bị công nghệ thực phẩm", "k": "qua trinh va thiet bi cong nghe thuc pham", "c": "QTTBCNTP", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Công nghệ chế biến thực phẩm", "k": "cong nghe che bien thuc pham", "c": "CNCBTP", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Đảm bảo chất lượng và HACCP", "k": "dam bao chat luong va haccp", "c": "DBCLH", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Công nghệ sinh học", "k": "cong nghe sinh hoc", "c": "CNS", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": ["cong nghe gen", "cong nghe len men", "nuoi cay mo te bao", "sinh hoc phan tu"]}, {"n": "Sinh học phân tử", "k": "sinh hoc phan tu", "c": "ST", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Công nghệ gen", "k": "cong nghe gen", "c": "CNG", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Công nghệ lên men", "k": "cong nghe len men", "c": "CNLM", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Nuôi cấy mô tế bào", "k": "nuoi cay mo te bao", "c": "NCMTB", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Quản lý đất đai", "k": "quan ly dat dai", "c": "QLDD", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": ["dia chinh", "he thong thong tin dia ly gis", "quy hoach su dung dat", "vien tham"]}, {"n": "Địa chính", "k": "dia chinh", "c": "DC", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Quy hoạch sử dụng đất", "k": "quy hoach su dung dat", "c": "QHSDD", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Hệ thống thông tin địa lý - GIS", "k": "he thong thong tin dia ly gis", "c": "HTTTDLG", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Viễn thám", "k": "vien tham", "c": "VT", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Kỹ thuật xử lý nước thải", "k": "ky thuat xu ly nuoc thai", "c": "KTXLNT", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Quản lý chất thải rắn", "k": "quan ly chat thai ran", "c": "QLCTR", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}, {"n": "Đánh giá tác động môi trường", "k": "danh gia tac dong moi truong", "c": "DGTDMT", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": ["dtm"]}, {"n": "Phương pháp dạy học Toán", "k": "phuong phap day hoc toan", "c": "PPDHT", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": ["ppdht"]}, {"n": "Phương pháp dạy học Ngữ văn", "k": "phuong phap day hoc ngu van", "c": "PPDHNV", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": ["ppdhnv"]}, {"n": "Phương pháp dạy học Tiếng Anh", "k": "phuong phap day hoc tieng anh", "c": "PPDHTA", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": ["elt", "ppdhta", "tesol"]}, {"n": "Tiếng Anh chuyên ngành Kinh tế", "k": "tieng anh chuyen nganh kinh te", "c": "TACNKT", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["tacnkt"]}, {"n": "Tiếng Anh chuyên ngành Tài chính Ngân hàng", "k": "tieng anh chuyen nganh tai chinh ngan hang", "c": "TACNTC", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["tacntc"]}, {"n": "Tiếng Anh chuyên ngành Công nghệ thông tin", "k": "tieng anh chuyen nganh cong nghe thong tin", "c": "TACNCNTT", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["tacncntt"]}, {"n": "Tiếng Anh chuyên ngành Luật", "k": "tieng anh chuyen nganh luat", "c": "TACNL", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["tacnl"]}, {"n": "Tiếng Anh chuyên ngành Y khoa", "k": "tieng anh chuyen nganh y khoa", "c": "TACNYK", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["tacnyk"]}, {"n": "Tiếng Anh chuyên ngành Du lịch", "k": "tieng anh chuyen nganh du lich", "c": "TACNDL", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["tacndl"]}, {"n": "Lịch sử văn minh thế giới", "k": "lich su van minh the gioi", "c": "LSVMTG", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": ["lsvmtg"]}, {"n": "Nhập môn Khoa học dữ liệu", "k": "nhap mon khoa hoc du lieu", "c": "NMKHDL", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["nmkhdl"]}, {"n": "Phân tích dữ liệu kinh doanh", "k": "phan tich du lieu kinh doanh", "c": "PTDLKD", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["ptdlkd"]}, {"n": "Quản trị Logistics", "k": "quan tri logistics", "c": "QTLOG", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["qtlog"]}, {"n": "Triết học phương Đông", "k": "triet hoc phuong dong", "c": "THPD", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["triet hoc phuong dong"]}, {"n": "Triết học phương Tây", "k": "triet hoc phuong tay", "c": "THPT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["triet hoc phuong tay"]}, {"n": "Lịch sử triết học", "k": "lich su triet hoc", "c": "LSTH", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Toán cao cấp A2", "k": "toan cao cap a2", "c": "TCCA2", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Toán cao cấp B1", "k": "toan cao cap b1", "c": "TCCB1", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Toán cao cấp B2", "k": "toan cao cap b2", "c": "TCCB2", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Toán cao cấp C2", "k": "toan cao cap c2", "c": "TCCC2", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Giải tích A1", "k": "giai tich a1", "c": "GTA1", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Giải tích A2", "k": "giai tich a2", "c": "GTA2", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Giải tích B1", "k": "giai tich b1", "c": "GTB1", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Giải tích B2", "k": "giai tich b2", "c": "GTB2", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Đại số đại cương", "k": "dai so dai cuong", "c": "DSDC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Xác suất và thống kê", "k": "xac suat va thong ke", "c": "XSTK", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["xac suat thong ke"]}, {"n": "Vật lý đại cương A1", "k": "vat ly dai cuong a1", "c": "VLDCA1", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Vật lý đại cương A2", "k": "vat ly dai cuong a2", "c": "VLDCA2", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Hóa học hữu cơ", "k": "hoa hoc huu co", "c": "HHHC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["hoa huu co"]}, {"n": "Hóa học vô cơ", "k": "hoa hoc vo co", "c": "HHVC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["hoa vo co"]}, {"n": "Hóa học phân tích", "k": "hoa hoc phan tich", "c": "HHPT", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["hoa phan tich"]}, {"n": "Hóa lý", "k": "hoa ly", "c": "HL", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Sinh học tế bào", "k": "sinh hoc te bao", "c": "SHTB", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Di truyền học", "k": "di truyen hoc", "c": "DTH", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Sinh thái học", "k": "sinh thai hoc", "c": "STH", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Giáo dục thể chất", "k": "giao duc the chat", "c": "GDTC", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["gdtc"]}, {"n": "Giáo dục công dân", "k": "giao duc cong dan", "c": "GDCD", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Tư tưởng Hồ Chí Minh đại cương", "k": "tu tuong ho chi minh dai cuong", "c": "TTHCM", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": []}, {"n": "Lịch sử văn hóa Việt Nam", "k": "lich su van hoa viet nam", "c": "LSVHVN", "d": "DAI_CUONG", "cat": "Các Môn Đại Cương", "a": ["van hoa viet nam"]}, {"n": "Kinh tế vĩ mô", "k": "kinh te vi mo", "c": "KTVIMO", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["kinh te hoc vi mo", "macroeconomics"], "macro": true}, {"n": "Kinh tế vĩ mô 1", "k": "kinh te vi mo 1", "c": "KTVIMO1", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": [], "macro": true}, {"n": "Kinh tế vĩ mô 2", "k": "kinh te vi mo 2", "c": "KTVIMO2", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": [], "macro": true}, {"n": "Kinh tế học", "k": "kinh te hoc", "c": "KTH", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["economics"]}, {"n": "Kinh tế học vi mô", "k": "kinh te hoc vi mo", "c": "KTHVM", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["microeconomics"]}, {"n": "Kinh tế học vĩ mô", "k": "kinh te hoc vi mo", "c": "KTHVIMO", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": [], "macro": true}, {"n": "Lịch sử các học thuyết kinh tế", "k": "lich su cac hoc thuyet kinh te", "c": "LSCHTKT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["lschtkt"]}, {"n": "Kinh tế lượng 1", "k": "kinh te luong 1", "c": "KTL1", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế lượng 2", "k": "kinh te luong 2", "c": "KTL2", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế ngoại thương", "k": "kinh te ngoai thuong", "c": "KTNT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế môi trường", "k": "kinh te moi truong", "c": "KTMT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế y tế", "k": "kinh te y te", "c": "KTYT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh tế thương mại", "k": "kinh te thuong mai", "c": "KTTM", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kinh doanh số", "k": "kinh doanh so", "c": "KDS", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["digital business"]}, {"n": "Quản trị học đại cương", "k": "quan tri hoc dai cuong", "c": "QTHDC", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị kinh doanh quốc tế", "k": "quan tri kinh doanh quoc te", "c": "QTKDQT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị bán lẻ", "k": "quan tri ban le", "c": "QTBL", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị dịch vụ", "k": "quan tri dich vu", "c": "QTDV", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản trị xuất nhập khẩu", "k": "quan tri xuat nhap khau", "c": "QTXNK", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Logistics quốc tế", "k": "logistics quoc te", "c": "LOGQT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Vận tải đa phương thức", "k": "van tai da phuong thuc", "c": "VTDPT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Marketing chiến lược", "k": "marketing chien luoc", "c": "MKTCL", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Marketing truyền thông", "k": "marketing truyen thong", "c": "MKTTT", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Marketing thương hiệu", "k": "marketing thuong hieu", "c": "MKTTH", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Phân tích kinh doanh", "k": "phan tich kinh doanh", "c": "PTKD", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": ["business analytics"]}, {"n": "Business Analytics", "k": "business analytics", "c": "BA", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kỹ năng giao tiếp kinh doanh", "k": "ky nang giao tiep kinh doanh", "c": "KNGTKD", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quan hệ lao động", "k": "quan he lao dong", "c": "QHLD", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản lý công", "k": "quan ly cong", "c": "QLC", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Quản lý nhà nước", "k": "quan ly nha nuoc", "c": "QLNN", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Hành chính công", "k": "hanh chinh cong", "c": "HCC", "d": "QUAN_TRI", "cat": "Kinh Tế - Quản Trị - Marketing", "a": []}, {"n": "Kế toán tài chính 4", "k": "ke toan tai chinh 4", "c": "KTTC4", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kế toán doanh nghiệp", "k": "ke toan doanh nghiep", "c": "KTDN", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kế toán thương mại dịch vụ", "k": "ke toan thuong mai dich vu", "c": "KTTMDV", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kế toán ngân sách nhà nước", "k": "ke toan ngan sach nha nuoc", "c": "KTNSNN", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kế toán tập đoàn", "k": "ke toan tap doan", "c": "KTTD", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kiểm toán báo cáo tài chính", "k": "kiem toan bao cao tai chinh", "c": "KTBCTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Kiểm toán hoạt động", "k": "kiem toan hoat dong", "c": "KTHD", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Quản trị tài chính doanh nghiệp", "k": "quan tri tai chinh doanh nghiep", "c": "QTTCDN", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["qttcdn"]}, {"n": "Tài chính tiền tệ quốc tế", "k": "tai chinh tien te quoc te", "c": "TCTTQT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Nghiệp vụ ngân hàng", "k": "nghiep vu ngan hang", "c": "NVNH", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Ngân hàng đầu tư", "k": "ngan hang dau tu", "c": "NHDT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Thị trường tài chính", "k": "thi truong tai chinh", "c": "TTTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["tttc"]}, {"n": "Tài chính bất động sản", "k": "tai chinh bat dong san", "c": "TCBDS", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Định giá bất động sản", "k": "dinh gia bat dong san", "c": "DGBDS", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Quản trị rủi ro tài chính", "k": "quan tri rui ro tai chinh", "c": "QTRRTC", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Bảo hiểm xã hội", "k": "bao hiem xa hoi", "c": "BHXH", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": ["bhxh"]}, {"n": "Bảo hiểm nhân thọ", "k": "bao hiem nhan tho", "c": "BHNT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Bảo hiểm phi nhân thọ", "k": "bao hiem phi nhan tho", "c": "BHPNT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Thanh toán điện tử", "k": "thanh toan dien tu", "c": "TTDT", "d": "TAI_CHINH", "cat": "Tài Chính - Ngân Hàng - Kế Toán", "a": []}, {"n": "Luật Kinh doanh", "k": "luat kinh doanh", "c": "LKD", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["phap luat kinh doanh"]}, {"n": "Pháp luật kinh doanh", "k": "phap luat kinh doanh", "c": "PLKD", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["plkd"]}, {"n": "Luật Kinh doanh quốc tế", "k": "luat kinh doanh quoc te", "c": "LKDQT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Thương mại 1", "k": "luat thuong mai 1", "c": "LTM1", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Thương mại 2", "k": "luat thuong mai 2", "c": "LTM2", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Thương mại điện tử", "k": "luat thuong mai dien tu", "c": "LTMDT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["phap luat thuong mai dien tu"]}, {"n": "Pháp luật thương mại điện tử", "k": "phap luat thuong mai dien tu", "c": "PLTMDT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Hình sự 1", "k": "luat hinh su 1", "c": "LHS1", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Hình sự 2", "k": "luat hinh su 2", "c": "LHS2", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Tố tụng", "k": "luat to tung", "c": "LTT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Tài chính ngân hàng", "k": "luat tai chinh ngan hang", "c": "LTCNH", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Luật Hôn nhân gia đình", "k": "luat hon nhan gia dinh", "c": "LHNGD", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["lhngd"]}, {"n": "Pháp luật lao động", "k": "phap luat lao dong", "c": "PLLD", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Pháp luật môi trường", "k": "phap luat moi truong", "c": "PLMT", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": []}, {"n": "Lý luận Nhà nước và Pháp luật", "k": "ly luan nha nuoc va phap luat", "c": "LLNNPL", "d": "LUAT", "cat": "Luật & Pháp Lý", "a": ["llnnpl"]}, {"n": "Cấu trúc dữ liệu", "k": "cau truc du lieu", "c": "CTDL", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["ctdl", "dsa"]}, {"n": "Kỹ thuật lập trình C/C++", "k": "ky thuat lap trinh c cplusplus", "c": "KTLTCPP", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Lập trình hướng đối tượng Java", "k": "lap trinh huong doi tuong java", "c": "OOPJAVA", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Lập trình hướng đối tượng C++", "k": "lap trinh huong doi tuong cplusplus", "c": "OOPCPP", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Lập trình hướng đối tượng C#", "k": "lap trinh huong doi tuong csharp", "c": "OOPCS", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Kiến trúc và tổ chức máy tính", "k": "kien truc va to chuc may tinh", "c": "KTTCMT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Hệ quản trị CSDL", "k": "he quan tri csdl", "c": "HQTCSDL", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["dbms"]}, {"n": "Lập trình ứng dụng Web", "k": "lap trinh ung dung web", "c": "LTUDW", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Lập trình ứng dụng di động", "k": "lap trinh ung dung di dong", "c": "LTUDDD", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Mạng máy tính và truyền thông", "k": "mang may tinh va truyen thong", "c": "MMTTT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Phân tích thiết kế hướng đối tượng", "k": "phan tich thiet ke huong doi tuong", "c": "PTTKHDT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["ooad"]}, {"n": "Nhập môn trí tuệ nhân tạo", "k": "nhap mon tri tue nhan tao", "c": "NMTTNT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Nhập môn công nghệ thông tin", "k": "nhap mon cong nghe thong tin", "c": "NMCNTT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Khoa học máy tính", "k": "khoa hoc may tinh", "c": "KHMT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["computer science"]}, {"n": "Kỹ thuật phần mềm", "k": "ky thuat phan mem", "c": "KTPM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["software engineering"]}, {"n": "Phát triển phần mềm", "k": "phat trien phan mem", "c": "PTPM", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Học máy ứng dụng", "k": "hoc may ung dung", "c": "HMUD", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "An toàn bảo mật hệ thống", "k": "an toan bao mat he thong", "c": "ATBMHT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": []}, {"n": "Hệ thống thông tin", "k": "he thong thong tin", "c": "HTTT", "d": "CONG_NGHE", "cat": "Công Nghệ Thông Tin & KHMT", "a": ["httt"]}, {"n": "Nhập môn kỹ thuật", "k": "nhap mon ky thuat", "c": "NMKT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Cơ sở lý thuyết mạch", "k": "co so ly thuyet mach", "c": "CSLTM", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kỹ thuật số", "k": "ky thuat so", "c": "KTS", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kỹ thuật đo lường", "k": "ky thuat do luong", "c": "KTDL", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kỹ thuật nhiệt", "k": "ky thuat nhiet", "c": "KTN", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kỹ thuật thủy khí", "k": "ky thuat thuy khi", "c": "KTTK", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Cơ học ứng dụng", "k": "co hoc ung dung", "c": "CHUD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Cơ học vật rắn", "k": "co hoc vat ran", "c": "CHVR", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kết cấu công trình", "k": "ket cau cong trinh", "c": "KCCT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Nền móng", "k": "nen mong", "c": "NM", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kinh tế đầu tư xây dựng", "k": "kinh te dau tu xay dung", "c": "KTDTXD", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Cấp thoát nước", "k": "cap thoat nuoc", "c": "CTN", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Kỹ thuật môi trường", "k": "ky thuat moi truong", "c": "KTMT", "d": "KY_THUAT", "cat": "Kỹ Thuật - Cơ Khí - Xây Dựng", "a": []}, {"n": "Tiếng Anh 1", "k": "tieng anh 1", "c": "TA1", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Anh 2", "k": "tieng anh 2", "c": "TA2", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Anh 3", "k": "tieng anh 3", "c": "TA3", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Anh 4", "k": "tieng anh 4", "c": "TA4", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Anh giao tiếp", "k": "tieng anh giao tiep", "c": "TAGT", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Anh học thuật", "k": "tieng anh hoc thuat", "c": "TAHT", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["academic english"]}, {"n": "Tiếng Trung 1", "k": "tieng trung 1", "c": "TT1", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Trung 2", "k": "tieng trung 2", "c": "TT2", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Trung 3", "k": "tieng trung 3", "c": "TT3", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Nhật 1", "k": "tieng nhat 1", "c": "TN1", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Nhật 2", "k": "tieng nhat 2", "c": "TN2", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Hàn 1", "k": "tieng han 1", "c": "TH1", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Tiếng Hàn 2", "k": "tieng han 2", "c": "TH2", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Biên phiên dịch tiếng Anh", "k": "bien phien dich tieng anh", "c": "BPDTA", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Biên phiên dịch tiếng Trung", "k": "bien phien dich tieng trung", "c": "BPDTT", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": []}, {"n": "Viết học thuật", "k": "viet hoc thuat", "c": "VHT", "d": "NGOAI_NGU", "cat": "Ngoại Ngữ", "a": ["academic writing"]}, {"n": "Tâm lý học giao tiếp", "k": "tam ly hoc giao tiep", "c": "TLHGT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Tâm lý học giáo dục", "k": "tam ly hoc giao duc", "c": "TLHGD", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Báo chí học", "k": "bao chi hoc", "c": "BCH", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Truyền thông đại chúng", "k": "truyen thong dai chung", "c": "TTDC", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Truyền thông doanh nghiệp", "k": "truyen thong doanh nghiep", "c": "TTDN", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Truyền thông số", "k": "truyen thong so", "c": "TTS", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Quản trị truyền thông", "k": "quan tri truyen thong", "c": "QTTT", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Mỹ thuật cơ bản", "k": "my thuat co ban", "c": "MTCB", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Nguyên lý thiết kế đồ họa", "k": "nguyen ly thiet ke do hoa", "c": "NLTKDH", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Nhiếp ảnh", "k": "nhiep anh", "c": "NA", "d": "XA_HOI", "cat": "Xã Hội - Tâm Lý - Truyền Thông", "a": []}, {"n": "Quản trị du lịch", "k": "quan tri du lich", "c": "QTDL", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Quản trị nhà hàng", "k": "quan tri nha hang", "c": "QTNH", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Quản trị lữ hành", "k": "quan tri lu hanh", "c": "QTLH", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Hướng dẫn du lịch", "k": "huong dan du lich", "c": "HDDL", "d": "DU_LICH", "cat": "Du Lịch - Khách Sạn", "a": []}, {"n": "Dược học cổ truyền", "k": "duoc hoc co truyen", "c": "DHCT", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Bệnh học nội khoa", "k": "benh hoc noi khoa", "c": "BHNK", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Bệnh học ngoại khoa", "k": "benh hoc ngoai khoa", "c": "BHNGK", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Dịch tễ học đại cương", "k": "dich te hoc dai cuong", "c": "DTHDC", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Dinh dưỡng học", "k": "dinh duong hoc", "c": "DDH", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Giải phẫu sinh lý", "k": "giai phau sinh ly", "c": "GPSL", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Tâm lý y học", "k": "tam ly y hoc", "c": "TLYH", "d": "Y_DUOC", "cat": "Y - Dược", "a": []}, {"n": "Phương pháp dạy học Vật lý", "k": "phuong phap day hoc vat ly", "c": "PPDHVL", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Phương pháp dạy học Hóa học", "k": "phuong phap day hoc hoa hoc", "c": "PPDHHH", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Phương pháp dạy học Sinh học", "k": "phuong phap day hoc sinh hoc", "c": "PPDHSH", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Phương pháp dạy học Lịch sử", "k": "phuong phap day hoc lich su", "c": "PPDHLS", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Phương pháp dạy học Địa lý", "k": "phuong phap day hoc dia ly", "c": "PPDHDL", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Phương pháp dạy học Tin học", "k": "phuong phap day hoc tin hoc", "c": "PPDHTH", "d": "SU_PHAM", "cat": "Sư Phạm & Giáo Dục", "a": []}, {"n": "Quản lý tài nguyên và môi trường", "k": "quan ly tai nguyen va moi truong", "c": "QLTNMT", "d": "NONG_LAM", "cat": "Nông Lâm - Thực Phẩm - Môi Trường", "a": []}];

const SUBJECT_REFERENCE_BY_NORM = (() => {
  const map = new Map();
  const macroMap = new Map();
  const aliasMap = new Map();
  for (const item of SUBJECT_REFERENCE_CATALOG) {
    if (item.macro) {
      macroMap.set(item.k, item);
    } else if (!map.has(item.k)) {
      map.set(item.k, item);
    }
    const compact = item.k.replace(/\s+/g, "");
    if (!item.macro && !aliasMap.has(compact)) aliasMap.set(compact, item);
    if (item.c) {
      const cl = item.c.toLowerCase();
      if (!aliasMap.has(cl)) aliasMap.set(cl, item);
    }
    if (Array.isArray(item.a)) {
      for (const al of item.a) {
        const aln = normalizeViSearchStr(al);
        if (!aln) continue;
        if (!aliasMap.has(aln)) aliasMap.set(aln, item);
        const alc = aln.replace(/\s+/g, "");
        if (!aliasMap.has(alc)) aliasMap.set(alc, item);
      }
    }
  }
  return { map, macroMap, aliasMap };
})();

function stripOutlineSearchPrefix(rawQuery) {
  return String(rawQuery || "")
    .replace(/^(?:(?:b[ộo]\s+)?(?:[đd][ềe]\s+c[ươuo]ng|t[àa]i\s+li[ệe]u|c[âa]u\s+h[ỏo]i|[ôo]n\s+t[ậa]p|[ôo]n\s+thi)\s+)+/i, "")
    .replace(/^(?:m[ôo]n|h[ọo]c\s+ph[ầa]n)\s+/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function lookupVerifiedAcademicSubject(rawQuery) {
  const raw = stripOutlineSearchPrefix(rawQuery);
  if (!raw || raw.length < 2 || raw.length > 95) return null;
  const qNorm = normalizeViSearchStr(raw);
  if (!qNorm) return null;
  const qCore = qNorm
    .replace(/^(?:(?:bo\s+)?(?:de\s+cuong|tai\s+lieu|cau\s+hoi|on\s+tap|on\s+thi)\s+)+/, "")
    .replace(/^(?:mon|hoc\s+phan)\s+/, "")
    .trim();
  if (!qCore) return null;

  const wantsMacro = /(?:^|\s)v[ĩỹ]\s*m[ôo](?:\s|$)/i.test(raw);
  const lookupExact = (key) => {
    if (wantsMacro && SUBJECT_REFERENCE_BY_NORM.macroMap.has(key)) {
      return SUBJECT_REFERENCE_BY_NORM.macroMap.get(key);
    }
    return SUBJECT_REFERENCE_BY_NORM.map.get(key) || SUBJECT_REFERENCE_BY_NORM.macroMap.get(key) || null;
  };

  // 1. Exact normalized match (tone-aware for Vĩ mô vs Vi mô)
  const direct = lookupExact(qCore);
  if (direct) return direct;

  // Strip trailing Roman/Arabic part number (e.g. "kinh te vi mo 1", "giai tich ii", "toan cao cap a2")
  const mPart = qCore.match(/^(.+?)\s+([12345]|i{1,3}|iv|[abc][123]|phan\s+[123]|dai\s+cuong|nang\s+cao|ung\s+dung|can\s+ban|co\s+ban)$/);
  if (mPart) {
    const baseItem = lookupExact(mPart[1].trim());
    if (baseItem) {
      const baseTokensLen = mPart[1].trim().split(/\s+/).length;
      const suffixRaw = raw.split(/\s+/).slice(baseTokensLen).join(" ").trim();
      const suffixPretty = suffixRaw
        ? (suffixRaw.length <= 3 ? suffixRaw.toUpperCase() : (suffixRaw.charAt(0).toUpperCase() + suffixRaw.slice(1)))
        : "";
      const suffixCode = suffixRaw.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 3);
      return {
        ...baseItem,
        n: baseItem.n + (suffixPretty ? (" " + suffixPretty) : ""),
        c: (baseItem.c || "DC") + (suffixCode && !String(baseItem.c || "").endsWith(suffixCode) ? suffixCode : ""),
        k: qCore
      };
    }
  }

  // 2. Exact compact / acronym / registered alias match (e.g. "lshtt", "qtccu", "sbvl", "pldc")
  const qCompact = qCore.replace(/\s+/g, "");
  if (qCompact.length >= 2 && SUBJECT_REFERENCE_BY_NORM.aliasMap.has(qCompact)) {
    return SUBJECT_REFERENCE_BY_NORM.aliasMap.get(qCompact);
  }
  if (SUBJECT_REFERENCE_BY_NORM.aliasMap.has(qCore)) {
    return SUBJECT_REFERENCE_BY_NORM.aliasMap.get(qCore);
  }
  return null;
}

function lookupVerifiedAcademicSubjectMatches(rawQuery, maxResults = 6) {
  const raw = stripOutlineSearchPrefix(rawQuery);
  if (!raw || raw.length < 2 || raw.length > 95) return [];
  const qNorm = normalizeViSearchStr(raw);
  const qCore = qNorm
    .replace(/^(?:(?:bo\s+)?(?:de\s+cuong|tai\s+lieu|cau\s+hoi|on\s+tap|on\s+thi)\s+)+/, "")
    .replace(/^(?:mon|hoc\s+phan)\s+/, "")
    .trim();
  if (!qCore || qCore.length < 2) return [];

  const wantsMacro = /(?:^|\s)v[ĩỹ]\s*m[ôo](?:\s|$)/i.test(raw);
  const wantsMicroAccented = /(?:^|\s)vi\s*mô(?:\s|$)/i.test(raw);
  const qWords = qCore.split(/\s+/).filter(Boolean);
  const scored = [];
  for (const item of SUBJECT_REFERENCE_CATALOG) {
    if (wantsMacro && !item.macro && item.k.includes("vi mo")) continue;
    if (wantsMicroAccented && item.macro) continue;
    let sc = 0;
    if (item.k === qCore) sc = 100;
    else if (item.k.startsWith(qCore + " ")) sc = 88;
    else if (item.k.startsWith(qCore)) sc = 82;
    else if (qWords.length >= 2 && qWords.every(w => item.k.includes(w))) sc = 72;
    else if (Array.isArray(item.a) && item.a.some(a => a === qCore || a.startsWith(qCore))) sc = 76;
    if (sc > 0) scored.push({ item, score: sc });
  }
  scored.sort((a, b) => (b.score - a.score) || (a.item.k.length - b.item.k.length));
  return scored.slice(0, maxResults).map(x => x.item);
}

function getDocDiscipline(doc) {
  if (!doc) return "XA_HOI";
  if (doc.discipline) {
    const dUp = String(doc.discipline).toUpperCase();
    return dUp;
  }
  const cleanTitle = normalizeViSearchStr(String(doc.baseName || doc.rawName || "").replace(/^(?:bo\s+)?de\s+cuong\s+/i, ""));
  if (cleanTitle && SUBJECT_REFERENCE_BY_NORM.map.has(cleanTitle)) {
    return SUBJECT_REFERENCE_BY_NORM.map.get(cleanTitle).d;
  }
  const text = normalizeViSearchStr((doc.baseName || "") + " " + (doc.rawName || "") + " " + (doc.category || ""));
  if (
    (/\bgiai phau\b|\bsinh ly benh\b|\bduoc ly\b|\bbao che\b|\bhoa duoc\b|\bdieu duong\b|\by hoc\b|\bsuc khoe cong dong\b|\by te\b|\bnoi khoa\b|\bngoai khoa\b|\bsan phu khoa\b|\bnhi khoa\b|\bdich te\b/.test(text)) &&
    !text.includes("mam non") && !text.includes("tre em") && !text.includes("thu y")
  ) return "Y_DUOC";
  if (text.includes("su pham") || text.includes("giao duc hoc") || text.includes("mam non") || text.includes("tieu hoc") || text.includes("tre khuyet tat") || text.includes("tham van hoc duong") || text.includes("ly luan day hoc") || text.includes("phuong phap day hoc")) return "SU_PHAM";
  if (text.includes("du lich") || text.includes("khach san") || text.includes("nha hang") || text.includes("lu hanh") || text.includes("buong phong") || text.includes("le tan") || text.includes("di tich lich su van hoa")) return "DU_LICH";
  if (text.includes("trong trot") || text.includes("chan nuoi") || text.includes("thu y") || text.includes("lam sinh") || text.includes("thuy san") || text.includes("cong nghe thuc pham") || text.includes("tho nhuong") || text.includes("quan ly dat dai") || text.includes("danh gia tac dong moi truong")) return "NONG_LAM";
  if (
    text.includes("triet hoc") || text.includes("kinh te chinh tri") || text.includes("chu nghia xa hoi") ||
    text.includes("tu tuong ho chi minh") || text.includes("tu tuong hcm") || text.includes("lich su dang") ||
    text.includes("phap luat dai cuong") || text.includes("toan cao cap") || text.includes("vat ly dai cuong") ||
    text.includes("hoa hoc dai cuong") || text.includes("sinh hoc dai cuong") ||
    text.includes("giai tich") || text.includes("dai so tuyen tinh") || text.includes("xac suat thong ke") ||
    text.includes("logic hoc") || text.includes("quoc phong") || text.includes("ky nang mem") || text.includes("ky nang song") ||
    text.includes("tieng anh co so") || text.includes("tieng viet thuc hanh") || text.includes("nghien cuu khoa hoc") ||
    text.includes("co so van hoa viet nam") || text.includes("moi truong va con nguoi")
  ) return "DAI_CUONG";
  if (
    text.includes("suc ben vat lieu") || text.includes("co hoc ket cau") || text.includes("co hoc dat") ||
    text.includes("thuy luc") || text.includes("nhiet dong luc") || text.includes("chi tiet may") ||
    text.includes("nguyen ly may") || text.includes("che tao may") || text.includes("dong co dot trong") ||
    text.includes("ky thuat o to") || text.includes("mach dien") || text.includes("may dien") ||
    text.includes("he thong dien") || text.includes("cung cap dien") || text.includes("vi dieu khien") ||
    text.includes("dieu khien tu dong") || text.includes("vat lieu xay dung") || text.includes("be tong cot thep") ||
    text.includes("trac dia") || text.includes("nen va mong") || text.includes("kinh te xay dung") ||
    text.includes("thiet ke kien truc") || text.includes("quy hoach do thi") || /\bautocad\b|\bplc\b|\bbim\b/.test(text)
  ) return "KY_THUAT";
  if (
    text.includes("luat") || text.includes("phap ly") || text.includes("to tung") || text.includes("nha nuoc va phap luat") ||
    text.includes("lich su nha nuoc") || text.includes("toi pham hoc") || text.includes("cong chung") ||
    text.includes("so huu tri tue") || text.includes("ky thuat soan thao van ban") || text.includes("an toan ve sinh lao dong")
  ) return "LUAT";
  if (
    text.includes("lap trinh") || text.includes("cau truc du lieu") || text.includes("co so du lieu") || /\bsql\b/.test(text) ||
    text.includes("mang may tinh") || text.includes("kien truc may tinh") || text.includes("he dieu hanh") ||
    text.includes("cong nghe phan mem") || text.includes("he thong thong tin") || text.includes("tri tue nhan tao") ||
    text.includes("hoc may") || text.includes("hoc sau") || text.includes("an toan thong tin") || text.includes("an ninh mang") ||
    text.includes("toan roi rac") || text.includes("tin hoc") || text.includes("cong nghe so") ||
    text.includes("thiet ke web") || text.includes("seo website") || text.includes("do hoa") || text.includes("xu ly tin hieu") ||
    text.includes("an toan bao mat") || /\bky nang so\b|\bpython\b|\bjava\b/.test(text)
  ) return "CONG_NGHE";
  if (
    text.includes("ke toan") || text.includes("kiem toan") || text.includes("tai chinh") || text.includes("ngan hang") ||
    text.includes("bao hiem") || text.includes("chung khoan") || text.includes("tin dung") || text.includes("thanh toan quoc te") ||
    text.includes("tham dinh gia") || text.includes("dinh gia") || text.includes("thue") || text.includes("fintech") || text.includes("fin749")
  ) return "TAI_CHINH";
  if (
    text.includes("kinh te") || text.includes("quan tri") || text.includes("marketing") || text.includes("ban hang") ||
    text.includes("xuc tien ban") || text.includes("chuoi cung ung") || text.includes("van tai") || text.includes("logistic") ||
    text.includes("ngoai thuong") || text.includes("xuat nhap khau") || text.includes("hai quan") ||
    text.includes("thuong mai") || text.includes("kinh doanh") || text.includes("dau tu") ||
    text.includes("thong ke") || text.includes("phan tich hoat dong") || text.includes("quan ly thay doi") ||
    text.includes("hanh vi to chuc") || text.includes("hanh vi nguoi tieu dung") || text.includes("nguon nhan luc")
  ) return "QUAN_TRI";
  if (text.includes("ngon ngu") || text.includes("ngu am") || text.includes("ngu nghia") || text.includes("cu phap") || text.includes("tieng anh") || text.includes("tieng trung") || text.includes("tieng nhat") || text.includes("tieng han") || text.includes("tieng phap") || text.includes("tieng duc") || text.includes("tu vung hoc") || text.includes("bien dich") || text.includes("phien dich") || text.includes("dich thuat")) return "NGOAI_NGU";
  return "XA_HOI";
}

function getUniAllowedDisciplines(uniId, uniName) {
  const id = (uniId || "").toLowerCase();
  const name = normalizeViSearchStr(uniName || "");
  const set = new Set(["DAI_CUONG"]);

  // 1A. Truong Chuyen CNTT / Vien Thong (IT-specialized)
  if (["uit", "vku", "ictu"].includes(id)) {
    set.add("CONG_NGHE");
    return set;
  }
  if (["ptit", "fpt"].includes(id)) {
    set.add("CONG_NGHE");
    set.add("QUAN_TRI");
    set.add("TAI_CHINH");
    set.add("XA_HOI");
    if (id === "fpt") { set.add("NGOAI_NGU"); set.add("DU_LICH"); }
    return set;
  }
  // 1B. Truong Bach Khoa / Ky Thuat / Xay Dung / Giao Thong / Mo / Thuy Loi / Hang Hai
  if (["bkhn", "uet", "dut", "hcmut", "haui", "iuh", "utt", "humg", "huce", "tlu", "hau", "uah", "ute", "ute_dn", "ute_vl", "utehy", "eaut", "pvu", "utc", "utc2", "vmu", "vpu_vt"].includes(id)) {
    set.add("CONG_NGHE");
    set.add("KY_THUAT");
    if (["bkhn", "haui", "iuh", "utt", "utc", "eaut", "huce", "tlu", "humg"].includes(id)) set.add("QUAN_TRI");
    if (["bkhn", "haui", "iuh"].includes(id)) { set.add("NGOAI_NGU"); set.add("TAI_CHINH"); }
    return set;
  }
  if (["hcmus", "hus"].includes(id)) {
    set.add("CONG_NGHE");
    set.add("KY_THUAT");
    set.add("NONG_LAM");
    return set;
  }
  // 2. Truong Y Duoc
  if (["hmu", "ump", "ump_vnu", "hpumu", "hump", "hup", "ctump", "pntu", "tbump", "tnump", "vohun"].includes(id) || name.includes("y duoc") || name.includes("y khoa") || name.includes("y ha noi") || name.includes("duoc ha noi")) {
    set.add("Y_DUOC");
    return set;
  }
  // 3. Truong Luat
  if (["hlu", "hul", "slaw", "uhl", "ul", "vnu_ul"].includes(id)) {
    set.add("LUAT");
    set.add("NGOAI_NGU");
    return set;
  }
  // 4. Truong Ngoai Ngu
  if (["ulis", "hufl", "ufl"].includes(id)) {
    set.add("NGOAI_NGU");
    set.add("SU_PHAM");
    return set;
  }
  if (id === "hanu") {
    ["NGOAI_NGU", "SU_PHAM", "CONG_NGHE", "QUAN_TRI", "TAI_CHINH", "DU_LICH"].forEach(d => set.add(d));
    return set;
  }
  if (id === "huflit") {
    ["NGOAI_NGU", "CONG_NGHE", "QUAN_TRI", "DU_LICH", "LUAT"].forEach(d => set.add(d));
    return set;
  }
  // 5. Truong Su Pham & TDTT
  if (["hnue", "hnue2", "hcmue", "ued", "dhsphue", "tnue", "niem", "tdtt", "tdtt_dn", "tdtt_hcm"].includes(id)) {
    set.add("SU_PHAM");
    set.add("XA_HOI");
    set.add("NGOAI_NGU");
    return set;
  }
  // 6. Truong KHXH&NV / Van Hoa / Bao Chi / Nghe Thuat (TUYET DOI KHONG CO QUAN_TRI / TAI_CHINH / KY_THUAT!)
  if (["ussh", "ussh_hcm", "huc", "hcmuc"].includes(id)) {
    set.add("XA_HOI");
    set.add("NGOAI_NGU");
    set.add("DU_LICH");
    set.add("SU_PHAM");
    return set;
  }
  if (id === "ajc") {
    set.add("XA_HOI");
    set.add("NGOAI_NGU");
    return set;
  }
  if (["vnam", "hcmcons", "hcmufa", "hua", "skda", "skda_hcm", "sis_vnu"].includes(id)) {
    set.add("XA_HOI");
    return set;
  }
  if (id === "dav") {
    ["XA_HOI", "NGOAI_NGU", "LUAT", "QUAN_TRI"].forEach(d => set.add(d));
    return set;
  }
  // 7. Truong Kinh Te - Tai Chinh - Ngan Hang - Thuong Mai
  if (["hvtc", "ueb", "hce", "apd", "ba", "hub", "tcnh_hn", "fbu"].includes(id)) {
    ["TAI_CHINH", "QUAN_TRI", "LUAT", "CONG_NGHE"].forEach(d => set.add(d));
    return set;
  }
  if (["neu", "ueh", "ftu", "tmu", "ufm", "uel", "due", "uef", "kinhbac", "is_vnu", "iu"].includes(id)) {
    ["TAI_CHINH", "QUAN_TRI", "LUAT"].forEach(d => set.add(d));
    if (["neu", "ftu", "tmu", "uel", "uef", "is_vnu", "iu"].includes(id)) set.add("NGOAI_NGU");
    if (["neu", "tmu", "ufm", "ueh", "due", "uef"].includes(id)) set.add("DU_LICH");
    if (["neu", "ueh", "ftu", "tmu", "uel", "due", "iu", "ufm"].includes(id)) set.add("CONG_NGHE");
    if (["neu", "ueh", "tmu", "uel"].includes(id)) set.add("XA_HOI");
    return set;
  }
  if (["uneti", "huit"].includes(id)) {
    ["CONG_NGHE", "KY_THUAT", "QUAN_TRI", "TAI_CHINH", "NONG_LAM"].forEach(d => set.add(d));
    return set;
  }
  if (["ulsa", "ulsa2", "dhcd"].includes(id)) {
    ["LUAT", "QUAN_TRI", "TAI_CHINH", "XA_HOI", "CONG_NGHE", "NGOAI_NGU"].forEach(d => set.add(d));
    return set;
  }
  // 8. Truong Nong - Lam - Tai Nguyen - Moi Truong - Thuy San
  if (["hunre", "hcmunre", "vnua", "huaf", "nlu", "hcmuaf", "tuaf", "vnuf", "ntu"].includes(id)) {
    ["NONG_LAM", "CONG_NGHE", "KY_THUAT", "QUAN_TRI"].forEach(d => set.add(d));
    if (id === "vnua") set.add("TAI_CHINH");
    return set;
  }
  // 9. Truong Da Nganh Tong Hop
  ["CONG_NGHE", "KY_THUAT", "NGOAI_NGU", "LUAT", "TAI_CHINH", "QUAN_TRI", "DU_LICH", "XA_HOI", "NONG_LAM"].forEach(d => set.add(d));
  if (["dhhp", "ctu", "tnu", "vinhuni", "qnu", "dlu", "hongduc", "agu", "tvu", "tdmu", "sgu", "dthu", "hvu", "pdu", "pyu", "utb", "dnpu", "ukh"].includes(id)) {
    set.add("SU_PHAM");
  }
  if (["ctu", "tnu", "vinhuni", "duytan", "phenikaa", "dnu", "ntt", "ncu", "hiu", "yersin", "vlu", "hutech"].includes(id)) {
    set.add("Y_DUOC");
  }
  return set;
}
const UNIVERSITIES = [
{
id: "neu",
code: "NEU",
name: "ĐH Kinh Tế Quốc Dân",
fullName: "Trường Đại học Kinh Tế Quốc Dân (NEU)",
aliases: ["KTQD"],
color: "#D32F2F",
faculties: STANDARD_FACULTIES
},
{
id: "bkhn",
code: "BKHN",
name: "ĐH Bách Khoa Hà Nội",
fullName: "Đại học Bách Khoa Hà Nội (HUST)",
aliases: ["HUST","BK"],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "ftu",
code: "FTU",
name: "ĐH Ngoại Thương",
fullName: "Trường Đại học Ngoại Thương (FTU)",
aliases: ["Ngoại Thương"],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "tmu",
code: "TMU",
name: "ĐH Thương Mại",
fullName: "Trường Đại học Thương Mại (TMU)",
aliases: ["Thương Mại","VCU"],
color: "#E65100",
faculties: STANDARD_FACULTIES
},
{
id: "hvtc",
code: "AOF",
name: "Học Viện Tài Chính",
fullName: "Học Viện Tài Chính (AOF)",
aliases: ["HVTC","HTC","Academy of Finance"],
color: "#1B5E20",
faculties: STANDARD_FACULTIES
},
{
id: "ueh",
code: "UEH",
name: "ĐH Kinh Tế TP.HCM",
fullName: "Đại học Kinh Tế TP. Hồ Chí Minh (UEH)",
aliases: ["Kinh Tế TPHCM"],
color: "#0277BD",
faculties: STANDARD_FACULTIES
},
{
id: "ba",
code: "BAV",
name: "Học Viện Ngân Hàng",
fullName: "Học Viện Ngân Hàng (BAV)",
aliases: ["HVNH","Ngân Hàng","BA","BAV"],
color: "#B71C1C",
faculties: STANDARD_FACULTIES
},
{
id: "dav",
code: "DAV",
name: "Học Viện Ngoại Giao",
fullName: "Học Viện Ngoại Giao (DAV)",
aliases: ["HVNG","Ngoại Giao"],
color: "#4A148C",
faculties: STANDARD_FACULTIES
},
{
id: "uet",
code: "UET",
name: "ĐH Công Nghệ - ĐHQGHN",
fullName: "Trường Đại học Công Nghệ - ĐHQGHN",
aliases: ["Công Nghệ ĐHQGHN"],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "ueb",
code: "UEB",
name: "ĐH Kinh Tế - ĐHQGHN",
fullName: "Trường Đại học Kinh Tế - ĐHQGHN",
aliases: ["Kinh Tế ĐHQGHN"],
color: "#880E4F",
faculties: STANDARD_FACULTIES
},
{
id: "ulis",
code: "ULIS",
name: "ĐH Ngoại Ngữ - ĐHQGHN",
fullName: "Trường Đại học Ngoại Ngữ - ĐHQGHN",
aliases: ["Ngoại Ngữ ĐHQGHN"],
color: "#00695C",
faculties: STANDARD_FACULTIES
},
{
id: "ussh",
code: "USSH",
name: "ĐH KHXH&NV - ĐHQGHN",
fullName: "Trường Đại học Khoa Học Xã Hội & Nhân Văn - ĐHQGHN",
aliases: ["Nhân Văn","KHXHNV"],
color: "#880E4F",
faculties: STANDARD_FACULTIES
},
{
id: "ptit",
code: "PTIT",
name: "HV Công Nghệ Bưu Chính Viễn Thông",
fullName: "Học Viện Công Nghệ Bưu Chính Viễn Thông (PTIT)",
aliases: ["Bưu Chính","BCVT"],
color: "#E53935",
faculties: STANDARD_FACULTIES
},
{
id: "hlu",
code: "HLU",
name: "ĐH Luật Hà Nội",
fullName: "Trường Đại học Luật Hà Nội (HLU)",
aliases: ["Luật Hà Nội"],
color: "#6A1B9A",
faculties: STANDARD_FACULTIES
},
{
id: "hutech",
code: "HUTECH",
name: "ĐH Công Nghệ TP.HCM (HUTECH)",
fullName: "Trường Đại học Công Nghệ TP.HCM (HUTECH)",
aliases: [],
color: "#D32F2F",
faculties: STANDARD_FACULTIES
},
{
id: "vanlang",
code: "VLU",
name: "ĐH Văn Lang",
fullName: "Trường Đại học Văn Lang (VLU)",
aliases: ["Văn Lang"],
color: "#C2185B",
faculties: STANDARD_FACULTIES
},
{
id: "hoasen",
code: "HSU",
name: "ĐH Hoa Sen",
fullName: "Trường Đại học Hoa Sen (HSU)",
aliases: ["Hoa Sen"],
color: "#0277BD",
faculties: STANDARD_FACULTIES
},
{
id: "dhhp",
code: "DHHP",
name: "ĐH Hải Phòng",
fullName: "Trường Đại học Hải Phòng (DHHP)",
aliases: ["HPU","ĐH Hải Phòng"],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "duytan",
code: "DTU",
name: "ĐH Duy Tân",
fullName: "Trường Đại học Duy Tân Đà Nẵng (DTU)",
aliases: ["Duy Tân"],
color: "#C62828",
faculties: STANDARD_FACULTIES
},
{
id: "thanglong",
code: "TLU",
name: "ĐH Thăng Long",
fullName: "Trường Đại học Thăng Long (TLU)",
aliases: ["TLU_HN","Thăng Long"],
color: "#C2185B",
faculties: STANDARD_FACULTIES
},
{
id: "agu",
code: "AGU",
name: "ĐH An Giang",
fullName: "Trường Đại học An Giang - ĐHQG TP.HCM",
aliases: [],
color: "#2E7D32",
faculties: STANDARD_FACULTIES
},
{
id: "apd",
code: "APD",
name: "Học Viện Chính Sách & Phát Triển",
fullName: "Học Viện Chính Sách và Phát Triển (APD)",
aliases: [],
color: "#283593",
faculties: STANDARD_FACULTIES
},
{
id: "dlu",
code: "DLU",
name: "ĐH Đà Lạt",
fullName: "Trường Đại học Đà Lạt (DLU)",
aliases: [],
color: "#388E3C",
faculties: STANDARD_FACULTIES
},
{
id: "dnpu",
code: "DNPU",
name: "ĐH Đồng Nai",
fullName: "Trường Đại học Đồng Nai (DNPU)",
aliases: ["DNPU","DNU_DN","Đồng Nai"],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "due",
code: "DUE",
name: "ĐH Kinh Tế - ĐH Đà Nẵng",
fullName: "Trường Đại học Kinh Tế - Đại học Đà Nẵng (DUE)",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "eaut",
code: "EAUT",
name: "ĐH Công Nghệ Đông Á",
fullName: "Trường Đại học Công Nghệ Đông Á (EAUT)",
aliases: [],
color: "#1A237E",
faculties: STANDARD_FACULTIES
},
{
id: "hce",
code: "HCE",
name: "ĐH Kinh Tế Huế",
fullName: "Trường Đại học Kinh Tế - Đại học Huế (HCE)",
aliases: [],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "hcmuc",
code: "HCMUC",
name: "ĐH Văn Hóa TP.HCM",
fullName: "Trường Đại học Văn Hóa TP. Hồ Chí Minh (HCMUC)",
aliases: [],
color: "#E65100",
faculties: STANDARD_FACULTIES
},
{
id: "hcmue",
code: "HCMUE",
name: "ĐH Sư Phạm TP.HCM",
fullName: "Trường Đại học Sư Phạm TP.HCM (HCMUE)",
aliases: [],
color: "#4A148C",
faculties: STANDARD_FACULTIES
},
{
id: "hongduc",
code: "HDU",
name: "ĐH Hồng Đức",
fullName: "Trường Đại học Hồng Đức - Thanh Hóa (HDU)",
aliases: ["Hồng Đức"],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "hou",
code: "HOU",
name: "ĐH Mở Hà Nội",
fullName: "Trường Đại học Mở Hà Nội (HOU)",
aliases: ["Mở Hà Nội"],
color: "#E65100",
faculties: STANDARD_FACULTIES
},
{
id: "huflit",
code: "HUFLIT",
name: "ĐH Ngoại Ngữ - Tin Học TP.HCM",
fullName: "Trường Đại học Ngoại Ngữ - Tin Học TP.HCM (HUFLIT)",
aliases: [],
color: "#00897B",
faculties: STANDARD_FACULTIES
},
{
id: "humg",
code: "HUMG",
name: "ĐH Mỏ - Địa Chất",
fullName: "Trường Đại học Mỏ - Địa Chất (HUMG)",
aliases: ["Mỏ Địa Chất"],
color: "#455A64",
faculties: STANDARD_FACULTIES
},
{
id: "hunre",
code: "HUNRE",
name: "ĐH Tài Nguyên & Môi Trường HN",
fullName: "Trường Đại học Tài Nguyên và Môi Trường Hà Nội",
aliases: [],
color: "#00897B",
faculties: STANDARD_FACULTIES
},
{
id: "iuh",
code: "IUH",
name: "ĐH Công Nghiệp TP.HCM",
fullName: "Trường Đại học Công Nghiệp TP. Hồ Chí Minh (IUH)",
aliases: [],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "kinhbac",
code: "KBU",
name: "ĐH Kinh Bắc",
fullName: "Trường Đại học Kinh Bắc (KBU)",
aliases: [],
color: "#37474F",
faculties: STANDARD_FACULTIES
},
{
id: "mku",
code: "MKU",
name: "ĐH Cửu Long",
fullName: "Trường Đại học Cửu Long (MKU)",
aliases: [],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "ncu",
code: "DNC",
name: "ĐH Nam Cần Thơ",
fullName: "Trường Đại học Nam Cần Thơ (DNC)",
aliases: [],
color: "#C62828",
faculties: STANDARD_FACULTIES
},
{
id: "niem",
code: "NIEM",
name: "Học Viện Quản Lý Giáo Dục",
fullName: "Học Viện Quản Lý Giáo Dục (NIEM)",
aliases: [],
color: "#00695C",
faculties: STANDARD_FACULTIES
},
{
id: "ntt",
code: "NTTU",
name: "ĐH Nguyễn Tất Thành",
fullName: "Trường Đại học Nguyễn Tất Thành (NTTU)",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "ntu",
code: "NTU",
name: "ĐH Nha Trang",
fullName: "Trường Đại học Nha Trang (NTU)",
aliases: ["Nha Trang"],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "ou",
code: "OU",
name: "ĐH Mở TP.HCM",
fullName: "Trường Đại học Mở TP. Hồ Chí Minh (OU)",
aliases: ["Mở TPHCM"],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "pdu",
code: "PDU",
name: "ĐH Phạm Văn Đồng",
fullName: "Trường Đại học Phạm Văn Đồng - Quảng Ngãi",
aliases: [],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "phenikaa",
code: "PKA",
name: "ĐH Phenikaa",
fullName: "Trường Đại học Phenikaa (PKA)",
aliases: ["PHENIKAA"],
color: "#FF6F00",
faculties: STANDARD_FACULTIES
},
{
id: "qnu",
code: "QNU",
name: "ĐH Quy Nhơn",
fullName: "Trường Đại học Quy Nhơn (QNU)",
aliases: [],
color: "#00897B",
faculties: STANDARD_FACULTIES
},
{
id: "sgu",
code: "SGU",
name: "ĐH Sài Gòn",
fullName: "Trường Đại học Sài Gòn (SGU)",
aliases: [],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "siu",
code: "SIU",
name: "ĐH Quốc Tế Sài Gòn",
fullName: "Trường Đại học Quốc Tế Sài Gòn (SIU)",
aliases: [],
color: "#7B1FA2",
faculties: STANDARD_FACULTIES
},
{
id: "tcnh_hn",
code: "FBU",
name: "ĐH Tài Chính - Ngân Hàng HN",
fullName: "Trường Đại học Tài Chính - Ngân Hàng Hà Nội (FBU)",
aliases: ["TUF","TCNH","FBU"],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "tdmu",
code: "TDMU",
name: "ĐH Thủ Dầu Một",
fullName: "Trường Đại học Thủ Dầu Một - Bình Dương",
aliases: [],
color: "#388E3C",
faculties: STANDARD_FACULTIES
},
{
id: "tdu",
code: "TDU",
name: "ĐH Tây Đô",
fullName: "Trường Đại học Tây Đô (TDU)",
aliases: ["TDU_CT","Tây Đô"],
color: "#E65100",
faculties: STANDARD_FACULTIES
},
{
id: "thanhdong",
code: "TDU",
name: "ĐH Thành Đông",
fullName: "Trường Đại học Thành Đông (TDU)",
aliases: [],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "tlu",
code: "TLU",
name: "ĐH Thủy Lợi",
fullName: "Trường Đại học Thủy Lợi (TLU)",
aliases: [],
color: "#0277BD",
faculties: STANDARD_FACULTIES
},
{
id: "tnu",
code: "TNU",
name: "Đại Học Thái Nguyên",
fullName: "Đại Học Thái Nguyên (TNU)",
aliases: [],
color: "#2E7D32",
faculties: STANDARD_FACULTIES
},
{
id: "tvu",
code: "TVU",
name: "ĐH Trà Vinh",
fullName: "Trường Đại học Trà Vinh (TVU)",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "ued",
code: "UED",
name: "ĐH Sư Phạm - ĐH Đà Nẵng",
fullName: "Trường Đại học Sư Phạm - Đại học Đà Nẵng (UED)",
aliases: [],
color: "#00695C",
faculties: STANDARD_FACULTIES
},
{
id: "uel",
code: "UEL",
name: "ĐH Kinh Tế - Luật TP.HCM",
fullName: "Trường Đại học Kinh Tế - Luật - ĐHQG TP.HCM",
aliases: [],
color: "#1B5E20",
faculties: STANDARD_FACULTIES
},
{
id: "ufm",
code: "UFM",
name: "ĐH Tài Chính - Marketing",
fullName: "Trường Đại học Tài Chính - Marketing (UFM)",
aliases: [],
color: "#F57F17",
faculties: STANDARD_FACULTIES
},
{
id: "ukh",
code: "UKH",
name: "ĐH Khánh Hòa",
fullName: "Trường Đại học Khánh Hòa (UKH)",
aliases: [],
color: "#1976D2",
faculties: STANDARD_FACULTIES
},
{
id: "ulsa",
code: "ULSA",
name: "ĐH Lao Động - Xã Hội",
fullName: "Trường Đại học Lao Động - Xã Hội (ULSA)",
aliases: [],
color: "#D32F2F",
faculties: STANDARD_FACULTIES
},
{
id: "ulsa2",
code: "ULSA",
name: "ĐH Lao Động - Xã Hội CS2",
fullName: "Đại Học Lao Động Xã Hội Cơ Sở 2 TPHCM",
aliases: ["ULSA2","ULSA CS2"],
color: "#D32F2F",
faculties: STANDARD_FACULTIES
},
{
id: "utt",
code: "UTT",
name: "ĐH Công Nghệ GTVT",
fullName: "Trường Đại học Công Nghệ Giao Thông Vận Tải (UTT)",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "vhu",
code: "VHU",
name: "ĐH Văn Hiến",
fullName: "Trường Đại học Văn Hiến (VHU)",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "vinhuni",
code: "VINHUNI",
name: "Đại Học Vinh",
fullName: "Trường Đại học Vinh (Vinh University)",
aliases: ["ĐH Vinh"],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "vnua",
code: "VNUA",
name: "Học Viện Nông Nghiệp VN",
fullName: "Học Viện Nông Nghiệp Việt Nam (VNUA)",
aliases: ["HVNN","Nông Nghiệp"],
color: "#2E7D32",
faculties: STANDARD_FACULTIES
},
{
id: "ajc",
code: "AJC",
name: "Học Viện Báo Chí & Tuyên Truyền",
fullName: "Học Viện Báo Chí & Tuyên Truyền (AJC)",
aliases: ["HVBCTT","Báo Chí"],
color: "#C62828",
faculties: STANDARD_FACULTIES
},
{
id: "bdu",
code: "BDU",
name: "ĐH Bình Dương",
fullName: "Trường Đại học Bình Dương",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "betu",
code: "BETU",
name: "ĐH Kinh Tế Kỹ Thuật Bình Dương",
fullName: "Trường Đại học Kinh Tế - Kỹ Thuật Bình Dương",
aliases: [],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "blu",
code: "BLU",
name: "ĐH Bạc Liêu",
fullName: "Trường Đại học Bạc Liêu",
aliases: [],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "bvu",
code: "BVU",
name: "ĐH Bà Rịa - Vũng Tàu",
fullName: "Trường Đại học Bà Rịa - Vũng Tàu",
aliases: [],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "ctu",
code: "CTU",
name: "ĐH Cần Thơ",
fullName: "Trường Đại học Cần Thơ (CTU)",
aliases: [],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "ctump",
code: "CTUMP",
name: "ĐH Y Dược Cần Thơ",
fullName: "Trường Đại học Y Dược Cần Thơ",
aliases: [],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "dhcd",
code: "TUU",
name: "ĐH Công Đoàn",
fullName: "Trường Đại học Công Đoàn (TUU / DHCD)",
aliases: ["DHCD","Công Đoàn"],
color: "#C62828",
faculties: STANDARD_FACULTIES
},
{
id: "dhsphue",
code: "DHS",
name: "ĐH Sư Phạm Huế",
fullName: "Trường Đại học Sư Phạm - Đại học Huế (DHS)",
aliases: ["DHSPHUE","Sư Phạm Huế"],
color: "#6A1B9A",
faculties: STANDARD_FACULTIES
},
{
id: "dnu",
code: "DNU",
name: "ĐH Đại Nam",
fullName: "Trường Đại học Đại Nam (Hà Nội)",
aliases: ["Đại Nam"],
color: "#E65100",
faculties: STANDARD_FACULTIES
},
{
id: "dpu",
code: "DPU",
name: "ĐH Dân Lập Phương Đông",
fullName: "Trường Đại học Phương Đông (Hà Nội)",
aliases: ["Phương Đông"],
color: "#0277BD",
faculties: STANDARD_FACULTIES
},
{
id: "dthu",
code: "DTHU",
name: "ĐH Đồng Tháp",
fullName: "Trường Đại học Đồng Tháp",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "dut",
code: "DUT",
name: "ĐH Bách Khoa - ĐH Đà Nẵng",
fullName: "Trường Đại học Bách Khoa - Đại học Đà Nẵng",
aliases: [],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "gdu",
code: "GDU",
name: "ĐH Gia Định",
fullName: "Trường Đại học Gia Định (GDU)",
aliases: [],
color: "#F57C00",
faculties: STANDARD_FACULTIES
},
{
id: "hau",
code: "HAU",
name: "ĐH Kiến Trúc Hà Nội",
fullName: "Trường Đại học Kiến Trúc Hà Nội (HAU)",
aliases: [],
color: "#AD1457",
faculties: STANDARD_FACULTIES
},
{
id: "haui",
code: "HAUI",
name: "ĐH Công Nghiệp Hà Nội",
fullName: "Trường Đại học Công Nghiệp Hà Nội (HaUI)",
aliases: [],
color: "#C62828",
faculties: STANDARD_FACULTIES
},
{
id: "hcmcons",
code: "HCMCONS",
name: "Nhạc Viện TP. Hồ Chí Minh",
fullName: "Nhạc Viện TP. Hồ Chí Minh",
aliases: [],
color: "#1A237E",
faculties: STANDARD_FACULTIES
},
{
id: "hcmufa",
code: "HCMUFA",
name: "ĐH Mỹ Thuật TP.HCM",
fullName: "Trường Đại học Mỹ Thuật TP. Hồ Chí Minh",
aliases: [],
color: "#6A1B9A",
faculties: STANDARD_FACULTIES
},
{
id: "hcmunre",
code: "HCMUNRE",
name: "ĐH Tài Nguyên & Môi Trường TP.HCM",
fullName: "Trường Đại học Tài Nguyên và Môi Trường TP.HCM",
aliases: [],
color: "#00897B",
faculties: STANDARD_FACULTIES
},
{
id: "hcmus",
code: "HCMUS",
name: "ĐH Khoa Học Tự Nhiên TP.HCM",
fullName: "Trường Đại học Khoa Học Tự Nhiên - ĐHQG TP.HCM",
aliases: [],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "hcmut",
code: "HCMUT",
name: "ĐH Bách Khoa TP.HCM",
fullName: "Trường Đại học Bách Khoa - ĐHQG TP.HCM",
aliases: [],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "hiu",
code: "HIU",
name: "ĐH Quốc Tế Hồng Bàng",
fullName: "Trường Đại học Quốc Tế Hồng Bàng (HIU)",
aliases: [],
color: "#C62828",
faculties: STANDARD_FACULTIES
},
{
id: "hmu",
code: "HMU",
name: "ĐH Y Hà Nội",
fullName: "Trường Đại học Y Hà Nội (HMU)",
aliases: ["Y Hà Nội"],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "hnue",
code: "HNUE",
name: "ĐH Sư Phạm Hà Nội",
fullName: "Trường Đại học Sư Phạm Hà Nội (HNUE)",
aliases: ["Sư Phạm HN"],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "hnue2",
code: "SPH2",
name: "ĐH Sư Phạm Hà Nội 2",
fullName: "Trường Đại học Sư Phạm Hà Nội 2 (SPH2)",
aliases: ["HNUE2","HPU2","Sư Phạm 2"],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "hpumu",
code: "HPMU",
name: "ĐH Y Dược Hải Phòng",
fullName: "Trường Đại học Y Dược Hải Phòng (HPMU)",
aliases: ["HPUMU","Y Hải Phòng"],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "hua",
code: "HUA",
name: "ĐH Mỹ Thuật Việt Nam",
fullName: "Trường Đại học Mỹ Thuật Việt Nam",
aliases: [],
color: "#455A64",
faculties: STANDARD_FACULTIES
},
{
id: "huaf",
code: "HUAF",
name: "ĐH Nông Lâm - ĐH Huế",
fullName: "Trường Đại học Nông Lâm - Đại học Huế",
aliases: [],
color: "#2E7D32",
faculties: STANDARD_FACULTIES
},
{
id: "hub",
code: "HUB",
name: "ĐH Ngân Hàng TP.HCM",
fullName: "Trường Đại học Ngân Hàng TP. Hồ Chí Minh (HUB)",
aliases: ["Ngân Hàng TPHCM"],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "huc",
code: "HUC",
name: "ĐH Văn Hóa Hà Nội",
fullName: "Trường Đại học Văn Hóa Hà Nội (HUC)",
aliases: [],
color: "#E65100",
faculties: STANDARD_FACULTIES
},
{
id: "huce",
code: "HUCE",
name: "ĐH Xây Dựng Hà Nội",
fullName: "Trường Đại học Xây Dựng Hà Nội (HUCE)",
aliases: ["NUCE","Xây Dựng"],
color: "#00695C",
faculties: STANDARD_FACULTIES
},
{
id: "hufl",
code: "HUFL",
name: "ĐH Ngoại Ngữ - ĐH Huế",
fullName: "Trường Đại học Ngoại Ngữ - Đại học Huế",
aliases: [],
color: "#00695C",
faculties: STANDARD_FACULTIES
},
{
id: "huit",
code: "HUIT",
name: "ĐH Công Thương TP.HCM",
fullName: "Trường Đại học Công Thương TP. Hồ Chí Minh (HUIT)",
aliases: [],
color: "#E65100",
faculties: STANDARD_FACULTIES
},
{
id: "hul",
code: "HUL",
name: "ĐH Luật - ĐH Huế",
fullName: "Trường Đại học Luật - Đại học Huế",
aliases: [],
color: "#6A1B9A",
faculties: STANDARD_FACULTIES
},
{
id: "hump",
code: "HUMP",
name: "ĐH Y Dược - ĐH Huế",
fullName: "Trường Đại học Y Dược - Đại học Huế",
aliases: [],
color: "#00695C",
faculties: STANDARD_FACULTIES
},
{
id: "hup",
code: "HUP",
name: "ĐH Dược Hà Nội",
fullName: "Trường Đại học Dược Hà Nội (HUP)",
aliases: ["Dược Hà Nội"],
color: "#00695C",
faculties: STANDARD_FACULTIES
},
{
id: "hus",
code: "HUS",
name: "ĐH Khoa Học Tự Nhiên - ĐHQGHN",
fullName: "Trường Đại học Khoa Học Tự Nhiên - ĐHQGHN",
aliases: ["Tự Nhiên ĐHQGHN"],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "husc",
code: "HUSC",
name: "ĐH Khoa Học - ĐH Huế",
fullName: "Trường Đại học Khoa Học - Đại học Huế",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "hvu",
code: "HVU",
name: "ĐH Hùng Vương",
fullName: "Trường Đại học Hùng Vương - Phú Thọ",
aliases: [],
color: "#00695C",
faculties: STANDARD_FACULTIES
},
{
id: "ictu",
code: "ICTU",
name: "ĐH Công Nghệ Thông Tin - ĐHTN",
fullName: "Trường Đại học Công Nghệ Thông Tin & Truyền Thông - ĐHTN",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "is_vnu",
code: "VNU-IS",
name: "Trường Quốc Tế - ĐHQGHN",
fullName: "Trường Quốc Tế - Đại học Quốc Gia Hà Nội (VNU-IS)",
aliases: ["IS_VNU","Quốc Tế ĐHQGHN"],
color: "#0277BD",
faculties: STANDARD_FACULTIES
},
{
id: "iu",
code: "IU",
name: "ĐH Quốc Tế - ĐHQG TP.HCM",
fullName: "Trường Đại học Quốc Tế - ĐHQG TP.HCM",
aliases: [],
color: "#00695C",
faculties: STANDARD_FACULTIES
},
{
id: "lhu",
code: "LHU",
name: "ĐH Lạc Hồng",
fullName: "Trường Đại học Lạc Hồng (LHU)",
aliases: [],
color: "#D32F2F",
faculties: STANDARD_FACULTIES
},
{
id: "nlu",
code: "NLU",
name: "ĐH Nông Lâm TP.HCM",
fullName: "Trường Đại học Nông Lâm TP. Hồ Chí Minh",
aliases: [],
color: "#2E7D32",
faculties: STANDARD_FACULTIES
},
{
id: "pnt_pt",
code: "UPT",
name: "ĐH Phan Thiết",
fullName: "Trường Đại học Phan Thiết",
aliases: [],
color: "#0097A7",
faculties: STANDARD_FACULTIES
},
{
id: "pntu",
code: "PNTU",
name: "ĐH Y Khoa Phạm Ngọc Thạch",
fullName: "Trường Đại học Y Khoa Phạm Ngọc Thạch",
aliases: [],
color: "#00897B",
faculties: STANDARD_FACULTIES
},
{
id: "pvu",
code: "PVU",
name: "ĐH Dầu Khí Việt Nam",
fullName: "Trường Đại học Dầu Khí Việt Nam (PVU)",
aliases: [],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "pyu",
code: "PYU",
name: "ĐH Phú Yên",
fullName: "Trường Đại học Phú Yên",
aliases: [],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "qnu_qt",
code: "QTU",
name: "ĐH Quang Trung",
fullName: "Trường Đại học Quang Trung - Quy Nhơn",
aliases: [],
color: "#00695C",
faculties: STANDARD_FACULTIES
},
{
id: "sis_vnu",
code: "VNU-SIS",
name: "Trường Khoa Học Liên Ngành - ĐHQGHN",
fullName: "Trường Khoa Học Liên Ngành & Nghệ Thuật - ĐHQGHN (VNU-SIS)",
aliases: ["SIS_VNU"],
color: "#F57F17",
faculties: STANDARD_FACULTIES
},
{
id: "skda",
code: "SKDA",
name: "ĐH Sân Khấu - Điện Ảnh Hà Nội",
fullName: "Trường Đại học Sân Khấu - Điện Ảnh Hà Nội",
aliases: [],
color: "#B71C1C",
faculties: STANDARD_FACULTIES
},
{
id: "skda_hcm",
code: "SKDA_HCM",
name: "ĐH Sân Khấu - Điện Ảnh TP.HCM",
fullName: "Trường Đại học Sân Khấu - Điện Ảnh TP. Hồ Chí Minh",
aliases: [],
color: "#B71C1C",
faculties: STANDARD_FACULTIES
},
{
id: "slaw",
code: "VNU-UL",
name: "Trường Luật - ĐHQGHN",
fullName: "Trường Đại học Luật - Đại học Quốc Gia Hà Nội (VNU-UL)",
aliases: ["SLAW","Luật ĐHQGHN"],
color: "#6A1B9A",
faculties: STANDARD_FACULTIES
},
{
id: "tbd",
code: "TBD",
name: "ĐH Thái Bình Dương",
fullName: "Trường Đại học Thái Bình Dương - Nha Trang",
aliases: [],
color: "#0097A7",
faculties: STANDARD_FACULTIES
},
{
id: "tbump",
code: "TBMU",
name: "ĐH Y Dược Thái Bình",
fullName: "Trường Đại học Y Dược Thái Bình (TBMU)",
aliases: ["TBUMP","Y Thái Bình"],
color: "#1B5E20",
faculties: STANDARD_FACULTIES
},
{
id: "tdtt",
code: "UPES1",
name: "ĐH Thể Dục Thể Thao Bắc Ninh",
fullName: "Trường Đại học Thể Dục Thể Thao Bắc Ninh (UPES1)",
aliases: ["TDTT"],
color: "#2E7D32",
faculties: STANDARD_FACULTIES
},
{
id: "tdtt_dn",
code: "UPES3",
name: "ĐH Thể Dục Thể Thao Đà Nẵng",
fullName: "Trường Đại học Thể Dục Thể Thao Đà Nẵng (UPES3)",
aliases: ["TDTT_DN"],
color: "#E65100",
faculties: STANDARD_FACULTIES
},
{
id: "tdtt_hcm",
code: "UPES2",
name: "ĐH Thể Dục Thể Thao TP.HCM",
fullName: "Trường Đại học Thể Dục Thể Thao TP. Hồ Chí Minh (UPES2)",
aliases: ["TDTT_HCM"],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "tgu",
code: "TGU",
name: "ĐH Tiền Giang",
fullName: "Trường Đại học Tiền Giang (TGU)",
aliases: [],
color: "#0097A7",
faculties: STANDARD_FACULTIES
},
{
id: "tnue",
code: "TNUE",
name: "ĐH Sư Phạm - ĐH Thái Nguyên",
fullName: "Trường Đại học Sư Phạm - Đại học Thái Nguyên",
aliases: [],
color: "#1B5E20",
faculties: STANDARD_FACULTIES
},
{
id: "tnump",
code: "TUMP",
name: "ĐH Y Dược - ĐH Thái Nguyên",
fullName: "Trường Đại học Y Dược - Đại học Thái Nguyên (TUMP)",
aliases: ["TNUMP"],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "ttn",
code: "TTN",
name: "ĐH Tây Nguyên",
fullName: "Trường Đại học Tây Nguyên - Đắk Lắk",
aliases: [],
color: "#1B5E20",
faculties: STANDARD_FACULTIES
},
{
id: "ttu",
code: "TTU",
name: "ĐH Tân Tạo",
fullName: "Trường Đại học Tân Tạo - Long An",
aliases: [],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "tuaf",
code: "TUAF",
name: "ĐH Nông Lâm - ĐH Thái Nguyên",
fullName: "Trường Đại học Nông Lâm - Đại học Thái Nguyên",
aliases: [],
color: "#1B5E20",
faculties: STANDARD_FACULTIES
},
{
id: "uah",
code: "UAH",
name: "ĐH Kiến Trúc TP.HCM",
fullName: "Trường Đại học Kiến Trúc TP. Hồ Chí Minh (UAH)",
aliases: [],
color: "#D32F2F",
faculties: STANDARD_FACULTIES
},
{
id: "uef",
code: "UEF",
name: "ĐH Kinh Tế - Tài Chính TP.HCM",
fullName: "Trường Đại học Kinh Tế - Tài Chính TP.HCM (UEF)",
aliases: [],
color: "#D32F2F",
faculties: STANDARD_FACULTIES
},
{
id: "ufl",
code: "UFL",
name: "ĐH Ngoại Ngữ - ĐH Đà Nẵng",
fullName: "Trường Đại học Ngoại Ngữ - Đại học Đà Nẵng",
aliases: [],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "uhl",
code: "UL",
name: "ĐH Luật TP.HCM",
fullName: "Trường Đại học Luật TP. Hồ Chí Minh (UL / ULS)",
aliases: ["UHL","ULS","Luật TPHCM"],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "uit",
code: "UIT",
name: "ĐH Công Nghệ Thông Tin TP.HCM",
fullName: "Trường Đại học Công Nghệ Thông Tin - ĐHQG TP.HCM",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "ump",
code: "UMP",
name: "ĐH Y Dược TP.HCM",
fullName: "Đại học Y Dược TP. Hồ Chí Minh (UMP)",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "ump_vnu",
code: "VNU-UMP",
name: "ĐH Y Dược - ĐHQGHN",
fullName: "Trường Đại học Y Dược - ĐHQGHN (VNU-UMP)",
aliases: ["UMP_VNU","Y Dược ĐHQGHN"],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "uneti",
code: "UNETI",
name: "ĐH Kinh Tế - Kỹ Thuật Công Nghiệp",
fullName: "Trường Đại học Kinh Tế - Kỹ Thuật Công Nghiệp",
aliases: [],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "ussh_hcm",
code: "USSH",
name: "ĐH KHXH&NV TP.HCM",
fullName: "Trường Đại học Khoa Học Xã Hội & Nhân Văn - ĐHQG TP.HCM",
aliases: ["USSH_HCM","Nhân Văn TPHCM"],
color: "#880E4F",
faculties: STANDARD_FACULTIES
},
{
id: "utb",
code: "UTB",
name: "ĐH Tây Bắc",
fullName: "Trường Đại học Tây Bắc - Sơn La",
aliases: [],
color: "#2E7D32",
faculties: STANDARD_FACULTIES
},
{
id: "utc",
code: "UTC",
name: "ĐH Giao Thông Vận Tải",
fullName: "Trường Đại học Giao Thông Vận Tải (UTC)",
aliases: ["GTVT"],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "utc2",
code: "UTC",
name: "ĐH Giao Thông Vận Tải Phân Hiệu TP.HCM",
fullName: "Phân hiệu Trường Đại học Giao Thông Vận Tải tại TP.HCM",
aliases: ["UTC2","UTC CS2"],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "ute",
code: "HCMUTE",
name: "ĐH Sư Phạm Kỹ Thuật TP.HCM",
fullName: "Trường Đại học Sư Phạm Kỹ Thuật TP.HCM (HCMUTE)",
aliases: ["SPKT","UTE"],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "ute_dn",
code: "UTE",
name: "ĐH Sư Phạm Kỹ Thuật - ĐH Đà Nẵng",
fullName: "Trường Đại học Sư Phạm Kỹ Thuật - ĐH Đà Nẵng",
aliases: ["UTE_DN","SPKT Đà Nẵng"],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "ute_vl",
code: "VLUTE",
name: "ĐH Sư Phạm Kỹ Thuật Vĩnh Long",
fullName: "Trường Đại học Sư Phạm Kỹ Thuật Vĩnh Long (VLUTE)",
aliases: ["UTE_VL","SPKT Vĩnh Long"],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "utehy",
code: "UTEHY",
name: "ĐH Sư Phạm Kỹ Thuật Hưng Yên",
fullName: "Trường Đại học Sư Phạm Kỹ Thuật Hưng Yên",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "vju",
code: "VJU",
name: "ĐH Việt Nhật - ĐHQGHN",
fullName: "Trường Đại học Việt Nhật - ĐHQGHN",
aliases: [],
color: "#C62828",
faculties: STANDARD_FACULTIES
},
{
id: "vku",
code: "VKU",
name: "ĐH CNTT & TT Việt - Hàn (ĐHĐN)",
fullName: "Trường Đại học Công Nghệ Thông Tin và Truyền Thông Việt - Hàn",
aliases: [],
color: "#1565C0",
faculties: STANDARD_FACULTIES
},
{
id: "vmu",
code: "VMU",
name: "ĐH Hàng Hải Việt Nam",
fullName: "Trường Đại học Hàng Hải Việt Nam (VMU)",
aliases: ["Hàng Hải"],
color: "#0D47A1",
faculties: STANDARD_FACULTIES
},
{
id: "vnam",
code: "VNAM",
name: "Học Viện Âm Nhạc Quốc Gia VN",
fullName: "Học Viện Âm Nhạc Quốc Gia Việt Nam",
aliases: [],
color: "#C62828",
faculties: STANDARD_FACULTIES
},
{
id: "vnuf",
code: "VNUF",
name: "ĐH Lâm Nghiệp",
fullName: "Trường Đại học Lâm Nghiệp Việt Nam",
aliases: [],
color: "#1B5E20",
faculties: STANDARD_FACULTIES
},
{
id: "vnukg",
code: "VNUKG",
name: "ĐH Kiên Giang",
fullName: "Trường Đại học Kiên Giang",
aliases: [],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "vohun",
code: "HUPH",
name: "ĐH Y Tế Công Cộng",
fullName: "Trường Đại học Y Tế Công Cộng (HUPH)",
aliases: ["VOHUN","Y Tế Công Cộng"],
color: "#0288D1",
faculties: STANDARD_FACULTIES
},
{
id: "vpu_vt",
code: "VXU",
name: "ĐH Công Nghệ Vạn Xuân",
fullName: "Trường Đại học Công Nghệ Vạn Xuân (VXU)",
aliases: ["VPU_VT","VPU","Vạn Xuân"],
color: "#00838F",
faculties: STANDARD_FACULTIES
},
{
id: "yersin",
code: "YERSIN",
name: "ĐH Yersin Đà Lạt",
fullName: "Trường Đại học Yersin Đà Lạt",
aliases: [],
color: "#2E7D32",
faculties: STANDARD_FACULTIES
}
];
const REAL_DOCUMENTS_DATABASE = [{"id": "REAL-DOC-047", "code": "ATBMTMDT", "baseName": "Đề Cương An Toàn Bảo Mật Thương Mại Điện Tử", "rawName": "Đề Cương An Toàn Bảo Mật Thương Mại Điện Tử.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.7, "reviewsCount": 105, "downloads": "3.3k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["atbmtmdt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1NwVyXGtsNHgD_JTPSaFl-sRlK9sHItxA", "isReal": true, "university": "bkhn", "driveType": "file"}, {"id": "REAL-DOC-057", "code": "BTMVT", "baseName": "Đề Cương bài tập môn Vận tải", "rawName": "Đề Cương bài tập môn Vận tải", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 34, "rating": 4.9, "reviewsCount": 92, "downloads": "1.8k+", "price": 50000, "originalPrice": 120000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["btmvt", "vt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1gHoNIOBCUpf6P3tD4PRVdBgptK9ppy7F4Zcy2Tp1MDo", "isReal": true, "university": "thanglong", "driveType": "file"}, {"id": "REAL-DOC-003", "code": "BHTG", "baseName": "Đề Cương Bảo Hiểm Tiền Gửi", "rawName": "Đề Cương Bảo Hiểm Tiền Gửi", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.6, "reviewsCount": 76, "downloads": "1.4k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["bhtg"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1FqstJRdW-g5gPGo_xgukgVc9CuX78jWFLuqTZ2_8xqU", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-023", "code": "BTHT", "baseName": "Đề Cương Bảo Trì Hệ Thống", "rawName": "Đề Cương Bảo Trì Hệ Thống.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 5.0, "reviewsCount": 104, "downloads": "3.4k+", "price": 50000, "originalPrice": 95000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["btht"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1cvveq59EP6vHy-98KqlWdRrBGZGMgTJ3", "isReal": true, "university": "vanlang", "driveType": "file"}, {"id": "REAL-DOC-124", "code": "CTTTVGPGDHNTKTDVTL", "baseName": "Đề Cương Chi Tiết - Thực Trạng và Giải Pháp Giáo Dục Hòa Nhập Trẻ Khuyết Tật (Điệp Viên Tài Liệu)", "rawName": "Đề Cương Chi Tiết - Thực Trạng và Giải Pháp Giáo Dục Hòa Nhập Trẻ Khuyết Tật (Điệp Viên Tài Liệu)", "category": "Luật & Xã Hội", "discipline": "SU_PHAM", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.6, "reviewsCount": 158, "downloads": "2.3k+", "price": 50000, "originalPrice": 140000, "badge": "Chuẩn Đề Thi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["ctttvgpgdhntktdvtl", "ttvgpgdhntktdvtl"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1sS0EHCiT7Sp6tF0QX56432eHP0iWZE4kbyIPIk_suW0", "isReal": true, "university": "hnue", "driveType": "file"}, {"id": "REAL-DOC-137", "code": "CLNNL", "baseName": "Đề Cương Chiến Lược Nguồn Nhân Lực", "rawName": "Đề Cương Chiến Lược Nguồn Nhân Lực.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.8, "reviewsCount": 100, "downloads": "2.3k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["clnnl"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1vxbGSGCNk8C17HCAXGz-FlGgIjCS8Xce", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-038", "code": "CTH", "baseName": "Đề Cương Chính Trị Học", "rawName": "Đề Cương Chính Trị Học", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 136, "downloads": "2.4k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["cth", "ct"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1bysFMCLrH_LIW1cInuEw-nlNjjj_lgivP1GG2KsQQ_Q", "isReal": true, "university": "hongduc", "driveType": "file"}, {"id": "REAL-DOC-009", "code": "CNXH", "baseName": "Đề Cương Chủ Nghĩa Xã Hội", "rawName": "Đề Cương Chủ Nghĩa Xã Hội", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 5.0, "reviewsCount": 173, "downloads": "2.0k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["cnxh", "cnxhkh", "chu nghia xa hoi khoa hoc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1OARZPJsgHadFojlmw8e-RuQoXHLI-1Pj", "isReal": true, "university": "ussh", "driveType": "file"}, {"id": "REAL-DOC-019", "code": "CNS", "baseName": "Đề Cương Công Nghệ Số", "rawName": "Đề Cương Công Nghệ Số", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 46, "rating": 4.9, "reviewsCount": 139, "downloads": "3.0k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["cns"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1sxp6GMor8S5I0eqHp7kLHeKlzjfVIhtSufSSLlUD3O4", "isReal": true, "university": "duytan", "driveType": "file"}, {"id": "REAL-DOC-080", "code": "CSVHVN", "baseName": "Đề Cương Cơ Sở Văn Hóa Việt Nam", "rawName": "Đề Cương Cơ Sở Văn Hóa Việt Nam", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 5.0, "reviewsCount": 104, "downloads": "1.6k+", "price": 50000, "originalPrice": 95000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["csvhvn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1wCtxaAvNw0pPLWTFcsYnRptGlUOQ80YFgW4JuQ5uJPQ", "isReal": true, "university": "ussh", "driveType": "file"}, {"id": "REAL-DOC-142", "code": "CSVH", "baseName": "Đề Cương Cơ Sở Văn Hóa", "rawName": "Đề Cương Cơ Sở Văn Hóa.docx", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.6, "reviewsCount": 53, "downloads": "2.8k+", "price": 50000, "originalPrice": 100000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["csvh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Ccrwlb_0J8pn9roSwRrF1_WrLhb0Hl3J", "isReal": true, "university": "ueb", "driveType": "file"}, {"id": "REAL-DOC-012", "code": "DTLSVHVDTVN", "baseName": "Đề Cương Di Tích Lịch Sử Văn Hóa Và Danh Thắng Việt Nam", "rawName": "Đề Cương Di Tích Lịch Sử Văn Hóa Và Danh Thắng Việt Nam", "category": "Marketing & Quản Trị", "discipline": "DU_LICH", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["dtlsvhvdtvn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1tX_ZNyWLV5K-JWHO_UfNWhLAUMarY2rn", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-017", "code": "DLNN", "baseName": "Đề Cương Dẫn Luận Ngôn Ngữ", "rawName": "Đề Cương Dẫn Luận Ngôn Ngữ", "category": "Luật & Xã Hội", "discipline": "NGOAI_NGU", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.6, "reviewsCount": 161, "downloads": "2.8k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["dlnn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "124GOB_Fp_FKnhwerGKvgLsR-EICXhdExV4nAgN0WhLI", "isReal": true, "university": "vanlang", "driveType": "file"}, {"id": "REAL-DOC-075", "code": "GNTNT", "baseName": "Đề Cương Giao Nhận Trong Ngoại Thương", "rawName": "Đề Cương Giao Nhận Trong Ngoại Thương", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 24, "rating": 4.7, "reviewsCount": 123, "downloads": "3.6k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["gntnt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Xa8pFaq13APJnlbkLJEKEUTr-T6ccyXGLIs68WEzR1s", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-129", "code": "GDHNTKT3", "baseName": "Đề Cương Giáo Dục Hòa Nhập Trẻ Khuyết Tật", "rawName": "Đề Cương Giáo Dục Hòa Nhập Trẻ Khuyết Tật", "category": "Luật & Xã Hội", "discipline": "SU_PHAM", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.9, "reviewsCount": 129, "downloads": "1.0k+", "price": 50000, "originalPrice": 140000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["gdhntkt3", "gdhntkt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1WNa-wHOMifX6b-sEnToyW4gXoGakYs_-ZzjCX-j55FQ", "isReal": true, "university": "hnue", "driveType": "file"}, {"id": "REAL-DOC-129", "code": "GDHNTKT", "baseName": "Đề Cương Giáo Dục Hòa Nhập Trẻ Khuyết Tật", "rawName": "Đề Cương Giáo Dục Hòa Nhập Trẻ Khuyết Tật.docx", "category": "Luật & Xã Hội", "discipline": "SU_PHAM", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.7, "reviewsCount": 43, "downloads": "1.0k+", "price": 50000, "originalPrice": 100000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["gdhntkt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1cBpH2LKeKNk5tN96mW3eL0p1fxZzXw-s", "isReal": true, "university": "hnue", "driveType": "file"}, {"id": "REAL-DOC-128", "code": "GDHNTKT2", "baseName": "Đề Cương Giáo Dục Hòa Nhập Trẻ Khuyết Tật", "rawName": "Đề Cương Giáo Dục Hòa Nhập Trẻ Khuyết Tật.docx", "category": "Luật & Xã Hội", "discipline": "SU_PHAM", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.7, "reviewsCount": 160, "downloads": "3.6k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["gdhntkt2", "gdhntkt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1xRC3DC028BIA2aBTazBiXNGIp_HPZR2y", "isReal": true, "university": "hnue", "driveType": "file"}, {"id": "REAL-DOC-086", "code": "GT", "baseName": "Đề Cương Giải Tích", "rawName": "Đề Cương Giải Tích.docx", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.9, "reviewsCount": 113, "downloads": "2.2k+", "price": 50000, "originalPrice": 95000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["gt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1kq0fnha1OxYjJkvY0i44vuCI1NsHz5Y0", "isReal": true, "university": "vanlang", "driveType": "file"}, {"id": "REAL-DOC-148", "code": "GTCN", "baseName": "Đề Cương Giới Thiệu Chuyên Ngành", "rawName": "Đề Cương Giới Thiệu Chuyên Ngành.docx", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 22, "rating": 4.9, "reviewsCount": 102, "downloads": "3.4k+", "price": 50000, "originalPrice": 135000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["gtcn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1kq_hHmahEcDYMqKTC22aSzSOnMlry3zo", "isReal": true, "university": "ussh", "driveType": "file"}, {"id": "REAL-DOC-051", "code": "HHTVT", "baseName": "Đề Cương Hàng Hoá Trong Vận Tải", "rawName": "Đề Cương Hàng Hoá Trong Vận Tải", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.6, "reviewsCount": 139, "downloads": "1.2k+", "price": 50000, "originalPrice": 135000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["hhtvt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1g6zzfudEl2nXBKO7S4DCIEfPkVeRBaccIkBSEbvbgHI", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-037", "code": "HHVT", "baseName": "Đề Cương Hàng Hóa Vận Tải", "rawName": "Đề Cương Hàng Hóa Vận Tải.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.7, "reviewsCount": 92, "downloads": "2.3k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["hhvt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1x7HHKNNHQuGDPPa-7Y2d7w3h-_HiNQGH", "isReal": true, "university": "hutech", "driveType": "file"}, {"id": "REAL-DOC-093", "code": "HTTTKT", "baseName": "Đề Cương Hệ Thống Thông Tin Kế Toán", "rawName": "Đề Cương Hệ Thống Thông Tin Kế Toán", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.6, "reviewsCount": 77, "downloads": "2.9k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["htttkt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1OjPNJPc4aBf10z4IPueM9uH9_9lLBwnH4lsDLc58TZk", "isReal": true, "university": "ueb", "driveType": "file"}, {"id": "REAL-DOC-150", "code": "HTTTQL", "baseName": "Đề Cương Hệ Thống Thông Tin Quản Lý", "rawName": "Đề Cương Hệ Thống Thông Tin Quản Lý", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.7, "reviewsCount": 57, "downloads": "3.6k+", "price": 50000, "originalPrice": 150000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["htttql", "mis", "he thong thong tin quan ly"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1G0M_LN-xPFY8rnd_UuQg58-WbObF_icA", "isReal": true, "university": "eaut", "driveType": "folder"}, {"id": "REAL-DOC-150", "code": "HTTTQL2", "baseName": "Đề Cương Hệ Thống Thông Tin Quản Lý", "rawName": "Đề Cương Hệ Thống Thông Tin Quản Lý.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 30, "rating": 5.0, "reviewsCount": 122, "downloads": "3.6k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["htttql2", "htttql", "mis"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "11VeXlicW4chJtiCbxoytnux7IPvdjBcg", "isReal": true, "university": "eaut", "driveType": "file"}, {"id": "REAL-DOC-074", "code": "HPKTSCHVDA", "baseName": "Đề Cương Học Phần Kinh Tế Số - Câu Hỏi Và Đáp Án", "rawName": "Đề Cương Học Phần Kinh Tế Số - Câu Hỏi Và Đáp Án", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.7, "reviewsCount": 120, "downloads": "3.5k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["hpktschvda", "ktschvda"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1tvIIqSCV0xIzStP1WweKr7MIs3_oaPt7hTCczMv8Uu4", "isReal": true, "university": "ftu", "driveType": "file"}, {"id": "REAL-DOC-027", "code": "HNCATBD", "baseName": "Đề Cương Hội Nhập Châu Á-Thái Bình Dương", "rawName": "Đề Cương Hội Nhập Châu Á-Thái Bình Dương", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 4.6, "reviewsCount": 74, "downloads": "1.3k+", "price": 50000, "originalPrice": 95000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["hncatbd"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1iHI0AgIbn-N02RJ1k79b54YubpLLc0pMOflc30FZ_HA", "isReal": true, "university": "dhhp", "driveType": "file"}, {"id": "REAL-DOC-107", "code": "KDQT", "baseName": "Đề Cương Kinh Doanh Quốc Tế", "rawName": "Đề Cương Kinh Doanh Quốc Tế", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.6, "reviewsCount": 39, "downloads": "1.8k+", "price": 50000, "originalPrice": 110000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["kdqt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "16_BWj5m3zBmvCiU9OLteBA6hhbzfW9trqE2qFMF3GpI", "isReal": true, "university": "thanglong", "driveType": "file"}, {"id": "REAL-DOC-094", "code": "KDS", "baseName": "Đề Cương Kinh Doanh Số", "rawName": "Đề Cương Kinh Doanh Số", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.6, "reviewsCount": 109, "downloads": "3.0k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["kds"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1hm3FWA7tlwMywjTMjrHArNHOEYhiP39b13exAV60Ugs", "isReal": true, "university": "ufm", "driveType": "file"}, {"id": "REAL-DOC-069", "code": "KTCT", "baseName": "Đề Cương Kinh Tế Chính Trị", "rawName": "Đề Cương Kinh Tế Chính Trị.docx", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.8, "reviewsCount": 39, "downloads": "3.0k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["ktct", "kinh te chinh tri mac lenin"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "19posAEi4qrVT1UyRoH_9yR6y7kF6MIdb", "isReal": true, "university": "dav", "driveType": "file"}, {"id": "REAL-DOC-024", "code": "KTC", "baseName": "Đề Cương Kinh Tế Công", "rawName": "Đề Cương Kinh Tế Công", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 30, "rating": 4.7, "reviewsCount": 94, "downloads": "3.5k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["ktc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1MPh6mw--vZQTNTwqgBO7mpbVRbe_RDc84GNaYk82pAQ", "isReal": true, "university": "hoasen", "driveType": "file"}, {"id": "REAL-DOC-014", "code": "KTCC", "baseName": "Đề Cương Kinh Tế Công Cộng", "rawName": "Đề Cương Kinh Tế Công Cộng", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.7, "reviewsCount": 58, "downloads": "2.5k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["ktcc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1F4n4gEItTUEbuXQGvoSb7bBbH0m1C8e_E8K7osD2OsE", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-097", "code": "KTDL", "baseName": "Đề Cương Kinh Tế Du Lịch", "rawName": "Đề Cương Kinh Tế Du Lịch", "category": "Marketing & Quản Trị", "discipline": "DU_LICH", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.8, "reviewsCount": 42, "downloads": "3.3k+", "price": 50000, "originalPrice": 135000, "badge": "Trúng Tủ 98%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["ktdl"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1ZOxIbjFHUAh75l8rOoYXr7srR5SFmyzO52CnhOVxQpQ", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-125", "code": "KTHDC", "baseName": "Đề Cương Kinh Tế Học Đại Cương", "rawName": "Đề Cương Kinh Tế Học Đại Cương.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 34, "rating": 4.8, "reviewsCount": 152, "downloads": "3.6k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["kthdc", "ktd"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1MpwXeU5Y-BDOdlZNihXabbqmnqpOzGjT", "isReal": true, "university": "hvtc", "driveType": "file"}, {"id": "REAL-DOC-007", "code": "KTL", "baseName": "Đề Cương Kinh Tế Lượng", "rawName": "Đề Cương Kinh Tế Lượng.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 22, "rating": 4.9, "reviewsCount": 45, "downloads": "1.8k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["ktl", "kinh te luong"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Bv-lVYqizOH2kUzV1qJJSRnuQBaLoUlb", "isReal": true, "university": "ftu", "driveType": "file"}, {"id": "REAL-DOC-055", "code": "KTNT", "baseName": "Đề Cương Kinh Tế Ngoại Thương", "rawName": "Đề Cương Kinh Tế Ngoại Thương.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 30, "rating": 4.7, "reviewsCount": 38, "downloads": "1.6k+", "price": 50000, "originalPrice": 120000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["ktnt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1axlmD5s_wB5VzRPmpnQfYdtH7dKTVKkQ", "isReal": true, "university": "ftu", "driveType": "file"}, {"id": "REAL-DOC-065", "code": "KTPT", "baseName": "Đề Cương Kinh Tế Phát Triển", "rawName": "Đề Cương Kinh Tế Phát Triển.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.6, "reviewsCount": 37, "downloads": "2.6k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["ktpt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1bt-EbzFE6dMjXgcRczt3YJXMR8Gb_kXy", "isReal": true, "university": "hvtc", "driveType": "file"}, {"id": "REAL-DOC-143", "code": "KTVM", "baseName": "Đề Cương Kinh Tế Vi Mô", "rawName": "Đề Cương Kinh Tế Vi Mô.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.7, "reviewsCount": 47, "downloads": "2.9k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["ktvm", "vi mo", "kinh te vi mo"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1A5iYx9C4u4fKwRXRMBF3GB3uOcdETZ6b", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-056", "code": "KTVM2", "baseName": "Đề Cương Kinh Tế Vĩ Mô", "rawName": "Đề Cương Kinh Tế Vĩ Mô.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.6, "reviewsCount": 153, "downloads": "1.7k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["ktvm2", "ktvm", "vi mo", "vimo", "kinh te vi mo"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1f0dtM5XLrXQr-V5aeBFGPWcJAGrAN6ED", "isReal": true, "university": "ufm", "driveType": "file"}, {"id": "REAL-DOC-020", "code": "KTVT", "baseName": "Đề Cương Kinh Tế Vận Tải", "rawName": "Đề Cương Kinh Tế Vận Tải", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.6, "reviewsCount": 58, "downloads": "3.1k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["ktvt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1mxGRwF3rB5K3zGCapizzkyuCih6at-CoxoD2Vl3wbtU", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-020", "code": "KTVT2", "baseName": "Đề Cương Kinh Tế Vận Tải", "rawName": "Đề Cương Kinh Tế Vận Tải", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 24, "rating": 4.6, "reviewsCount": 129, "downloads": "3.1k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["ktvt2", "ktvt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1lMYKSoqU2qp9Oihditr2kTS9YQMGrrFqUwKSxFZGMJk", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-120", "code": "KTDT", "baseName": "Đề Cương Kinh Tế Đầu Tư", "rawName": "Đề Cương Kinh Tế Đầu Tư.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 34, "rating": 4.7, "reviewsCount": 126, "downloads": "3.1k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["ktdt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Ek9DGyWwOxMJu2ngVypQv2CPdL1_qkZ1", "isReal": true, "university": "ftu", "driveType": "file"}, {"id": "REAL-DOC-131", "code": "KTBCTC", "baseName": "Đề Cương Kiểm Toán Báo Cáo Tài Chính", "rawName": "Đề Cương Kiểm Toán Báo Cáo Tài Chính.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.7, "reviewsCount": 105, "downloads": "1.7k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["ktbctc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Bs1Y-dwspvAROjqFGFNcaQrIEfOLqqUA", "isReal": true, "university": "ba", "driveType": "file"}, {"id": "REAL-DOC-046", "code": "KTCB", "baseName": "Đề Cương Kiểm Toán Căn Bản", "rawName": "Đề Cương Kiểm Toán Căn Bản.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 40, "rating": 4.8, "reviewsCount": 180, "downloads": "3.2k+", "price": 50000, "originalPrice": 140000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["ktcb"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1qkAHTn3JD0XNRifTRNt02IqLx15zGbYd", "isReal": true, "university": "tcnh_hn", "driveType": "file"}, {"id": "REAL-DOC-134", "code": "KTQT3", "baseName": "Đề Cương Kiểm Toán Quốc Tế", "rawName": "Đề Cương Kiểm Toán Quốc Tế.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.9, "reviewsCount": 100, "downloads": "2.0k+", "price": 50000, "originalPrice": 120000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["ktqt3", "ktqt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "149zvlaOPc9nOEMS5xc5peSAXUoG_bouw", "isReal": true, "university": "ueh", "driveType": "file"}, {"id": "REAL-DOC-138", "code": "KTHC", "baseName": "Đề Cương Kế Toán Hành Chính", "rawName": "Đề Cương Kế Toán Hành Chính.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.6, "reviewsCount": 170, "downloads": "2.4k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["kthc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1y75IzFC83ri8vb6Lkz7r_L8YSnpGX8-P", "isReal": true, "university": "ufm", "driveType": "file"}, {"id": "REAL-DOC-033", "code": "DCKTNH", "baseName": "Đề Cương Kế Toán Ngân Hàng", "rawName": "Đề Cương Kế Toán Ngân Hàng.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.7, "reviewsCount": 86, "downloads": "1.0k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["dcktnh", "ktnh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1mu9LiYyxqXvk9tNkT1wj15a-r31qH4kg", "isReal": true, "university": "hvtc", "driveType": "file"}, {"id": "REAL-DOC-073", "code": "KTQT", "baseName": "Đề Cương Kế Toán Quản Trị", "rawName": "Đề Cương Kế Toán Quản Trị.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.8, "reviewsCount": 144, "downloads": "3.4k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["ktqt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1MXU8-FkU8acqGw6t4_bEz8xtWyF_nPZQ", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-115", "code": "KTQT2", "baseName": "Đề Cương Kế Toán Quốc Tế", "rawName": "Đề Cương Kế Toán Quốc Tế.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.6, "reviewsCount": 109, "downloads": "2.6k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["ktqt2", "ktqt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1uRS7pIABsKWJ4VWzXKKoDxmoVmvSXaJ8", "isReal": true, "university": "hce", "driveType": "file"}, {"id": "REAL-DOC-110", "code": "KTT", "baseName": "Đề Cương Kế Toán Thuế", "rawName": "Đề Cương Kế Toán Thuế.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 24, "rating": 4.6, "reviewsCount": 166, "downloads": "2.1k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["ktt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1GPb4aLgVQ0znH67hmwnUlT-zuh08nfwh", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-083", "code": "KNSTVBHVB", "baseName": "Đề Cương Kỹ Năng Soạn Thảo Và Ban Hành Văn Bản", "rawName": "Đề Cương Kỹ Năng Soạn Thảo Và Ban Hành Văn Bản", "category": "Luật & Xã Hội", "discipline": "LUAT", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 40, "rating": 4.6, "reviewsCount": 187, "downloads": "1.9k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["knstvbhvb"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1U5b7Dsnhf1ds7LI84Lp4ckxa-CV5kBgt-F5hCwf7bPE", "isReal": true, "university": "hlu", "driveType": "file"}, {"id": "REAL-DOC-111", "code": "KNS", "baseName": "Đề Cương Kỹ Năng Số", "rawName": "Đề Cương Kỹ Năng Số.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 5.0, "reviewsCount": 183, "downloads": "2.2k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 98%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["kns"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "14mLx7U0Gl4eAJ9eY2MfhtaKl3x_fqchK9baXSf2WWCI", "isReal": true, "university": "tcnh_hn", "driveType": "file"}, {"id": "REAL-DOC-112", "code": "KNS2", "baseName": "Đề Cương Kỹ Năng Sống", "rawName": "Đề Cương Kỹ Năng Sống", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.9, "reviewsCount": 172, "downloads": "2.3k+", "price": 50000, "originalPrice": 135000, "badge": "Chuẩn Đề Thi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["kns2", "kns"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1xNi8qceYj0yA8ZSVAFfOjv4vxpOY75P_T45wtPnO45U", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-053", "code": "MKNVQTBH", "baseName": "Đề Cương Kỹ năng và Quản trị bán hàng", "rawName": "Đề Cương Kỹ năng và Quản trị bán hàng", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["mknvqtbh", "knvqtbh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1nMQYdJaWcLvBm9ayxCVPjGpqooweYcZ8sIiu8i7re2o", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-054", "code": "LHDC", "baseName": "Đề Cương Logic Học Đại Cương", "rawName": "Đề Cương Logic Học Đại Cương", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["lhdc", "ld"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1K98qNco4N5fh-7s8VPo7FHzFE3IhSXNO", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-058", "code": "LVQT", "baseName": "Đề Cương Logistic Và Quốc Tế", "rawName": "Đề Cương Logistic Và Quốc Tế", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.9, "reviewsCount": 177, "downloads": "1.9k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["lvqt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Ud-bmG5sqxGcj45ILtjRwYF4_7paFnxIAVHoPAxDtAU", "isReal": true, "university": "dnu", "driveType": "file"}, {"id": "REAL-DOC-081", "code": "LVTDPT", "baseName": "Đề Cương Logistic vận tải Đa Phương Thức", "rawName": "Đề Cương Logistic vận tải Đa Phương Thức", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 4.9, "reviewsCount": 77, "downloads": "1.7k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["lvtdpt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1JtcX5zLe6-LJkYUXecFOvoGgUrdYOIK_dbLqril5jYo", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-034", "code": "LDN", "baseName": "Đề Cương Luật Doanh Nghiệp", "rawName": "Đề Cương Luật Doanh Nghiệp", "category": "Luật & Xã Hội", "discipline": "LUAT", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.8, "reviewsCount": 175, "downloads": "2.0k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["ldn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1baWJbTskyf7JEdl30YsBv4yEWN4sP7YoRoWDctv46II", "isReal": true, "university": "hlu", "driveType": "file"}, {"id": "REAL-DOC-043", "code": "LLNNVPL", "baseName": "Đề Cương Lý Luận Nhà Nước Và Pháp Luật", "rawName": "Đề Cương Lý Luận Nhà Nước Và Pháp Luật.docx", "category": "Luật & Xã Hội", "discipline": "LUAT", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 24, "rating": 4.8, "reviewsCount": 42, "downloads": "2.9k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["llnnvpl"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1rce4lciH2dtRJ5e7eeMfpSVPmdKb0azO", "isReal": true, "university": "hlu", "driveType": "file"}, {"id": "REAL-DOC-117", "code": "LTPTTL", "baseName": "Đề Cương Lý Thuyết Phát Triển Tâm Lý", "rawName": "Đề Cương Lý Thuyết Phát Triển Tâm Lý.docx", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 24, "rating": 4.9, "reviewsCount": 79, "downloads": "2.8k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 98%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["ltpttl"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1HmpOek9ju5qDjcS6OjGgNxXFsrPu45HS", "isReal": true, "university": "hcmuc", "driveType": "file"}, {"id": "REAL-DOC-118", "code": "LTTLH", "baseName": "Đề Cương Lý Thuyết Tâm Lý Học", "rawName": "Đề Cương Lý Thuyết Tâm Lý Học.docx", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 4.7, "reviewsCount": 67, "downloads": "2.9k+", "price": 50000, "originalPrice": 135000, "badge": "Chuẩn Đề Thi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["lttlh", "lttl"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1ljtv1KZ3SD0AZ37GW4jc4dbJrkObQpm8", "isReal": true, "university": "hmu", "driveType": "file"}, {"id": "REAL-DOC-088", "code": "LSHTCTPL", "baseName": "Đề Cương Lịch Sử Học Thuyết Chính Trị Pháp Lý", "rawName": "Đề Cương Lịch Sử Học Thuyết Chính Trị Pháp Lý", "category": "Luật & Xã Hội", "discipline": "LUAT", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 24, "rating": 4.7, "reviewsCount": 53, "downloads": "2.4k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["lshtctpl", "lstctpl"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1eI3zXoaehEbkaOUu9q37p4SY0RHmUiKoZE_MAiENQ9Y", "isReal": true, "university": "hlu", "driveType": "file"}, {"id": "REAL-DOC-067", "code": "LSHTCTVPL", "baseName": "Đề Cương Lịch Sử Học Thuyết Chính Trị Và Pháp Luật", "rawName": "Đề Cương Lịch Sử Học Thuyết Chính Trị Và Pháp Luật", "category": "Luật & Xã Hội", "discipline": "LUAT", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.8, "reviewsCount": 111, "downloads": "2.8k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["lshtctvpl", "lstctvpl"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "11N01Z5JJ_4jqJFj1ThG1l8abHH93uuXKVVjf6NciutM", "isReal": true, "university": "hlu", "driveType": "file"}, {"id": "REAL-DOC-114", "code": "LSLTCT", "baseName": "Đề Cương Lịch Sử Lý Thuyết Chính Trị", "rawName": "Đề Cương Lịch Sử Lý Thuyết Chính Trị.docx", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 22, "rating": 4.7, "reviewsCount": 34, "downloads": "2.5k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["lsltct"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1dBULuWZfvCdd2wh11TlX-HBrYvqrYdPE", "isReal": true, "university": "ntu", "driveType": "file"}, {"id": "REAL-DOC-135", "code": "LSNN", "baseName": "Đề Cương Lịch Sử Nhà Nước", "rawName": "Đề Cương Lịch Sử Nhà Nước", "category": "Luật & Xã Hội", "discipline": "LUAT", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 46, "rating": 4.9, "reviewsCount": 34, "downloads": "2.1k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["lsnn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1thaj0dm0iKvlJGC8xA2hAtsK9dIeMwH8Q7323XlvPW4", "isReal": true, "university": "hlu", "driveType": "file"}, {"id": "REAL-DOC-135", "code": "LSNN2", "baseName": "Đề Cương Lịch Sử Nhà Nước", "rawName": "Đề Cương Lịch Sử Nhà Nước.docx", "category": "Luật & Xã Hội", "discipline": "LUAT", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.9, "reviewsCount": 87, "downloads": "2.1k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["lsnn2", "lsnn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1rQ9Bl7i6a7FaftyjS4O4jFetVBLE_NmF", "isReal": true, "university": "hlu", "driveType": "file"}, {"id": "REAL-DOC-041", "code": "LSTLH", "baseName": "Đề Cương Lịch Sử Tâm Lý Học", "rawName": "Đề Cương Lịch Sử Tâm Lý Học", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 30, "rating": 4.7, "reviewsCount": 138, "downloads": "2.7k+", "price": 50000, "originalPrice": 95000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["lstlh", "lstl"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1fm1qH8oepRUrgkpGn_5Z_COwwdEVczsagFFZgsTXhq8", "isReal": true, "university": "hmu", "driveType": "file"}, {"id": "REAL-DOC-119", "code": "LSVN", "baseName": "Đề Cương Lịch Sử Việt Nam", "rawName": "Đề Cương Lịch Sử Việt Nam", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.8, "reviewsCount": 144, "downloads": "3.0k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["lsvn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1HLQksWFSOqRX4W3QsvuUJoKRma4HmaWrG062FqZBFeA", "isReal": true, "university": "ussh", "driveType": "file"}, {"id": "REAL-DOC-030", "code": "LSVMTG", "baseName": "Đề Cương Lịch Sử Văn Minh Thế Giới", "rawName": "Đề Cương Lịch Sử Văn Minh Thế Giới.docx", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.9, "reviewsCount": 116, "downloads": "1.6k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["lsvmtg"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Gcr3tt4p43x61kabwqJctaAp9mBCrofC", "isReal": true, "university": "dnu", "driveType": "file"}, {"id": "REAL-DOC-141", "code": "MCB", "baseName": "Đề Cương Marketing Cơ Bản", "rawName": "Đề Cương Marketing Cơ Bản.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.8, "reviewsCount": 137, "downloads": "2.7k+", "price": 50000, "originalPrice": 135000, "badge": "Trúng Tủ 98%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["mcb", "mkt", "marketing can ban", "marketing co ban"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1ankCEa0Sc99p1X5CMh_xuBbcTMdfNnev", "isReal": true, "university": "vnua", "driveType": "file"}, {"id": "REAL-DOC-147", "code": "MDV", "baseName": "Đề Cương Marketing Dịch Vụ", "rawName": "Đề Cương Marketing Dịch Vụ.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 40, "rating": 4.7, "reviewsCount": 75, "downloads": "3.3k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["mdv"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1XdImBHdXt5-1dEo2UcZVADN3qQlEEuLS", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-085", "code": "MTVCN", "baseName": "Đề Cương Môi Trường Và Con Người", "rawName": "Đề Cương Môi Trường Và Con Người", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.8, "reviewsCount": 113, "downloads": "2.1k+", "price": 50000, "originalPrice": 120000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["mtvcn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1P6bmocSyyv3_OMcjJ1tXvkOfouKCfyRATaSNrbmD29U", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-130", "code": "MMT", "baseName": "Đề Cương Mạng Máy Tính", "rawName": "Đề Cương Mạng Máy Tính.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 24, "rating": 4.6, "reviewsCount": 94, "downloads": "1.6k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["mmt", "mang may tinh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1hu4YMzx4DJZHTsKSSMNr7Po3dOcz7B-S", "isReal": true, "university": "hutech", "driveType": "file"}, {"id": "REAL-DOC-095", "code": "NCKH", "baseName": "Đề Cương Nghiên Cứu Khoa Học", "rawName": "Đề Cương Nghiên Cứu Khoa Học", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.8, "reviewsCount": 87, "downloads": "3.1k+", "price": 50000, "originalPrice": 95000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["nckh", "nck"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1ztDUFVSfCG4whBU4YJjemnXBBU38gygrr1uZVW40nTE", "isReal": true, "university": "duytan", "driveType": "file"}, {"id": "REAL-DOC-022", "code": "NVNT", "baseName": "Đề Cương Nghiệp Vụ Ngoại Thương", "rawName": "Đề Cương Nghiệp Vụ Ngoại Thương", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 40, "rating": 5.0, "reviewsCount": 126, "downloads": "3.3k+", "price": 50000, "originalPrice": 120000, "badge": "Chuẩn Đề Thi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["nvnt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1rfEYMbmWsHSk4JnEbkOsKuEs0EfdgXAh", "isReal": true, "university": "hutech", "driveType": "file"}, {"id": "REAL-DOC-044", "code": "NVNH", "baseName": "Đề Cương Nghiệp Vụ Ngân Hàng", "rawName": "Đề Cương Nghiệp Vụ Ngân Hàng.doc", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.7, "reviewsCount": 80, "downloads": "3.0k+", "price": 50000, "originalPrice": 95000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["nvnh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "11IgQTnm46d2z34WoRM-Y0lg9cjaAbQji", "isReal": true, "university": "ufm", "driveType": "file"}, {"id": "REAL-DOC-082", "code": "NLKT", "baseName": "Đề Cương Nguyên Lý Kế Toán", "rawName": "Đề Cương Nguyên Lý Kế Toán.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 46, "rating": 4.6, "reviewsCount": 178, "downloads": "1.8k+", "price": 50000, "originalPrice": 150000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["nlkt", "nguyen ly ke toan"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1xzez826oeUPFSh7KaEE2hJVYVw1p3mt_", "isReal": true, "university": "hvtc", "driveType": "file"}, {"id": "REAL-DOC-006", "code": "NLTK", "baseName": "Đề Cương Nguyên Lý Thống Kê", "rawName": "Đề Cương Nguyên Lý Thống Kê", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.7, "reviewsCount": 114, "downloads": "1.7k+", "price": 50000, "originalPrice": 100000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["nltk"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1nzsjg2FB8z7RIaUqftf0pyuIklHVnL9h7jmRwfXhq4U", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-122", "code": "NHTM", "baseName": "Đề Cương Ngân Hàng Thương Mại", "rawName": "Đề Cương Ngân Hàng Thương Mại.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.9, "reviewsCount": 98, "downloads": "3.3k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["nhtm"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1T008y7zSaSRHZKTd2FO240vzX9WNTH0F", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-102", "code": "NNS", "baseName": "Đề Cương Ngôn Ngữ SQL", "rawName": "Đề Cương Ngôn Ngữ SQL.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.7, "reviewsCount": 126, "downloads": "1.3k+", "price": 50000, "originalPrice": 120000, "badge": "Chuẩn Đề Thi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["nns", "sql", "csdl", "co so du lieu"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1eqHzihTBbdJ2HIW5Ji23KBxY2b3rplgo", "isReal": true, "university": "dnu", "driveType": "file"}, {"id": "REAL-DOC-128", "code": "PLBH", "baseName": "Đề Cương Pháp Luật Bảo Hiểm", "rawName": "Đề Cương Pháp Luật Bảo Hiểm.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 5.0, "reviewsCount": 72, "downloads": "1.4k+", "price": 50000, "originalPrice": 150000, "badge": "Chuẩn Đề Thi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["plbh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1R7avrYc_b7Z9N0_Nx_wYtyhba-tzz9Xx", "isReal": true, "university": "ueh", "driveType": "file"}, {"id": "REAL-DOC-099", "code": "PLKT", "baseName": "Đề Cương Pháp Luật Kinh Tế", "rawName": "Đề Cương Pháp Luật Kinh Tế", "category": "Luật & Xã Hội", "discipline": "LUAT", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.8, "reviewsCount": 43, "downloads": "3.5k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["plkt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1sOVzn90Mtl3nuGYgpNo4jxbqjn_Pqe4gX9dzTVFCEao", "isReal": true, "university": "dnu", "driveType": "file"}, {"id": "REAL-DOC-032", "code": "PLDC", "baseName": "Đề Cương Pháp Luật Đại Cương", "rawName": "Đề Cương Pháp Luật Đại Cương.docx", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 176, "downloads": "1.8k+", "price": 50000, "originalPrice": 140000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["pldc", "pld", "phap luat dai cuong"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1bF4eofCqWCb5M5jaTJVqA8U5-NUOiBEJ", "isReal": true, "university": "tcnh_hn", "driveType": "file"}, {"id": "REAL-DOC-101", "code": "PTUDTNW", "baseName": "Đề Cương Phát Triển Ứng Dụng Trên Nền Web", "rawName": "Đề Cương Phát Triển Ứng Dụng Trên Nền Web.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 22, "rating": 4.8, "reviewsCount": 38, "downloads": "1.2k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["ptudtnw"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1ZyJHIY6G6-FyveY8KWGS2iO-GUT48fLW", "isReal": true, "university": "dpu", "driveType": "file"}, {"id": "REAL-DOC-070", "code": "PTHDKD", "baseName": "Đề Cương Phân tích hoạt động kinh doanh", "rawName": "Đề Cương Phân tích hoạt động kinh doanh", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 4.8, "reviewsCount": 177, "downloads": "3.1k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["pthdkd", "thdkd", "phan tich hoat dong kinh doanh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1GG_-nwq9YxhpDpdtK9nPQUNEruVsXMrQE4xNwZGIMq8", "isReal": true, "university": "dpu", "driveType": "file"}, {"id": "REAL-DOC-070", "code": "DCPTHDKD", "baseName": "Đề Cương Phân Tích Hoạt Động Kinh Doanh", "rawName": "Đề Cương Phân Tích Hoạt Động Kinh Doanh.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 40, "rating": 4.9, "reviewsCount": 105, "downloads": "3.1k+", "price": 50000, "originalPrice": 140000, "badge": "Chuẩn Đề Thi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["dcpthdkd", "thdkd", "pthdkd", "phan tich hoat dong kinh doanh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1_MmX_rfnBl9-tN0PB5ITHW-LVrexbnMe", "isReal": true, "university": "dnu", "driveType": "file"}, {"id": "REAL-DOC-039", "code": "PTDTCK", "baseName": "Đề Cương Phân Tích Đầu Tư Chứng Khoán", "rawName": "Đề Cương Phân Tích Đầu Tư Chứng Khoán.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 30, "rating": 4.8, "reviewsCount": 99, "downloads": "2.5k+", "price": 50000, "originalPrice": 110000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["ptdtck", "tdtck"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1yht5YP3FtrQz0Ovs6mTjTiIgsEZDYGqr", "isReal": true, "university": "ueh", "driveType": "file"}, {"id": "REAL-DOC-016", "code": "PPNCKH", "baseName": "Đề Cương Phương Pháp Nghiên Cứu Khoa Học", "rawName": "Đề Cương Phương Pháp Nghiên Cứu Khoa Học", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 30, "rating": 4.7, "reviewsCount": 129, "downloads": "2.7k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["ppnckh", "ppnck"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "16kJ1kuOLL_Z1SGe6RXNvT_7NLaSG2ranIQhPWBCZgZs", "isReal": true, "university": "hlu", "driveType": "file"}, {"id": "REAL-DOC-029", "code": "QHCATBD", "baseName": "Đề Cương Quan Hệ Châu Á Thái Bình Dương", "rawName": "Đề Cương Quan Hệ Châu Á Thái Bình Dương", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 91, "downloads": "1.5k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["qhcatbd"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1ePaCy5xsFd1ewbEpbO3yxNkbWjL9gPqMl_jLUS5LWmg", "isReal": true, "university": "thanglong", "driveType": "file"}, {"id": "REAL-DOC-028", "code": "QHCCBTTNDA", "baseName": "Đề Cương QUAN HỆ CÔNG CHÚNG - Bài Tập Trắc Nghiệm & Đáp Án", "rawName": "Đề Cương QUAN HỆ CÔNG CHÚNG - Bài Tập Trắc Nghiệm & Đáp Án", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.6, "reviewsCount": 174, "downloads": "1.4k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["qhccbttnda", "qhcctnda", "qhcc", "pr", "quan he cong chung"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1TUoKo1xdHG156NMiVjszH8Y7S4OuNddPBcRRzCNWZAs", "isReal": true, "university": "duytan", "driveType": "file"}, {"id": "REAL-DOC-005", "code": "QHQT", "baseName": "Đề Cương Quan Hệ Quốc Tế", "rawName": "Đề Cương Quan Hệ Quốc Tế", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.7, "reviewsCount": 159, "downloads": "1.6k+", "price": 50000, "originalPrice": 95000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["qhqt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1nG5LoNfte8VqK0YnzaaH2xk1X_DxDgqi5z70IwXdOO0", "isReal": true, "university": "ueb", "driveType": "file"}, {"id": "REAL-DOC-091", "code": "QLNNATVSLD", "baseName": "Đề Cương Quản Lý Nhà Nước An Toàn Vệ Sinh Lao Động", "rawName": "Đề Cương Quản Lý Nhà Nước An Toàn Vệ Sinh Lao Động", "category": "Luật & Xã Hội", "discipline": "LUAT", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["qlnnatvsld", "atvsld", "an toan ve sinh lao dong"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1GC2_OsKOg9i_Mm8auXAkXdbtxWDiuEFL6Y5L7rSBry8", "isReal": true, "university": "hlu", "driveType": "file"}, {"id": "REAL-DOC-098", "code": "QLNNVKT", "baseName": "Đề Cương Quản Lý Nhà Nước Về Kinh Tế", "rawName": "Đề Cương Quản Lý Nhà Nước Về Kinh Tế", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 5.0, "reviewsCount": 58, "downloads": "3.4k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["qlnnvkt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1oD8b_E816i1ncdk4EoV49lc_WWHUDzVMvCKzTiRne8A", "isReal": true, "university": "thanglong", "driveType": "file"}, {"id": "REAL-DOC-132", "code": "QLTD", "baseName": "Đề Cương Quản Lý Thay Đổi", "rawName": "Đề Cương Quản Lý Thay Đổi.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.8, "reviewsCount": 103, "downloads": "1.8k+", "price": 50000, "originalPrice": 95000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["qltd"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1UJo1m5AVOQkP82V0YMujIEYi-yfAnfxH", "isReal": true, "university": "ba", "driveType": "file"}, {"id": "REAL-DOC-012", "code": "QTCCU", "baseName": "Đề Cương Quản Trị Chuỗi Cung Ứng", "rawName": "Đề Cương Quản Trị Chuỗi Cung Ứng", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 4.8, "reviewsCount": 159, "downloads": "2.3k+", "price": 50000, "originalPrice": 135000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["qtccu"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1YPmsqEfJGa7tubOQ-mFDaQE5djJ4bG5yvZroEBpRMCo", "isReal": true, "university": "ussh", "driveType": "file"}, {"id": "REAL-DOC-140", "code": "QTCL", "baseName": "Đề Cương Quản Trị Chất Lượng", "rawName": "Đề Cương Quản Trị Chất Lượng.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.9, "reviewsCount": 74, "downloads": "2.6k+", "price": 50000, "originalPrice": 95000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["qtcl"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "13JASULA2HQB4L6nZms_12nn0CUPg5H1G", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-015", "code": "QTDN", "baseName": "Đề Cương Quản trị Doanh nghiệp", "rawName": "Đề Cương Quản trị Doanh nghiệp", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.8, "reviewsCount": 107, "downloads": "2.6k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["qtdn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Jb-X6UczP0YR46D7cAlfvMXtbB6fFYz1wc2cCVp-PGY", "isReal": true, "university": "ftu", "driveType": "file"}, {"id": "REAL-DOC-100", "code": "QTDACNTT", "baseName": "Đề Cương Quản Trị Dự Án Công Nghệ Thông Tin", "rawName": "Đề Cương Quản Trị Dự Án Công Nghệ Thông Tin.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 83, "downloads": "3.6k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["qtdacntt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "183uGkSc4t2NGSG2SGFR1MbC0i5HXF5gv", "isReal": true, "university": "dpu", "driveType": "file"}, {"id": "REAL-DOC-060", "code": "QTDADT", "baseName": "Đề Cương Quản Trị Dự Án Đầu Tư", "rawName": "Đề Cương Quản Trị Dự Án Đầu Tư", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.8, "reviewsCount": 162, "downloads": "2.1k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Đề Thi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["qtdadt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "19FCKJmn8m6hqdQkEWH1N-Y3MSGqTIETyeFGGGiK15Yk", "isReal": true, "university": "hutech", "driveType": "file"}, {"id": "REAL-DOC-087", "code": "QTH", "baseName": "Đề Cương Quản Trị Học", "rawName": "Đề Cương Quản Trị Học.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.8, "reviewsCount": 124, "downloads": "2.3k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["qth", "qt", "quan tri hoc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1uem4jmzTcFDpPRVzswN7nIbLA4_K6EhX", "isReal": true, "university": "ueh", "driveType": "file"}, {"id": "REAL-DOC-126", "code": "QTKD1", "baseName": "Đề Cương Quản Trị Kinh Doanh 1", "rawName": "Đề Cương Quản Trị Kinh Doanh 1.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.7, "reviewsCount": 79, "downloads": "1.2k+", "price": 50000, "originalPrice": 140000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["qtkd1"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1cjJ-_pHgUsJOZuSpLkqSQ9KRikojJYWC", "isReal": true, "university": "dnu", "driveType": "file"}, {"id": "REAL-DOC-109", "code": "QTKDBH2", "baseName": "Đề Cương Quản Trị Kinh Doanh Bảo Hiểm 2", "rawName": "Đề Cương Quản Trị Kinh Doanh Bảo Hiểm 2.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.6, "reviewsCount": 90, "downloads": "2.0k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 98%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["qtkdbh2"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1ppz4GF0qHpKDK7oEXgMHu_0QoKwijRvP", "isReal": true, "university": "thanglong", "driveType": "file"}, {"id": "REAL-DOC-031", "code": "QTNHTM", "baseName": "Đề Cương Quản Trị Ngân Hàng Thương Mại", "rawName": "Đề Cương Quản Trị Ngân Hàng Thương Mại", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.9, "reviewsCount": 164, "downloads": "1.7k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["qtnhtm"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Ww6GjL676jLJicLjIA5vLL-N_GDrWeceIiCBodmASu4", "isReal": true, "university": "ba", "driveType": "file"}, {"id": "REAL-DOC-066", "code": "QTNL", "baseName": "Đề Cương Quản Trị Nhân Lực", "rawName": "Đề Cương Quản Trị Nhân Lực.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.7, "reviewsCount": 139, "downloads": "2.7k+", "price": 50000, "originalPrice": 100000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["qtnl"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1SgHTMjTJfXHA6LHepO1vbHm3g6yP9_JS", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-033", "code": "QTRR", "baseName": "Đề Cương Quản Trị Rủi Ro", "rawName": "Đề Cương Quản Trị Rủi Ro", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.9, "reviewsCount": 111, "downloads": "1.9k+", "price": 50000, "originalPrice": 120000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["qtrr"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1a1UM4Og4mOh4dp6k-am4wklpn9xYGlgL_ZWo-DiLVZ4", "isReal": true, "university": "thanglong", "driveType": "file"}, {"id": "REAL-DOC-127", "code": "QTRRTC", "baseName": "Đề Cương Quản Trị Rủi Ro Tài Chính", "rawName": "Đề Cương Quản Trị Rủi Ro Tài Chính", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 22, "rating": 5.0, "reviewsCount": 185, "downloads": "1.3k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["qtrrtc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1QYtPDJ5klhDkU2ZUpWrQkLoY4AOTaG-NQPzkB7YMnMg", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-035", "code": "QTSTD", "baseName": "Đề Cương Quản Trị Sự Thay Đổi", "rawName": "Đề Cương Quản Trị Sự Thay Đổi", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 5.0, "reviewsCount": 95, "downloads": "2.1k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["qtstd"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "14ziJ94P4rkGZX6MHczCktngXYPOGY4tjsvFC7gkrv2E", "isReal": true, "university": "dnu", "driveType": "file"}, {"id": "REAL-DOC-045", "code": "QTTH", "baseName": "Đề Cương Quản Trị Thương Hiệu", "rawName": "Đề Cương Quản Trị Thương Hiệu", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.7, "reviewsCount": 129, "downloads": "3.1k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["qtth"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1_OTRuha1RmCs-puAYHYIc-PGvSaEkIIaemvmKmowfa8", "isReal": true, "university": "hou", "driveType": "file"}, {"id": "REAL-DOC-071", "code": "QTTC1", "baseName": "Đề Cương Quản Trị Tài Chính 1", "rawName": "Đề Cương Quản Trị Tài Chính 1", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.7, "reviewsCount": 107, "downloads": "3.2k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["qttc1"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1to8EKZQ2j3mkDbEoUWRwUGPbGnaIII_R59WYIDAbYKI", "isReal": true, "university": "apd", "driveType": "file"}, {"id": "REAL-DOC-042", "code": "QTTCDNCS", "baseName": "Đề Cương Quản Trị Tài Chính Doanh Nghiệp Chuyên Sâu", "rawName": "Đề Cương Quản Trị Tài Chính Doanh Nghiệp Chuyên Sâu", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 40, "rating": 4.8, "reviewsCount": 115, "downloads": "2.8k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["qttcdncs"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1HjwG2fjppWYBMcvTqHSzP_X1nIbvVBYOUr_w8soq9Qk", "isReal": true, "university": "ueb", "driveType": "file"}, {"id": "REAL-DOC-113", "code": "QTTCDNVD", "baseName": "Đề Cương Quản Trị Tài Chính Doanh Nghiệp Vận Dụng", "rawName": "Đề Cương Quản Trị Tài Chính Doanh Nghiệp Vận Dụng.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 22, "rating": 4.8, "reviewsCount": 83, "downloads": "2.4k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["qttcdnvd"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1KhlI_9lOhEln1ALO7BP7NgaoZBOPFMAq", "isReal": true, "university": "due", "driveType": "file"}, {"id": "REAL-DOC-123", "code": "QTTCDN", "baseName": "Đề Cương Quản Trị Tài Chính Doanh Nghiệp", "rawName": "Đề Cương Quản Trị Tài Chính Doanh Nghiệp.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.7, "reviewsCount": 127, "downloads": "3.4k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["qttcdn", "tcdn", "quan tri tai chinh doanh nghiep"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1nAcukDd5MzK2dupEXktcVxW55XVegvdU", "isReal": true, "university": "ftu", "driveType": "file"}, {"id": "REAL-DOC-121", "code": "QTTCDVHCSN", "baseName": "Đề Cương Quản Trị Tài Chính Đơn Vị Hành Chính Sự Nghiệp", "rawName": "Đề Cương Quản Trị Tài Chính Đơn Vị Hành Chính Sự Nghiệp.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.8, "reviewsCount": 124, "downloads": "3.2k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["qttcdvhcsn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1hBQabN0TiDyRJxa09NG8LtNAUIykRdFA", "isReal": true, "university": "apd", "driveType": "file"}, {"id": "REAL-DOC-090", "code": "QTTC", "baseName": "Đề Cương Quản Trị Tài Chính", "rawName": "Đề Cương Quản Trị Tài Chính.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 5.0, "reviewsCount": 139, "downloads": "2.6k+", "price": 50000, "originalPrice": 135000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["qttc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1ghiSo2OFFe3v6aIIEVLaboEZnc52gQg-", "isReal": true, "university": "ba", "driveType": "file"}, {"id": "REAL-DOC-048", "code": "QTTN", "baseName": "Đề Cương Quản Trị Tác Nghiệp", "rawName": "Đề Cương Quản Trị Tác Nghiệp", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.8, "reviewsCount": 110, "downloads": "3.4k+", "price": 50000, "originalPrice": 140000, "badge": "Chuẩn Đề Thi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["qttn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1BEQBtWUXCiCeeRTc48oXfkjnqCrqQ-TBQUNIEizJ2og", "isReal": true, "university": "vanlang", "driveType": "file"}, {"id": "REAL-DOC-089", "code": "QPAN", "baseName": "Đề Cương Quốc Phòng An Ninh", "rawName": "Đề Cương Quốc Phòng An Ninh", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 4.9, "reviewsCount": 150, "downloads": "2.5k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["qpan"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "17eyOTFi_IY2UNtJOQPmnIy_yQG77NIx0Io6MXQcpdx8", "isReal": true, "university": "dhhp", "driveType": "file"}, {"id": "REAL-DOC-063", "code": "SW", "baseName": "Đề Cương SEO Website", "rawName": "Đề Cương SEO Website.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 46, "rating": 4.8, "reviewsCount": 140, "downloads": "2.4k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["sw"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Iu9HM7KigysLp8CgxNB2wWufDwetY3Fq", "isReal": true, "university": "dnu", "driveType": "file"}, {"id": "REAL-DOC-036", "code": "SLHLTMN", "baseName": "Đề Cương Sinh lý học lứa tuổi mầm non", "rawName": "Đề Cương Sinh lý học lứa tuổi mầm non", "category": "Luật & Xã Hội", "discipline": "SU_PHAM", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.8, "reviewsCount": 141, "downloads": "2.2k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["slhltmn", "slltmn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1QvNnowFAiFr-c7hw_M0Vs0iyYRtMUXVggNAhYjaWZxo", "isReal": true, "university": "hnue", "driveType": "file"}, {"id": "REAL-DOC-068", "code": "SLHVGPHTE", "baseName": "Đề Cương Sinh Lý Học Và Giải Phẫu Học Trẻ Em", "rawName": "Đề Cương Sinh Lý Học Và Giải Phẫu Học Trẻ Em", "category": "Luật & Xã Hội", "discipline": "SU_PHAM", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.9, "reviewsCount": 91, "downloads": "2.9k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["slhvgphte", "slvgpte"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Il7_rt7HIRmpEuIbGILhlAVVn6LOtvNfN-J_CQNmnDY", "isReal": true, "university": "hnue", "driveType": "file"}, {"id": "REAL-DOC-084", "code": "SLHVVSHTEMN", "baseName": "Đề Cương Sinh Lý Học Và Vệ Sinh Học Trẻ Em Mầm Non", "rawName": "Đề Cương Sinh Lý Học Và Vệ Sinh Học Trẻ Em Mầm Non", "category": "Luật & Xã Hội", "discipline": "SU_PHAM", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.7, "reviewsCount": 137, "downloads": "2.0k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["slhvvshtemn", "slvvstemn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1daOlqUkkmrjE9hxko9e6y4iBZUjl5fsFEDUVsbXxa8Y", "isReal": true, "university": "hnue", "driveType": "file"}, {"id": "REAL-DOC-133", "code": "TV", "baseName": "Đề Cương Tham Vấn", "rawName": "Đề Cương Tham Vấn.docx", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.6, "reviewsCount": 131, "downloads": "1.9k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 98%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["tv"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Uw2XSd4XqI10B349BL_KYjO7b7OmImTC", "isReal": true, "university": "dav", "driveType": "file"}, {"id": "REAL-DOC-053", "code": "TTQT", "baseName": "Đề Cương Thanh Toán Quốc Tế", "rawName": "Đề Cương Thanh Toán Quốc Tế", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.6, "reviewsCount": 155, "downloads": "1.4k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["ttqt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1KYNVBUO9zvzBaxW60o8HPLBHFRErpaIf2fnaImqQZqo", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-064", "code": "TTTDQT", "baseName": "Đề Cương Thanh Toán Tín Dụng Quốc Tế", "rawName": "Đề Cương Thanh Toán Tín Dụng Quốc Tế.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 46, "rating": 4.7, "reviewsCount": 88, "downloads": "2.5k+", "price": 50000, "originalPrice": 150000, "badge": "Chuẩn Đề Thi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["tttdqt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1-rF7ilboMmXnOvNihtyaNBzJjBUTfPLO", "isReal": true, "university": "hou", "driveType": "file"}, {"id": "REAL-DOC-146", "code": "TTDT", "baseName": "Đề Cương Thanh Toán Điện Tử", "rawName": "Đề Cương Thanh Toán Điện Tử.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 4.7, "reviewsCount": 127, "downloads": "3.2k+", "price": 50000, "originalPrice": 120000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["ttdt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1ysxRZe05fqjXv-pHRHJAb1egXdV-k90W", "isReal": true, "university": "ftu", "driveType": "file"}, {"id": "REAL-DOC-025", "code": "TKW", "baseName": "Đề Cương Thiết Kế Web", "rawName": "Đề Cương Thiết Kế Web.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.7, "reviewsCount": 77, "downloads": "3.6k+", "price": 50000, "originalPrice": 135000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["tkw", "thiet ke web"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1mssHktpiIeS3LH5dP75HC__SCuYK-Ij9", "isReal": true, "university": "hou", "driveType": "file"}, {"id": "REAL-DOC-054", "code": "TMDT", "baseName": "Đề Cương Thương Mại Điện Tử", "rawName": "Đề Cương Thương Mại Điện Tử.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.7, "reviewsCount": 174, "downloads": "1.5k+", "price": 50000, "originalPrice": 150000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["tmdt", "thuong mai dien tu"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1sd-Ub_cp0zrKwNWXM5E_zVqtTUWZ_gpS", "isReal": true, "university": "ueh", "driveType": "file"}, {"id": "REAL-DOC-040", "code": "TDDADT", "baseName": "Đề Cương Thẩm Định Dự Án Đầu Tư", "rawName": "Đề Cương Thẩm Định Dự Án Đầu Tư", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 46, "rating": 4.7, "reviewsCount": 44, "downloads": "2.6k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["tddadt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1tA35g-RvJdg18haZQg37IY9F7_zLBsTuQylB0NYn1eo", "isReal": true, "university": "ntu", "driveType": "file"}, {"id": "REAL-DOC-096", "code": "TDTCDADT", "baseName": "Đề Cương Thẩm Định Tài Chính Dự Án Đầu Tư", "rawName": "Đề Cương Thẩm Định Tài Chính Dự Án Đầu Tư", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.9, "reviewsCount": 169, "downloads": "3.2k+", "price": 50000, "originalPrice": 120000, "badge": "Chuẩn Đề Thi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["tdtcdadt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1iNCxp9MUQlZcsGCWPshA94PcwG8FhD7aciIBQDQIpJ0", "isReal": true, "university": "ufm", "driveType": "file"}, {"id": "REAL-DOC-061", "code": "TDTCDADT2", "baseName": "Đề Cương Thẩm Định Tài Chính Dự Án Đầu Tư", "rawName": "Đề Cương Thẩm Định Tài Chính Dự Án Đầu Tư", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.6, "reviewsCount": 36, "downloads": "2.2k+", "price": 50000, "originalPrice": 135000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["tdtcdadt2", "tdtcdadt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1uyCzZf64Re7fsUzBGVuredaHdjgzfQqkCyc7Bn0-eC4", "isReal": true, "university": "due", "driveType": "file"}, {"id": "REAL-DOC-077", "code": "TTCK", "baseName": "Đề Cương Thị Trường Chứng Khoán", "rawName": "Đề Cương Thị Trường Chứng Khoán", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 46, "rating": 4.7, "reviewsCount": 112, "downloads": "1.3k+", "price": 50000, "originalPrice": 95000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["ttck"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1f4PfXfQtmxVTq_8WOHGXz0K9-HhApXQgO-Uuz9FxSZY", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-064", "code": "DCTTCKPS", "baseName": "Đề Cương Thị Trường Chứng Khoán Phái Sinh", "rawName": "Đề Cương Thị Trường Chứng Khoán Phái Sinh.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 40, "rating": 4.9, "reviewsCount": 140, "downloads": "2.3k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["dcttckps", "ttckps"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1KUUNY5zWfRYxyxEroyUdBYULgRhCTT9s", "isReal": true, "university": "ueh", "driveType": "file"}, {"id": "REAL-DOC-129", "code": "TTTCVCDCTC", "baseName": "Đề Cương Thị Trường Tài Chính Và Các Định Chế Tài Chính", "rawName": "Đề Cương Thị Trường Tài Chính Và Các Định Chế Tài Chính", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.8, "reviewsCount": 155, "downloads": "1.5k+", "price": 50000, "originalPrice": 120000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["tttcvcdctc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1-K0m6xZoSRVM1iBV1OfuZquEnqJXr87h5wQE7G_n_VQ", "isReal": true, "university": "hvtc", "driveType": "file"}, {"id": "REAL-DOC-072", "code": "TKDN", "baseName": "Đề Cương Thống Kê Doanh Nghiệp", "rawName": "Đề Cương Thống Kê Doanh Nghiệp", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.7, "reviewsCount": 174, "downloads": "3.3k+", "price": 50000, "originalPrice": 135000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["tkdn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1nFjIXg2DCeewkeXkUzrSTBg0VkSHy1hJFy-YAmxFpyc", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-021", "code": "TKH", "baseName": "Đề Cương Thống Kê Học", "rawName": "Đề Cương Thống Kê Học", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.9, "reviewsCount": 48, "downloads": "3.2k+", "price": 50000, "originalPrice": 110000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["tkh", "tk"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1MJlOlYUW8CUvEOBjrJ8eWqvNaEOOLGo1_0AupjNR8Ms", "isReal": true, "university": "ueh", "driveType": "file"}, {"id": "REAL-DOC-108", "code": "THCB", "baseName": "Đề Cương Tin Học Cơ Bản", "rawName": "Đề Cương Tin Học Cơ Bản", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.6, "reviewsCount": 178, "downloads": "1.9k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["thcb", "tcb"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "16Kng0FJmbmLpcMtvXbiafQf_kBK1aF3Cpgf93wVciTw", "isReal": true, "university": "thanglong", "driveType": "file"}, {"id": "REAL-DOC-149", "code": "THCS", "baseName": "Đề Cương Tin Học Cơ Sở", "rawName": "Đề Cương Tin Học Cơ Sở.doc", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 4.9, "reviewsCount": 55, "downloads": "3.5k+", "price": 50000, "originalPrice": 110000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["thcs", "tcs"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1DYsWGO9Vp90U2ONqyCL6G-9fNZzY9c0p", "isReal": true, "university": "vanlang", "driveType": "file"}, {"id": "REAL-DOC-151", "code": "TACS1", "baseName": "Đề Cương Tiếng Anh Cơ Sở 1", "rawName": "Đề Cương Tiếng Anh Cơ Sở 1", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.9, "reviewsCount": 75, "downloads": "1.2k+", "price": 50000, "originalPrice": 135000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["tacs1"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1qAdvYojVqlX0KrbSU20vswwRIJICCxt8", "isReal": true, "university": "thanglong", "driveType": "folder"}, {"id": "REAL-DOC-152", "code": "TACS2", "baseName": "Đề Cương Tiếng Anh Cơ Sở 2", "rawName": "Đề Cương Tiếng Anh Cơ Sở 2", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 22, "rating": 4.9, "reviewsCount": 140, "downloads": "1.3k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["tacs2"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "11mh5d1VNDEU7cBh_3BzXhaHGNxHvxFd7", "isReal": true, "university": "dnu", "driveType": "folder"}, {"id": "REAL-DOC-124", "code": "TVTVHNNH", "baseName": "Đề Cương TIẾNG VIỆT - Từ vựng học & Ngữ nghĩa học", "rawName": "Đề Cương TIẾNG VIỆT - Từ vựng học & Ngữ nghĩa học", "category": "Luật & Xã Hội", "discipline": "NGOAI_NGU", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 40, "rating": 4.9, "reviewsCount": 76, "downloads": "3.5k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["tvtvhnnh", "tvtvnn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1TFUfoKief1JNNVRfDOtMZWrHJrPO3ay4sd7m9Xk2Tww", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-059", "code": "TVTH", "baseName": "Đề Cương Tiếng Việt Thực Hành", "rawName": "Đề Cương Tiếng Việt Thực Hành.docx", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.8, "reviewsCount": 55, "downloads": "2.0k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["tvth"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1enKNptkBXaUHvOQBNGXtKtFSMl1U7tOE", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-145", "code": "TCC2", "baseName": "Đề Cương Toán Cao Cấp", "rawName": "Đề Cương Toán Cao Cấp.docx", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.6, "reviewsCount": 45, "downloads": "3.1k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["tcc2", "tcc", "toan cao cap"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Utu_KAygyrSu09pbKtLyhggtSdo6JJ_i", "isReal": true, "university": "ulis", "driveType": "file"}, {"id": "REAL-DOC-013", "code": "TKT", "baseName": "Đề Cương Toán Kinh Tế", "rawName": "Đề Cương Toán Kinh Tế", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.8, "reviewsCount": 171, "downloads": "2.4k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["tkt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1U677ypyCALOEwFMhYP0AFGPADLucgZ2quKU01Q89QjY", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-049", "code": "TTC", "baseName": "Đề Cương Toán Tài Chính", "rawName": "Đề Cương Toán Tài Chính", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.9, "reviewsCount": 178, "downloads": "3.5k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["ttc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1pSeXEHd5xmNNSjF78VAdY2hmwsd3yT7_rkzRDH73Qy4", "isReal": true, "university": "thanglong", "driveType": "file"}, {"id": "REAL-DOC-078", "code": "THML", "baseName": "Đề Cương Triết Học Mác - Lênin", "rawName": "Đề Cương Triết Học Mác - Lênin.docx", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.8, "reviewsCount": 89, "downloads": "1.4k+", "price": 50000, "originalPrice": 135000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["thml", "tml", "mln", "thmln", "triet", "triet hoc mac lenin", "mac lenin"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1dHGlZZ1jesJPbjOa3rBrGVp8ccfOZp8X", "isReal": true, "university": "ueb", "driveType": "file"}, {"id": "REAL-DOC-103", "code": "TTNT", "baseName": "Đề Cương Trí Tuệ Nhân Tạo", "rawName": "Đề Cương Trí Tuệ Nhân Tạo.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.7, "reviewsCount": 74, "downloads": "1.4k+", "price": 50000, "originalPrice": 135000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["ttnt", "ai", "tri tue nhan tao"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1yPf1czEyaZM4YkTI-JFJHGRpWIZ8yxwJ", "isReal": true, "university": "bkhn", "driveType": "file"}, {"id": "REAL-DOC-136", "code": "TCBH", "baseName": "Đề Cương Tài Chính Bảo Hiểm", "rawName": "Đề Cương Tài Chính Bảo Hiểm.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.7, "reviewsCount": 178, "downloads": "2.2k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["tcbh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Ui2Y0argiYn5MFGfYRONaxoSn7E1M1Nq", "isReal": true, "university": "ueb", "driveType": "file"}, {"id": "REAL-DOC-076", "code": "TCC", "baseName": "Đề Cương Tài Chính Công", "rawName": "Đề Cương Tài Chính Công", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 46, "rating": 4.8, "reviewsCount": 75, "downloads": "1.2k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["tcc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1EgsXiixXKUKO4jHVPv_C4TEEkGcbr6mVt3CMGa7R6xo", "isReal": true, "university": "ftu", "driveType": "file"}, {"id": "REAL-DOC-011", "code": "TCDN2", "baseName": "Đề Cương Tài Chính Doanh Nghiệp 2", "rawName": "Đề Cương Tài Chính Doanh Nghiệp 2", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.8, "reviewsCount": 149, "downloads": "2.2k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["tcdn2", "tcdn", "tai chinh doanh nghiep"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1kcXpQIJCGp0KOfMuzvGhwkxfo-qX5Zsb-L6x9Nr0tyY", "isReal": true, "university": "hvtc", "driveType": "file"}, {"id": "REAL-DOC-092", "code": "TCDN", "baseName": "Đề Cương Tài Chính Doanh Nghiệp", "rawName": "Đề Cương Tài Chính Doanh Nghiệp.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 40, "rating": 4.9, "reviewsCount": 104, "downloads": "2.8k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Đề Thi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["tcdn", "tai chinh doanh nghiep"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1vfH6FydZn-ag0ychSsCC3mHH0lpfxPwa", "isReal": true, "university": "ueh", "driveType": "file"}, {"id": "REAL-DOC-010", "code": "TCQT", "baseName": "Đề Cương Tài Chính Quốc Tế", "rawName": "Đề Cương Tài Chính Quốc Tế", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.7, "reviewsCount": 138, "downloads": "2.1k+", "price": 50000, "originalPrice": 100000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["tcqt", "tai chinh quoc te"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1nQv0aa-gekpSeqlBLUCfJyogU2hCyFzpo2M_TwK7kBw", "isReal": true, "university": "tmu", "driveType": "file"}, {"id": "REAL-DOC-062", "code": "TCTT", "baseName": "Đề Cương Tài Chính Tiền Tệ", "rawName": "Đề Cương Tài Chính Tiền Tệ.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.9, "reviewsCount": 116, "downloads": "2.3k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["tctt", "tai chinh tien te"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Aksy3nV47lftpkDhLJ4I_TtKcR7azkq-", "isReal": true, "university": "hce", "driveType": "file"}, {"id": "REAL-DOC-106", "code": "TBH", "baseName": "Đề Cương Tái Bảo Hiểm", "rawName": "Đề Cương Tái Bảo Hiểm.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 24, "rating": 4.6, "reviewsCount": 73, "downloads": "1.7k+", "price": 50000, "originalPrice": 140000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["tbh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1kj43bpfzTnRTk9VywbKxl_xG_aN0nFoV", "isReal": true, "university": "tcnh_hn", "driveType": "file"}, {"id": "REAL-DOC-091", "code": "TLHNT", "baseName": "Đề Cương Tâm Lý Học Nhận Thức", "rawName": "Đề Cương Tâm Lý Học Nhận Thức", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.6, "reviewsCount": 168, "downloads": "2.7k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["tlhnt", "tlnt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Z_PnPdJiiwbOe-MCLGbtJCAqxe9ou29EEzS54htZMkc", "isReal": true, "university": "hmu", "driveType": "file"}, {"id": "REAL-DOC-151", "code": "TLHTHVTVHD", "baseName": "Đề Cương Tâm Lý Học Trường Học Và Tham Vấn Học Đường", "rawName": "Đề Cương Tâm Lý Học Trường Học Và Tham Vấn Học Đường.docx", "category": "Luật & Xã Hội", "discipline": "SU_PHAM", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 46, "rating": 4.7, "reviewsCount": 74, "downloads": "2.3k+", "price": 50000, "originalPrice": 150000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["tlhthvtvhd", "tltvtvd"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1hwQ42AdrCfe8CC0S12YhWwEFK3oUpcYH", "isReal": true, "university": "hnue", "driveType": "file"}, {"id": "REAL-DOC-144", "code": "TLHUD", "baseName": "Đề Cương Tâm Lý Học Ứng Dụng", "rawName": "Đề Cương Tâm Lý Học Ứng Dụng.docx", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 22, "rating": 4.8, "reviewsCount": 180, "downloads": "3.0k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["tlhud", "tlud"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1CZXCz9nOd0WuaP3n8wZ-UOs1WK4WAkaC", "isReal": true, "university": "hmu", "driveType": "file"}, {"id": "REAL-DOC-066", "code": "DCTDNH", "baseName": "Đề Cương Tín Dụng Ngân Hàng", "rawName": "Đề Cương Tín Dụng Ngân Hàng.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.6, "reviewsCount": 60, "downloads": "1.0k+", "price": 50000, "originalPrice": 100000, "badge": "Chuẩn Đề Thi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["dctdnh", "tdnh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1OEN8c0jDKgpW2UVyJsB8M6cI7XSwjjYm", "isReal": true, "university": "hvtc", "driveType": "file"}, {"id": "REAL-DOC-079", "code": "TTHCM2", "baseName": "Đề Cương Tư Tưởng Hồ Chí Minh", "rawName": "Đề Cương Tư Tưởng Hồ Chí Minh", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 4.9, "reviewsCount": 153, "downloads": "1.5k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["tthcm2", "tthm", "tthcm", "tu tuong hcm"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1usfA8IZvGJCs8RTbkhCkRELBoyAho3RQtKwuHfDQQgU", "isReal": true, "university": "ulis", "driveType": "file"}, {"id": "REAL-DOC-079", "code": "TTHCM", "baseName": "Đề Cương Tư Tưởng Hồ Chí Minh", "rawName": "Đề Cương Tư Tưởng Hồ Chí Minh", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 34, "rating": 4.6, "reviewsCount": 124, "downloads": "1.5k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["tthcm", "tthm", "tu tuong hcm", "tu tuong ho chi minh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1im7zbw5-l88tJRmaUclKNTWd2JWMToib", "isReal": true, "university": "ulis", "driveType": "file"}, {"id": "REAL-DOC-158", "code": "TTHCMTLCHTLTT", "baseName": "Đề Cương Tư Tưởng Hồ Chí Minh - Trả Lời Câu Hỏi Tự Luận Trọng Tâm", "rawName": "Đề Cương Tư Tưởng Hồ Chí Minh - Trả Lời Câu Hỏi Tự Luận Trọng Tâm", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["tthcmtlchtltt", "tthmtlchtltt", "tthcm", "tu tuong hcm", "tu luan tthcm"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1BgDCmeV3xd4LjrlWkQT1q5uMYHnj6JEN", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-160", "code": "VHDG", "baseName": "Đề Cương Văn Học Dân Gian", "rawName": "Đề Cương Văn Học Dân Gian.docx", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.7, "reviewsCount": 68, "downloads": "2.3k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Đề Thi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "aliases": ["vhdg", "vdg"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "17B7iC4LEegLSuM3Dsw_03uKljIrJNDcI", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-116", "code": "VHPT", "baseName": "Đề Cương Văn Học Phương Tây", "rawName": "Đề Cương Văn Học Phương Tây.docx", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.6, "reviewsCount": 167, "downloads": "2.7k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Đề Thi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["vhpt", "vpt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "17tOE7ub_97PDMjX3U42fH8LqLeH3qQA-", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-139", "code": "VTGN", "baseName": "Đề Cương Vận Tải Giao Nhận", "rawName": "Đề Cương Vận Tải Giao Nhận.docx", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.6, "reviewsCount": 36, "downloads": "2.5k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["vtgn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Jdli-zsTHK58NTYtOkqVcLlj0BHWWFMS", "isReal": true, "university": "hou", "driveType": "file"}, {"id": "REAL-DOC-050", "code": "VTVBH", "baseName": "Đề Cương Vận Tải Và Bảo Hiểm", "rawName": "Đề Cương Vận Tải Và Bảo Hiểm", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 24, "rating": 4.8, "reviewsCount": 148, "downloads": "3.6k+", "price": 50000, "originalPrice": 135000, "badge": "Chuẩn Đề Thi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "aliases": ["vtvbh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1DzLQgrl8n6HPHXJc6HDsGDNRjUcYzzvOcMGjCRXW45g", "isReal": true, "university": "hvtc", "driveType": "file"}, {"id": "REAL-DOC-153", "code": "XSTK", "baseName": "Đề Cương Xác Suất Thống Kê", "rawName": "Đề Cương Xác Suất Thống Kê", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.8, "reviewsCount": 136, "downloads": "1.4k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "aliases": ["xstk", "xxtk", "xac suat thong ke"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1ldTmDrCv_Hr65zGIiDkxDI3LU_cSor4k", "isReal": true, "university": "ueh", "driveType": "folder"}, {"id": "REAL-DOC-018", "code": "XDMTGDTTMN", "baseName": "Đề Cương Xây Dựng Môi Trường Giáo Dục Trong trường mầm non", "rawName": "Đề Cương Xây Dựng Môi Trường Giáo Dục Trong trường mầm non", "category": "Luật & Xã Hội", "discipline": "SU_PHAM", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.7, "reviewsCount": 168, "downloads": "2.9k+", "price": 50000, "originalPrice": 140000, "badge": "Chuẩn Đề Thi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["xdmtgdttmn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1nFJwmjm0Tup_6v-yVvOpw0-mDZ7ZCAf3niUj31wwFUQ", "isReal": true, "university": "hnue", "driveType": "file"}, {"id": "REAL-DOC-104", "code": "XLTHS", "baseName": "Đề Cương Xử Lý Tín Hiệu số", "rawName": "Đề Cương Xử Lý Tín Hiệu số.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 20, "rating": 4.7, "reviewsCount": 126, "downloads": "1.5k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["xlths"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1qXIuHQ3Y0-mX_5uhepud0udywq6rVdr9", "isReal": true, "university": "uet", "driveType": "file"}, {"id": "REAL-DOC-105", "code": "DHUD", "baseName": "Đề Cương Đồ Họa Ứng Dụng", "rawName": "Đề Cương Đồ Họa Ứng Dụng.docx", "category": "Công Nghệ & Kỹ Thuật", "discipline": "CONG_NGHE", "icon": "laptop", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 44, "rating": 4.8, "reviewsCount": 103, "downloads": "1.6k+", "price": 50000, "originalPrice": 95000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "aliases": ["dhud"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "11C_lGEaDOo1jGWEkUZGoLeDiknMbOwy1", "isReal": true, "university": "ptit", "driveType": "file"}, {"id": "REAL-DOC-052", "code": "DTDCKTS", "baseName": "Đề Thi & Đề Cương KINH TẾ SỐ", "rawName": "Đề Thi & Đề Cương KINH TẾ SỐ", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.8, "reviewsCount": 97, "downloads": "1.3k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Đề Thi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["dtdckts", "tkts"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1uEGYhDVHFHiVbXc_LyAZGCZW8Q7W9BRsUy5y3IUSOb0", "isReal": true, "university": "ftu", "driveType": "file"}, {"id": "REAL-DOC-168", "code": "GDTMQT", "baseName": "Đề Cương Giao Dịch Thương Mại Quốc Tế - 20 Bài Tập Tính Toán Chuyên Sâu", "rawName": "Đề Cương Giao Dịch Thương Mại Quốc Tế - 20 Bài Tập Tính Toán Chuyên Sâu", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["gdtmqt", "gdtmqt2ttcs"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Xk-wDZt2z4hiMX1a-45LIck69oh0WkFd", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-169", "code": "DTVHCTNVNCTN", "baseName": "Đề Cương Đặc Trưng Văn Hóa Các Tộc Người Việt Nam (120 Câu Trắc Nghiệm)", "rawName": "Đề Cương Đặc Trưng Văn Hóa Các Tộc Người Việt Nam (120 Câu Trắc Nghiệm)", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["dtvhctnvnctn", "dtvhctnvn1ctn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1ayaGAKtZDnz40ChOFwEncaqfoYrSKF9n", "isReal": true, "university": "ussh", "driveType": "file"}, {"id": "REAL-DOC-170", "code": "XTB200", "baseName": "Đề Cương Xúc Tiến Bán (200 Câu Trắc Nghiệm Độ Khó Tăng Dần)", "rawName": "Đề Cương Xúc Tiến Bán (200 Câu Trắc Nghiệm Độ Khó Tăng Dần)", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["xtb200", "xtb2ctndktd"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "15TfG2zdHOpQO4eFaaiB1OWX3iq9zJekl", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-171", "code": "DTQT", "baseName": "Đề Cương Đầu Tư Quốc Tế", "rawName": "Đề Cương Đầu Tư Quốc Tế", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["dtqt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1MMpt8ZGkDP-s63NbPnb21qEVMLx2uj4V", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-172", "code": "VTVBHTNT", "baseName": "Đề Cương Vận Tải Và Bảo Hiểm Trong Ngoại Thương", "rawName": "Đề Cương Vận Tải Và Bảo Hiểm Trong Ngoại Thương", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["vtvbhtnt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1hPgwpiuxQIttDzRANclE-dGtjvO8Xc5t", "isReal": true, "university": "hvtc", "driveType": "file"}, {"id": "REAL-DOC-173", "code": "PTDL", "baseName": "Đề Cương Phân Tích Dữ Liệu (FIN749)", "rawName": "Đề Cương Phân Tích Dữ Liệu (FIN749)", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["ptdl", "tdlf", "fin749", "phan tich du lieu"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "19OfPt7Vrvd-R2-SeGNsDx4pjrZinbUgQ", "isReal": true, "university": "hvtc", "driveType": "file"}, {"id": "REAL-DOC-174", "code": "THUDYH", "baseName": "Đề Cương Tin Học Ứng Dụng Y Học", "rawName": "Đề Cương Tin Học Ứng Dụng Y Học", "category": "Y Dược & Sức Khỏe", "discipline": "Y_DUOC", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["thudyh", "tudy"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1LZaykGBaRP9-TKciNA7-UnvxbZh2l0o8", "isReal": true, "university": "hmu", "driveType": "file"}, {"id": "REAL-DOC-175", "code": "SKCD", "baseName": "Đề cương Ôn tập - Sức khỏe Cộng đồng", "rawName": "Đề cương Ôn tập - Sức khỏe Cộng đồng", "category": "Y Dược & Sức Khỏe", "discipline": "Y_DUOC", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["skcd"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1tBXGATduPdVqiGZCNMAbdm2uPbl2vJ85", "isReal": true, "university": "hmu", "driveType": "file"}, {"id": "REAL-DOC-176", "code": "DCVH", "baseName": "Đề Cương Đại Cương Văn Hóa", "rawName": "Đề Cương Đại Cương Văn Hóa", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["dcvh", "dvh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Ym3TVoMuEYr64vMtnoT3eHVRfj73SVHf", "isReal": true, "university": "ussh", "driveType": "file"}, {"id": "REAL-DOC-177", "code": "TCVHVTT", "baseName": "Đề Cương Tổ Chức Văn Hóa Và Truyền Thông", "rawName": "Đề Cương Tổ Chức Văn Hóa Và Truyền Thông", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["tcvhvtt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1j5hNK0xn-MjvF0sP2-I4mfEejAP8k5E7", "isReal": true, "university": "ussh", "driveType": "file"}, {"id": "REAL-DOC-178", "code": "LSD", "baseName": "Đề cương ôn tập Lịch sử Đảng", "rawName": "Đề cương ôn tập Lịch sử Đảng", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["lsd", "lsdcsvn", "lich su dang cong san viet nam"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1047qZumw4PMUhBugwJLpN4_6vuR0VfxUDpnhrTW8SZY", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-179", "code": "LSD2", "baseName": "Đề Cương Lịch Sử Đảng", "rawName": "Đề Cương Lịch Sử Đảng", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["lsd2", "lsd", "lsdcsvn", "lich su dang cong san viet nam"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1dcg0fwuIL16oYysDffJxHKG2e00k-0-PVMxNc9iQPvQ", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-180", "code": "PTHDKD2", "baseName": "Đề Cương Phân Tích Hoạt Động Kinh Doanh", "rawName": "Đề Cương Phân Tích Hoạt Động Kinh Doanh", "category": "Marketing & Quản Trị", "discipline": "QUAN_TRI", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 4.9, "reviewsCount": 96, "downloads": "1.8k+", "price": 50000, "originalPrice": 135000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Ngân Hàng Câu Hỏi", "Đáp Án Chi Tiết"], "aliases": ["pthdkd2", "thdkd", "pthdkd", "phan tich hoat dong kinh doanh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1IxFN366n9VQXgXVgcymeanyaMnZxBm-9", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-LIVE-191", "code": "UDTMDTKDLT", "baseName": "Đề Cương Ứng Dụng Thương Mại Điện Tử Trong Kinh Doanh Lưu Trú", "rawName": "Đề Cương Ứng Dụng Thương Mại Điện Tử Trong Kinh Doanh Lưu Trú.docx", "category": "Du Lịch & Khách Sạn", "discipline": "DU_LICH", "icon": "chart", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 86, "downloads": "1.9k+", "price": 50000, "originalPrice": 120000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Bài Tập & Lời Giải", "Chuẩn Bản Quyền"], "aliases": ["udtmdt", "kinh doanh luu tru", "tmdt luu tru"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1xDOHj6ltvNHhHjO1GYjeGp471TywcxUn", "isReal": true, "university": "neu", "driveType": "file"}, {"id": "REAL-DOC-LIVE-192", "code": "LLPPGDTC", "baseName": "Đề Cương Lý Luận Và Phương Pháp Giáo Dục Thể Chất Cho Trẻ Mầm Non", "rawName": "Đề Cương Lý Luận Và Phương Pháp Giáo Dục Thể Chất Cho Trẻ Mầm Non.docx", "category": "Sư Phạm & Mầm Non", "discipline": "SU_PHAM", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 34, "rating": 4.9, "reviewsCount": 94, "downloads": "2.1k+", "price": 50000, "originalPrice": 120000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Câu Hỏi Tự Luận & Vấn Đáp", "Chuẩn Bản Quyền"], "aliases": ["llppgdtc", "giao duc the chat mam non"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1hMS_Vco3YivaeJCwQo4Fjv-W_L10rdME", "isReal": true, "university": "hnue", "driveType": "file"}, {"id": "REAL-DOC-LIVE-193", "code": "HVCNMTXH", "baseName": "Đề Cương Hành Vi Con Người Và Môi Trường Xã Hội", "rawName": "Đề Cương Hành Vi Con Người Và Môi Trường Xã Hội .docx", "category": "Luật & Xã Hội", "discipline": "XA_HOI", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 30, "rating": 4.8, "reviewsCount": 78, "downloads": "1.6k+", "price": 50000, "originalPrice": 115000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Bài Tập & Lời Giải", "Chuẩn Bản Quyền"], "aliases": ["hvcnmtxh", "hanh vi con nguoi"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "10D9i0xwWK44hB4ZJPUgC32F8FDJPukvo", "isReal": true, "university": "ussh", "driveType": "file"}, {"id": "REAL-DOC-LIVE-194", "code": "KTSTVB", "baseName": "Đề Cương Kỹ Thuật Soạn Thảo Văn Bản", "rawName": "Đề Cương Kỹ Thuật Soạn Thảo Văn Bản.docx", "category": "Luật & Hành Chính", "discipline": "LUAT", "icon": "scale", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.9, "reviewsCount": 112, "downloads": "2.4k+", "price": 50000, "originalPrice": 120000, "badge": "Mới Cập Nhật", "tags": ["Trọng Tâm Ôn Thi", "Bài Tập & Lời Giải", "Chuẩn Bản Quyền"], "aliases": ["ktstvb", "soan thao van ban"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "13mPFBaKLQtEG0DW2kNWd855xyUSWkN7p", "isReal": true, "university": "ussh", "driveType": "file"}, {"id": "REAL-DOC-LIVE-195", "code": "VLDC", "baseName": "Đề Cương Vật Lý Đại Cương", "rawName": "Đề Cương Vật Lý Đại Cương", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "brain", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.9, "reviewsCount": 145, "downloads": "3.1k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "aliases": ["vldc", "vat ly dai cuong"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1tW39ksvbPlN-RFJ7lK9L4FZWZMm7uKtkhvgVTdAEXy8", "isReal": true, "university": "bkhn", "driveType": "file"}, {"id": "REAL-DOC-LIVE-196", "code": "NLKT_NEW", "baseName": "Đề Cương Nguyên Lý Kế Toán", "rawName": "Đề Cương Nguyên Lý Kế Toán .docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "coin", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 5.0, "reviewsCount": 164, "downloads": "3.9k+", "price": 50000, "originalPrice": 130000, "badge": "Best Seller", "tags": ["Hệ Thống Định Khoản", "Bài Tập & Lời Giải"], "aliases": ["nlkt", "nguyen ly ke toan"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1sR5N9OAlaR7invKnGVM9hQtguyefToY_", "isReal": true, "university": "neu", "driveType": "file"}];
const DOCUMENTS_DATABASE = [{"id": "DOC-KTL-01", "code": "KTL301", "baseName": "Kinh Tế Lượng Ứng Dụng (Full EViews & Stata)", "category": "Kinh Tế & Thống Kê", "icon": "", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-sky-300", "pages": 48, "rating": 4.7, "reviewsCount": 168, "downloads": "2.8k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Đầy đủ các dạng bài tập hồi quy tuyến tính, kiểm định giả thuyết F, t-test, hiện tượng đa cộng tuyến, phương sai sai số thay đổi, tự tương quan.", "university": "neu"}, {"id": "DOC-MLN-02", "code": "MLN101", "baseName": "Triết Học Mác - Lênin (Sơ Đồ Tư Duy & Mẹo Nhớ)", "category": "Các Môn Đại Cương", "icon": "", "gradient": "from-rose-950 via-slate-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 46, "rating": 4.9, "reviewsCount": 38, "downloads": "4.5k+", "price": 50000, "originalPrice": 110000, "badge": "Best Seller", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Hệ thống hóa toàn bộ kiến thức Triết học từ CNDV biện chứng đến CNDV lịch sử. Dàn bài phân tích liên hệ thực tiễn bản thân & kinh tế.", "university": "neu"}, {"id": "DOC-MKT-03", "code": "MKT201", "baseName": "Marketing Căn Bản (Frameworks 4P/7P & Case Study ĐMX)", "category": "Marketing & Quản Trị", "icon": "", "gradient": "from-emerald-950 via-teal-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 36, "rating": 4.7, "reviewsCount": 112, "downloads": "1.9k+", "price": 50000, "originalPrice": 100000, "badge": "Đề Mới 2026", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Đề cương chuẩn kiến thức Kotler, hành vi người tiêu dùng, định vị STP, chiến lược sản phẩm, giá, kênh và truyền thông IMC.", "university": "neu"}, {"id": "DOC-TCDN-04", "code": "TCD302", "baseName": "Tài Chính Doanh Nghiệp (Báo Cáo Tài Chính & NPV/IRR)", "category": "Tài Chính - Ngân Hàng", "icon": "", "gradient": "from-amber-950 via-slate-950 to-[#0A143D]", "accentColor": "text-yellow-300", "pages": 48, "rating": 4.7, "reviewsCount": 39, "downloads": "3.1k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 99%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Dòng tiền dự án, định giá chứng khoán, chi phí vốn WACC, cơ cấu vốn tối ưu, đòn bẩy kinh doanh và tài chính.", "university": "ftu"}, {"id": "DOC-VIMO-05", "code": "ECO102", "baseName": "Kinh Tế Vi Mô 1 & 2 (Đồ Thị Co Giãn & Tối Ưu Hóa)", "category": "Kinh Tế & Thống Kê", "icon": "", "gradient": "from-cyan-950 via-blue-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 44, "rating": 4.7, "reviewsCount": 70, "downloads": "2.4k+", "price": 50000, "originalPrice": 120000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Hệ thống toàn bộ cung cầu, độ co giãn, thặng dư tiêu dùng, tối ưu hóa chi phí ngắn/dài hạn, các cấu trúc thị trường.", "university": "ftu"}, {"id": "DOC-LUAT-06", "code": "LAW202", "baseName": "Pháp Luật Đại Cương & Luật Kinh Tế (Tình Huống & Án Lệ)", "category": "Pháp Luật", "icon": "", "gradient": "from-purple-950 via-slate-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 34, "rating": 4.7, "reviewsCount": 105, "downloads": "1.7k+", "price": 50000, "originalPrice": 120000, "badge": "Có Đáp Án Case", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Lý luận nhà nước và pháp luật, Luật Doanh nghiệp, Luật Thương mại, giải quyết tranh chấp kinh doanh và hợp đồng.", "university": "bkhn"}, {"id": "DOC-QTH-07", "code": "MAN101", "baseName": "Quản Trị Học Căn Bản (4 Chức Năng POLC & SWOT)", "category": "Marketing & Quản Trị", "icon": "", "gradient": "from-blue-950 via-slate-950 to-[#0A143D]", "accentColor": "text-sky-300", "pages": 40, "rating": 4.9, "reviewsCount": 172, "downloads": "1.5k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Giáo Trình", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Bao quát 4 chức năng cốt lõi: Hoạch định chiến lược, Thiết kế cơ cấu tổ chức, Phong cách lãnh đạo, Hệ thống kiểm soát.", "university": "tmu"}, {"id": "DOC-IT-08", "code": "IT205", "baseName": "Cơ Sở Dữ Liệu & SQL Chuẩn (Thực Hành Truy Vấn + ERD)", "category": "Công Nghệ & Kỹ Thuật", "icon": "", "gradient": "from-emerald-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 28, "rating": 4.6, "reviewsCount": 152, "downloads": "2.1k+", "price": 50000, "originalPrice": 95000, "badge": "Code & Lời Giải", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "university": "bkhn"}, {"id": "DOC-1001", "code": "SUB923", "baseName": "Phương Pháp Giảng Dạy (Sơ Đồ Tư Duy)", "category": "Sư phạm", "icon": "", "gradient": "from-blue-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 28, "rating": 4.7, "reviewsCount": 38, "downloads": "1.5k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 99%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Phương Pháp Giảng Dạy cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hcmue"}, {"id": "DOC-1002", "code": "SUB425", "baseName": "Quản Trị Nhà Hàng (Full Đáp Án)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-teal-950 via-purple-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 38, "rating": 4.8, "reviewsCount": 83, "downloads": "4.2k+", "price": 50000, "originalPrice": 150000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Quản Trị Nhà Hàng cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tmu"}, {"id": "DOC-1003", "code": "SUB211", "baseName": "Tiếng Anh Chuyên Ngành (Full Đáp Án)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-teal-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 32, "rating": 4.9, "reviewsCount": 128, "downloads": "2.2k+", "price": 50000, "originalPrice": 120000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Tiếng Anh Chuyên Ngành cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ulis"}, {"id": "DOC-1004", "code": "SUB431", "baseName": "Phương Pháp Giảng Dạy (Sơ Đồ Tư Duy)", "category": "Sư phạm", "icon": "", "gradient": "from-purple-950 via-teal-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 44, "rating": 4.7, "reviewsCount": 188, "downloads": "4.2k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 99%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Phương Pháp Giảng Dạy cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ued"}, {"id": "DOC-1005", "code": "SUB154", "baseName": "Logic Học (Full Đáp Án)", "category": "Đại cương", "icon": "", "gradient": "from-amber-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 4.6, "reviewsCount": 109, "downloads": "2.4k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 99%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Logic Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ftu"}, {"id": "DOC-1006", "code": "SUB171", "baseName": "Kinh Tế Lượng (Đề Thi Cuối Kỳ)", "category": "Kinh tế", "icon": "", "gradient": "from-indigo-950 via-teal-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 38, "rating": 4.6, "reviewsCount": 51, "downloads": "3.6k+", "price": 50000, "originalPrice": 135000, "badge": "Đề Mới 2026", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Kinh Tế Lượng cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tmu"}, {"id": "DOC-1007", "code": "SUB241", "baseName": "Tiếng Hàn TOPIK (Tóm Tắt Ngắn Gọn)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-cyan-950 via-slate-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 40, "rating": 4.6, "reviewsCount": 74, "downloads": "3.5k+", "price": 50000, "originalPrice": 140000, "badge": "Đề Mới 2026", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Tiếng Hàn TOPIK cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ftu"}, {"id": "DOC-1008", "code": "SUB378", "baseName": "Quản Trị Nhà Hàng (Đề Thi Cuối Kỳ)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-purple-950 via-teal-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 22, "rating": 4.7, "reviewsCount": 146, "downloads": "4.5k+", "price": 50000, "originalPrice": 120000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Quản Trị Nhà Hàng cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ussh"}, {"id": "DOC-1009", "code": "SUB272", "baseName": "Tiếng Nhật N3/N4 (Đề Thi Cuối Kỳ)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-indigo-950 via-amber-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 22, "rating": 4.7, "reviewsCount": 65, "downloads": "4.4k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 99%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Tiếng Nhật N3/N4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dav"}, {"id": "DOC-1010", "code": "SUB446", "baseName": "Luật Thương Mại Quốc Tế (Sơ Đồ Tư Duy)", "category": "Luật", "icon": "", "gradient": "from-purple-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 20, "rating": 4.9, "reviewsCount": 67, "downloads": "3.4k+", "price": 50000, "originalPrice": 125000, "badge": "Có Đáp Án Case", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Luật Thương Mại Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hlu"}, {"id": "DOC-1011", "code": "SUB570", "baseName": "Địa Lý Du Lịch (Trắc Nghiệm & Tự Luận)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-amber-950 via-rose-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 34, "rating": 4.7, "reviewsCount": 145, "downloads": "3.4k+", "price": 50000, "originalPrice": 110000, "badge": "Có Đáp Án Case", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Địa Lý Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ntu"}, {"id": "DOC-1012", "code": "SUB202", "baseName": "Tiếng Trung HSK4 (Chi Tiết Phụ)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-indigo-950 via-purple-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 24, "rating": 4.8, "reviewsCount": 50, "downloads": "3.7k+", "price": 50000, "originalPrice": 110000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Tiếng Trung HSK4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ussh"}, {"id": "DOC-1013", "code": "SUB331", "baseName": "Triết Học Mác - Lênin (Chi Tiết Phụ)", "category": "Đại cương", "icon": "", "gradient": "from-cyan-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 46, "rating": 4.8, "reviewsCount": 70, "downloads": "3.9k+", "price": 50000, "originalPrice": 100000, "badge": "Code & Lời Giải", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Triết Học Mác - Lênin cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tmu"}, {"id": "DOC-1014", "code": "SUB130", "baseName": "Quản Trị Nhân Lực (Đề Thi Cuối Kỳ)", "category": "Quản trị", "icon": "", "gradient": "from-slate-950 via-teal-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 38, "rating": 4.6, "reviewsCount": 48, "downloads": "4.8k+", "price": 50000, "originalPrice": 120000, "badge": "Code & Lời Giải", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Quản Trị Nhân Lực cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ueh"}, {"id": "DOC-1015", "code": "SUB786", "baseName": "Luật Thương Mại Quốc Tế (Trắc Nghiệm & Tự Luận)", "category": "Luật", "icon": "", "gradient": "from-blue-950 via-teal-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 26, "rating": 4.9, "reviewsCount": 61, "downloads": "2.8k+", "price": 50000, "originalPrice": 150000, "badge": "Code & Lời Giải", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Luật Thương Mại Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "uel"}, {"id": "DOC-1016", "code": "SUB801", "baseName": "Tài Chính Tiền Tệ (Đề Thi Cuối Kỳ)", "category": "Kinh tế", "icon": "", "gradient": "from-blue-950 via-blue-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 32, "rating": 4.6, "reviewsCount": 84, "downloads": "2.4k+", "price": 50000, "originalPrice": 110000, "badge": "Đề Mới 2026", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Tài Chính Tiền Tệ cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hvtc"}, {"id": "DOC-1017", "code": "SUB501", "baseName": "Tiếng Hàn TOPIK (Tóm Tắt Ngắn Gọn)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-rose-950 via-rose-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 30, "rating": 4.7, "reviewsCount": 184, "downloads": "4.1k+", "price": 50000, "originalPrice": 150000, "badge": "Best Seller", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Tiếng Hàn TOPIK cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hcmue"}, {"id": "DOC-1018", "code": "SUB880", "baseName": "Địa Lý Du Lịch (Sơ Đồ Tư Duy)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-purple-950 via-purple-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 36, "rating": 5.0, "reviewsCount": 159, "downloads": "3.8k+", "price": 50000, "originalPrice": 120000, "badge": "Trúng Tủ 99%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Địa Lý Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vanlang"}, {"id": "DOC-1019", "code": "SUB662", "baseName": "Phương Pháp Giảng Dạy (Tóm Tắt Ngắn Gọn)", "category": "Sư phạm", "icon": "", "gradient": "from-cyan-950 via-blue-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 46, "rating": 4.9, "reviewsCount": 126, "downloads": "1.1k+", "price": 50000, "originalPrice": 100000, "badge": "Chuẩn Giáo Trình", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Phương Pháp Giảng Dạy cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dhhp"}, {"id": "DOC-1020", "code": "SUB245", "baseName": "Chủ Nghĩa Xã Hội Khoa Học (Full Đáp Án)", "category": "Đại cương", "icon": "", "gradient": "from-indigo-950 via-amber-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 22, "rating": 4.8, "reviewsCount": 166, "downloads": "2.3k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Giáo Trình", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Chủ Nghĩa Xã Hội Khoa Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hvtc"}, {"id": "DOC-1021", "code": "SUB973", "baseName": "Thương Mại Điện Tử (Chi Tiết Phụ)", "category": "Quản trị", "icon": "", "gradient": "from-amber-950 via-blue-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 36, "rating": 5.0, "reviewsCount": 162, "downloads": "3.4k+", "price": 50000, "originalPrice": 140000, "badge": "Code & Lời Giải", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Thương Mại Điện Tử cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ufm"}, {"id": "DOC-1022", "code": "SUB343", "baseName": "Đánh Giá Trong Giáo Dục (Trắc Nghiệm & Tự Luận)", "category": "Sư phạm", "icon": "", "gradient": "from-slate-950 via-blue-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 40, "rating": 5.0, "reviewsCount": 85, "downloads": "3.5k+", "price": 50000, "originalPrice": 135000, "badge": "Chuẩn Giáo Trình", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Đánh Giá Trong Giáo Dục cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hongduc"}, {"id": "DOC-1023", "code": "SUB889", "baseName": "Chủ Nghĩa Xã Hội Khoa Học (Trắc Nghiệm & Tự Luận)", "category": "Đại cương", "icon": "", "gradient": "from-blue-950 via-teal-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 32, "rating": 4.6, "reviewsCount": 111, "downloads": "2.7k+", "price": 50000, "originalPrice": 110000, "badge": "Best Seller", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Chủ Nghĩa Xã Hội Khoa Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ueh"}, {"id": "DOC-1024", "code": "SUB270", "baseName": "Xác Suất Thống Kê (Sơ Đồ Tư Duy)", "category": "Đại cương", "icon": "", "gradient": "from-purple-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 30, "rating": 4.6, "reviewsCount": 45, "downloads": "3.0k+", "price": 50000, "originalPrice": 120000, "badge": "Có Đáp Án Case", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Xác Suất Thống Kê cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ba"}, {"id": "DOC-1025", "code": "SUB441", "baseName": "Lập Trình C/C++ (Đề Thi Cuối Kỳ)", "category": "Công nghệ", "icon": "", "gradient": "from-blue-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 44, "rating": 4.9, "reviewsCount": 125, "downloads": "3.6k+", "price": 50000, "originalPrice": 125000, "badge": "Đề Mới 2026", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Lập Trình C/C++ cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "uet"}, {"id": "DOC-1026", "code": "SUB303", "baseName": "Lịch Sử Đảng Cộng Sản Việt Nam (Sơ Đồ Tư Duy)", "category": "Đại cương", "icon": "", "gradient": "from-blue-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 26, "rating": 4.9, "reviewsCount": 77, "downloads": "1.8k+", "price": 50000, "originalPrice": 95000, "badge": "Best Seller", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Lịch Sử Đảng Cộng Sản Việt Nam cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dav"}, {"id": "DOC-1027", "code": "SUB470", "baseName": "Thương Mại Điện Tử (Tóm Tắt Ngắn Gọn)", "category": "Quản trị", "icon": "", "gradient": "from-purple-950 via-teal-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 48, "rating": 5.0, "reviewsCount": 110, "downloads": "4.7k+", "price": 50000, "originalPrice": 125000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Thương Mại Điện Tử cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "thanglong"}, {"id": "DOC-1028", "code": "SUB169", "baseName": "Luật Thương Mại Quốc Tế (Sơ Đồ Tư Duy)", "category": "Luật", "icon": "", "gradient": "from-slate-950 via-purple-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 24, "rating": 4.7, "reviewsCount": 134, "downloads": "4.1k+", "price": 50000, "originalPrice": 110000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Luật Thương Mại Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "neu"}, {"id": "DOC-1029", "code": "SUB190", "baseName": "Kinh Tế Quốc Tế (Full Đáp Án)", "category": "Kinh tế", "icon": "", "gradient": "from-cyan-950 via-amber-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 52, "rating": 4.9, "reviewsCount": 131, "downloads": "1.4k+", "price": 50000, "originalPrice": 135000, "badge": "Trúng Tủ 98%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Kinh Tế Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}, {"id": "DOC-1030", "code": "SUB709", "baseName": "An Toàn Thông Tin (Trắc Nghiệm & Tự Luận)", "category": "Công nghệ", "icon": "", "gradient": "from-teal-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 20, "rating": 5.0, "reviewsCount": 65, "downloads": "4.6k+", "price": 50000, "originalPrice": 95000, "badge": "Trúng Tủ 99%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu An Toàn Thông Tin cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ptit"}, {"id": "DOC-1031", "code": "SUB758", "baseName": "Lập Trình Python (Đề Thi Cuối Kỳ)", "category": "Công nghệ", "icon": "", "gradient": "from-cyan-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 24, "rating": 4.8, "reviewsCount": 55, "downloads": "2.3k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Giáo Trình", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Lập Trình Python cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "thanglong"}, {"id": "DOC-1032", "code": "SUB809", "baseName": "Lập Trình C/C++ (Trắc Nghiệm & Tự Luận)", "category": "Công nghệ", "icon": "", "gradient": "from-emerald-950 via-amber-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 46, "rating": 4.8, "reviewsCount": 117, "downloads": "1.3k+", "price": 50000, "originalPrice": 130000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Lập Trình C/C++ cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hutech"}, {"id": "DOC-1033", "code": "SUB221", "baseName": "Logic Học (Trắc Nghiệm & Tự Luận)", "category": "Đại cương", "icon": "", "gradient": "from-blue-950 via-slate-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 36, "rating": 4.6, "reviewsCount": 176, "downloads": "1.4k+", "price": 50000, "originalPrice": 95000, "badge": "Đề Mới 2026", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Logic Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "uet"}, {"id": "DOC-1034", "code": "SUB369", "baseName": "Tiếng Anh Thương Mại (Chi Tiết Phụ)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-emerald-950 via-teal-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 44, "rating": 4.8, "reviewsCount": 38, "downloads": "4.9k+", "price": 50000, "originalPrice": 110000, "badge": "Best Seller", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Tiếng Anh Thương Mại cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "huflit"}, {"id": "DOC-1035", "code": "SUB642", "baseName": "Luật Hình Sự (Chi Tiết Phụ)", "category": "Luật", "icon": "", "gradient": "from-slate-950 via-purple-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 28, "rating": 4.6, "reviewsCount": 105, "downloads": "4.9k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 98%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Luật Hình Sự cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ftu"}, {"id": "DOC-1036", "code": "SUB525", "baseName": "Bảo Hiểm (Đề Thi Cuối Kỳ)", "category": "Kinh tế", "icon": "", "gradient": "from-purple-950 via-blue-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 30, "rating": 4.6, "reviewsCount": 152, "downloads": "2.1k+", "price": 50000, "originalPrice": 150000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Bảo Hiểm cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hutech"}, {"id": "DOC-1037", "code": "SUB859", "baseName": "Marketing Quốc Tế (Đề Thi Cuối Kỳ)", "category": "Quản trị", "icon": "", "gradient": "from-indigo-950 via-amber-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 28, "rating": 4.9, "reviewsCount": 131, "downloads": "4.3k+", "price": 50000, "originalPrice": 135000, "badge": "Chuẩn Giáo Trình", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Marketing Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hou"}, {"id": "DOC-1038", "code": "SUB961", "baseName": "Marketing Quốc Tế (Chi Tiết Phụ)", "category": "Quản trị", "icon": "", "gradient": "from-emerald-950 via-amber-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 38, "rating": 4.7, "reviewsCount": 68, "downloads": "2.8k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 99%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Marketing Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "bkhn"}, {"id": "DOC-1039", "code": "SUB584", "baseName": "Lập Trình C/C++ (Đề Thi Cuối Kỳ)", "category": "Công nghệ", "icon": "", "gradient": "from-purple-950 via-amber-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 36, "rating": 4.8, "reviewsCount": 175, "downloads": "1.6k+", "price": 50000, "originalPrice": 95000, "badge": "Trúng Tủ 99%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Lập Trình C/C++ cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vanlang"}, {"id": "DOC-1040", "code": "SUB554", "baseName": "Lịch Sử Đảng Cộng Sản Việt Nam (Sơ Đồ Tư Duy)", "category": "Đại cương", "icon": "", "gradient": "from-cyan-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 52, "rating": 4.9, "reviewsCount": 90, "downloads": "4.4k+", "price": 50000, "originalPrice": 150000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Lịch Sử Đảng Cộng Sản Việt Nam cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ueb"}, {"id": "DOC-1041", "code": "SUB290", "baseName": "Luật Kinh Tế (Đề Thi Cuối Kỳ)", "category": "Luật", "icon": "", "gradient": "from-slate-950 via-blue-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 38, "rating": 4.7, "reviewsCount": 172, "downloads": "3.8k+", "price": 50000, "originalPrice": 150000, "badge": "Best Seller", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Luật Kinh Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tmu"}, {"id": "DOC-1042", "code": "SUB608", "baseName": "Nghiệp Vụ Hướng Dẫn (Full Đáp Án)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-blue-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 20, "rating": 4.7, "reviewsCount": 94, "downloads": "3.2k+", "price": 50000, "originalPrice": 100000, "badge": "Có Đáp Án Case", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Nghiệp Vụ Hướng Dẫn cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hutech"}, {"id": "DOC-1043", "code": "SUB400", "baseName": "An Toàn Thông Tin (Sơ Đồ Tư Duy)", "category": "Công nghệ", "icon": "", "gradient": "from-emerald-950 via-amber-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 22, "rating": 4.8, "reviewsCount": 99, "downloads": "2.2k+", "price": 50000, "originalPrice": 100000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu An Toàn Thông Tin cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "eaut"}, {"id": "DOC-1044", "code": "SUB569", "baseName": "Tiếng Nhật N3/N4 (Tóm Tắt Ngắn Gọn)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-emerald-950 via-rose-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 26, "rating": 5.0, "reviewsCount": 152, "downloads": "3.2k+", "price": 50000, "originalPrice": 95000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Tiếng Nhật N3/N4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vanlang"}, {"id": "DOC-1045", "code": "SUB264", "baseName": "Quản Trị Khách Sạn (Trắc Nghiệm & Tự Luận)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-blue-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 52, "rating": 4.6, "reviewsCount": 105, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Best Seller", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Quản Trị Khách Sạn cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hou"}, {"id": "DOC-1046", "code": "SUB599", "baseName": "Luật Thương Mại Quốc Tế (Chi Tiết Phụ)", "category": "Luật", "icon": "", "gradient": "from-amber-950 via-teal-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 38, "rating": 4.6, "reviewsCount": 91, "downloads": "3.2k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 99%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Luật Thương Mại Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hou"}, {"id": "DOC-1047", "code": "SUB777", "baseName": "An Toàn Thông Tin (Trắc Nghiệm & Tự Luận)", "category": "Công nghệ", "icon": "", "gradient": "from-rose-950 via-blue-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 34, "rating": 4.7, "reviewsCount": 116, "downloads": "2.8k+", "price": 50000, "originalPrice": 130000, "badge": "Code & Lời Giải", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu An Toàn Thông Tin cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "phenikaa"}, {"id": "DOC-1048", "code": "SUB843", "baseName": "Giáo Dục Học (Full Đáp Án)", "category": "Sư phạm", "icon": "", "gradient": "from-rose-950 via-rose-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 32, "rating": 4.6, "reviewsCount": 137, "downloads": "4.6k+", "price": 50000, "originalPrice": 140000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Giáo Dục Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vinhuni"}, {"id": "DOC-1049", "code": "SUB228", "baseName": "Tư Tưởng Hồ Chí Minh (Tóm Tắt Ngắn Gọn)", "category": "Đại cương", "icon": "", "gradient": "from-purple-950 via-amber-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 44, "rating": 4.6, "reviewsCount": 113, "downloads": "2.7k+", "price": 50000, "originalPrice": 115000, "badge": "Đề Mới 2026", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Tư Tưởng Hồ Chí Minh cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ulis"}, {"id": "DOC-1050", "code": "SUB963", "baseName": "Lịch Sử Đảng Cộng Sản Việt Nam (Chi Tiết Phụ)", "category": "Đại cương", "icon": "", "gradient": "from-slate-950 via-blue-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 24, "rating": 4.8, "reviewsCount": 43, "downloads": "3.3k+", "price": 50000, "originalPrice": 120000, "badge": "Đề Mới 2026", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Lịch Sử Đảng Cộng Sản Việt Nam cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ussh"}, {"id": "DOC-1051", "code": "SUB944", "baseName": "Quản Trị Nhà Hàng (Tóm Tắt Ngắn Gọn)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-slate-950 via-rose-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 40, "rating": 4.6, "reviewsCount": 82, "downloads": "4.5k+", "price": 50000, "originalPrice": 115000, "badge": "Code & Lời Giải", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Quản Trị Nhà Hàng cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}, {"id": "DOC-1052", "code": "SUB841", "baseName": "Tâm Lý Học Sư Phạm (Trắc Nghiệm & Tự Luận)", "category": "Sư phạm", "icon": "", "gradient": "from-cyan-950 via-blue-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 30, "rating": 4.8, "reviewsCount": 164, "downloads": "1.5k+", "price": 50000, "originalPrice": 130000, "badge": "Code & Lời Giải", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Tâm Lý Học Sư Phạm cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vanlang"}, {"id": "DOC-1053", "code": "SUB895", "baseName": "Luật Kinh Tế (Đề Thi Cuối Kỳ)", "category": "Luật", "icon": "", "gradient": "from-slate-950 via-slate-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 52, "rating": 4.7, "reviewsCount": 41, "downloads": "4.2k+", "price": 50000, "originalPrice": 95000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Luật Kinh Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}, {"id": "DOC-1054", "code": "SUB626", "baseName": "Thuế (Tóm Tắt Ngắn Gọn)", "category": "Kinh tế", "icon": "", "gradient": "from-blue-950 via-blue-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 20, "rating": 4.9, "reviewsCount": 115, "downloads": "3.2k+", "price": 50000, "originalPrice": 135000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Thuế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ba"}, {"id": "DOC-1055", "code": "SUB268", "baseName": "Đánh Giá Trong Giáo Dục (Trắc Nghiệm & Tự Luận)", "category": "Sư phạm", "icon": "", "gradient": "from-cyan-950 via-blue-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 48, "rating": 4.9, "reviewsCount": 151, "downloads": "4.4k+", "price": 50000, "originalPrice": 150000, "badge": "Có Đáp Án Case", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Đánh Giá Trong Giáo Dục cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hongduc"}, {"id": "DOC-1056", "code": "SUB671", "baseName": "Cơ Sở Dữ Liệu (Trắc Nghiệm & Tự Luận)", "category": "Công nghệ", "icon": "", "gradient": "from-rose-950 via-blue-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 28, "rating": 4.8, "reviewsCount": 69, "downloads": "1.9k+", "price": 50000, "originalPrice": 95000, "badge": "Code & Lời Giải", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Cơ Sở Dữ Liệu cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "duytan"}, {"id": "DOC-1057", "code": "SUB926", "baseName": "Triết Học Mác - Lênin (Trắc Nghiệm & Tự Luận)", "category": "Đại cương", "icon": "", "gradient": "from-indigo-950 via-amber-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 30, "rating": 4.8, "reviewsCount": 135, "downloads": "3.7k+", "price": 50000, "originalPrice": 125000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Triết Học Mác - Lênin cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ptit"}, {"id": "DOC-1058", "code": "SUB926", "baseName": "Tâm Lý Học Sư Phạm (Sơ Đồ Tư Duy)", "category": "Sư phạm", "icon": "", "gradient": "from-cyan-950 via-rose-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 20, "rating": 4.6, "reviewsCount": 94, "downloads": "1.6k+", "price": 50000, "originalPrice": 115000, "badge": "Đề Mới 2026", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Tâm Lý Học Sư Phạm cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tlu"}, {"id": "DOC-1059", "code": "SUB691", "baseName": "Kinh Tế Phát Triển (Đề Thi Cuối Kỳ)", "category": "Kinh tế", "icon": "", "gradient": "from-purple-950 via-teal-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 52, "rating": 4.9, "reviewsCount": 69, "downloads": "3.8k+", "price": 50000, "originalPrice": 150000, "badge": "Có Đáp Án Case", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Kinh Tế Phát Triển cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "humg"}, {"id": "DOC-1060", "code": "SUB580", "baseName": "Phương Pháp Giảng Dạy (Đề Thi Cuối Kỳ)", "category": "Sư phạm", "icon": "", "gradient": "from-slate-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 40, "rating": 4.7, "reviewsCount": 128, "downloads": "2.5k+", "price": 50000, "originalPrice": 120000, "badge": "Có Đáp Án Case", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Phương Pháp Giảng Dạy cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hcmue"}, {"id": "DOC-1061", "code": "SUB307", "baseName": "Đánh Giá Trong Giáo Dục (Tóm Tắt Ngắn Gọn)", "category": "Sư phạm", "icon": "", "gradient": "from-cyan-950 via-blue-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 40, "rating": 4.6, "reviewsCount": 161, "downloads": "3.7k+", "price": 50000, "originalPrice": 140000, "badge": "Code & Lời Giải", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Đánh Giá Trong Giáo Dục cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ued"}, {"id": "DOC-1062", "code": "SUB469", "baseName": "Luật Kinh Tế (Tóm Tắt Ngắn Gọn)", "category": "Luật", "icon": "", "gradient": "from-amber-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.6, "reviewsCount": 153, "downloads": "3.5k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 98%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Luật Kinh Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ulsa"}, {"id": "DOC-1063", "code": "SUB729", "baseName": "Tiếng Nhật N3/N4 (Full Đáp Án)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-cyan-950 via-blue-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 22, "rating": 4.7, "reviewsCount": 55, "downloads": "2.0k+", "price": 50000, "originalPrice": 125000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Tiếng Nhật N3/N4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "thanglong"}, {"id": "DOC-1064", "code": "SUB633", "baseName": "Cơ Sở Dữ Liệu (Chi Tiết Phụ)", "category": "Công nghệ", "icon": "", "gradient": "from-rose-950 via-rose-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 20, "rating": 4.9, "reviewsCount": 134, "downloads": "1.0k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 99%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Cơ Sở Dữ Liệu cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hou"}, {"id": "DOC-1065", "code": "SUB878", "baseName": "Luật Lao Động (Sơ Đồ Tư Duy)", "category": "Luật", "icon": "", "gradient": "from-indigo-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 44, "rating": 4.7, "reviewsCount": 134, "downloads": "4.8k+", "price": 50000, "originalPrice": 120000, "badge": "Best Seller", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Luật Lao Động cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ba"}, {"id": "DOC-1066", "code": "SUB242", "baseName": "Quản Trị Khách Sạn (Tóm Tắt Ngắn Gọn)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-rose-950 via-slate-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 26, "rating": 4.8, "reviewsCount": 175, "downloads": "3.3k+", "price": 50000, "originalPrice": 95000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Quản Trị Khách Sạn cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hoasen"}, {"id": "DOC-1067", "code": "SUB275", "baseName": "Phương Pháp Giảng Dạy (Tóm Tắt Ngắn Gọn)", "category": "Sư phạm", "icon": "", "gradient": "from-purple-950 via-teal-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 40, "rating": 4.7, "reviewsCount": 151, "downloads": "1.0k+", "price": 50000, "originalPrice": 110000, "badge": "Có Đáp Án Case", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Phương Pháp Giảng Dạy cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dhhp"}, {"id": "DOC-1068", "code": "SUB436", "baseName": "Logic Học (Đề Thi Cuối Kỳ)", "category": "Đại cương", "icon": "", "gradient": "from-rose-950 via-blue-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 34, "rating": 4.8, "reviewsCount": 62, "downloads": "4.8k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Logic Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hlu"}, {"id": "DOC-1069", "code": "SUB608", "baseName": "Cơ Sở Dữ Liệu (Đề Thi Cuối Kỳ)", "category": "Công nghệ", "icon": "", "gradient": "from-cyan-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 24, "rating": 4.8, "reviewsCount": 56, "downloads": "4.5k+", "price": 50000, "originalPrice": 110000, "badge": "Best Seller", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Cơ Sở Dữ Liệu cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}, {"id": "DOC-1070", "code": "SUB621", "baseName": "Tâm Lý Học Sư Phạm (Trắc Nghiệm & Tự Luận)", "category": "Sư phạm", "icon": "", "gradient": "from-purple-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 28, "rating": 4.9, "reviewsCount": 129, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Tâm Lý Học Sư Phạm cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hongduc"}, {"id": "DOC-1071", "code": "SUB116", "baseName": "Tài Chính Tiền Tệ (Tóm Tắt Ngắn Gọn)", "category": "Kinh tế", "icon": "", "gradient": "from-cyan-950 via-teal-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 32, "rating": 4.9, "reviewsCount": 84, "downloads": "1.2k+", "price": 50000, "originalPrice": 130000, "badge": "Best Seller", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Tài Chính Tiền Tệ cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ueh"}, {"id": "DOC-1072", "code": "SUB406", "baseName": "Marketing Quốc Tế (Trắc Nghiệm & Tự Luận)", "category": "Quản trị", "icon": "", "gradient": "from-rose-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 52, "rating": 4.6, "reviewsCount": 165, "downloads": "1.4k+", "price": 50000, "originalPrice": 120000, "badge": "Trúng Tủ 98%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Marketing Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "neu"}, {"id": "DOC-1073", "code": "SUB114", "baseName": "Lịch Sử Đảng Cộng Sản Việt Nam (Tóm Tắt Ngắn Gọn)", "category": "Đại cương", "icon": "", "gradient": "from-teal-950 via-purple-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 30, "rating": 4.6, "reviewsCount": 149, "downloads": "4.7k+", "price": 50000, "originalPrice": 135000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Lịch Sử Đảng Cộng Sản Việt Nam cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hutech"}, {"id": "DOC-1074", "code": "SUB106", "baseName": "Tư Tưởng Hồ Chí Minh (Tóm Tắt Ngắn Gọn)", "category": "Đại cương", "icon": "", "gradient": "from-teal-950 via-rose-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 26, "rating": 4.6, "reviewsCount": 87, "downloads": "4.0k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Tư Tưởng Hồ Chí Minh cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vanlang"}, {"id": "DOC-1075", "code": "SUB118", "baseName": "Địa Lý Du Lịch (Full Đáp Án)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-indigo-950 via-slate-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 22, "rating": 4.8, "reviewsCount": 39, "downloads": "4.8k+", "price": 50000, "originalPrice": 130000, "badge": "Best Seller", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Địa Lý Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "neu"}, {"id": "DOC-1076", "code": "SUB190", "baseName": "Logic Học (Tóm Tắt Ngắn Gọn)", "category": "Đại cương", "icon": "", "gradient": "from-purple-950 via-amber-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 46, "rating": 4.8, "reviewsCount": 180, "downloads": "4.8k+", "price": 50000, "originalPrice": 115000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Logic Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hoasen"}, {"id": "DOC-1077", "code": "SUB793", "baseName": "Xác Suất Thống Kê (Tóm Tắt Ngắn Gọn)", "category": "Đại cương", "icon": "", "gradient": "from-cyan-950 via-amber-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 34, "rating": 4.7, "reviewsCount": 100, "downloads": "2.8k+", "price": 50000, "originalPrice": 120000, "badge": "Code & Lời Giải", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Xác Suất Thống Kê cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dhhp"}, {"id": "DOC-1078", "code": "SUB713", "baseName": "Luật Thương Mại Quốc Tế (Full Đáp Án)", "category": "Luật", "icon": "", "gradient": "from-blue-950 via-rose-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 20, "rating": 4.8, "reviewsCount": 121, "downloads": "4.9k+", "price": 50000, "originalPrice": 140000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Luật Thương Mại Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tcnh_hn"}, {"id": "DOC-1079", "code": "SUB824", "baseName": "Tiếng Nhật N3/N4 (Tóm Tắt Ngắn Gọn)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-emerald-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 48, "rating": 4.8, "reviewsCount": 62, "downloads": "4.0k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Tiếng Nhật N3/N4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}, {"id": "DOC-1080", "code": "SUB426", "baseName": "Tiếng Trung HSK4 (Tóm Tắt Ngắn Gọn)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-slate-950 via-teal-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 28, "rating": 4.9, "reviewsCount": 128, "downloads": "4.2k+", "price": 50000, "originalPrice": 110000, "badge": "Code & Lời Giải", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Tiếng Trung HSK4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "neu"}, {"id": "DOC-1081", "code": "SUB262", "baseName": "Thị Trường Chứng Khoán (Full Đáp Án)", "category": "Kinh tế", "icon": "", "gradient": "from-blue-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 44, "rating": 4.8, "reviewsCount": 113, "downloads": "1.2k+", "price": 50000, "originalPrice": 120000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Thị Trường Chứng Khoán cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ueb"}, {"id": "DOC-1082", "code": "SUB710", "baseName": "Quản Trị Học (Full Đáp Án)", "category": "Quản trị", "icon": "", "gradient": "from-rose-950 via-rose-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 20, "rating": 4.8, "reviewsCount": 45, "downloads": "1.4k+", "price": 50000, "originalPrice": 110000, "badge": "Chuẩn Giáo Trình", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Quản Trị Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ftu"}, {"id": "DOC-1083", "code": "SUB949", "baseName": "Nguyên Lý Kế Toán (Tóm Tắt Ngắn Gọn)", "category": "Kinh tế", "icon": "", "gradient": "from-teal-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 48, "rating": 4.8, "reviewsCount": 104, "downloads": "1.7k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 99%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Nguyên Lý Kế Toán cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ufm"}, {"id": "DOC-1084", "code": "SUB999", "baseName": "Xác Suất Thống Kê (Sơ Đồ Tư Duy)", "category": "Đại cương", "icon": "", "gradient": "from-blue-950 via-teal-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 44, "rating": 4.9, "reviewsCount": 103, "downloads": "1.5k+", "price": 50000, "originalPrice": 130000, "badge": "Code & Lời Giải", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Xác Suất Thống Kê cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "duytan"}, {"id": "DOC-1085", "code": "SUB389", "baseName": "Luật Lao Động (Chi Tiết Phụ)", "category": "Luật", "icon": "", "gradient": "from-emerald-950 via-teal-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 30, "rating": 4.8, "reviewsCount": 176, "downloads": "5.0k+", "price": 50000, "originalPrice": 135000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Luật Lao Động cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hlu"}, {"id": "DOC-1086", "code": "SUB201", "baseName": "Quản Trị Học (Full Đáp Án)", "category": "Quản trị", "icon": "", "gradient": "from-purple-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 22, "rating": 4.8, "reviewsCount": 186, "downloads": "3.4k+", "price": 50000, "originalPrice": 110000, "badge": "Trúng Tủ 99%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Quản Trị Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tmu"}, {"id": "DOC-1087", "code": "SUB299", "baseName": "Tiếng Anh Thương Mại (Đề Thi Cuối Kỳ)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-slate-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 20, "rating": 4.7, "reviewsCount": 40, "downloads": "3.8k+", "price": 50000, "originalPrice": 110000, "badge": "Có Đáp Án Case", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Tiếng Anh Thương Mại cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vanlang"}, {"id": "DOC-1088", "code": "SUB735", "baseName": "Xã Hội Học Đại Cương (Tóm Tắt Ngắn Gọn)", "category": "Đại cương", "icon": "", "gradient": "from-blue-950 via-blue-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 30, "rating": 4.9, "reviewsCount": 119, "downloads": "2.9k+", "price": 50000, "originalPrice": 150000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Xã Hội Học Đại Cương cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "thanglong"}, {"id": "DOC-1089", "code": "SUB657", "baseName": "Lập Trình Python (Sơ Đồ Tư Duy)", "category": "Công nghệ", "icon": "", "gradient": "from-teal-950 via-teal-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 38, "rating": 4.6, "reviewsCount": 159, "downloads": "4.9k+", "price": 50000, "originalPrice": 110000, "badge": "Đề Mới 2026", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Lập Trình Python cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dpu"}, {"id": "DOC-1090", "code": "SUB603", "baseName": "Kinh Tế Vĩ Mô 1 & 2 (Tóm Tắt Ngắn Gọn)", "category": "Kinh tế", "icon": "", "gradient": "from-rose-950 via-teal-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 40, "rating": 4.8, "reviewsCount": 170, "downloads": "1.9k+", "price": 50000, "originalPrice": 150000, "badge": "Chuẩn Giáo Trình", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Kinh Tế Vĩ Mô 1 & 2 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ueh"}, {"id": "DOC-1091", "code": "SUB626", "baseName": "Tâm Lý Học Đại Cương (Chi Tiết Phụ)", "category": "Đại cương", "icon": "", "gradient": "from-slate-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 36, "rating": 4.9, "reviewsCount": 104, "downloads": "4.9k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 99%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Tâm Lý Học Đại Cương cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}, {"id": "DOC-1092", "code": "SUB434", "baseName": "Nghiệp Vụ Hướng Dẫn (Đề Thi Cuối Kỳ)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-cyan-950 via-purple-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 22, "rating": 4.8, "reviewsCount": 122, "downloads": "1.4k+", "price": 50000, "originalPrice": 125000, "badge": "Code & Lời Giải", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Nghiệp Vụ Hướng Dẫn cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ufm"}, {"id": "DOC-1093", "code": "SUB479", "baseName": "Luật Thương Mại Quốc Tế (Tóm Tắt Ngắn Gọn)", "category": "Luật", "icon": "", "gradient": "from-slate-950 via-amber-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 44, "rating": 4.9, "reviewsCount": 167, "downloads": "4.2k+", "price": 50000, "originalPrice": 95000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Luật Thương Mại Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "uel"}, {"id": "DOC-1094", "code": "SUB651", "baseName": "Chủ Nghĩa Xã Hội Khoa Học (Tóm Tắt Ngắn Gọn)", "category": "Đại cương", "icon": "", "gradient": "from-amber-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 52, "rating": 4.8, "reviewsCount": 72, "downloads": "1.8k+", "price": 50000, "originalPrice": 110000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Chủ Nghĩa Xã Hội Khoa Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tcnh_hn"}, {"id": "DOC-1095", "code": "SUB658", "baseName": "Tiếng Trung HSK4 (Đề Thi Cuối Kỳ)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-cyan-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 30, "rating": 4.8, "reviewsCount": 138, "downloads": "4.0k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 99%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Tiếng Trung HSK4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ulis"}, {"id": "DOC-1096", "code": "SUB705", "baseName": "Luật Hình Sự (Tóm Tắt Ngắn Gọn)", "category": "Luật", "icon": "", "gradient": "from-emerald-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 44, "rating": 4.6, "reviewsCount": 145, "downloads": "1.6k+", "price": 50000, "originalPrice": 100000, "badge": "Code & Lời Giải", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Luật Hình Sự cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "neu"}, {"id": "DOC-1097", "code": "SUB128", "baseName": "Luật Hình Sự (Chi Tiết Phụ)", "category": "Luật", "icon": "", "gradient": "from-slate-950 via-amber-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 36, "rating": 4.9, "reviewsCount": 80, "downloads": "4.1k+", "price": 50000, "originalPrice": 120000, "badge": "Chuẩn Giáo Trình", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Luật Hình Sự cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ftu"}, {"id": "DOC-1098", "code": "SUB436", "baseName": "Kế Toán Quản Trị (Tóm Tắt Ngắn Gọn)", "category": "Kinh tế", "icon": "", "gradient": "from-cyan-950 via-slate-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 46, "rating": 4.9, "reviewsCount": 157, "downloads": "3.9k+", "price": 50000, "originalPrice": 110000, "badge": "Đề Mới 2026", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Kế Toán Quản Trị cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tcnh_hn"}, {"id": "DOC-1099", "code": "SUB888", "baseName": "Tiếng Hàn TOPIK (Full Đáp Án)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-teal-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 36, "rating": 4.8, "reviewsCount": 168, "downloads": "2.1k+", "price": 50000, "originalPrice": 130000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Tiếng Hàn TOPIK cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ftu"}, {"id": "DOC-1100", "code": "SUB385", "baseName": "Đánh Giá Trong Giáo Dục (Sơ Đồ Tư Duy)", "category": "Sư phạm", "icon": "", "gradient": "from-teal-950 via-slate-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 44, "rating": 4.6, "reviewsCount": 40, "downloads": "4.2k+", "price": 50000, "originalPrice": 140000, "badge": "Chuẩn Giáo Trình", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Đánh Giá Trong Giáo Dục cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vinhuni"}, {"id": "DOC-1101", "code": "SUB239", "baseName": "Triết Học Mác - Lênin (Sơ Đồ Tư Duy)", "category": "Đại cương", "icon": "", "gradient": "from-indigo-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 32, "rating": 4.7, "reviewsCount": 161, "downloads": "1.7k+", "price": 50000, "originalPrice": 100000, "badge": "Đề Mới 2026", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Triết Học Mác - Lênin cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hongduc"}, {"id": "DOC-1102", "code": "SUB353", "baseName": "Kinh Tế Phát Triển (Chi Tiết Phụ)", "category": "Kinh tế", "icon": "", "gradient": "from-rose-950 via-rose-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 22, "rating": 4.9, "reviewsCount": 165, "downloads": "1.5k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 99%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Kinh Tế Phát Triển cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ufm"}, {"id": "DOC-1103", "code": "SUB441", "baseName": "Luật Kinh Tế (Sơ Đồ Tư Duy)", "category": "Luật", "icon": "", "gradient": "from-emerald-950 via-blue-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 46, "rating": 4.7, "reviewsCount": 113, "downloads": "2.8k+", "price": 50000, "originalPrice": 125000, "badge": "Code & Lời Giải", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Luật Kinh Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tmu"}, {"id": "DOC-1104", "code": "SUB320", "baseName": "Quản Trị Nhà Hàng (Full Đáp Án)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-emerald-950 via-purple-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 20, "rating": 5.0, "reviewsCount": 91, "downloads": "2.8k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 99%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Quản Trị Nhà Hàng cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tmu"}, {"id": "DOC-1105", "code": "SUB985", "baseName": "Pháp Luật Đại Cương (Tóm Tắt Ngắn Gọn)", "category": "Đại cương", "icon": "", "gradient": "from-purple-950 via-rose-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 44, "rating": 4.8, "reviewsCount": 133, "downloads": "3.6k+", "price": 50000, "originalPrice": 150000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Pháp Luật Đại Cương cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ntu"}, {"id": "DOC-1106", "code": "SUB398", "baseName": "Mạng Máy Tính (Đề Thi Cuối Kỳ)", "category": "Công nghệ", "icon": "", "gradient": "from-blue-950 via-teal-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 22, "rating": 4.8, "reviewsCount": 141, "downloads": "2.0k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 99%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Mạng Máy Tính cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ulis"}, {"id": "DOC-1107", "code": "SUB942", "baseName": "Quản Trị Nhà Hàng (Chi Tiết Phụ)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-amber-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 30, "rating": 4.6, "reviewsCount": 146, "downloads": "4.9k+", "price": 50000, "originalPrice": 120000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Quản Trị Nhà Hàng cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ussh"}, {"id": "DOC-1108", "code": "SUB785", "baseName": "Nghiệp Vụ Hướng Dẫn (Chi Tiết Phụ)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-purple-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 30, "rating": 4.7, "reviewsCount": 56, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Có Đáp Án Case", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Nghiệp Vụ Hướng Dẫn cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ntu"}, {"id": "DOC-1109", "code": "SUB171", "baseName": "Quản Trị Nhà Hàng (Chi Tiết Phụ)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-rose-950 via-rose-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 36, "rating": 4.7, "reviewsCount": 63, "downloads": "3.6k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Giáo Trình", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Quản Trị Nhà Hàng cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vanlang"}, {"id": "DOC-1110", "code": "SUB906", "baseName": "Tâm Lý Học Sư Phạm (Trắc Nghiệm & Tự Luận)", "category": "Sư phạm", "icon": "", "gradient": "from-slate-950 via-slate-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 30, "rating": 4.7, "reviewsCount": 146, "downloads": "1.2k+", "price": 50000, "originalPrice": 110000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Tâm Lý Học Sư Phạm cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dpu"}, {"id": "DOC-1111", "code": "SUB658", "baseName": "Tổng Quan Du Lịch (Tóm Tắt Ngắn Gọn)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-slate-950 via-blue-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 44, "rating": 4.9, "reviewsCount": 49, "downloads": "2.5k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Giáo Trình", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Tổng Quan Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hutech"}, {"id": "DOC-1112", "code": "SUB400", "baseName": "Ngân Hàng Thương Mại (Full Đáp Án)", "category": "Kinh tế", "icon": "", "gradient": "from-indigo-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 38, "rating": 4.7, "reviewsCount": 41, "downloads": "4.3k+", "price": 50000, "originalPrice": 120000, "badge": "Có Đáp Án Case", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Ngân Hàng Thương Mại cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "thanglong"}, {"id": "DOC-1113", "code": "SUB761", "baseName": "Luật Kinh Tế (Chi Tiết Phụ)", "category": "Luật", "icon": "", "gradient": "from-purple-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 36, "rating": 4.6, "reviewsCount": 156, "downloads": "3.6k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 99%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Luật Kinh Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hou"}, {"id": "DOC-1114", "code": "SUB724", "baseName": "Ngân Hàng Thương Mại (Tóm Tắt Ngắn Gọn)", "category": "Kinh tế", "icon": "", "gradient": "from-teal-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 32, "rating": 4.7, "reviewsCount": 182, "downloads": "2.9k+", "price": 50000, "originalPrice": 150000, "badge": "Trúng Tủ 99%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Ngân Hàng Thương Mại cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ussh"}, {"id": "DOC-1115", "code": "SUB145", "baseName": "Tổng Quan Du Lịch (Đề Thi Cuối Kỳ)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-amber-950 via-blue-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 28, "rating": 4.9, "reviewsCount": 85, "downloads": "3.1k+", "price": 50000, "originalPrice": 115000, "badge": "Đề Mới 2026", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Tổng Quan Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hou"}, {"id": "DOC-1116", "code": "SUB972", "baseName": "Quản Trị Nhân Lực (Chi Tiết Phụ)", "category": "Quản trị", "icon": "", "gradient": "from-cyan-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 46, "rating": 4.9, "reviewsCount": 179, "downloads": "1.6k+", "price": 50000, "originalPrice": 120000, "badge": "Code & Lời Giải", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Quản Trị Nhân Lực cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "thanglong"}, {"id": "DOC-1117", "code": "SUB511", "baseName": "Hệ Thống Thông Tin Quản Lý (Đề Thi Cuối Kỳ)", "category": "Công nghệ", "icon": "", "gradient": "from-indigo-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 22, "rating": 4.8, "reviewsCount": 156, "downloads": "2.7k+", "price": 50000, "originalPrice": 135000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Hệ Thống Thông Tin Quản Lý cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ptit"}, {"id": "DOC-1118", "code": "SUB449", "baseName": "Tiếng Trung HSK4 (Chi Tiết Phụ)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-slate-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 30, "rating": 4.8, "reviewsCount": 127, "downloads": "1.1k+", "price": 50000, "originalPrice": 120000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Tiếng Trung HSK4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dav"}, {"id": "DOC-1119", "code": "SUB929", "baseName": "Đánh Giá Trong Giáo Dục (Sơ Đồ Tư Duy)", "category": "Sư phạm", "icon": "", "gradient": "from-emerald-950 via-blue-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 46, "rating": 4.8, "reviewsCount": 79, "downloads": "3.2k+", "price": 50000, "originalPrice": 130000, "badge": "Best Seller", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Đánh Giá Trong Giáo Dục cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hlu"}, {"id": "DOC-1120", "code": "SUB202", "baseName": "Tiếng Hàn TOPIK (Sơ Đồ Tư Duy)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-amber-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 48, "rating": 4.8, "reviewsCount": 135, "downloads": "1.1k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Giáo Trình", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Tiếng Hàn TOPIK cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ussh"}, {"id": "DOC-1121", "code": "SUB420", "baseName": "Tiếng Hàn TOPIK (Tóm Tắt Ngắn Gọn)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-rose-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 52, "rating": 4.7, "reviewsCount": 143, "downloads": "1.4k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 99%", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Tiếng Hàn TOPIK cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hcmue"}, {"id": "DOC-1122", "code": "SUB473", "baseName": "Tiếng Trung HSK4 (Full Đáp Án)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-slate-950 via-purple-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 52, "rating": 4.6, "reviewsCount": 80, "downloads": "4.0k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 99%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Tiếng Trung HSK4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "huflit"}, {"id": "DOC-1123", "code": "SUB170", "baseName": "Địa Lý Du Lịch (Tóm Tắt Ngắn Gọn)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-teal-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 24, "rating": 4.7, "reviewsCount": 161, "downloads": "2.2k+", "price": 50000, "originalPrice": 140000, "badge": "Trúng Tủ 99%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Địa Lý Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}, {"id": "DOC-1124", "code": "SUB762", "baseName": "Quản Trị Học (Tóm Tắt Ngắn Gọn)", "category": "Quản trị", "icon": "", "gradient": "from-emerald-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 52, "rating": 4.6, "reviewsCount": 65, "downloads": "2.2k+", "price": 50000, "originalPrice": 135000, "badge": "Có Đáp Án Case", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Quản Trị Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}, {"id": "DOC-1125", "code": "SUB876", "baseName": "Quản Trị Marketing (Chi Tiết Phụ)", "category": "Quản trị", "icon": "", "gradient": "from-cyan-950 via-slate-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 26, "rating": 4.8, "reviewsCount": 62, "downloads": "2.7k+", "price": 50000, "originalPrice": 150000, "badge": "Có Đáp Án Case", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Quản Trị Marketing cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hutech"}, {"id": "DOC-1126", "code": "SUB375", "baseName": "Luật Dân Sự (Đề Thi Cuối Kỳ)", "category": "Luật", "icon": "", "gradient": "from-slate-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 36, "rating": 4.9, "reviewsCount": 77, "downloads": "3.6k+", "price": 50000, "originalPrice": 95000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Luật Dân Sự cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}, {"id": "DOC-1127", "code": "SUB826", "baseName": "Tiếng Anh Chuyên Ngành (Sơ Đồ Tư Duy)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-rose-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 30, "rating": 4.8, "reviewsCount": 171, "downloads": "3.2k+", "price": 50000, "originalPrice": 135000, "badge": "Trúng Tủ 99%", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Tiếng Anh Chuyên Ngành cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vanlang"}, {"id": "DOC-1128", "code": "SUB208", "baseName": "Quản Trị Chiến Lược (Đề Thi Cuối Kỳ)", "category": "Quản trị", "icon": "", "gradient": "from-slate-950 via-teal-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 38, "rating": 4.8, "reviewsCount": 55, "downloads": "3.4k+", "price": 50000, "originalPrice": 125000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Quản Trị Chiến Lược cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hou"}, {"id": "DOC-1129", "code": "SUB631", "baseName": "Mạng Máy Tính (Tóm Tắt Ngắn Gọn)", "category": "Công nghệ", "icon": "", "gradient": "from-slate-950 via-slate-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 28, "rating": 4.9, "reviewsCount": 145, "downloads": "2.2k+", "price": 50000, "originalPrice": 110000, "badge": "Code & Lời Giải", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Mạng Máy Tính cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "bkhn"}, {"id": "DOC-1130", "code": "SUB432", "baseName": "An Toàn Thông Tin (Trắc Nghiệm & Tự Luận)", "category": "Công nghệ", "icon": "", "gradient": "from-rose-950 via-slate-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 44, "rating": 4.8, "reviewsCount": 149, "downloads": "3.6k+", "price": 50000, "originalPrice": 95000, "badge": "Code & Lời Giải", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu An Toàn Thông Tin cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "uet"}, {"id": "DOC-1131", "code": "SUB376", "baseName": "Kinh Tế Chính Trị Mác - Lênin (Chi Tiết Phụ)", "category": "Đại cương", "icon": "", "gradient": "from-rose-950 via-slate-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 28, "rating": 4.6, "reviewsCount": 38, "downloads": "2.9k+", "price": 50000, "originalPrice": 115000, "badge": "Code & Lời Giải", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Kinh Tế Chính Trị Mác - Lênin cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "neu"}, {"id": "DOC-1132", "code": "SUB177", "baseName": "Tin Học Đại Cương (Chi Tiết Phụ)", "category": "Công nghệ", "icon": "", "gradient": "from-purple-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 28, "rating": 4.7, "reviewsCount": 126, "downloads": "3.3k+", "price": 50000, "originalPrice": 135000, "badge": "Có Đáp Án Case", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Tin Học Đại Cương cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ptit"}, {"id": "DOC-1133", "code": "SUB701", "baseName": "Giáo Dục Học (Tóm Tắt Ngắn Gọn)", "category": "Sư phạm", "icon": "", "gradient": "from-blue-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 48, "rating": 4.9, "reviewsCount": 52, "downloads": "2.4k+", "price": 50000, "originalPrice": 115000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Giáo Dục Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "neu"}, {"id": "DOC-1134", "code": "SUB841", "baseName": "Luật Dân Sự (Sơ Đồ Tư Duy)", "category": "Luật", "icon": "", "gradient": "from-rose-950 via-blue-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 20, "rating": 4.8, "reviewsCount": 150, "downloads": "1.0k+", "price": 50000, "originalPrice": 150000, "badge": "Có Đáp Án Case", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Luật Dân Sự cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ftu"}, {"id": "DOC-1135", "code": "SUB555", "baseName": "Tiếng Anh Chuyên Ngành (Full Đáp Án)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-teal-950 via-slate-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 38, "rating": 4.6, "reviewsCount": 85, "downloads": "2.9k+", "price": 50000, "originalPrice": 120000, "badge": "Có Đáp Án Case", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Tiếng Anh Chuyên Ngành cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "thanglong"}, {"id": "DOC-1136", "code": "SUB775", "baseName": "Luật Dân Sự (Full Đáp Án)", "category": "Luật", "icon": "", "gradient": "from-amber-950 via-slate-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 26, "rating": 4.8, "reviewsCount": 46, "downloads": "3.9k+", "price": 50000, "originalPrice": 115000, "badge": "Code & Lời Giải", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Luật Dân Sự cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ba"}, {"id": "DOC-1137", "code": "SUB703", "baseName": "Quản Trị Nhân Lực (Tóm Tắt Ngắn Gọn)", "category": "Quản trị", "icon": "", "gradient": "from-rose-950 via-slate-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 24, "rating": 4.8, "reviewsCount": 89, "downloads": "2.1k+", "price": 50000, "originalPrice": 95000, "badge": "Đề Mới 2026", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Quản Trị Nhân Lực cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "bkhn"}, {"id": "DOC-1138", "code": "SUB504", "baseName": "Tiếng Nhật N3/N4 (Đề Thi Cuối Kỳ)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-indigo-950 via-teal-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 32, "rating": 4.9, "reviewsCount": 98, "downloads": "2.5k+", "price": 50000, "originalPrice": 140000, "badge": "Chuẩn Giáo Trình", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Tiếng Nhật N3/N4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}, {"id": "DOC-1139", "code": "SUB596", "baseName": "Tiếng Nhật N3/N4 (Tóm Tắt Ngắn Gọn)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-amber-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 34, "rating": 4.9, "reviewsCount": 176, "downloads": "4.7k+", "price": 50000, "originalPrice": 130000, "badge": "Đề Mới 2026", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Tiếng Nhật N3/N4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "neu"}, {"id": "DOC-1140", "code": "SUB284", "baseName": "Địa Lý Du Lịch (Sơ Đồ Tư Duy)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-cyan-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 38, "rating": 4.9, "reviewsCount": 178, "downloads": "2.6k+", "price": 50000, "originalPrice": 95000, "badge": "Code & Lời Giải", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Địa Lý Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hoasen"}, {"id": "DOC-1141", "code": "SUB440", "baseName": "Địa Lý Du Lịch (Full Đáp Án)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-teal-950 via-amber-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 22, "rating": 4.7, "reviewsCount": 51, "downloads": "4.5k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Giáo Trình", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Địa Lý Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "neu"}, {"id": "DOC-1142", "code": "SUB356", "baseName": "Tiếng Trung HSK4 (Đề Thi Cuối Kỳ)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-blue-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 48, "rating": 4.7, "reviewsCount": 59, "downloads": "1.2k+", "price": 50000, "originalPrice": 130000, "badge": "Best Seller", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Tiếng Trung HSK4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ufm"}, {"id": "DOC-1143", "code": "SUB757", "baseName": "Kế Toán Tài Chính (Sơ Đồ Tư Duy)", "category": "Kinh tế", "icon": "", "gradient": "from-slate-950 via-teal-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 24, "rating": 4.9, "reviewsCount": 70, "downloads": "4.3k+", "price": 50000, "originalPrice": 130000, "badge": "Chuẩn Giáo Trình", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Kế Toán Tài Chính cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "due"}, {"id": "DOC-1144", "code": "SUB441", "baseName": "Giáo Dục Học (Trắc Nghiệm & Tự Luận)", "category": "Sư phạm", "icon": "", "gradient": "from-cyan-950 via-purple-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 36, "rating": 4.8, "reviewsCount": 50, "downloads": "2.3k+", "price": 50000, "originalPrice": 110000, "badge": "Đề Mới 2026", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Giáo Dục Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hcmue"}, {"id": "DOC-1145", "code": "SUB309", "baseName": "Tổng Quan Du Lịch (Sơ Đồ Tư Duy)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-rose-950 via-amber-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 38, "rating": 4.8, "reviewsCount": 79, "downloads": "4.0k+", "price": 50000, "originalPrice": 115000, "badge": "Code & Lời Giải", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Tổng Quan Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ufm"}, {"id": "DOC-1146", "code": "SUB222", "baseName": "Luật Thương Mại Quốc Tế (Tóm Tắt Ngắn Gọn)", "category": "Luật", "icon": "", "gradient": "from-purple-950 via-blue-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 34, "rating": 4.9, "reviewsCount": 179, "downloads": "2.7k+", "price": 50000, "originalPrice": 125000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Luật Thương Mại Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tcnh_hn"}, {"id": "DOC-1147", "code": "SUB213", "baseName": "Luật Hình Sự (Đề Thi Cuối Kỳ)", "category": "Luật", "icon": "", "gradient": "from-purple-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 36, "rating": 4.8, "reviewsCount": 96, "downloads": "5.0k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 99%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Luật Hình Sự cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hlu"}, {"id": "DOC-1148", "code": "SUB436", "baseName": "Luật Dân Sự (Đề Thi Cuối Kỳ)", "category": "Luật", "icon": "", "gradient": "from-slate-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 34, "rating": 4.7, "reviewsCount": 181, "downloads": "2.2k+", "price": 50000, "originalPrice": 130000, "badge": "Có Đáp Án Case", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Luật Dân Sự cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "uel"}, {"id": "DOC-1149", "code": "SUB165", "baseName": "Kinh Tế Chính Trị Mác - Lênin (Trắc Nghiệm & Tự Luận)", "category": "Đại cương", "icon": "", "gradient": "from-rose-950 via-slate-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 20, "rating": 4.6, "reviewsCount": 145, "downloads": "3.2k+", "price": 50000, "originalPrice": 95000, "badge": "Trúng Tủ 98%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Kinh Tế Chính Trị Mác - Lênin cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "bkhn"}, {"id": "DOC-1150", "code": "SUB868", "baseName": "Nghiệp Vụ Hướng Dẫn (Tóm Tắt Ngắn Gọn)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-blue-950 via-teal-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 32, "rating": 4.9, "reviewsCount": 128, "downloads": "3.5k+", "price": 50000, "originalPrice": 125000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Nghiệp Vụ Hướng Dẫn cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tmu"}, {"id": "DOC-1151", "code": "SUB807", "baseName": "Tin Học Đại Cương (Đề Thi Cuối Kỳ)", "category": "Công nghệ", "icon": "", "gradient": "from-emerald-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 38, "rating": 4.7, "reviewsCount": 46, "downloads": "4.6k+", "price": 50000, "originalPrice": 140000, "badge": "Code & Lời Giải", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Tin Học Đại Cương cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "thanglong"}, {"id": "DOC-1152", "code": "SUB281", "baseName": "Địa Lý Du Lịch (Tóm Tắt Ngắn Gọn)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-purple-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 46, "rating": 4.9, "reviewsCount": 125, "downloads": "4.9k+", "price": 50000, "originalPrice": 140000, "badge": "Có Đáp Án Case", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Địa Lý Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ussh"}, {"id": "DOC-1153", "code": "SUB849", "baseName": "Tiếng Anh Thương Mại (Full Đáp Án)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-indigo-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 20, "rating": 5.0, "reviewsCount": 131, "downloads": "1.5k+", "price": 50000, "originalPrice": 100000, "badge": "Best Seller", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Tiếng Anh Thương Mại cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ulis"}, {"id": "DOC-1154", "code": "SUB397", "baseName": "Tài Chính Tiền Tệ (Sơ Đồ Tư Duy)", "category": "Kinh tế", "icon": "", "gradient": "from-blue-950 via-slate-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 28, "rating": 4.6, "reviewsCount": 177, "downloads": "1.2k+", "price": 50000, "originalPrice": 110000, "badge": "Có Đáp Án Case", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Tài Chính Tiền Tệ cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hce"}, {"id": "DOC-1155", "code": "SUB337", "baseName": "Luật Kinh Tế (Trắc Nghiệm & Tự Luận)", "category": "Luật", "icon": "", "gradient": "from-cyan-950 via-rose-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 46, "rating": 4.6, "reviewsCount": 41, "downloads": "1.9k+", "price": 50000, "originalPrice": 115000, "badge": "Best Seller", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Luật Kinh Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "neu"}, {"id": "DOC-1156", "code": "SUB721", "baseName": "Marketing Quốc Tế (Đề Thi Cuối Kỳ)", "category": "Quản trị", "icon": "", "gradient": "from-teal-950 via-slate-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 24, "rating": 4.7, "reviewsCount": 87, "downloads": "4.1k+", "price": 50000, "originalPrice": 135000, "badge": "Có Đáp Án Case", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Marketing Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "eaut"}, {"id": "DOC-1157", "code": "SUB320", "baseName": "Kinh Tế Vi Mô 1 & 2 (Sơ Đồ Tư Duy)", "category": "Kinh tế", "icon": "", "gradient": "from-amber-950 via-slate-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 24, "rating": 4.7, "reviewsCount": 129, "downloads": "4.7k+", "price": 50000, "originalPrice": 135000, "badge": "Code & Lời Giải", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Kinh Tế Vi Mô 1 & 2 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "neu"}, {"id": "DOC-1158", "code": "SUB911", "baseName": "Nghiệp Vụ Hướng Dẫn (Trắc Nghiệm & Tự Luận)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-purple-950 via-blue-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 20, "rating": 4.6, "reviewsCount": 83, "downloads": "2.4k+", "price": 50000, "originalPrice": 120000, "badge": "Có Đáp Án Case", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Nghiệp Vụ Hướng Dẫn cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ntu"}, {"id": "DOC-1159", "code": "SUB771", "baseName": "Cơ Sở Dữ Liệu (Chi Tiết Phụ)", "category": "Công nghệ", "icon": "", "gradient": "from-purple-950 via-slate-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 52, "rating": 4.8, "reviewsCount": 111, "downloads": "4.6k+", "price": 50000, "originalPrice": 125000, "badge": "Code & Lời Giải", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Cơ Sở Dữ Liệu cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hutech"}, {"id": "DOC-1160", "code": "SUB380", "baseName": "Toán Cao Cấp 1 & 2 (Tóm Tắt Ngắn Gọn)", "category": "Đại cương", "icon": "", "gradient": "from-cyan-950 via-teal-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 48, "rating": 4.8, "reviewsCount": 75, "downloads": "3.0k+", "price": 50000, "originalPrice": 95000, "badge": "Code & Lời Giải", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Toán Cao Cấp 1 & 2 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ftu"}, {"id": "DOC-1161", "code": "SUB123", "baseName": "Kinh Tế Phát Triển (Sơ Đồ Tư Duy)", "category": "Kinh tế", "icon": "", "gradient": "from-purple-950 via-blue-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 26, "rating": 4.9, "reviewsCount": 35, "downloads": "3.8k+", "price": 50000, "originalPrice": 150000, "badge": "Code & Lời Giải", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Kinh Tế Phát Triển cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ftu"}, {"id": "DOC-1162", "code": "SUB813", "baseName": "An Toàn Thông Tin (Tóm Tắt Ngắn Gọn)", "category": "Công nghệ", "icon": "", "gradient": "from-teal-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 38, "rating": 4.9, "reviewsCount": 173, "downloads": "1.3k+", "price": 50000, "originalPrice": 95000, "badge": "Có Đáp Án Case", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu An Toàn Thông Tin cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vanlang"}, {"id": "DOC-1163", "code": "SUB210", "baseName": "Giáo Dục Học (Đề Thi Cuối Kỳ)", "category": "Sư phạm", "icon": "", "gradient": "from-purple-950 via-purple-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 46, "rating": 4.9, "reviewsCount": 151, "downloads": "1.3k+", "price": 50000, "originalPrice": 110000, "badge": "Đề Mới 2026", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Giáo Dục Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ued"}, {"id": "DOC-1164", "code": "SUB326", "baseName": "Phương Pháp Giảng Dạy (Chi Tiết Phụ)", "category": "Sư phạm", "icon": "", "gradient": "from-blue-950 via-emerald-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 52, "rating": 4.7, "reviewsCount": 84, "downloads": "3.8k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 99%", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Phương Pháp Giảng Dạy cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dhhp"}, {"id": "DOC-1165", "code": "SUB308", "baseName": "Tâm Lý Học Đại Cương (Tóm Tắt Ngắn Gọn)", "category": "Đại cương", "icon": "", "gradient": "from-blue-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 38, "rating": 5.0, "reviewsCount": 154, "downloads": "3.1k+", "price": 50000, "originalPrice": 125000, "badge": "Best Seller", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Tâm Lý Học Đại Cương cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tmu"}, {"id": "DOC-1166", "code": "SUB867", "baseName": "Tiếng Anh Chuyên Ngành (Full Đáp Án)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-indigo-950 via-purple-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 44, "rating": 4.9, "reviewsCount": 74, "downloads": "3.8k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 98%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Tiếng Anh Chuyên Ngành cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ftu"}, {"id": "DOC-1167", "code": "SUB577", "baseName": "Luật Kinh Tế (Full Đáp Án)", "category": "Luật", "icon": "", "gradient": "from-slate-950 via-teal-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 34, "rating": 5.0, "reviewsCount": 94, "downloads": "1.7k+", "price": 50000, "originalPrice": 100000, "badge": "Code & Lời Giải", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Luật Kinh Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ftu"}, {"id": "DOC-1168", "code": "SUB639", "baseName": "Phương Pháp Giảng Dạy (Trắc Nghiệm & Tự Luận)", "category": "Sư phạm", "icon": "", "gradient": "from-slate-950 via-rose-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 40, "rating": 4.7, "reviewsCount": 93, "downloads": "4.9k+", "price": 50000, "originalPrice": 95000, "badge": "Best Seller", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Phương Pháp Giảng Dạy cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hongduc"}, {"id": "DOC-1169", "code": "SUB411", "baseName": "Giáo Dục Học (Full Đáp Án)", "category": "Sư phạm", "icon": "", "gradient": "from-emerald-950 via-slate-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 22, "rating": 4.8, "reviewsCount": 179, "downloads": "4.2k+", "price": 50000, "originalPrice": 130000, "badge": "Có Đáp Án Case", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Giáo Dục Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vinhuni"}, {"id": "DOC-1170", "code": "SUB408", "baseName": "Quản Trị Khách Sạn (Sơ Đồ Tư Duy)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-indigo-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 30, "rating": 4.8, "reviewsCount": 55, "downloads": "3.3k+", "price": 50000, "originalPrice": 120000, "badge": "Có Đáp Án Case", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Quản Trị Khách Sạn cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "vanlang"}, {"id": "DOC-1171", "code": "SUB789", "baseName": "Thương Mại Điện Tử (Full Đáp Án)", "category": "Quản trị", "icon": "", "gradient": "from-slate-950 via-blue-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 34, "rating": 5.0, "reviewsCount": 75, "downloads": "2.1k+", "price": 50000, "originalPrice": 140000, "badge": "Best Seller", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Thương Mại Điện Tử cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tmu"}, {"id": "DOC-1172", "code": "SUB261", "baseName": "Địa Lý Du Lịch (Tóm Tắt Ngắn Gọn)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-emerald-950 via-slate-950 to-[#0A143D]", "accentColor": "text-emerald-300", "pages": 44, "rating": 4.8, "reviewsCount": 153, "downloads": "2.7k+", "price": 50000, "originalPrice": 125000, "badge": "Chuẩn Giáo Trình", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Địa Lý Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hutech"}, {"id": "DOC-1173", "code": "SUB889", "baseName": "Quản Trị Chuỗi Cung Ứng (Tóm Tắt Ngắn Gọn)", "category": "Quản trị", "icon": "", "gradient": "from-blue-950 via-indigo-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 44, "rating": 4.9, "reviewsCount": 167, "downloads": "2.9k+", "price": 50000, "originalPrice": 100000, "badge": "Code & Lời Giải", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Quản Trị Chuỗi Cung Ứng cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ueh"}, {"id": "DOC-1174", "code": "SUB982", "baseName": "Marketing Quốc Tế (Full Đáp Án)", "category": "Quản trị", "icon": "", "gradient": "from-indigo-950 via-amber-950 to-[#0A143D]", "accentColor": "text-indigo-300", "pages": 38, "rating": 5.0, "reviewsCount": 115, "downloads": "2.6k+", "price": 50000, "originalPrice": 110000, "badge": "Best Seller", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Marketing Quốc Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ufm"}, {"id": "DOC-1175", "code": "SUB790", "baseName": "Quản Trị Chuỗi Cung Ứng (Tóm Tắt Ngắn Gọn)", "category": "Quản trị", "icon": "", "gradient": "from-slate-950 via-amber-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 24, "rating": 4.6, "reviewsCount": 56, "downloads": "2.9k+", "price": 50000, "originalPrice": 125000, "badge": "Đề Mới 2026", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Quản Trị Chuỗi Cung Ứng cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "thanglong"}, {"id": "DOC-1176", "code": "SUB164", "baseName": "Tiếng Anh Thương Mại (Tóm Tắt Ngắn Gọn)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-amber-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 22, "rating": 4.7, "reviewsCount": 72, "downloads": "2.2k+", "price": 50000, "originalPrice": 115000, "badge": "Chuẩn Giáo Trình", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Tiếng Anh Thương Mại cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dav"}, {"id": "DOC-1177", "code": "SUB295", "baseName": "Tiếng Nhật N3/N4 (Tóm Tắt Ngắn Gọn)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-rose-950 via-amber-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 22, "rating": 4.8, "reviewsCount": 75, "downloads": "4.6k+", "price": 50000, "originalPrice": 140000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Tiếng Nhật N3/N4 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ussh"}, {"id": "DOC-1178", "code": "SUB569", "baseName": "Quản Trị Chiến Lược (Đề Thi Cuối Kỳ)", "category": "Quản trị", "icon": "", "gradient": "from-blue-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 28, "rating": 4.8, "reviewsCount": 46, "downloads": "2.1k+", "price": 50000, "originalPrice": 100000, "badge": "Trúng Tủ 99%", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Quản Trị Chiến Lược cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}, {"id": "DOC-1179", "code": "SUB228", "baseName": "Pháp Luật Đại Cương (Full Đáp Án)", "category": "Đại cương", "icon": "", "gradient": "from-amber-950 via-amber-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 22, "rating": 4.7, "reviewsCount": 90, "downloads": "2.1k+", "price": 50000, "originalPrice": 140000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Pháp Luật Đại Cương cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hvtc"}, {"id": "DOC-1180", "code": "SUB296", "baseName": "Toán Cao Cấp 1 & 2 (Đề Thi Cuối Kỳ)", "category": "Đại cương", "icon": "", "gradient": "from-cyan-950 via-slate-950 to-[#0A143D]", "accentColor": "text-cyan-300", "pages": 38, "rating": 4.9, "reviewsCount": 157, "downloads": "3.8k+", "price": 50000, "originalPrice": 150000, "badge": "Best Seller", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Toán Cao Cấp 1 & 2 cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ueh"}, {"id": "DOC-1181", "code": "SUB610", "baseName": "Lập Trình Python (Trắc Nghiệm & Tự Luận)", "category": "Công nghệ", "icon": "", "gradient": "from-blue-950 via-amber-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 40, "rating": 4.8, "reviewsCount": 95, "downloads": "4.2k+", "price": 50000, "originalPrice": 125000, "badge": "Code & Lời Giải", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Lập Trình Python cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "eaut"}, {"id": "DOC-1182", "code": "SUB559", "baseName": "Tổng Quan Du Lịch (Trắc Nghiệm & Tự Luận)", "category": "Du lịch & Khách sạn", "icon": "", "gradient": "from-rose-950 via-cyan-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 34, "rating": 4.7, "reviewsCount": 34, "downloads": "1.5k+", "price": 50000, "originalPrice": 110000, "badge": "Code & Lời Giải", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Tổng Quan Du Lịch cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hou"}, {"id": "DOC-1183", "code": "SUB877", "baseName": "Luật Hình Sự (Đề Thi Cuối Kỳ)", "category": "Luật", "icon": "", "gradient": "from-purple-950 via-amber-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 22, "rating": 4.6, "reviewsCount": 159, "downloads": "4.5k+", "price": 50000, "originalPrice": 110000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Ngân Hàng Câu Hỏi Ôn Thi", "Đáp Án Chuẩn Giáo Trình"], "description": "Tài liệu Luật Hình Sự cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "tmu"}, {"id": "DOC-1184", "code": "SUB235", "baseName": "Tiếng Hàn TOPIK (Chi Tiết Phụ)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-teal-950 via-purple-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 36, "rating": 4.7, "reviewsCount": 90, "downloads": "3.3k+", "price": 50000, "originalPrice": 140000, "badge": "Học 1 Lần Nhớ Mãi", "tags": ["Tóm Tắt Trọng Tâm", "Câu Hỏi & Đáp Án Chi Tiết"], "description": "Tài liệu Tiếng Hàn TOPIK cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hcmue"}, {"id": "DOC-1185", "code": "SUB563", "baseName": "Giáo Dục Học (Chi Tiết Phụ)", "category": "Sư phạm", "icon": "", "gradient": "from-teal-950 via-amber-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 20, "rating": 4.8, "reviewsCount": 46, "downloads": "3.3k+", "price": 50000, "originalPrice": 130000, "badge": "Code & Lời Giải", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Giáo Dục Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "uel"}, {"id": "DOC-1186", "code": "SUB109", "baseName": "Bảo Hiểm (Đề Thi Cuối Kỳ)", "category": "Kinh tế", "icon": "", "gradient": "from-purple-950 via-rose-950 to-[#0A143D]", "accentColor": "text-purple-300", "pages": 22, "rating": 4.8, "reviewsCount": 137, "downloads": "4.9k+", "price": 50000, "originalPrice": 120000, "badge": "Best Seller", "tags": ["Trắc Nghiệm Có Giải Thích", "Đề Thi Thật Các Năm"], "description": "Tài liệu Bảo Hiểm cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hutech"}, {"id": "DOC-1187", "code": "SUB785", "baseName": "Kinh Tế Chính Trị Mác - Lênin (Chi Tiết Phụ)", "category": "Đại cương", "icon": "", "gradient": "from-blue-950 via-blue-950 to-[#0A143D]", "accentColor": "text-blue-300", "pages": 22, "rating": 4.8, "reviewsCount": 82, "downloads": "3.8k+", "price": 50000, "originalPrice": 130000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Kinh Tế Chính Trị Mác - Lênin cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "ba"}, {"id": "DOC-1188", "code": "SUB423", "baseName": "Chủ Nghĩa Xã Hội Khoa Học (Full Đáp Án)", "category": "Đại cương", "icon": "", "gradient": "from-teal-950 via-rose-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 20, "rating": 4.9, "reviewsCount": 175, "downloads": "2.1k+", "price": 50000, "originalPrice": 150000, "badge": "Đề Mới 2026", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Chủ Nghĩa Xã Hội Khoa Học cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dav"}, {"id": "DOC-1189", "code": "SUB931", "baseName": "Tiếng Anh Thương Mại (Đề Thi Cuối Kỳ)", "category": "Ngoại ngữ", "icon": "", "gradient": "from-slate-950 via-purple-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 24, "rating": 4.6, "reviewsCount": 76, "downloads": "2.4k+", "price": 50000, "originalPrice": 100000, "badge": "Chuẩn Giáo Trình", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Tiếng Anh Thương Mại cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "huflit"}, {"id": "DOC-1190", "code": "SUB261", "baseName": "Luật Hình Sự (Tóm Tắt Ngắn Gọn)", "category": "Luật", "icon": "", "gradient": "from-teal-950 via-teal-950 to-[#0A143D]", "accentColor": "text-teal-300", "pages": 28, "rating": 4.6, "reviewsCount": 164, "downloads": "1.9k+", "price": 50000, "originalPrice": 130000, "badge": "Đầy Đủ Đồ Thị", "tags": ["Công Thức & Dạng Bài Tập", "Hướng Dẫn Giải Nhanh"], "description": "Tài liệu Luật Hình Sự cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "hou"}, {"id": "DOC-1191", "code": "SUB867", "baseName": "Lập Trình C/C++ (Full Đáp Án)", "category": "Công nghệ", "icon": "", "gradient": "from-slate-950 via-purple-950 to-[#0A143D]", "accentColor": "text-slate-300", "pages": 28, "rating": 4.7, "reviewsCount": 158, "downloads": "1.2k+", "price": 50000, "originalPrice": 110000, "badge": "Có Đáp Án Case", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "description": "Tài liệu Lập Trình C/C++ cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "phenikaa"}, {"id": "DOC-1192", "code": "SUB482", "baseName": "Luật Kinh Tế (Chi Tiết Phụ)", "category": "Luật", "icon": "", "gradient": "from-rose-950 via-slate-950 to-[#0A143D]", "accentColor": "text-rose-300", "pages": 32, "rating": 4.9, "reviewsCount": 80, "downloads": "1.4k+", "price": 50000, "originalPrice": 115000, "badge": "Trúng Tủ 99%", "tags": ["Câu Hỏi Tự Luận & Vấn Đáp", "Bám Sát Đề Thi Cuối Kỳ"], "description": "Tài liệu Luật Kinh Tế cực kỳ chi tiết, giúp bạn ôn thi hiệu quả và đạt điểm cao.", "university": "dnu"}];
const COURSE_CATEGORIES = [
{
"id": "all",
"name": "Tất cả",
"label": "Tất cả"
},
{
"id": "ngoai_ngu_khxh",
"name": "Văn · Sử · Địa · Anh · Trung",
"label": "Văn · Sử · Địa · Anh · Trung"
},
{
"id": "khtn_toan_ly_hoa_sinh",
"name": "Toán · Lý · Hóa · Sinh",
"label": "Toán · Lý · Hóa · Sinh"
},
{
"id": "tinhoc_daihoc",
"name": "Tin Học · MOS · Đại Học",
"label": "Tin Học · MOS · Đại Học"
},
{
"id": "nghe_thuat",
"name": "Nghệ Thuật & Âm Nhạc",
"label": "Nghệ Thuật & Âm Nhạc"
},
{
"id": "lop12_2k9",
"name": "Lớp 12 (2K9)",
"label": "Lớp 12 (2K9)"
},
{
"id": "lop11_2k10",
"name": "Lớp 11 (2K10)",
"label": "Lớp 11 (2K10)"
},
{
"id": "dgnl_hsa",
"name": "ĐGNL HSA",
"label": "ĐGNL HSA"
},
{
"id": "dgtd_tsa",
"name": "ĐGTD TSA",
"label": "ĐGTD TSA"
},
{
"id": "dgnl_vact_bca",
"name": "V-ACT · BCA · QDA · VSAT",
"label": "V-ACT · BCA · QDA · VSAT"
},
  {"id": "REAL-DOC-187", "code": "QLHCNN", "baseName": "Đề Cương Quản Lý Hành Chính Nhà Nước", "rawName": "Đề Cương Quản Lý Hành Chính Nhà Nước.docx", "category": "Luật & Pháp Lý", "discipline": "LUAT", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["qlhcnn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "105mbCeHFGVJo8GGt9kFRMV3DQQFugDPk", "isReal": true, "university": "hlu", "driveType": "file"},
  {"id": "REAL-DOC-188", "code": "KTTC1", "baseName": "Đề Cương Kế Toán Tài Chính 1", "rawName": "Đề Cương Kế Toán Tài Chính 1.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["kttc1"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1_AdGiiZ0jd5Br7HjHP9jJj4e0YTc0xWC", "isReal": true, "university": "neu", "driveType": "file"},
  {"id": "REAL-DOC-189", "code": "MTT", "baseName": "Đề Cương Marketing Trực Tuyến", "rawName": "Đề Cương Marketing Trực Tuyến.docx", "category": "Marketing & Quản Trị", "discipline": "MARKETING", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["mtt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1MWCM60gbbdXHcv5gIsm1gAf973G81Xf6", "isReal": true, "university": "neu", "driveType": "file"},
  {"id": "REAL-DOC-190", "code": "C", "baseName": "Đề Cương Content", "rawName": "Đề Cương Content.docx", "category": "Marketing & Quản Trị", "discipline": "MARKETING", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["c"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1cW5T8RaPceMDAgDK-SG_Et0lyhgaB02G", "isReal": true, "university": "neu", "driveType": "folder"},
  {"id": "REAL-DOC-191", "code": "KNGTTXH", "baseName": "Đề Cương Kỹ Năng Giao Tiếp (Công Tác Xã Hội)", "rawName": "Đề Cương Kỹ Năng Giao Tiếp (Công Tác Xã Hội).docx", "category": "Sư Phạm & Xã Hội", "discipline": "SU_PHAM", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["kngttxh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1xhIcWBlXcdF0YA2ZBAI2tuyBw1iFxGr2", "isReal": true, "university": "hnue", "driveType": "file"},
  {"id": "REAL-DOC-192", "code": "QTKH", "baseName": "Đề Cương Quản Trị Kho Hàng", "rawName": "Đề Cương Quản Trị Kho Hàng.docx", "category": "Marketing & Quản Trị", "discipline": "MARKETING", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["qtkh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1IzDxADFWF1X8BT6djMEuh3TIJFh04rSo", "isReal": true, "university": "neu", "driveType": "file"},
  {"id": "REAL-DOC-193", "code": "MXHHDC", "baseName": "Đề cương ôn tập môn Xã hội học đại cương", "rawName": "Đề cương ôn tập môn Xã hội học đại cương.docx", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["mxhhdc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "15Dhwj9hMNteY3mg_JOPW5pZRuQRAy5Qxw_H4Jc1n57s", "isReal": true, "university": "neu", "driveType": "file"},
  {"id": "REAL-DOC-194", "code": "GDH", "baseName": "Đề Cương Giáo Dục Học", "rawName": "Đề Cương Giáo Dục Học.docx", "category": "Sư Phạm & Xã Hội", "discipline": "SU_PHAM", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["gdh"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1YDfZjOHX5AgaG0aemQzzB8mTZqJtrKmM", "isReal": true, "university": "hnue", "driveType": "file"},
  {"id": "REAL-DOC-195", "code": "QTVP", "baseName": "Đề Cương Quản Trị Văn Phòng", "rawName": "Đề Cương Quản Trị Văn Phòng.docx", "category": "Marketing & Quản Trị", "discipline": "MARKETING", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["qtvp"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1EKRX4XxyfQIcVVh0DLa5VyqQdjVTWBp3", "isReal": true, "university": "neu", "driveType": "file"},
  {"id": "REAL-DOC-196", "code": "TLTTOTLTTKDN", "baseName": "Đề Cương Tự Luận Tính Toán & Ôn Tập Lý Thuyết - Thống Kê Doanh Nghiệp", "rawName": "Đề Cương Tự Luận Tính Toán & Ôn Tập Lý Thuyết - Thống Kê Doanh Nghiệp.docx", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["tlttotlttkdn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1qEzRSrHcabDXVMJi3BCHc42zzotywrXYswh8hOKs7ww", "isReal": true, "university": "neu", "driveType": "file"},
  {"id": "REAL-DOC-197", "code": "TCDN1", "baseName": "Đề Cương Tài Chính Doanh Nghiệp 1", "rawName": "Đề Cương Tài Chính Doanh Nghiệp 1.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["tcdn1"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1Dis2yVojzNclqb39S7H4yKr5x3pEEBsa", "isReal": true, "university": "neu", "driveType": "file"},
  {"id": "REAL-DOC-198", "code": "KTVQLMT", "baseName": "Đề Cương Kinh Tế Và Quản Lý Môi Trường", "rawName": "Đề Cương Kinh Tế Và Quản Lý Môi Trường.docx", "category": "Các Môn Đại Cương", "discipline": "DAI_CUONG", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["ktvqlmt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1k11S74yDyL1d8ehgb-dzOTHiLvjUv7sQ", "isReal": true, "university": "neu", "driveType": "file"},
  {"id": "REAL-DOC-199", "code": "DCTCDN", "baseName": "Đề Cương Tài Chính Doanh Nghiệp", "rawName": "Đề Cương Tài Chính Doanh Nghiệp.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["dctcdn"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1dMn-91wgkY0Agr9_-gq2Zc2i9t-utkou", "isReal": true, "university": "neu", "driveType": "file"},
  {"id": "REAL-DOC-200", "code": "LADTKDQT", "baseName": "Đề Cương Luật Áp Dụng Trong Kinh Doanh Quốc Tế", "rawName": "Đề Cương Luật Áp Dụng Trong Kinh Doanh Quốc Tế.docx", "category": "Luật & Pháp Lý", "discipline": "LUAT", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["ladtkdqt"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "16b2979Jii4vGUqBMoKjWnSE9KVLWo41z", "isReal": true, "university": "hlu", "driveType": "file"},
  {"id": "REAL-DOC-201", "code": "QC", "baseName": "Đề Cương Quảng Cáo", "rawName": "Đề Cương Quảng Cáo.docx", "category": "Kinh Tế & Quản Trị", "discipline": "KINH_TE", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["qc"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "12u7T-HW7XLVckEC6TDFnWmgc-FnpPLx9", "isReal": true, "university": "neu", "driveType": "file"},
  {"id": "REAL-DOC-202", "code": "T", "baseName": "Đề Cương Thuế", "rawName": "Đề Cương Thuế.docx", "category": "Tài Chính - Ngân Hàng", "discipline": "TAI_CHINH", "icon": "book", "gradient": "from-blue-900 via-indigo-950 to-[#0A143D]", "accentColor": "text-amber-300", "pages": 32, "rating": 4.9, "reviewsCount": 96, "downloads": "2.4k+", "price": 50000, "originalPrice": 125000, "badge": "Trúng Tủ 98%", "tags": ["Hệ Thống Lý Thuyết Cốt Lõi", "Bài Tập & Lời Giải"], "aliases": ["t"], "description": "Đầy đủ kiến thức trọng tâm, sơ đồ tóm tắt, dạng bài tập điển hình và hướng dẫn giải bám sát ngân hàng đề thi.", "driveId": "1fmYtNlSPlCNcZWF6FzF_a95Mv4tJ7cqe", "isReal": true, "university": "neu", "driveType": "file"}
];
const COURSES_DATABASE = [
  {
    "id": "ALL-COURSES-399K",
    "sku": "DVFULL399",
    "code": "DVFULL399",
    "category": "all",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "ngoai_ngu_khxh",
      "lop12_2k9",
      "dgnl_hsa",
      "dgtd_tsa",
      "dgnl_vact_bca"
    ],
    "subCategory": "lop12_2k9",
    "categoryLabel": "VIP Full Trọn Bộ 399K",
    "title": "Full Tất Cả Khóa Học & Luyện Đề THPTQG · HSA · TSA · V-ACT",
    "instructor": "TOÀN BỘ HỆ THỐNG KHÓA HỌC ĐIỆP VIÊN STUDY",
    "duration": "Toàn bộ các môn · Video HD & Đề PDF",
    "lessons": 1500,
    "level": "Full Khóa Học & Cập Nhật Mới",
    "groupName": "Trọn Bộ Toàn Hệ Thống",
    "rating": 5.0,
    "students": "4.9k+",
    "price": 399000,
    "originalPrice": 2500000,
    "singlePrice": 69000,
    "coursePrice": 399000,
    "tier": "full_399k",
    "tierType": "full_399k",
    "subTier": "full_399k",
    "isPackageOnly": true,
    "tierShortBadge": "FULL TRỌN BỘ 399K",
    "tierLabel": "Full Trọn Bộ + Update (399K)",
    "badge": "VIP Full 399K",
    "parentCourseId": "ALL-COURSES-399K",
    "parentSubjectId": "ALL-COURSES-399K",
    "childCourseIds": [
      "C199-KHTN1",
      "C199-KHTN2",
      "C199-KHXH1",
      "C199-KHXH2",
      "C199-HSA",
      "C199-TSA",
      "C199-VACT",
      "K69-TOAN-DUC",
      "K69-TOAN-TIEN",
      "K69-TOAN-SHIPPER",
      "K69-TOAN-MAP",
      "K69-TOAN-NT",
      "K69-LY-BIEN",
      "K69-LY-TIEN",
      "K69-LY-UNG",
      "K69-HOA-TRONG",
      "K69-HOA-NGOC",
      "K69-VAN-SM",
      "K69-VAN-NT",
      "K69-ANH-MP",
      "K69-ANH-LIEU",
      "K69-ANH-NT",
      "K69-SINH-NGHE",
      "K69-SINH-DUONG",
      "K69-SU-HUONG",
      "K69-SU-SEN",
      "K69-DIA-TUNG",
      "K69-DIA-TAI",
      "K69-HSA-HOCMAI",
      "K69-HSA-MAP",
      "K69-HSA-EMPIRE",
      "K69-HSA-EDU",
      "K69-TSA-BMC",
      "K69-TSA-HOCMAI",
      "K69-VACT-HOCMAI",
      "K69-VACT-EMPIRE",
      "K69-VACT-MAP"
    ],
    "extraFolderIds": [
      "1ZlYt4iot-K6d0fZTb7hGwwnRgUV6Pdwh"
    ],
    "bannerId": "",
    "defaultCover": "",
    "cover": "",
    "fallbackCover": "",
    "driveFolderId": "1xEi1TWFZKLTBBp4tJVXoOv9XB9qNUo_a",
    "driveFolderName": "Full Kho 69K + Kho 199K (Tự Động Update)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1xEi1TWFZKLTBBp4tJVXoOv9XB9qNUo_a",
    "driveUrl": "https://drive.google.com/drive/folders/1xEi1TWFZKLTBBp4tJVXoOv9XB9qNUo_a",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Sở hữu toàn bộ kho bài giảng THPT Quốc gia các môn Toán, Lý, Hóa, Sinh, Văn, Anh, Sử, Địa cùng trọn bộ các khóa luyện thi HSA, TSA, V-ACT và đề thi cập nhật mới.",
    "description": "Sở hữu toàn bộ kho bài giảng THPT Quốc gia các môn Toán, Lý, Hóa, Sinh, Văn, Anh, Sử, Địa cùng trọn bộ các khóa luyện thi HSA, TSA, V-ACT và đề thi cập nhật mới.",
    "highlights": [
      "Hệ thống bài giảng Video Full HD phân chuyên đề từ cơ bản đến vận dụng cao",
      "Bộ đề thi thực chiến PDF chuẩn cấu trúc mới kèm lời giải chi tiết",
      "Cấp quyền truy cập Google Drive chính chủ tự động qua Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Full Hệ Thống",
        "lessons": [
          {
            "id": "ALL-COURSES-399K-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Full Hệ Thống",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: Điệp Viên Study",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Full Trọn Bộ 399K."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "ALL-COURSES-399K-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "C199-KHTN1",
    "sku": "DV199KHTN1",
    "code": "DV199KHTN1",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Ban KHTN 1 (Toán · Vật Lý · Sinh)",
    "title": "Combo Khối KHTN 1 — Toán, Vật Lý, Sinh Học",
    "instructor": "THẦY ĐỖ VĂN ĐỨC · THẦY CHU VĂN BIÊN · THẦY PHAN KHẮC NGHỆ",
    "duration": "3 Khóa Trọng Tâm · Video HD & Đề PDF",
    "lessons": 360,
    "level": "Combo Tổ Hợp · Toán, Lý, Sinh",
    "groupName": "Tổ Hợp KHTN (A00 · B00)",
    "rating": 5.0,
    "students": "1.9k+",
    "price": 199000,
    "originalPrice": 399000,
    "singlePrice": 69000,
    "coursePrice": 199000,
    "tier": "course_199k",
    "tierType": "course_199k",
    "subTier": "combo_199k",
    "isPackageOnly": false,
    "tierShortBadge": "COMBO 199K",
    "tierLabel": "COMBO BAN 199K",
    "badge": "199K · Ban KHTN 1 (Toán · Vật Lý · Sinh)",
    "parentCourseId": "C199-KHTN1",
    "parentSubjectId": "K69-TOAN-DUC",
    "childCourseIds": [
      "K69-TOAN-DUC",
      "K69-LY-BIEN",
      "K69-SINH-NGHE"
    ],
    "extraFolderIds": [
      "1UxEYANVp1iw9Us0mSNJR8w9_VFhsx3MP",
      "1m__F2exCz50iNJXhf0JR4TramO29K244"
    ],
    "bannerId": "1SbkCdDoJ-EiGDXSq5WFpC8V8rdiKPGmW",
    "defaultCover": "https://lh3.googleusercontent.com/d/1SbkCdDoJ-EiGDXSq5WFpC8V8rdiKPGmW=w960",
    "cover": "https://lh3.googleusercontent.com/d/1SbkCdDoJ-EiGDXSq5WFpC8V8rdiKPGmW=w960",
    "fallbackCover": "",
    "driveFolderId": "1wH_RQNefQrFk0dTnVQroFsLCzTFZi4J7",
    "driveFolderName": "Combo 199K: KHTN 1 — Toán, Vật Lý, Sinh",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "driveUrl": "https://drive.google.com/drive/folders/1wH_RQNefQrFk0dTnVQroFsLCzTFZi4J7",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Lộ trình ôn thi toàn diện Toán Thầy Đỗ Văn Đức, Vật Lý Thầy Chu Văn Biên và Sinh Học Thầy Phan Khắc Nghệ: từ nền tảng, vận dụng cao đến luyện đề chuẩn cấu trúc mới.",
    "description": "Lộ trình ôn thi toàn diện Toán Thầy Đỗ Văn Đức, Vật Lý Thầy Chu Văn Biên và Sinh Học Thầy Phan Khắc Nghệ: từ nền tảng, vận dụng cao đến luyện đề chuẩn cấu trúc mới.",
    "highlights": [
      "Hệ thống bài giảng Video Full HD phân chuyên đề từ cơ bản đến vận dụng cao",
      "Bộ đề thi thực chiến PDF chuẩn cấu trúc mới kèm lời giải chi tiết",
      "Cấp quyền truy cập Google Drive chính chủ tự động qua Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Ban KHTN 1 (Toán · Vật Lý · Sinh)",
        "lessons": [
          {
            "id": "C199-KHTN1-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Ban KHTN 1 (Toán · Vật Lý · Sinh)",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY ĐỖ VĂN ĐỨC · THẦY CHU VĂN BIÊN · THẦY PHAN KHẮC NGHỆ",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Combo 199K: KHTN 1 — Toán, Vật Lý, Sinh."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "C199-KHTN1-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "C199-KHTN2",
    "sku": "DV199KHTN2",
    "code": "DV199KHTN2",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Ban KHTN 2 (Toán · Vật Lý · Anh)",
    "title": "Combo Khối KHTN 2 — Toán, Vật Lý, Tiếng Anh",
    "instructor": "THẦY ĐỖ VĂN ĐỨC · THẦY THẮNG TIẾN IPCLASS · CÔ VŨ MAI PHƯƠNG",
    "duration": "3 Khóa Trọng Tâm · Video HD & Đề PDF",
    "lessons": 360,
    "level": "Combo Tổ Hợp · Toán, Lý, Anh",
    "groupName": "Tổ Hợp Khối A01",
    "rating": 5.0,
    "students": "1.9k+",
    "price": 199000,
    "originalPrice": 399000,
    "singlePrice": 69000,
    "coursePrice": 199000,
    "tier": "course_199k",
    "tierType": "course_199k",
    "subTier": "combo_199k",
    "isPackageOnly": false,
    "tierShortBadge": "COMBO 199K",
    "tierLabel": "COMBO BAN 199K",
    "badge": "199K · Ban KHTN 2 (Toán · Vật Lý · Anh)",
    "parentCourseId": "C199-KHTN2",
    "parentSubjectId": "K69-TOAN-DUC",
    "childCourseIds": [
      "K69-TOAN-DUC",
      "K69-LY-TIEN",
      "K69-ANH-MP"
    ],
    "extraFolderIds": [
      "1Mz6IblP1vwlLKj9XKBAq4BFnKJBcwqSP",
      "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1"
    ],
    "bannerId": "1MoGqdKZUOHr6MtVgcQbJ-Ma3ykVQDppw",
    "defaultCover": "https://lh3.googleusercontent.com/d/1MoGqdKZUOHr6MtVgcQbJ-Ma3ykVQDppw=w960",
    "cover": "https://lh3.googleusercontent.com/d/1MoGqdKZUOHr6MtVgcQbJ-Ma3ykVQDppw=w960",
    "fallbackCover": "",
    "driveFolderId": "13E4qvYJg_AnJsmqDRceRvxqT7MdPPCe9",
    "driveFolderName": "Combo 199K: KHTN 2 — Toán, Vật Lý, Anh",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "driveUrl": "https://drive.google.com/drive/folders/13E4qvYJg_AnJsmqDRceRvxqT7MdPPCe9",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Lộ trình ôn thi khối A01 chuyên sâu gồm Toán Thầy Đỗ Văn Đức, Vật Lý IPClass và Tiếng Anh Cô Vũ Mai Phương kèm kho đề thực chiến giải chi tiết.",
    "description": "Lộ trình ôn thi khối A01 chuyên sâu gồm Toán Thầy Đỗ Văn Đức, Vật Lý IPClass và Tiếng Anh Cô Vũ Mai Phương kèm kho đề thực chiến giải chi tiết.",
    "highlights": [
      "Hệ thống bài giảng Video Full HD phân chuyên đề từ cơ bản đến vận dụng cao",
      "Bộ đề thi thực chiến PDF chuẩn cấu trúc mới kèm lời giải chi tiết",
      "Cấp quyền truy cập Google Drive chính chủ tự động qua Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Ban KHTN 2 (Toán · Vật Lý · Anh)",
        "lessons": [
          {
            "id": "C199-KHTN2-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Ban KHTN 2 (Toán · Vật Lý · Anh)",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY ĐỖ VĂN ĐỨC · THẦY THẮNG TIẾN IPCLASS · CÔ VŨ MAI PHƯƠNG",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Combo 199K: KHTN 2 — Toán, Vật Lý, Anh."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "C199-KHTN2-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "C199-KHXH1",
    "sku": "DV199KHXH1",
    "code": "DV199KHXH1",
    "category": "ngoai_ngu_khxh",
    "categories": [
      "all",
      "ngoai_ngu_khxh",
      "lop12_2k9"
    ],
    "subCategory": "ngoai_ngu_khxh",
    "categoryLabel": "Ban KHXH 1 (Ngữ Văn · Lịch Sử · Địa Lý)",
    "title": "Combo Khối KHXH 1 — Ngữ Văn, Lịch Sử, Địa Lý",
    "instructor": "CÔ SƯƠNG MAI · CÔ NGÔ THỊ LAN HƯƠNG · THẦY ĐÀM THANH TÙNG",
    "duration": "3 Khóa Trọng Tâm · Video HD & Đề PDF",
    "lessons": 360,
    "level": "Combo Tổ Hợp · Văn, Sử, Địa",
    "groupName": "Tổ Hợp Khối C00",
    "rating": 5.0,
    "students": "1.9k+",
    "price": 199000,
    "originalPrice": 399000,
    "singlePrice": 69000,
    "coursePrice": 199000,
    "tier": "course_199k",
    "tierType": "course_199k",
    "subTier": "combo_199k",
    "isPackageOnly": false,
    "tierShortBadge": "COMBO 199K",
    "tierLabel": "COMBO BAN 199K",
    "badge": "199K · Ban KHXH 1 (Ngữ Văn · Lịch Sử · Địa Lý)",
    "parentCourseId": "C199-KHXH1",
    "parentSubjectId": "K69-VAN-SM",
    "childCourseIds": [
      "K69-VAN-SM",
      "K69-SU-HUONG",
      "K69-DIA-TUNG"
    ],
    "extraFolderIds": [
      "1klZMAdkSnSXXSb72fTiKOZnL11EPYswu",
      "16WO3g17nelhGfCzNNaptvgKp0iYzAlvm"
    ],
    "bannerId": "1Qq9CO0m5D8GEQWbT1fcaMAClo_6snzXe",
    "defaultCover": "https://lh3.googleusercontent.com/d/1Qq9CO0m5D8GEQWbT1fcaMAClo_6snzXe=w960",
    "cover": "https://lh3.googleusercontent.com/d/1Qq9CO0m5D8GEQWbT1fcaMAClo_6snzXe=w960",
    "fallbackCover": "",
    "driveFolderId": "1POi_V92dNB9IjyVa15Q7TTe5EgtNf85k",
    "driveFolderName": "Combo 199K: KHXH 1 — Ngữ Văn, Lịch Sử, Địa Lý",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
    "driveUrl": "https://drive.google.com/drive/folders/1POi_V92dNB9IjyVa15Q7TTe5EgtNf85k",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Lộ trình ôn thi khối C00 bài bản gồm Ngữ Văn Cô Sương Mai, Lịch Sử Cô Ngô Thị Lan Hương và Địa Lý Thầy Đàm Thanh Tùng bám sát đề minh họa mới nhất.",
    "description": "Lộ trình ôn thi khối C00 bài bản gồm Ngữ Văn Cô Sương Mai, Lịch Sử Cô Ngô Thị Lan Hương và Địa Lý Thầy Đàm Thanh Tùng bám sát đề minh họa mới nhất.",
    "highlights": [
      "Hệ thống bài giảng Video Full HD phân chuyên đề từ cơ bản đến vận dụng cao",
      "Bộ đề thi thực chiến PDF chuẩn cấu trúc mới kèm lời giải chi tiết",
      "Cấp quyền truy cập Google Drive chính chủ tự động qua Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Ban KHXH 1 (Ngữ Văn · Lịch Sử · Địa Lý)",
        "lessons": [
          {
            "id": "C199-KHXH1-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Ban KHXH 1 (Ngữ Văn · Lịch Sử · Địa Lý)",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: CÔ SƯƠNG MAI · CÔ NGÔ THỊ LAN HƯƠNG · THẦY ĐÀM THANH TÙNG",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Combo 199K: KHXH 1 — Ngữ Văn, Lịch Sử, Địa Lý."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "C199-KHXH1-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "C199-KHXH2",
    "sku": "DV199KHXH2",
    "code": "DV199KHXH2",
    "category": "ngoai_ngu_khxh",
    "categories": [
      "all",
      "ngoai_ngu_khxh",
      "lop12_2k9"
    ],
    "subCategory": "ngoai_ngu_khxh",
    "categoryLabel": "Ban KHXH 2 (Toán · Văn · Anh)",
    "title": "Combo Khối KHXH 2 — Toán, Ngữ Văn, Tiếng Anh",
    "instructor": "THẦY ĐỖ VĂN ĐỨC · CÔ SƯƠNG MAI · CÔ VŨ MAI PHƯƠNG",
    "duration": "3 Khóa Trọng Tâm · Video HD & Đề PDF",
    "lessons": 360,
    "level": "Combo Tổ Hợp · Toán, Văn, Anh",
    "groupName": "Tổ Hợp Khối D01",
    "rating": 5.0,
    "students": "1.9k+",
    "price": 199000,
    "originalPrice": 399000,
    "singlePrice": 69000,
    "coursePrice": 199000,
    "tier": "course_199k",
    "tierType": "course_199k",
    "subTier": "combo_199k",
    "isPackageOnly": false,
    "tierShortBadge": "COMBO 199K",
    "tierLabel": "COMBO BAN 199K",
    "badge": "199K · Ban KHXH 2 (Toán · Văn · Anh)",
    "parentCourseId": "C199-KHXH2",
    "parentSubjectId": "K69-TOAN-DUC",
    "childCourseIds": [
      "K69-TOAN-DUC",
      "K69-VAN-SM",
      "K69-ANH-MP"
    ],
    "extraFolderIds": [
      "1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
      "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1"
    ],
    "bannerId": "13D6zA1O05AOk0pvoOj6cZL3BrnAzrMlR",
    "defaultCover": "https://lh3.googleusercontent.com/d/13D6zA1O05AOk0pvoOj6cZL3BrnAzrMlR=w960",
    "cover": "https://lh3.googleusercontent.com/d/13D6zA1O05AOk0pvoOj6cZL3BrnAzrMlR=w960",
    "fallbackCover": "",
    "driveFolderId": "1USiYayriUVvjhV9uNUsb9KwkUBmvY9Qr",
    "driveFolderName": "Combo 199K: KHXH 2 — Toán, Văn, Anh",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "driveUrl": "https://drive.google.com/drive/folders/1USiYayriUVvjhV9uNUsb9KwkUBmvY9Qr",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Lộ trình ôn thi khối D01 toàn diện gồm Toán Thầy Đỗ Văn Đức, Ngữ Văn Cô Sương Mai và Tiếng Anh Cô Vũ Mai Phương từ cơ bản đến vận dụng cao.",
    "description": "Lộ trình ôn thi khối D01 toàn diện gồm Toán Thầy Đỗ Văn Đức, Ngữ Văn Cô Sương Mai và Tiếng Anh Cô Vũ Mai Phương từ cơ bản đến vận dụng cao.",
    "highlights": [
      "Hệ thống bài giảng Video Full HD phân chuyên đề từ cơ bản đến vận dụng cao",
      "Bộ đề thi thực chiến PDF chuẩn cấu trúc mới kèm lời giải chi tiết",
      "Cấp quyền truy cập Google Drive chính chủ tự động qua Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Ban KHXH 2 (Toán · Văn · Anh)",
        "lessons": [
          {
            "id": "C199-KHXH2-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Ban KHXH 2 (Toán · Văn · Anh)",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY ĐỖ VĂN ĐỨC · CÔ SƯƠNG MAI · CÔ VŨ MAI PHƯƠNG",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Combo 199K: KHXH 2 — Toán, Văn, Anh."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "C199-KHXH2-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "C199-HSA",
    "sku": "DV199HSA",
    "code": "DV199HSA",
    "category": "dgnl_hsa",
    "categories": [
      "all",
      "dgnl_hsa",
      "lop12_2k9"
    ],
    "subCategory": "dgnl_hsa",
    "categoryLabel": "ĐGNL HSA ĐHQG Hà Nội",
    "title": "Combo Luyện Thi ĐGNL HSA — ĐHQG Hà Nội",
    "instructor": "HOCMAI · MAPSTUDY · EMPIRE TEAM · HSA EDU",
    "duration": "4 Đơn Vị Tuyển Chọn · Video HD & Đề PDF",
    "lessons": 480,
    "level": "Combo ĐGNL · ĐHQG Hà Nội",
    "groupName": "Đánh Giá Năng Lực HSA",
    "rating": 5.0,
    "students": "1.9k+",
    "price": 199000,
    "originalPrice": 399000,
    "singlePrice": 69000,
    "coursePrice": 199000,
    "tier": "course_199k",
    "tierType": "course_199k",
    "subTier": "combo_199k",
    "isPackageOnly": false,
    "tierShortBadge": "COMBO 199K",
    "tierLabel": "KHÓA ĐGNL 199K",
    "badge": "199K · ĐGNL HSA ĐHQG Hà Nội",
    "parentCourseId": "C199-HSA",
    "parentSubjectId": "K69-HSA-HOCMAI",
    "childCourseIds": [
      "K69-HSA-HOCMAI",
      "K69-HSA-MAP",
      "K69-HSA-EMPIRE",
      "K69-HSA-EDU"
    ],
    "extraFolderIds": [
      "11RHLlw-99okBQTqk6Dp4DxlucorjoW6p",
      "1yNPB1d_GzfvPDp6dIpGQtBKp1-L6HkrN",
      "1n8MDD0giM4kVxjU7bV75vqptkKzb_zjg"
    ],
    "bannerId": "1lJAFhSnTLFhRjO_npIAg2rK_sLJutC_C",
    "defaultCover": "https://lh3.googleusercontent.com/d/1lJAFhSnTLFhRjO_npIAg2rK_sLJutC_C=w960",
    "cover": "https://lh3.googleusercontent.com/d/1lJAFhSnTLFhRjO_npIAg2rK_sLJutC_C=w960",
    "fallbackCover": "https://lh3.googleusercontent.com/d/1lJAFhSnTLFhRjO_npIAg2rK_sLJutC_C=w960",
    "driveFolderId": "1srqe9me4XOr-Bg30BSx-mQrFdcaRxgKD",
    "driveFolderName": "Combo 199K: Khóa Đánh Giá Năng Lực HSA (ĐHQG Hà Nội)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
    "driveUrl": "https://drive.google.com/drive/folders/1srqe9me4XOr-Bg30BSx-mQrFdcaRxgKD",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Trọn bộ lộ trình luyện thi Đánh giá năng lực HSA ĐHQG Hà Nội từ HocMai, MapStudy, Empire Team và HSA Edu: Định lượng, Định tính, Khoa học và Tiếng Anh.",
    "description": "Trọn bộ lộ trình luyện thi Đánh giá năng lực HSA ĐHQG Hà Nội từ HocMai, MapStudy, Empire Team và HSA Edu: Định lượng, Định tính, Khoa học và Tiếng Anh.",
    "highlights": [
      "Hệ thống bài giảng Video Full HD phân chuyên đề từ cơ bản đến vận dụng cao",
      "Bộ đề thi thực chiến PDF chuẩn cấu trúc mới kèm lời giải chi tiết",
      "Cấp quyền truy cập Google Drive chính chủ tự động qua Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — ĐGNL HSA ĐHQG Hà Nội",
        "lessons": [
          {
            "id": "C199-HSA-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi ĐGNL HSA ĐHQG Hà Nội",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: HOCMAI · MAPSTUDY · EMPIRE TEAM · HSA EDU",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Combo 199K: Khóa Đánh Giá Năng Lực HSA (ĐHQG Hà Nội)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "C199-HSA-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "C199-TSA",
    "sku": "DV199TSA",
    "code": "DV199TSA",
    "category": "dgtd_tsa",
    "categories": [
      "all",
      "dgtd_tsa",
      "lop12_2k9"
    ],
    "subCategory": "dgtd_tsa",
    "categoryLabel": "ĐGTD TSA ĐH Bách Khoa HN",
    "title": "Combo Luyện Thi ĐGTD TSA — ĐH Bách Khoa HN",
    "instructor": "BMC · HOCMAI — TƯ DUY TOÁN · ĐỌC HIỂU · KHOA HỌC",
    "duration": "2 Đơn Vị Tuyển Chọn · Video HD & Đề PDF",
    "lessons": 240,
    "level": "Combo ĐGTD · ĐH Bách Khoa HN",
    "groupName": "Đánh Giá Tư Duy TSA",
    "rating": 5.0,
    "students": "1.9k+",
    "price": 199000,
    "originalPrice": 399000,
    "singlePrice": 69000,
    "coursePrice": 199000,
    "tier": "course_199k",
    "tierType": "course_199k",
    "subTier": "combo_199k",
    "isPackageOnly": false,
    "tierShortBadge": "COMBO 199K",
    "tierLabel": "KHÓA ĐGTD 199K",
    "badge": "199K · ĐGTD TSA ĐH Bách Khoa HN",
    "parentCourseId": "C199-TSA",
    "parentSubjectId": "K69-TSA-BMC",
    "childCourseIds": [
      "K69-TSA-BMC",
      "K69-TSA-HOCMAI"
    ],
    "extraFolderIds": [
      "1Z71HzRYKoQSv5i-qEWq1iP_icICaB3Lu"
    ],
    "bannerId": "1JtFtLXmTGByHdNVUlWbiGgbFyhV0o_03",
    "defaultCover": "https://lh3.googleusercontent.com/d/1JtFtLXmTGByHdNVUlWbiGgbFyhV0o_03=w960",
    "cover": "https://lh3.googleusercontent.com/d/1JtFtLXmTGByHdNVUlWbiGgbFyhV0o_03=w960",
    "fallbackCover": "",
    "driveFolderId": "17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "driveFolderName": "Combo 199K: Khóa Đánh Giá Tư Duy TSA (ĐH Bách Khoa HN)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "driveUrl": "https://drive.google.com/drive/folders/17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Lộ trình luyện thi chuyên sâu Tư duy Toán học, Đọc hiểu và Tư duy Khoa học kỳ thi TSA ĐH Bách Khoa Hà Nội từ BMC và HocMai.",
    "description": "Lộ trình luyện thi chuyên sâu Tư duy Toán học, Đọc hiểu và Tư duy Khoa học kỳ thi TSA ĐH Bách Khoa Hà Nội từ BMC và HocMai.",
    "highlights": [
      "Hệ thống bài giảng Video Full HD phân chuyên đề từ cơ bản đến vận dụng cao",
      "Bộ đề thi thực chiến PDF chuẩn cấu trúc mới kèm lời giải chi tiết",
      "Cấp quyền truy cập Google Drive chính chủ tự động qua Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — ĐGTD TSA ĐH Bách Khoa HN",
        "lessons": [
          {
            "id": "C199-TSA-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi ĐGTD TSA ĐH Bách Khoa HN",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: BMC · HOCMAI — TƯ DUY TOÁN · ĐỌC HIỂU · KHOA HỌC",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Combo 199K: Khóa Đánh Giá Tư Duy TSA (ĐH Bách Khoa HN)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "C199-TSA-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "C199-VACT",
    "sku": "DV199VACT",
    "code": "DV199VACT",
    "category": "dgnl_vact_bca",
    "categories": [
      "all",
      "dgnl_vact_bca",
      "lop12_2k9"
    ],
    "subCategory": "dgnl_vact_bca",
    "categoryLabel": "ĐGNL V-ACT ĐHQG TP.HCM",
    "title": "Combo Luyện Thi ĐGNL V-ACT — ĐHQG TP.HCM",
    "instructor": "HOCMAI · EMPIRE TEAM · MAPSTUDY",
    "duration": "3 Đơn Vị Tuyển Chọn · Video HD & Đề PDF",
    "lessons": 360,
    "level": "Combo ĐGNL · ĐHQG TP.HCM",
    "groupName": "Đánh Giá Năng Lực V-ACT",
    "rating": 5.0,
    "students": "1.9k+",
    "price": 199000,
    "originalPrice": 399000,
    "singlePrice": 69000,
    "coursePrice": 199000,
    "tier": "course_199k",
    "tierType": "course_199k",
    "subTier": "combo_199k",
    "isPackageOnly": false,
    "tierShortBadge": "COMBO 199K",
    "tierLabel": "KHÓA ĐGNL 199K",
    "badge": "199K · ĐGNL V-ACT ĐHQG TP.HCM",
    "parentCourseId": "C199-VACT",
    "parentSubjectId": "K69-VACT-HOCMAI",
    "childCourseIds": [
      "K69-VACT-HOCMAI",
      "K69-VACT-EMPIRE",
      "K69-VACT-MAP"
    ],
    "extraFolderIds": [
      "1ic4g3roCpg7_gkj5JNz9Gre52x_BhyW6",
      "1dqiwh_ADEBetnPMC0S-YH8M6SLysaEQB"
    ],
    "bannerId": "15Bzsd08qpjo8L3SlaxLsq3RHr6oOIt10",
    "defaultCover": "https://lh3.googleusercontent.com/d/15Bzsd08qpjo8L3SlaxLsq3RHr6oOIt10=w960",
    "cover": "https://lh3.googleusercontent.com/d/15Bzsd08qpjo8L3SlaxLsq3RHr6oOIt10=w960",
    "fallbackCover": "",
    "driveFolderId": "1bPhV9fqeesm4SISXeIjL9ZgVWwnHxW6o",
    "driveFolderName": "Combo 199K: Khóa Đánh Giá Năng Lực V-ACT (ĐHQG TP.HCM)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
    "driveUrl": "https://drive.google.com/drive/folders/1bPhV9fqeesm4SISXeIjL9ZgVWwnHxW6o",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Trọn bộ bài giảng và ngân hàng đề thi thực chiến kỳ thi Đánh giá năng lực V-ACT ĐHQG TP.HCM từ HocMai, Empire Team và MapStudy.",
    "description": "Trọn bộ bài giảng và ngân hàng đề thi thực chiến kỳ thi Đánh giá năng lực V-ACT ĐHQG TP.HCM từ HocMai, Empire Team và MapStudy.",
    "highlights": [
      "Hệ thống bài giảng Video Full HD phân chuyên đề từ cơ bản đến vận dụng cao",
      "Bộ đề thi thực chiến PDF chuẩn cấu trúc mới kèm lời giải chi tiết",
      "Cấp quyền truy cập Google Drive chính chủ tự động qua Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — ĐGNL V-ACT ĐHQG TP.HCM",
        "lessons": [
          {
            "id": "C199-VACT-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi ĐGNL V-ACT ĐHQG TP.HCM",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: HOCMAI · EMPIRE TEAM · MAPSTUDY",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Combo 199K: Khóa Đánh Giá Năng Lực V-ACT (ĐHQG TP.HCM)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "C199-VACT-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-TOAN-DUC",
    "sku": "DV69TOANDUC",
    "code": "DV69TOANDUC",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Toán",
    "title": "Toán Thầy Đỗ Văn Đức (TenSchool 2K9)",
    "instructor": "THẦY ĐỖ VĂN ĐỨC — TENSCHOOL",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Toán",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Toán",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Toán",
    "parentCourseId": "K69-TOAN-DUC",
    "parentSubjectId": "K69-TOAN-DUC",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "19dsgaplgZ8jGd3QuFmOFSP8R1wIa4h9u",
    "defaultCover": "https://lh3.googleusercontent.com/d/19dsgaplgZ8jGd3QuFmOFSP8R1wIa4h9u=w960",
    "cover": "https://lh3.googleusercontent.com/d/19dsgaplgZ8jGd3QuFmOFSP8R1wIa4h9u=w960",
    "fallbackCover": "",
    "driveFolderId": "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "driveFolderName": "Toán Thầy Đỗ Văn Đức (TenSchool 2K9)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "driveUrl": "https://drive.google.com/drive/folders/1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Toán Thầy Đỗ Văn Đức (TenSchool 2K9) (THẦY ĐỖ VĂN ĐỨC — TENSCHOOL): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Toán Thầy Đỗ Văn Đức (TenSchool 2K9) (THẦY ĐỖ VĂN ĐỨC — TENSCHOOL): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Toán",
        "lessons": [
          {
            "id": "K69-TOAN-DUC-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Toán",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY ĐỖ VĂN ĐỨC — TENSCHOOL",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Toán Thầy Đỗ Văn Đức (TenSchool 2K9)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-TOAN-DUC-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-TOAN-TIEN",
    "sku": "DV69TOANTIEN",
    "code": "DV69TOANTIEN",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Toán",
    "title": "Toán Thầy Nguyễn Phan Tiến 2K9",
    "instructor": "THẦY NGUYỄN PHAN TIẾN",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Toán",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Toán",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Toán",
    "parentCourseId": "K69-TOAN-TIEN",
    "parentSubjectId": "K69-TOAN-TIEN",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1T9k1aHqUdKGfzzCeePudB3408I2f86Ek",
    "defaultCover": "https://lh3.googleusercontent.com/d/1T9k1aHqUdKGfzzCeePudB3408I2f86Ek=w960",
    "cover": "https://lh3.googleusercontent.com/d/1T9k1aHqUdKGfzzCeePudB3408I2f86Ek=w960",
    "fallbackCover": "",
    "driveFolderId": "1b73Z89zxCGINyuOVm4pImxwkj2UTidC1",
    "driveFolderName": "Toán Thầy Nguyễn Phan Tiến 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1b73Z89zxCGINyuOVm4pImxwkj2UTidC1",
    "driveUrl": "https://drive.google.com/drive/folders/1b73Z89zxCGINyuOVm4pImxwkj2UTidC1",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Toán Thầy Nguyễn Phan Tiến 2K9 (THẦY NGUYỄN PHAN TIẾN): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Toán Thầy Nguyễn Phan Tiến 2K9 (THẦY NGUYỄN PHAN TIẾN): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Toán",
        "lessons": [
          {
            "id": "K69-TOAN-TIEN-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Toán",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY NGUYỄN PHAN TIẾN",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Toán Thầy Nguyễn Phan Tiến 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-TOAN-TIEN-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-TOAN-SHIPPER",
    "sku": "DV69TOANSHIP",
    "code": "DV69TOANSHIP",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Toán",
    "title": "Toán Anh Shiper 2K9",
    "instructor": "ANH SHIPER TOÁN",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Toán",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Toán",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Toán",
    "parentCourseId": "K69-TOAN-SHIPPER",
    "parentSubjectId": "K69-TOAN-SHIPPER",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1CNcGxedxoB0rVxxBJvah1dP-2x23Hf8l",
    "defaultCover": "https://lh3.googleusercontent.com/d/1CNcGxedxoB0rVxxBJvah1dP-2x23Hf8l=w960",
    "cover": "https://lh3.googleusercontent.com/d/1CNcGxedxoB0rVxxBJvah1dP-2x23Hf8l=w960",
    "fallbackCover": "",
    "driveFolderId": "1npBDPOm0un8fpiwhXqnTElSyJCxHEq1n",
    "driveFolderName": "Toán Anh Shiper 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1npBDPOm0un8fpiwhXqnTElSyJCxHEq1n",
    "driveUrl": "https://drive.google.com/drive/folders/1npBDPOm0un8fpiwhXqnTElSyJCxHEq1n",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Toán Anh Shiper 2K9 (ANH SHIPER TOÁN): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Toán Anh Shiper 2K9 (ANH SHIPER TOÁN): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Toán",
        "lessons": [
          {
            "id": "K69-TOAN-SHIPPER-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Toán",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: ANH SHIPER TOÁN",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Toán Anh Shiper 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-TOAN-SHIPPER-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-TOAN-MAP",
    "sku": "DV69TOANMAP",
    "code": "DV69TOANMAP",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Toán",
    "title": "Toán — Tổ Toán Học MapStudy 2K9",
    "instructor": "TỔ TOÁN HỌC MAPSTUDY",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Toán",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Toán",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Toán",
    "parentCourseId": "K69-TOAN-MAP",
    "parentSubjectId": "K69-TOAN-MAP",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1UzEyvawDLZyQaqLjLTRAzLZBLXAzLtGd",
    "defaultCover": "https://lh3.googleusercontent.com/d/1UzEyvawDLZyQaqLjLTRAzLZBLXAzLtGd=w960",
    "cover": "https://lh3.googleusercontent.com/d/1UzEyvawDLZyQaqLjLTRAzLZBLXAzLtGd=w960",
    "fallbackCover": "",
    "driveFolderId": "1Lvx2x6Gz66gNzgHWOn4DjF6m0a8MhuPA",
    "driveFolderName": "Toán — Tổ Toán Học MapStudy 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1Lvx2x6Gz66gNzgHWOn4DjF6m0a8MhuPA",
    "driveUrl": "https://drive.google.com/drive/folders/1Lvx2x6Gz66gNzgHWOn4DjF6m0a8MhuPA",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Toán — Tổ Toán Học MapStudy 2K9 (TỔ TOÁN HỌC MAPSTUDY): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Toán — Tổ Toán Học MapStudy 2K9 (TỔ TOÁN HỌC MAPSTUDY): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Toán",
        "lessons": [
          {
            "id": "K69-TOAN-MAP-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Toán",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: TỔ TOÁN HỌC MAPSTUDY",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Toán — Tổ Toán Học MapStudy 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-TOAN-MAP-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-TOAN-NT",
    "sku": "DV69TOANNT",
    "code": "DV69TOANNT",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Toán",
    "title": "Nền Tảng Toán Thầy Lưu Huy Thưởng",
    "instructor": "THẦY LƯU HUY THƯỞNG — HOCMAI",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Toán",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Toán",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Toán",
    "parentCourseId": "K69-TOAN-NT",
    "parentSubjectId": "K69-TOAN-NT",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1kbpgW03rnk3_Scg31efEyZGhjFgSBtPV",
    "defaultCover": "https://lh3.googleusercontent.com/d/1kbpgW03rnk3_Scg31efEyZGhjFgSBtPV=w960",
    "cover": "https://lh3.googleusercontent.com/d/1kbpgW03rnk3_Scg31efEyZGhjFgSBtPV=w960",
    "fallbackCover": "",
    "driveFolderId": "1kme7eKb-PLV_suK3UVLJYEQKMB5BuP6A",
    "driveFolderName": "Nền Tảng Toán Thầy Lưu Huy Thưởng",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1kme7eKb-PLV_suK3UVLJYEQKMB5BuP6A",
    "driveUrl": "https://drive.google.com/drive/folders/1kme7eKb-PLV_suK3UVLJYEQKMB5BuP6A",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Nền Tảng Toán Thầy Lưu Huy Thưởng (THẦY LƯU HUY THƯỞNG — HOCMAI): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Nền Tảng Toán Thầy Lưu Huy Thưởng (THẦY LƯU HUY THƯỞNG — HOCMAI): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Toán",
        "lessons": [
          {
            "id": "K69-TOAN-NT-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Toán",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY LƯU HUY THƯỞNG — HOCMAI",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Nền Tảng Toán Thầy Lưu Huy Thưởng."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-TOAN-NT-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-LY-BIEN",
    "sku": "DV69LYBIEN",
    "code": "DV69LYBIEN",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Vật Lý",
    "title": "Vật Lý Thầy Chu Văn Biên 2K9",
    "instructor": "THẦY CHU VĂN BIÊN",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Vật Lý",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Vật Lý",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Vật Lý",
    "parentCourseId": "K69-LY-BIEN",
    "parentSubjectId": "K69-LY-BIEN",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1Qk1eh8MSussintaXSMK2G1iy9zCKehkw",
    "defaultCover": "https://lh3.googleusercontent.com/d/1Qk1eh8MSussintaXSMK2G1iy9zCKehkw=w960",
    "cover": "https://lh3.googleusercontent.com/d/1Qk1eh8MSussintaXSMK2G1iy9zCKehkw=w960",
    "fallbackCover": "",
    "driveFolderId": "1UxEYANVp1iw9Us0mSNJR8w9_VFhsx3MP",
    "driveFolderName": "Vật Lý Thầy Chu Văn Biên 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1UxEYANVp1iw9Us0mSNJR8w9_VFhsx3MP",
    "driveUrl": "https://drive.google.com/drive/folders/1UxEYANVp1iw9Us0mSNJR8w9_VFhsx3MP",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Vật Lý Thầy Chu Văn Biên 2K9 (THẦY CHU VĂN BIÊN): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Vật Lý Thầy Chu Văn Biên 2K9 (THẦY CHU VĂN BIÊN): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Vật Lý",
        "lessons": [
          {
            "id": "K69-LY-BIEN-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Vật Lý",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY CHU VĂN BIÊN",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Vật Lý Thầy Chu Văn Biên 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-LY-BIEN-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-LY-TIEN",
    "sku": "DV69LYTIEN",
    "code": "DV69LYTIEN",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Vật Lý",
    "title": "Vật Lý Thầy Thắng · Thầy Tiến IPClass 2K9",
    "instructor": "THẦY THẮNG & THẦY TIẾN — IPCLASS",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Vật Lý",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Vật Lý",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Vật Lý",
    "parentCourseId": "K69-LY-TIEN",
    "parentSubjectId": "K69-LY-TIEN",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1BQdHHWXd9iBGH09xq2LjhBbG9WVgo4ih",
    "defaultCover": "https://lh3.googleusercontent.com/d/1BQdHHWXd9iBGH09xq2LjhBbG9WVgo4ih=w960",
    "cover": "https://lh3.googleusercontent.com/d/1BQdHHWXd9iBGH09xq2LjhBbG9WVgo4ih=w960",
    "fallbackCover": "",
    "driveFolderId": "1Mz6IblP1vwlLKj9XKBAq4BFnKJBcwqSP",
    "driveFolderName": "Vật Lý Thầy Thắng · Thầy Tiến IPClass 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1Mz6IblP1vwlLKj9XKBAq4BFnKJBcwqSP",
    "driveUrl": "https://drive.google.com/drive/folders/1Mz6IblP1vwlLKj9XKBAq4BFnKJBcwqSP",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Vật Lý Thầy Thắng · Thầy Tiến IPClass 2K9 (THẦY THẮNG & THẦY TIẾN — IPCLASS): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Vật Lý Thầy Thắng · Thầy Tiến IPClass 2K9 (THẦY THẮNG & THẦY TIẾN — IPCLASS): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Vật Lý",
        "lessons": [
          {
            "id": "K69-LY-TIEN-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Vật Lý",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY THẮNG & THẦY TIẾN — IPCLASS",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Vật Lý Thầy Thắng · Thầy Tiến IPClass 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-LY-TIEN-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-LY-UNG",
    "sku": "DV69LYUNG",
    "code": "DV69LYUNG",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Vật Lý",
    "title": "Vật Lý Thầy Lê Tùng Ưng (TenS 2K9)",
    "instructor": "THẦY LÊ TÙNG ƯNG — TENSCHOOL",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Vật Lý",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Vật Lý",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Vật Lý",
    "parentCourseId": "K69-LY-UNG",
    "parentSubjectId": "K69-LY-UNG",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1wvE4YqVQ8QvPPwN6DrdpT1Kw7HequIiw",
    "defaultCover": "https://lh3.googleusercontent.com/d/1wvE4YqVQ8QvPPwN6DrdpT1Kw7HequIiw=w960",
    "cover": "https://lh3.googleusercontent.com/d/1wvE4YqVQ8QvPPwN6DrdpT1Kw7HequIiw=w960",
    "fallbackCover": "",
    "driveFolderId": "11QpRWPh7KFv6z3ehH9PyF2rSZBJkvjIU",
    "driveFolderName": "Vật Lý Thầy Lê Tùng Ưng (TenS 2K9)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/11QpRWPh7KFv6z3ehH9PyF2rSZBJkvjIU",
    "driveUrl": "https://drive.google.com/drive/folders/11QpRWPh7KFv6z3ehH9PyF2rSZBJkvjIU",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Vật Lý Thầy Lê Tùng Ưng (TenS 2K9) (THẦY LÊ TÙNG ƯNG — TENSCHOOL): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Vật Lý Thầy Lê Tùng Ưng (TenS 2K9) (THẦY LÊ TÙNG ƯNG — TENSCHOOL): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Vật Lý",
        "lessons": [
          {
            "id": "K69-LY-UNG-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Vật Lý",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY LÊ TÙNG ƯNG — TENSCHOOL",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Vật Lý Thầy Lê Tùng Ưng (TenS 2K9)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-LY-UNG-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-HOA-TRONG",
    "sku": "DV69HOATRONG",
    "code": "DV69HOATRONG",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Hóa Học",
    "title": "Hóa Học Thầy Phạm Văn Trọng 2K9",
    "instructor": "THẦY PHẠM VĂN TRỌNG",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Hóa Học",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Hóa Học",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Hóa Học",
    "parentCourseId": "K69-HOA-TRONG",
    "parentSubjectId": "K69-HOA-TRONG",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1FJN2iWnh8OO7Mb2SqiA9gmsxeWNRUsk1",
    "defaultCover": "https://lh3.googleusercontent.com/d/1FJN2iWnh8OO7Mb2SqiA9gmsxeWNRUsk1=w960",
    "cover": "https://lh3.googleusercontent.com/d/1FJN2iWnh8OO7Mb2SqiA9gmsxeWNRUsk1=w960",
    "fallbackCover": "",
    "driveFolderId": "1GG-0AuynJUnQZZKXcrlQpRuTFsye6aQk",
    "driveFolderName": "Hóa Học Thầy Phạm Văn Trọng 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1GG-0AuynJUnQZZKXcrlQpRuTFsye6aQk",
    "driveUrl": "https://drive.google.com/drive/folders/1GG-0AuynJUnQZZKXcrlQpRuTFsye6aQk",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Hóa Học Thầy Phạm Văn Trọng 2K9 (THẦY PHẠM VĂN TRỌNG): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Hóa Học Thầy Phạm Văn Trọng 2K9 (THẦY PHẠM VĂN TRỌNG): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Hóa Học",
        "lessons": [
          {
            "id": "K69-HOA-TRONG-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Hóa Học",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY PHẠM VĂN TRỌNG",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Hóa Học Thầy Phạm Văn Trọng 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-HOA-TRONG-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-HOA-NGOC",
    "sku": "DV69HOANGOC",
    "code": "DV69HOANGOC",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Hóa Học",
    "title": "Nền Tảng Hóa Thầy Vũ Khắc Ngọc & Cô Tống Thị Son",
    "instructor": "THẦY VŨ KHẮC NGỌC & CÔ TỐNG THỊ SON",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Hóa Học",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Hóa Học",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Hóa Học",
    "parentCourseId": "K69-HOA-NGOC",
    "parentSubjectId": "K69-HOA-NGOC",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1DmSD53JWqo4mPMqvkg8HW4SgbirM69zq",
    "defaultCover": "https://lh3.googleusercontent.com/d/1DmSD53JWqo4mPMqvkg8HW4SgbirM69zq=w960",
    "cover": "https://lh3.googleusercontent.com/d/1DmSD53JWqo4mPMqvkg8HW4SgbirM69zq=w960",
    "fallbackCover": "",
    "driveFolderId": "1vMyBdrXbe_YdZwMOgw9OfTZMrY-9vHXe",
    "driveFolderName": "Nền Tảng Hóa Thầy Vũ Khắc Ngọc & Cô Tống Thị Son",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1vMyBdrXbe_YdZwMOgw9OfTZMrY-9vHXe",
    "driveUrl": "https://drive.google.com/drive/folders/1vMyBdrXbe_YdZwMOgw9OfTZMrY-9vHXe",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Nền Tảng Hóa Thầy Vũ Khắc Ngọc & Cô Tống Thị Son (THẦY VŨ KHẮC NGỌC & CÔ TỐNG THỊ SON): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Nền Tảng Hóa Thầy Vũ Khắc Ngọc & Cô Tống Thị Son (THẦY VŨ KHẮC NGỌC & CÔ TỐNG THỊ SON): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Hóa Học",
        "lessons": [
          {
            "id": "K69-HOA-NGOC-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Hóa Học",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY VŨ KHẮC NGỌC & CÔ TỐNG THỊ SON",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Nền Tảng Hóa Thầy Vũ Khắc Ngọc & Cô Tống Thị Son."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-HOA-NGOC-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-VAN-SM",
    "sku": "DV69VANSM",
    "code": "DV69VANSM",
    "category": "ngoai_ngu_khxh",
    "categories": [
      "all",
      "ngoai_ngu_khxh",
      "lop12_2k9"
    ],
    "subCategory": "ngoai_ngu_khxh",
    "categoryLabel": "Môn Ngữ Văn",
    "title": "Học Văn Cô Sương Mai 2K9",
    "instructor": "CÔ SƯƠNG MAI",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Ngữ Văn",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Ngữ Văn",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Ngữ Văn",
    "parentCourseId": "K69-VAN-SM",
    "parentSubjectId": "K69-VAN-SM",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "168PvC5P4T3pnHuCQteIB6MwyAseMHgCP",
    "defaultCover": "https://lh3.googleusercontent.com/d/168PvC5P4T3pnHuCQteIB6MwyAseMHgCP=w960",
    "cover": "https://lh3.googleusercontent.com/d/168PvC5P4T3pnHuCQteIB6MwyAseMHgCP=w960",
    "fallbackCover": "",
    "driveFolderId": "1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
    "driveFolderName": "Học Văn Cô Sương Mai 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
    "driveUrl": "https://drive.google.com/drive/folders/1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Học Văn Cô Sương Mai 2K9 (CÔ SƯƠNG MAI): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Học Văn Cô Sương Mai 2K9 (CÔ SƯƠNG MAI): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Ngữ Văn",
        "lessons": [
          {
            "id": "K69-VAN-SM-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Ngữ Văn",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: CÔ SƯƠNG MAI",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Học Văn Cô Sương Mai 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-VAN-SM-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-VAN-NT",
    "sku": "DV69VANNT",
    "code": "DV69VANNT",
    "category": "ngoai_ngu_khxh",
    "categories": [
      "all",
      "ngoai_ngu_khxh",
      "lop12_2k9"
    ],
    "subCategory": "ngoai_ngu_khxh",
    "categoryLabel": "Môn Ngữ Văn",
    "title": "Nền Tảng 12 Môn Ngữ Văn (HocMai)",
    "instructor": "HOCMAI — NỀN TẢNG NGỮ VĂN",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Ngữ Văn",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Ngữ Văn",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Ngữ Văn",
    "parentCourseId": "K69-VAN-NT",
    "parentSubjectId": "K69-VAN-NT",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1k6hnaIY3HWrymuoZclECCa6lGgtbjyND",
    "defaultCover": "https://lh3.googleusercontent.com/d/1k6hnaIY3HWrymuoZclECCa6lGgtbjyND=w960",
    "cover": "https://lh3.googleusercontent.com/d/1k6hnaIY3HWrymuoZclECCa6lGgtbjyND=w960",
    "fallbackCover": "",
    "driveFolderId": "1D9xa1GYZZEDVhxfvQq-i1xlWim66zikF",
    "driveFolderName": "Nền Tảng 12 Môn Ngữ Văn (HocMai)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1D9xa1GYZZEDVhxfvQq-i1xlWim66zikF",
    "driveUrl": "https://drive.google.com/drive/folders/1D9xa1GYZZEDVhxfvQq-i1xlWim66zikF",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Nền Tảng 12 Môn Ngữ Văn (HocMai) (HOCMAI — NỀN TẢNG NGỮ VĂN): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Nền Tảng 12 Môn Ngữ Văn (HocMai) (HOCMAI — NỀN TẢNG NGỮ VĂN): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Ngữ Văn",
        "lessons": [
          {
            "id": "K69-VAN-NT-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Ngữ Văn",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: HOCMAI — NỀN TẢNG NGỮ VĂN",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Nền Tảng 12 Môn Ngữ Văn (HocMai)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-VAN-NT-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-ANH-MP",
    "sku": "DV69ANHMP",
    "code": "DV69ANHMP",
    "category": "ngoai_ngu_khxh",
    "categories": [
      "all",
      "ngoai_ngu_khxh",
      "lop12_2k9"
    ],
    "subCategory": "ngoai_ngu_khxh",
    "categoryLabel": "Môn Tiếng Anh",
    "title": "Tiếng Anh Cô Vũ Mai Phương 2K9",
    "instructor": "CÔ VŨ MAI PHƯƠNG",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Tiếng Anh",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Tiếng Anh",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Tiếng Anh",
    "parentCourseId": "K69-ANH-MP",
    "parentSubjectId": "K69-ANH-MP",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1jSW8AIaIx_1bAgb0SfzzeQbyzIXQldd5",
    "defaultCover": "https://lh3.googleusercontent.com/d/1jSW8AIaIx_1bAgb0SfzzeQbyzIXQldd5=w960",
    "cover": "https://lh3.googleusercontent.com/d/1jSW8AIaIx_1bAgb0SfzzeQbyzIXQldd5=w960",
    "fallbackCover": "",
    "driveFolderId": "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1",
    "driveFolderName": "Tiếng Anh Cô Vũ Mai Phương 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1",
    "driveUrl": "https://drive.google.com/drive/folders/1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Tiếng Anh Cô Vũ Mai Phương 2K9 (CÔ VŨ MAI PHƯƠNG): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Tiếng Anh Cô Vũ Mai Phương 2K9 (CÔ VŨ MAI PHƯƠNG): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Tiếng Anh",
        "lessons": [
          {
            "id": "K69-ANH-MP-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Tiếng Anh",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: CÔ VŨ MAI PHƯƠNG",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Tiếng Anh Cô Vũ Mai Phương 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-ANH-MP-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-ANH-LIEU",
    "sku": "DV69ANHLIEU",
    "code": "DV69ANHLIEU",
    "category": "ngoai_ngu_khxh",
    "categories": [
      "all",
      "ngoai_ngu_khxh",
      "lop12_2k9"
    ],
    "subCategory": "ngoai_ngu_khxh",
    "categoryLabel": "Môn Tiếng Anh",
    "title": "Tiếng Anh Cô Phạm Liễu 2K9",
    "instructor": "CÔ PHẠM LIỄU",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Tiếng Anh",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Tiếng Anh",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Tiếng Anh",
    "parentCourseId": "K69-ANH-LIEU",
    "parentSubjectId": "K69-ANH-LIEU",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1WrZj1RIOVrXcAJAaMoQm585xqyK4lAwa",
    "defaultCover": "https://lh3.googleusercontent.com/d/1WrZj1RIOVrXcAJAaMoQm585xqyK4lAwa=w960",
    "cover": "https://lh3.googleusercontent.com/d/1WrZj1RIOVrXcAJAaMoQm585xqyK4lAwa=w960",
    "fallbackCover": "",
    "driveFolderId": "1Antqpjjo7hKQI_RqlDT3FW8kSTJGHGMw",
    "driveFolderName": "Tiếng Anh Cô Phạm Liễu 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1Antqpjjo7hKQI_RqlDT3FW8kSTJGHGMw",
    "driveUrl": "https://drive.google.com/drive/folders/1Antqpjjo7hKQI_RqlDT3FW8kSTJGHGMw",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Tiếng Anh Cô Phạm Liễu 2K9 (CÔ PHẠM LIỄU): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Tiếng Anh Cô Phạm Liễu 2K9 (CÔ PHẠM LIỄU): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Tiếng Anh",
        "lessons": [
          {
            "id": "K69-ANH-LIEU-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Tiếng Anh",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: CÔ PHẠM LIỄU",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Tiếng Anh Cô Phạm Liễu 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-ANH-LIEU-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-ANH-NT",
    "sku": "DV69ANHNT",
    "code": "DV69ANHNT",
    "category": "ngoai_ngu_khxh",
    "categories": [
      "all",
      "ngoai_ngu_khxh",
      "lop12_2k9"
    ],
    "subCategory": "ngoai_ngu_khxh",
    "categoryLabel": "Môn Tiếng Anh",
    "title": "Nền Tảng 12 Môn Tiếng Anh (HocMai)",
    "instructor": "HOCMAI — NỀN TẢNG TIẾNG ANH",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Tiếng Anh",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Tiếng Anh",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Tiếng Anh",
    "parentCourseId": "K69-ANH-NT",
    "parentSubjectId": "K69-ANH-NT",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "19jS05grnW40e4meXVPn7a7RvtUEAl19x",
    "defaultCover": "https://lh3.googleusercontent.com/d/19jS05grnW40e4meXVPn7a7RvtUEAl19x=w960",
    "cover": "https://lh3.googleusercontent.com/d/19jS05grnW40e4meXVPn7a7RvtUEAl19x=w960",
    "fallbackCover": "",
    "driveFolderId": "1-sSo3zBXFRoXfQHkSdIOxmH2MkAvEqKM",
    "driveFolderName": "Nền Tảng 12 Môn Tiếng Anh (HocMai)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1-sSo3zBXFRoXfQHkSdIOxmH2MkAvEqKM",
    "driveUrl": "https://drive.google.com/drive/folders/1-sSo3zBXFRoXfQHkSdIOxmH2MkAvEqKM",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Nền Tảng 12 Môn Tiếng Anh (HocMai) (HOCMAI — NỀN TẢNG TIẾNG ANH): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Nền Tảng 12 Môn Tiếng Anh (HocMai) (HOCMAI — NỀN TẢNG TIẾNG ANH): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Tiếng Anh",
        "lessons": [
          {
            "id": "K69-ANH-NT-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Tiếng Anh",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: HOCMAI — NỀN TẢNG TIẾNG ANH",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Nền Tảng 12 Môn Tiếng Anh (HocMai)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-ANH-NT-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-SINH-NGHE",
    "sku": "DV69SINHNGHE",
    "code": "DV69SINHNGHE",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Sinh Học",
    "title": "Sinh Học Thầy Phan Khắc Nghệ 2K9",
    "instructor": "THẦY PHAN KHẮC NGHỆ",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Sinh Học",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Sinh Học",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Sinh Học",
    "parentCourseId": "K69-SINH-NGHE",
    "parentSubjectId": "K69-SINH-NGHE",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "12O7FO6DnKouHOcvAh9LayMHGCbqWsKmn",
    "defaultCover": "https://lh3.googleusercontent.com/d/12O7FO6DnKouHOcvAh9LayMHGCbqWsKmn=w960",
    "cover": "https://lh3.googleusercontent.com/d/12O7FO6DnKouHOcvAh9LayMHGCbqWsKmn=w960",
    "fallbackCover": "",
    "driveFolderId": "1m__F2exCz50iNJXhf0JR4TramO29K244",
    "driveFolderName": "Sinh Học Thầy Phan Khắc Nghệ 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1m__F2exCz50iNJXhf0JR4TramO29K244",
    "driveUrl": "https://drive.google.com/drive/folders/1m__F2exCz50iNJXhf0JR4TramO29K244",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Sinh Học Thầy Phan Khắc Nghệ 2K9 (THẦY PHAN KHẮC NGHỆ): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Sinh Học Thầy Phan Khắc Nghệ 2K9 (THẦY PHAN KHẮC NGHỆ): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Sinh Học",
        "lessons": [
          {
            "id": "K69-SINH-NGHE-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Sinh Học",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY PHAN KHẮC NGHỆ",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Sinh Học Thầy Phan Khắc Nghệ 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-SINH-NGHE-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-SINH-DUONG",
    "sku": "DV69SINHDUONG",
    "code": "DV69SINHDUONG",
    "category": "khtn_toan_ly_hoa_sinh",
    "categories": [
      "all",
      "khtn_toan_ly_hoa_sinh",
      "lop12_2k9"
    ],
    "subCategory": "khtn_toan_ly_hoa_sinh",
    "categoryLabel": "Môn Sinh Học",
    "title": "Nền Tảng Sinh Học Cô Ánh Dương",
    "instructor": "CÔ ÁNH DƯƠNG",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Sinh Học",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Sinh Học",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Sinh Học",
    "parentCourseId": "K69-SINH-DUONG",
    "parentSubjectId": "K69-SINH-DUONG",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1HfwO2IBd44nJtu3b1rfETYWnpY_jR786",
    "defaultCover": "https://lh3.googleusercontent.com/d/1HfwO2IBd44nJtu3b1rfETYWnpY_jR786=w960",
    "cover": "https://lh3.googleusercontent.com/d/1HfwO2IBd44nJtu3b1rfETYWnpY_jR786=w960",
    "fallbackCover": "",
    "driveFolderId": "13F0pQtUG-1yix2XrSQo9TkSw8-_UAAio",
    "driveFolderName": "Nền Tảng Sinh Học Cô Ánh Dương",
    "driveFolderUrl": "https://drive.google.com/drive/folders/13F0pQtUG-1yix2XrSQo9TkSw8-_UAAio",
    "driveUrl": "https://drive.google.com/drive/folders/13F0pQtUG-1yix2XrSQo9TkSw8-_UAAio",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Nền Tảng Sinh Học Cô Ánh Dương (CÔ ÁNH DƯƠNG): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Nền Tảng Sinh Học Cô Ánh Dương (CÔ ÁNH DƯƠNG): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Sinh Học",
        "lessons": [
          {
            "id": "K69-SINH-DUONG-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Sinh Học",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: CÔ ÁNH DƯƠNG",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Nền Tảng Sinh Học Cô Ánh Dương."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-SINH-DUONG-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-SU-HUONG",
    "sku": "DV69SUHUONG",
    "code": "DV69SUHUONG",
    "category": "ngoai_ngu_khxh",
    "categories": [
      "all",
      "ngoai_ngu_khxh",
      "lop12_2k9"
    ],
    "subCategory": "ngoai_ngu_khxh",
    "categoryLabel": "Môn Lịch Sử",
    "title": "Lịch Sử Cô Ngô Thị Lan Hương 2K9",
    "instructor": "CÔ NGÔ THỊ LAN HƯƠNG",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Lịch Sử",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Lịch Sử",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Lịch Sử",
    "parentCourseId": "K69-SU-HUONG",
    "parentSubjectId": "K69-SU-HUONG",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1J3zG22zlrTo9otUpc5qATJ4n9TL_k4aK",
    "defaultCover": "https://lh3.googleusercontent.com/d/1J3zG22zlrTo9otUpc5qATJ4n9TL_k4aK=w960",
    "cover": "https://lh3.googleusercontent.com/d/1J3zG22zlrTo9otUpc5qATJ4n9TL_k4aK=w960",
    "fallbackCover": "",
    "driveFolderId": "1klZMAdkSnSXXSb72fTiKOZnL11EPYswu",
    "driveFolderName": "Lịch Sử Cô Ngô Thị Lan Hương 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1klZMAdkSnSXXSb72fTiKOZnL11EPYswu",
    "driveUrl": "https://drive.google.com/drive/folders/1klZMAdkSnSXXSb72fTiKOZnL11EPYswu",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Lịch Sử Cô Ngô Thị Lan Hương 2K9 (CÔ NGÔ THỊ LAN HƯƠNG): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Lịch Sử Cô Ngô Thị Lan Hương 2K9 (CÔ NGÔ THỊ LAN HƯƠNG): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Lịch Sử",
        "lessons": [
          {
            "id": "K69-SU-HUONG-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Lịch Sử",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: CÔ NGÔ THỊ LAN HƯƠNG",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Lịch Sử Cô Ngô Thị Lan Hương 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-SU-HUONG-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-SU-SEN",
    "sku": "DV69SUSEN",
    "code": "DV69SUSEN",
    "category": "ngoai_ngu_khxh",
    "categories": [
      "all",
      "ngoai_ngu_khxh",
      "lop12_2k9"
    ],
    "subCategory": "ngoai_ngu_khxh",
    "categoryLabel": "Môn Lịch Sử",
    "title": "Lịch Sử Cô Nguyễn Hương Sen 2K9",
    "instructor": "CÔ NGUYỄN HƯƠNG SEN",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Lịch Sử",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Lịch Sử",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Lịch Sử",
    "parentCourseId": "K69-SU-SEN",
    "parentSubjectId": "K69-SU-SEN",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1vEP_SFENSGRnYXCAHwdEOxD-LWUCI-0e",
    "defaultCover": "https://lh3.googleusercontent.com/d/1vEP_SFENSGRnYXCAHwdEOxD-LWUCI-0e=w960",
    "cover": "https://lh3.googleusercontent.com/d/1vEP_SFENSGRnYXCAHwdEOxD-LWUCI-0e=w960",
    "fallbackCover": "",
    "driveFolderId": "1B_IXBTxhmhZtW5fzln4-uxv-QTq39p6t",
    "driveFolderName": "Lịch Sử Cô Nguyễn Hương Sen 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1B_IXBTxhmhZtW5fzln4-uxv-QTq39p6t",
    "driveUrl": "https://drive.google.com/drive/folders/1B_IXBTxhmhZtW5fzln4-uxv-QTq39p6t",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Lịch Sử Cô Nguyễn Hương Sen 2K9 (CÔ NGUYỄN HƯƠNG SEN): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Lịch Sử Cô Nguyễn Hương Sen 2K9 (CÔ NGUYỄN HƯƠNG SEN): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Lịch Sử",
        "lessons": [
          {
            "id": "K69-SU-SEN-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Lịch Sử",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: CÔ NGUYỄN HƯƠNG SEN",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Lịch Sử Cô Nguyễn Hương Sen 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-SU-SEN-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-DIA-TUNG",
    "sku": "DV69DIATUNG",
    "code": "DV69DIATUNG",
    "category": "ngoai_ngu_khxh",
    "categories": [
      "all",
      "ngoai_ngu_khxh",
      "lop12_2k9"
    ],
    "subCategory": "ngoai_ngu_khxh",
    "categoryLabel": "Môn Địa Lý",
    "title": "Địa Lý Thầy Đàm Thanh Tùng 2K9",
    "instructor": "THẦY ĐÀM THANH TÙNG",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Địa Lý",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Địa Lý",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Địa Lý",
    "parentCourseId": "K69-DIA-TUNG",
    "parentSubjectId": "K69-DIA-TUNG",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1U3AfsKTzFWPz-vFY2nd9eu2kw7eSWKNo",
    "defaultCover": "https://lh3.googleusercontent.com/d/1U3AfsKTzFWPz-vFY2nd9eu2kw7eSWKNo=w960",
    "cover": "https://lh3.googleusercontent.com/d/1U3AfsKTzFWPz-vFY2nd9eu2kw7eSWKNo=w960",
    "fallbackCover": "",
    "driveFolderId": "16WO3g17nelhGfCzNNaptvgKp0iYzAlvm",
    "driveFolderName": "Địa Lý Thầy Đàm Thanh Tùng 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/16WO3g17nelhGfCzNNaptvgKp0iYzAlvm",
    "driveUrl": "https://drive.google.com/drive/folders/16WO3g17nelhGfCzNNaptvgKp0iYzAlvm",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Địa Lý Thầy Đàm Thanh Tùng 2K9 (THẦY ĐÀM THANH TÙNG): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Địa Lý Thầy Đàm Thanh Tùng 2K9 (THẦY ĐÀM THANH TÙNG): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Địa Lý",
        "lessons": [
          {
            "id": "K69-DIA-TUNG-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Địa Lý",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY ĐÀM THANH TÙNG",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Địa Lý Thầy Đàm Thanh Tùng 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-DIA-TUNG-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-DIA-TAI",
    "sku": "DV69DIATAI",
    "code": "DV69DIATAI",
    "category": "ngoai_ngu_khxh",
    "categories": [
      "all",
      "ngoai_ngu_khxh",
      "lop12_2k9"
    ],
    "subCategory": "ngoai_ngu_khxh",
    "categoryLabel": "Môn Địa Lý",
    "title": "Địa Lý Thầy Tài 2K9",
    "instructor": "THẦY TÀI ĐỊA LÝ",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn Địa Lý",
    "groupName": "Luyện Thi Chuyên Sâu · Môn Địa Lý",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · Địa Lý",
    "parentCourseId": "K69-DIA-TAI",
    "parentSubjectId": "K69-DIA-TAI",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1-GNWHI3J3DUR_W4GGEcJx8G4ZWKIt-Iq",
    "defaultCover": "https://lh3.googleusercontent.com/d/1-GNWHI3J3DUR_W4GGEcJx8G4ZWKIt-Iq=w960",
    "cover": "https://lh3.googleusercontent.com/d/1-GNWHI3J3DUR_W4GGEcJx8G4ZWKIt-Iq=w960",
    "fallbackCover": "",
    "driveFolderId": "1DasmiM670vDu3CekdeXCoQeQoeLvKYyq",
    "driveFolderName": "Địa Lý Thầy Tài 2K9",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1DasmiM670vDu3CekdeXCoQeQoeLvKYyq",
    "driveUrl": "https://drive.google.com/drive/folders/1DasmiM670vDu3CekdeXCoQeQoeLvKYyq",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Địa Lý Thầy Tài 2K9 (THẦY TÀI ĐỊA LÝ): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Địa Lý Thầy Tài 2K9 (THẦY TÀI ĐỊA LÝ): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — Địa Lý",
        "lessons": [
          {
            "id": "K69-DIA-TAI-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi Địa Lý",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: THẦY TÀI ĐỊA LÝ",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với Địa Lý Thầy Tài 2K9."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-DIA-TAI-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-HSA-HOCMAI",
    "sku": "DV69HSAHM",
    "code": "DV69HSAHM",
    "category": "dgnl_hsa",
    "categories": [
      "all",
      "dgnl_hsa",
      "lop12_2k9"
    ],
    "subCategory": "dgnl_hsa",
    "categoryLabel": "Môn HSA",
    "title": "Luyện Thi ĐGNL HSA — HocMai 2K9",
    "instructor": "HOCMAI — ĐGNL HSA",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn HSA",
    "groupName": "Luyện Thi Chuyên Sâu · Môn HSA",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · HSA",
    "parentCourseId": "K69-HSA-HOCMAI",
    "parentSubjectId": "K69-HSA-HOCMAI",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_",
    "defaultCover": "courses/covers/dgnl_hsa_dhqg.jpg",
    "cover": "courses/covers/dgnl_hsa_dhqg.jpg",
    "fallbackCover": "https://lh3.googleusercontent.com/d/1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_=w960",
    "driveFolderId": "1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
    "driveFolderName": "ĐGNL HSA / QDA — HocMai 2K9 (Khóa Lẻ 1 Đơn Vị)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
    "driveUrl": "https://drive.google.com/drive/folders/1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Luyện Thi ĐGNL HSA — HocMai 2K9 (HOCMAI — ĐGNL HSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Luyện Thi ĐGNL HSA — HocMai 2K9 (HOCMAI — ĐGNL HSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — HSA",
        "lessons": [
          {
            "id": "K69-HSA-HOCMAI-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi HSA",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: HOCMAI — ĐGNL HSA",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với ĐGNL HSA / QDA — HocMai 2K9 (Khóa Lẻ 1 Đơn Vị)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-HSA-HOCMAI-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-HSA-MAP",
    "sku": "DV69HSAMAP",
    "code": "DV69HSAMAP",
    "category": "dgnl_hsa",
    "categories": [
      "all",
      "dgnl_hsa",
      "lop12_2k9"
    ],
    "subCategory": "dgnl_hsa",
    "categoryLabel": "Môn HSA",
    "title": "Luyện Thi ĐGNL HSA — MapStudy 2K9",
    "instructor": "MAPSTUDY — ĐGNL HSA",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn HSA",
    "groupName": "Luyện Thi Chuyên Sâu · Môn HSA",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · HSA",
    "parentCourseId": "K69-HSA-MAP",
    "parentSubjectId": "K69-HSA-MAP",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_",
    "defaultCover": "courses/covers/dgnl_hsa_dhqg.jpg",
    "cover": "courses/covers/dgnl_hsa_dhqg.jpg",
    "fallbackCover": "https://lh3.googleusercontent.com/d/1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_=w960",
    "driveFolderId": "11RHLlw-99okBQTqk6Dp4DxlucorjoW6p",
    "driveFolderName": "ĐGNL HSA — MapStudy 2K9 (Khóa Lẻ 1 Đơn Vị)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/11RHLlw-99okBQTqk6Dp4DxlucorjoW6p",
    "driveUrl": "https://drive.google.com/drive/folders/11RHLlw-99okBQTqk6Dp4DxlucorjoW6p",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Luyện Thi ĐGNL HSA — MapStudy 2K9 (MAPSTUDY — ĐGNL HSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Luyện Thi ĐGNL HSA — MapStudy 2K9 (MAPSTUDY — ĐGNL HSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — HSA",
        "lessons": [
          {
            "id": "K69-HSA-MAP-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi HSA",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: MAPSTUDY — ĐGNL HSA",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với ĐGNL HSA — MapStudy 2K9 (Khóa Lẻ 1 Đơn Vị)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-HSA-MAP-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-HSA-EMPIRE",
    "sku": "DV69HSAEMP",
    "code": "DV69HSAEMP",
    "category": "dgnl_hsa",
    "categories": [
      "all",
      "dgnl_hsa",
      "lop12_2k9"
    ],
    "subCategory": "dgnl_hsa",
    "categoryLabel": "Môn HSA",
    "title": "Luyện Thi ĐGNL HSA — Empire Team 2K9",
    "instructor": "EMPIRE TEAM — ĐGNL HSA",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn HSA",
    "groupName": "Luyện Thi Chuyên Sâu · Môn HSA",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · HSA",
    "parentCourseId": "K69-HSA-EMPIRE",
    "parentSubjectId": "K69-HSA-EMPIRE",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_",
    "defaultCover": "courses/covers/dgnl_hsa_dhqg.jpg",
    "cover": "courses/covers/dgnl_hsa_dhqg.jpg",
    "fallbackCover": "https://lh3.googleusercontent.com/d/1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_=w960",
    "driveFolderId": "1yNPB1d_GzfvPDp6dIpGQtBKp1-L6HkrN",
    "driveFolderName": "ĐGNL HSA — Empire Team 2K9 (Khóa Lẻ 1 Đơn Vị)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1yNPB1d_GzfvPDp6dIpGQtBKp1-L6HkrN",
    "driveUrl": "https://drive.google.com/drive/folders/1yNPB1d_GzfvPDp6dIpGQtBKp1-L6HkrN",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Luyện Thi ĐGNL HSA — Empire Team 2K9 (EMPIRE TEAM — ĐGNL HSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Luyện Thi ĐGNL HSA — Empire Team 2K9 (EMPIRE TEAM — ĐGNL HSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — HSA",
        "lessons": [
          {
            "id": "K69-HSA-EMPIRE-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi HSA",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: EMPIRE TEAM — ĐGNL HSA",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với ĐGNL HSA — Empire Team 2K9 (Khóa Lẻ 1 Đơn Vị)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-HSA-EMPIRE-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-HSA-EDU",
    "sku": "DV69HSAEDU",
    "code": "DV69HSAEDU",
    "category": "dgnl_hsa",
    "categories": [
      "all",
      "dgnl_hsa",
      "lop12_2k9"
    ],
    "subCategory": "dgnl_hsa",
    "categoryLabel": "Môn HSA",
    "title": "Luyện Thi ĐGNL HSA — HSA Edu 2K9",
    "instructor": "HSA EDU — ĐGNL HSA",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn HSA",
    "groupName": "Luyện Thi Chuyên Sâu · Môn HSA",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · HSA",
    "parentCourseId": "K69-HSA-EDU",
    "parentSubjectId": "K69-HSA-EDU",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_",
    "defaultCover": "courses/covers/dgnl_hsa_dhqg.jpg",
    "cover": "courses/covers/dgnl_hsa_dhqg.jpg",
    "fallbackCover": "https://lh3.googleusercontent.com/d/1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_=w960",
    "driveFolderId": "1n8MDD0giM4kVxjU7bV75vqptkKzb_zjg",
    "driveFolderName": "ĐGNL HSA — HSA Edu 2K9 (Khóa Lẻ 1 Đơn Vị)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1n8MDD0giM4kVxjU7bV75vqptkKzb_zjg",
    "driveUrl": "https://drive.google.com/drive/folders/1n8MDD0giM4kVxjU7bV75vqptkKzb_zjg",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Luyện Thi ĐGNL HSA — HSA Edu 2K9 (HSA EDU — ĐGNL HSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Luyện Thi ĐGNL HSA — HSA Edu 2K9 (HSA EDU — ĐGNL HSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — HSA",
        "lessons": [
          {
            "id": "K69-HSA-EDU-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi HSA",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: HSA EDU — ĐGNL HSA",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với ĐGNL HSA — HSA Edu 2K9 (Khóa Lẻ 1 Đơn Vị)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-HSA-EDU-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-TSA-BMC",
    "sku": "DV69TSABMC",
    "code": "DV69TSABMC",
    "category": "dgtd_tsa",
    "categories": [
      "all",
      "dgtd_tsa",
      "lop12_2k9"
    ],
    "subCategory": "dgtd_tsa",
    "categoryLabel": "Môn TSA",
    "title": "Luyện Thi ĐGTD TSA Bách Khoa — BMC",
    "instructor": "BMC — ĐGTD TSA",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn TSA",
    "groupName": "Luyện Thi Chuyên Sâu · Môn TSA",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · TSA",
    "parentCourseId": "K69-TSA-BMC",
    "parentSubjectId": "K69-TSA-BMC",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1NWGCb8Aq-fkHTMCX-CrTfB5Yn_uSOQCS",
    "defaultCover": "https://lh3.googleusercontent.com/d/1NWGCb8Aq-fkHTMCX-CrTfB5Yn_uSOQCS=w960",
    "cover": "https://lh3.googleusercontent.com/d/1NWGCb8Aq-fkHTMCX-CrTfB5Yn_uSOQCS=w960",
    "fallbackCover": "",
    "driveFolderId": "17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "driveFolderName": "ĐGTD TSA — BMC ĐHBK Hà Nội 2027 (Khóa Lẻ 1 Đơn Vị)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "driveUrl": "https://drive.google.com/drive/folders/17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Luyện Thi ĐGTD TSA Bách Khoa — BMC (BMC — ĐGTD TSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Luyện Thi ĐGTD TSA Bách Khoa — BMC (BMC — ĐGTD TSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — TSA",
        "lessons": [
          {
            "id": "K69-TSA-BMC-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi TSA",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: BMC — ĐGTD TSA",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với ĐGTD TSA — BMC ĐHBK Hà Nội 2027 (Khóa Lẻ 1 Đơn Vị)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-TSA-BMC-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-TSA-HOCMAI",
    "sku": "DV69TSAHM",
    "code": "DV69TSAHM",
    "category": "dgtd_tsa",
    "categories": [
      "all",
      "dgtd_tsa",
      "lop12_2k9"
    ],
    "subCategory": "dgtd_tsa",
    "categoryLabel": "Môn TSA",
    "title": "Luyện Thi ĐGTD TSA Bách Khoa — HocMai",
    "instructor": "HOCMAI — ĐGTD TSA",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn TSA",
    "groupName": "Luyện Thi Chuyên Sâu · Môn TSA",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · TSA",
    "parentCourseId": "K69-TSA-HOCMAI",
    "parentSubjectId": "K69-TSA-HOCMAI",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1NWGCb8Aq-fkHTMCX-CrTfB5Yn_uSOQCS",
    "defaultCover": "https://lh3.googleusercontent.com/d/1NWGCb8Aq-fkHTMCX-CrTfB5Yn_uSOQCS=w960",
    "cover": "https://lh3.googleusercontent.com/d/1NWGCb8Aq-fkHTMCX-CrTfB5Yn_uSOQCS=w960",
    "fallbackCover": "",
    "driveFolderId": "1Z71HzRYKoQSv5i-qEWq1iP_icICaB3Lu",
    "driveFolderName": "ĐGTD TSA — HocMai ĐHBK Hà Nội 2027 (Khóa Lẻ 1 Đơn Vị)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1Z71HzRYKoQSv5i-qEWq1iP_icICaB3Lu",
    "driveUrl": "https://drive.google.com/drive/folders/1Z71HzRYKoQSv5i-qEWq1iP_icICaB3Lu",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Luyện Thi ĐGTD TSA Bách Khoa — HocMai (HOCMAI — ĐGTD TSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Luyện Thi ĐGTD TSA Bách Khoa — HocMai (HOCMAI — ĐGTD TSA): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — TSA",
        "lessons": [
          {
            "id": "K69-TSA-HOCMAI-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi TSA",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: HOCMAI — ĐGTD TSA",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với ĐGTD TSA — HocMai ĐHBK Hà Nội 2027 (Khóa Lẻ 1 Đơn Vị)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-TSA-HOCMAI-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-VACT-HOCMAI",
    "sku": "DV69VACTHM",
    "code": "DV69VACTHM",
    "category": "dgnl_vact_bca",
    "categories": [
      "all",
      "dgnl_vact_bca",
      "lop12_2k9"
    ],
    "subCategory": "dgnl_vact_bca",
    "categoryLabel": "Môn V-ACT",
    "title": "Luyện Thi ĐGNL V-ACT — HocMai 2K9",
    "instructor": "HOCMAI — ĐGNL V-ACT",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn V-ACT",
    "groupName": "Luyện Thi Chuyên Sâu · Môn V-ACT",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · V-ACT",
    "parentCourseId": "K69-VACT-HOCMAI",
    "parentSubjectId": "K69-VACT-HOCMAI",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV",
    "defaultCover": "https://lh3.googleusercontent.com/d/1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV=w960",
    "cover": "https://lh3.googleusercontent.com/d/1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV=w960",
    "fallbackCover": "",
    "driveFolderId": "1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
    "driveFolderName": "ĐGNL V-ACT — HocMai 2K9 (Khóa Lẻ 1 Đơn Vị)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
    "driveUrl": "https://drive.google.com/drive/folders/1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Luyện Thi ĐGNL V-ACT — HocMai 2K9 (HOCMAI — ĐGNL V-ACT): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Luyện Thi ĐGNL V-ACT — HocMai 2K9 (HOCMAI — ĐGNL V-ACT): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — V-ACT",
        "lessons": [
          {
            "id": "K69-VACT-HOCMAI-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi V-ACT",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: HOCMAI — ĐGNL V-ACT",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với ĐGNL V-ACT — HocMai 2K9 (Khóa Lẻ 1 Đơn Vị)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-VACT-HOCMAI-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-VACT-EMPIRE",
    "sku": "DV69VACTEMP",
    "code": "DV69VACTEMP",
    "category": "dgnl_vact_bca",
    "categories": [
      "all",
      "dgnl_vact_bca",
      "lop12_2k9"
    ],
    "subCategory": "dgnl_vact_bca",
    "categoryLabel": "Môn V-ACT",
    "title": "Luyện Thi ĐGNL V-ACT — Empire Team 2K9",
    "instructor": "EMPIRE TEAM — ĐGNL V-ACT",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn V-ACT",
    "groupName": "Luyện Thi Chuyên Sâu · Môn V-ACT",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · V-ACT",
    "parentCourseId": "K69-VACT-EMPIRE",
    "parentSubjectId": "K69-VACT-EMPIRE",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV",
    "defaultCover": "https://lh3.googleusercontent.com/d/1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV=w960",
    "cover": "https://lh3.googleusercontent.com/d/1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV=w960",
    "fallbackCover": "",
    "driveFolderId": "1ic4g3roCpg7_gkj5JNz9Gre52x_BhyW6",
    "driveFolderName": "ĐGNL V-ACT — Empire Team 2K9 (Khóa Lẻ 1 Đơn Vị)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1ic4g3roCpg7_gkj5JNz9Gre52x_BhyW6",
    "driveUrl": "https://drive.google.com/drive/folders/1ic4g3roCpg7_gkj5JNz9Gre52x_BhyW6",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Luyện Thi ĐGNL V-ACT — Empire Team 2K9 (EMPIRE TEAM — ĐGNL V-ACT): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Luyện Thi ĐGNL V-ACT — Empire Team 2K9 (EMPIRE TEAM — ĐGNL V-ACT): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — V-ACT",
        "lessons": [
          {
            "id": "K69-VACT-EMPIRE-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi V-ACT",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: EMPIRE TEAM — ĐGNL V-ACT",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với ĐGNL V-ACT — Empire Team 2K9 (Khóa Lẻ 1 Đơn Vị)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-VACT-EMPIRE-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "K69-VACT-MAP",
    "sku": "DV69VACTMAP",
    "code": "DV69VACTMAP",
    "category": "dgnl_vact_bca",
    "categories": [
      "all",
      "dgnl_vact_bca",
      "lop12_2k9"
    ],
    "subCategory": "dgnl_vact_bca",
    "categoryLabel": "Môn V-ACT",
    "title": "Luyện Thi ĐGNL V-ACT — MapStudy 2K9",
    "instructor": "MAPSTUDY — ĐGNL V-ACT",
    "duration": "Video Full HD & Đề PDF giải chi tiết",
    "lessons": 95,
    "level": "Khóa Lẻ 69K · Môn V-ACT",
    "groupName": "Luyện Thi Chuyên Sâu · Môn V-ACT",
    "rating": 5.0,
    "students": "1.2k+",
    "price": 69000,
    "originalPrice": 299000,
    "singlePrice": 69000,
    "coursePrice": 69000,
    "tier": "subject_69k",
    "tierType": "subject_69k",
    "subTier": "teacher_69k",
    "isPackageOnly": false,
    "tierShortBadge": "KHÓA LẺ 69K",
    "tierLabel": "Khóa Lẻ 1 Thầy Cô (69K)",
    "badge": "69K · V-ACT",
    "parentCourseId": "K69-VACT-MAP",
    "parentSubjectId": "K69-VACT-MAP",
    "childCourseIds": [],
    "extraFolderIds": [],
    "bannerId": "1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV",
    "defaultCover": "https://lh3.googleusercontent.com/d/1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV=w960",
    "cover": "https://lh3.googleusercontent.com/d/1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV=w960",
    "fallbackCover": "",
    "driveFolderId": "1dqiwh_ADEBetnPMC0S-YH8M6SLysaEQB",
    "driveFolderName": "ĐGNL V-ACT — MapStudy 2K9 (Khóa Lẻ 1 Đơn Vị)",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1dqiwh_ADEBetnPMC0S-YH8M6SLysaEQB",
    "driveUrl": "https://drive.google.com/drive/folders/1dqiwh_ADEBetnPMC0S-YH8M6SLysaEQB",
    "driveFileId": "",
    "driveFileName": "",
    "driveFileUrl": "",
    "summary": "Khóa học Luyện Thi ĐGNL V-ACT — MapStudy 2K9 (MAPSTUDY — ĐGNL V-ACT): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "description": "Khóa học Luyện Thi ĐGNL V-ACT — MapStudy 2K9 (MAPSTUDY — ĐGNL V-ACT): đầy đủ lộ trình nền tảng, chuyên đề vận dụng cao và phòng luyện đề thực chiến PDF chuẩn cấu trúc thi mới nhất.",
    "highlights": [
      "Bài giảng Video Full HD hệ thống hóa từ nền tảng đến vận dụng cao",
      "Tài liệu PDF, phiếu bài tập và đề thi thử kèm đáp án chi tiết",
      "Cấp quyền truy cập Google Drive bảo mật theo Gmail đăng ký"
    ],
    "modules": [
      {
        "moduleTitle": "Phần 1: Nền Tảng & Trọng Tâm — V-ACT",
        "lessons": [
          {
            "id": "K69-VACT-MAP-L1",
            "title": "Bài 1: Tổng quan lộ trình & bài giảng cốt lõi V-ACT",
            "duration": "45:00",
            "videoUrl": "",
            "keyFormulas": [
              "Giảng viên / Đơn vị: MAPSTUDY — ĐGNL V-ACT",
              "Học kèm ghi chú & tóm tắt AI trực tiếp trên App Điệp Viên Study",
              "Mở thư mục Google Drive bài giảng HD + PDF tài liệu đính kèm"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Chào mừng bạn đến với ĐGNL V-ACT — MapStudy 2K9 (Khóa Lẻ 1 Đơn Vị)."
              }
            ]
          }
        ]
      },
      {
        "moduleTitle": "Phần 2: Kho Video HD & Tài Liệu PDF Trên Google Drive",
        "lessons": [
          {
            "id": "K69-VACT-MAP-L2",
            "title": "Bài 2: Luyện đề thực chiến & mở toàn bộ thư mục Google Drive",
            "duration": "60:00",
            "videoUrl": "",
            "keyFormulas": [
              "Mở đúng thư mục khóa học được cấp quyền riêng cho Email của bạn"
            ],
            "lectureScript": [
              {
                "time": "00:00",
                "text": "Bấm Mở Thư Mục Google Drive để học toàn bộ video bài giảng."
              }
            ]
          }
        ]
      }
    ]
  }
];
const COURSE_DRIVE_MAP = {
  "ALL-COURSES-399K": {
    "name": "Full Tất Cả Khóa Học & Luyện Đề THPTQG · HSA · TSA · V-ACT",
    "sku": "DVFULL399",
    "tier": "full_399k",
    "price": 399000,
    "folderId": "1xEi1TWFZKLTBBp4tJVXoOv9XB9qNUo_a",
    "extraFolderIds": [
      "1ZlYt4iot-K6d0fZTb7hGwwnRgUV6Pdwh"
    ],
    "folderUrl": "https://drive.google.com/drive/folders/1xEi1TWFZKLTBBp4tJVXoOv9XB9qNUo_a",
    "bannerId": "",
    "bannerUrl": ""
  },
  "C199-KHTN1": {
    "name": "Combo Khối KHTN 1 — Toán, Vật Lý, Sinh Học",
    "sku": "DV199KHTN1",
    "tier": "course_199k",
    "price": 199000,
    "folderId": "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "extraFolderIds": [
      "1UxEYANVp1iw9Us0mSNJR8w9_VFhsx3MP",
      "1m__F2exCz50iNJXhf0JR4TramO29K244"
    ],
    "folderUrl": "https://drive.google.com/drive/folders/1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "bannerId": "1SbkCdDoJ-EiGDXSq5WFpC8V8rdiKPGmW",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1SbkCdDoJ-EiGDXSq5WFpC8V8rdiKPGmW=w960"
  },
  "C199-KHTN2": {
    "name": "Combo Khối KHTN 2 — Toán, Vật Lý, Tiếng Anh",
    "sku": "DV199KHTN2",
    "tier": "course_199k",
    "price": 199000,
    "folderId": "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "extraFolderIds": [
      "1Mz6IblP1vwlLKj9XKBAq4BFnKJBcwqSP",
      "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1"
    ],
    "folderUrl": "https://drive.google.com/drive/folders/1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "bannerId": "1MoGqdKZUOHr6MtVgcQbJ-Ma3ykVQDppw",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1MoGqdKZUOHr6MtVgcQbJ-Ma3ykVQDppw=w960"
  },
  "C199-KHXH1": {
    "name": "Combo Khối KHXH 1 — Ngữ Văn, Lịch Sử, Địa Lý",
    "sku": "DV199KHXH1",
    "tier": "course_199k",
    "price": 199000,
    "folderId": "1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
    "extraFolderIds": [
      "1klZMAdkSnSXXSb72fTiKOZnL11EPYswu",
      "16WO3g17nelhGfCzNNaptvgKp0iYzAlvm"
    ],
    "folderUrl": "https://drive.google.com/drive/folders/1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
    "bannerId": "1Qq9CO0m5D8GEQWbT1fcaMAClo_6snzXe",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1Qq9CO0m5D8GEQWbT1fcaMAClo_6snzXe=w960"
  },
  "C199-KHXH2": {
    "name": "Combo Khối KHXH 2 — Toán, Ngữ Văn, Tiếng Anh",
    "sku": "DV199KHXH2",
    "tier": "course_199k",
    "price": 199000,
    "folderId": "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "extraFolderIds": [
      "1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
      "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1"
    ],
    "folderUrl": "https://drive.google.com/drive/folders/1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "bannerId": "13D6zA1O05AOk0pvoOj6cZL3BrnAzrMlR",
    "bannerUrl": "https://lh3.googleusercontent.com/d/13D6zA1O05AOk0pvoOj6cZL3BrnAzrMlR=w960"
  },
  "C199-HSA": {
    "name": "Combo Luyện Thi ĐGNL HSA — ĐHQG Hà Nội",
    "sku": "DV199HSA",
    "tier": "course_199k",
    "price": 199000,
    "folderId": "1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
    "extraFolderIds": [
      "11RHLlw-99okBQTqk6Dp4DxlucorjoW6p",
      "1yNPB1d_GzfvPDp6dIpGQtBKp1-L6HkrN",
      "1n8MDD0giM4kVxjU7bV75vqptkKzb_zjg"
    ],
    "folderUrl": "https://drive.google.com/drive/folders/1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
    "bannerId": "1lJAFhSnTLFhRjO_npIAg2rK_sLJutC_C",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1lJAFhSnTLFhRjO_npIAg2rK_sLJutC_C=w960"
  },
  "C199-TSA": {
    "name": "Combo Luyện Thi ĐGTD TSA — ĐH Bách Khoa HN",
    "sku": "DV199TSA",
    "tier": "course_199k",
    "price": 199000,
    "folderId": "17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "extraFolderIds": [
      "1Z71HzRYKoQSv5i-qEWq1iP_icICaB3Lu"
    ],
    "folderUrl": "https://drive.google.com/drive/folders/17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "bannerId": "1JtFtLXmTGByHdNVUlWbiGgbFyhV0o_03",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1JtFtLXmTGByHdNVUlWbiGgbFyhV0o_03=w960"
  },
  "C199-VACT": {
    "name": "Combo Luyện Thi ĐGNL V-ACT — ĐHQG TP.HCM",
    "sku": "DV199VACT",
    "tier": "course_199k",
    "price": 199000,
    "folderId": "1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
    "extraFolderIds": [
      "1ic4g3roCpg7_gkj5JNz9Gre52x_BhyW6",
      "1dqiwh_ADEBetnPMC0S-YH8M6SLysaEQB"
    ],
    "folderUrl": "https://drive.google.com/drive/folders/1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
    "bannerId": "15Bzsd08qpjo8L3SlaxLsq3RHr6oOIt10",
    "bannerUrl": "https://lh3.googleusercontent.com/d/15Bzsd08qpjo8L3SlaxLsq3RHr6oOIt10=w960"
  },
  "K69-TOAN-DUC": {
    "name": "Toán Thầy Đỗ Văn Đức (TenSchool 2K9)",
    "sku": "DV69TOANDUC",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1i4RBCS2J7QAixPOgmZCpWvV7X3MBM3fo",
    "bannerId": "19dsgaplgZ8jGd3QuFmOFSP8R1wIa4h9u",
    "bannerUrl": "https://lh3.googleusercontent.com/d/19dsgaplgZ8jGd3QuFmOFSP8R1wIa4h9u=w960"
  },
  "K69-TOAN-TIEN": {
    "name": "Toán Thầy Nguyễn Phan Tiến 2K9",
    "sku": "DV69TOANTIEN",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1b73Z89zxCGINyuOVm4pImxwkj2UTidC1",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1b73Z89zxCGINyuOVm4pImxwkj2UTidC1",
    "bannerId": "1T9k1aHqUdKGfzzCeePudB3408I2f86Ek",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1T9k1aHqUdKGfzzCeePudB3408I2f86Ek=w960"
  },
  "K69-TOAN-SHIPPER": {
    "name": "Toán Anh Shiper 2K9",
    "sku": "DV69TOANSHIP",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1npBDPOm0un8fpiwhXqnTElSyJCxHEq1n",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1npBDPOm0un8fpiwhXqnTElSyJCxHEq1n",
    "bannerId": "1CNcGxedxoB0rVxxBJvah1dP-2x23Hf8l",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1CNcGxedxoB0rVxxBJvah1dP-2x23Hf8l=w960"
  },
  "K69-TOAN-MAP": {
    "name": "Toán — Tổ Toán Học MapStudy 2K9",
    "sku": "DV69TOANMAP",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1Lvx2x6Gz66gNzgHWOn4DjF6m0a8MhuPA",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1Lvx2x6Gz66gNzgHWOn4DjF6m0a8MhuPA",
    "bannerId": "1UzEyvawDLZyQaqLjLTRAzLZBLXAzLtGd",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1UzEyvawDLZyQaqLjLTRAzLZBLXAzLtGd=w960"
  },
  "K69-TOAN-NT": {
    "name": "Nền Tảng Toán Thầy Lưu Huy Thưởng",
    "sku": "DV69TOANNT",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1kme7eKb-PLV_suK3UVLJYEQKMB5BuP6A",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1kme7eKb-PLV_suK3UVLJYEQKMB5BuP6A",
    "bannerId": "1kbpgW03rnk3_Scg31efEyZGhjFgSBtPV",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1kbpgW03rnk3_Scg31efEyZGhjFgSBtPV=w960"
  },
  "K69-LY-BIEN": {
    "name": "Vật Lý Thầy Chu Văn Biên 2K9",
    "sku": "DV69LYBIEN",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1UxEYANVp1iw9Us0mSNJR8w9_VFhsx3MP",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1UxEYANVp1iw9Us0mSNJR8w9_VFhsx3MP",
    "bannerId": "1Qk1eh8MSussintaXSMK2G1iy9zCKehkw",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1Qk1eh8MSussintaXSMK2G1iy9zCKehkw=w960"
  },
  "K69-LY-TIEN": {
    "name": "Vật Lý Thầy Thắng · Thầy Tiến IPClass 2K9",
    "sku": "DV69LYTIEN",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1Mz6IblP1vwlLKj9XKBAq4BFnKJBcwqSP",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1Mz6IblP1vwlLKj9XKBAq4BFnKJBcwqSP",
    "bannerId": "1BQdHHWXd9iBGH09xq2LjhBbG9WVgo4ih",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1BQdHHWXd9iBGH09xq2LjhBbG9WVgo4ih=w960"
  },
  "K69-LY-UNG": {
    "name": "Vật Lý Thầy Lê Tùng Ưng (TenS 2K9)",
    "sku": "DV69LYUNG",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "11QpRWPh7KFv6z3ehH9PyF2rSZBJkvjIU",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/11QpRWPh7KFv6z3ehH9PyF2rSZBJkvjIU",
    "bannerId": "1wvE4YqVQ8QvPPwN6DrdpT1Kw7HequIiw",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1wvE4YqVQ8QvPPwN6DrdpT1Kw7HequIiw=w960"
  },
  "K69-HOA-TRONG": {
    "name": "Hóa Học Thầy Phạm Văn Trọng 2K9",
    "sku": "DV69HOATRONG",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1GG-0AuynJUnQZZKXcrlQpRuTFsye6aQk",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1GG-0AuynJUnQZZKXcrlQpRuTFsye6aQk",
    "bannerId": "1FJN2iWnh8OO7Mb2SqiA9gmsxeWNRUsk1",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1FJN2iWnh8OO7Mb2SqiA9gmsxeWNRUsk1=w960"
  },
  "K69-HOA-NGOC": {
    "name": "Nền Tảng Hóa Thầy Vũ Khắc Ngọc & Cô Tống Thị Son",
    "sku": "DV69HOANGOC",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1vMyBdrXbe_YdZwMOgw9OfTZMrY-9vHXe",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1vMyBdrXbe_YdZwMOgw9OfTZMrY-9vHXe",
    "bannerId": "1DmSD53JWqo4mPMqvkg8HW4SgbirM69zq",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1DmSD53JWqo4mPMqvkg8HW4SgbirM69zq=w960"
  },
  "K69-VAN-SM": {
    "name": "Học Văn Cô Sương Mai 2K9",
    "sku": "DV69VANSM",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1BCgSdV1PUChvoy5P85m8QxklO1ApXdTT",
    "bannerId": "168PvC5P4T3pnHuCQteIB6MwyAseMHgCP",
    "bannerUrl": "https://lh3.googleusercontent.com/d/168PvC5P4T3pnHuCQteIB6MwyAseMHgCP=w960"
  },
  "K69-VAN-NT": {
    "name": "Nền Tảng 12 Môn Ngữ Văn (HocMai)",
    "sku": "DV69VANNT",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1D9xa1GYZZEDVhxfvQq-i1xlWim66zikF",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1D9xa1GYZZEDVhxfvQq-i1xlWim66zikF",
    "bannerId": "1k6hnaIY3HWrymuoZclECCa6lGgtbjyND",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1k6hnaIY3HWrymuoZclECCa6lGgtbjyND=w960"
  },
  "K69-ANH-MP": {
    "name": "Tiếng Anh Cô Vũ Mai Phương 2K9",
    "sku": "DV69ANHMP",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1wS0ZGPRPrv52DodhIDIUTgfzumu-3jW1",
    "bannerId": "1jSW8AIaIx_1bAgb0SfzzeQbyzIXQldd5",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1jSW8AIaIx_1bAgb0SfzzeQbyzIXQldd5=w960"
  },
  "K69-ANH-LIEU": {
    "name": "Tiếng Anh Cô Phạm Liễu 2K9",
    "sku": "DV69ANHLIEU",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1Antqpjjo7hKQI_RqlDT3FW8kSTJGHGMw",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1Antqpjjo7hKQI_RqlDT3FW8kSTJGHGMw",
    "bannerId": "1WrZj1RIOVrXcAJAaMoQm585xqyK4lAwa",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1WrZj1RIOVrXcAJAaMoQm585xqyK4lAwa=w960"
  },
  "K69-ANH-NT": {
    "name": "Nền Tảng 12 Môn Tiếng Anh (HocMai)",
    "sku": "DV69ANHNT",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1-sSo3zBXFRoXfQHkSdIOxmH2MkAvEqKM",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1-sSo3zBXFRoXfQHkSdIOxmH2MkAvEqKM",
    "bannerId": "19jS05grnW40e4meXVPn7a7RvtUEAl19x",
    "bannerUrl": "https://lh3.googleusercontent.com/d/19jS05grnW40e4meXVPn7a7RvtUEAl19x=w960"
  },
  "K69-SINH-NGHE": {
    "name": "Sinh Học Thầy Phan Khắc Nghệ 2K9",
    "sku": "DV69SINHNGHE",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1m__F2exCz50iNJXhf0JR4TramO29K244",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1m__F2exCz50iNJXhf0JR4TramO29K244",
    "bannerId": "12O7FO6DnKouHOcvAh9LayMHGCbqWsKmn",
    "bannerUrl": "https://lh3.googleusercontent.com/d/12O7FO6DnKouHOcvAh9LayMHGCbqWsKmn=w960"
  },
  "K69-SINH-DUONG": {
    "name": "Nền Tảng Sinh Học Cô Ánh Dương",
    "sku": "DV69SINHDUONG",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "13F0pQtUG-1yix2XrSQo9TkSw8-_UAAio",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/13F0pQtUG-1yix2XrSQo9TkSw8-_UAAio",
    "bannerId": "1HfwO2IBd44nJtu3b1rfETYWnpY_jR786",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1HfwO2IBd44nJtu3b1rfETYWnpY_jR786=w960"
  },
  "K69-SU-HUONG": {
    "name": "Lịch Sử Cô Ngô Thị Lan Hương 2K9",
    "sku": "DV69SUHUONG",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1klZMAdkSnSXXSb72fTiKOZnL11EPYswu",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1klZMAdkSnSXXSb72fTiKOZnL11EPYswu",
    "bannerId": "1J3zG22zlrTo9otUpc5qATJ4n9TL_k4aK",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1J3zG22zlrTo9otUpc5qATJ4n9TL_k4aK=w960"
  },
  "K69-SU-SEN": {
    "name": "Lịch Sử Cô Nguyễn Hương Sen 2K9",
    "sku": "DV69SUSEN",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1B_IXBTxhmhZtW5fzln4-uxv-QTq39p6t",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1B_IXBTxhmhZtW5fzln4-uxv-QTq39p6t",
    "bannerId": "1vEP_SFENSGRnYXCAHwdEOxD-LWUCI-0e",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1vEP_SFENSGRnYXCAHwdEOxD-LWUCI-0e=w960"
  },
  "K69-DIA-TUNG": {
    "name": "Địa Lý Thầy Đàm Thanh Tùng 2K9",
    "sku": "DV69DIATUNG",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "16WO3g17nelhGfCzNNaptvgKp0iYzAlvm",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/16WO3g17nelhGfCzNNaptvgKp0iYzAlvm",
    "bannerId": "1U3AfsKTzFWPz-vFY2nd9eu2kw7eSWKNo",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1U3AfsKTzFWPz-vFY2nd9eu2kw7eSWKNo=w960"
  },
  "K69-DIA-TAI": {
    "name": "Địa Lý Thầy Tài 2K9",
    "sku": "DV69DIATAI",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1DasmiM670vDu3CekdeXCoQeQoeLvKYyq",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1DasmiM670vDu3CekdeXCoQeQoeLvKYyq",
    "bannerId": "1-GNWHI3J3DUR_W4GGEcJx8G4ZWKIt-Iq",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1-GNWHI3J3DUR_W4GGEcJx8G4ZWKIt-Iq=w960"
  },
  "K69-HSA-HOCMAI": {
    "name": "Luyện Thi ĐGNL HSA — HocMai 2K9",
    "sku": "DV69HSAHM",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1XZj-uhExqqkupmmRbxmX08AB-NhgCcxi",
    "bannerId": "1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_",
    "bannerUrl": "courses/covers/dgnl_hsa_dhqg.jpg"
  },
  "K69-HSA-MAP": {
    "name": "Luyện Thi ĐGNL HSA — MapStudy 2K9",
    "sku": "DV69HSAMAP",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "11RHLlw-99okBQTqk6Dp4DxlucorjoW6p",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/11RHLlw-99okBQTqk6Dp4DxlucorjoW6p",
    "bannerId": "1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_",
    "bannerUrl": "courses/covers/dgnl_hsa_dhqg.jpg"
  },
  "K69-HSA-EMPIRE": {
    "name": "Luyện Thi ĐGNL HSA — Empire Team 2K9",
    "sku": "DV69HSAEMP",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1yNPB1d_GzfvPDp6dIpGQtBKp1-L6HkrN",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1yNPB1d_GzfvPDp6dIpGQtBKp1-L6HkrN",
    "bannerId": "1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_",
    "bannerUrl": "courses/covers/dgnl_hsa_dhqg.jpg"
  },
  "K69-HSA-EDU": {
    "name": "Luyện Thi ĐGNL HSA — HSA Edu 2K9",
    "sku": "DV69HSAEDU",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1n8MDD0giM4kVxjU7bV75vqptkKzb_zjg",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1n8MDD0giM4kVxjU7bV75vqptkKzb_zjg",
    "bannerId": "1dI7M0gjeofIa7JSQ7QtsritEJfaeTrG_",
    "bannerUrl": "courses/covers/dgnl_hsa_dhqg.jpg"
  },
  "K69-TSA-BMC": {
    "name": "Luyện Thi ĐGTD TSA Bách Khoa — BMC",
    "sku": "DV69TSABMC",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/17LjoTYOyxgVo2MYk6MpWfK681vqWwgbe",
    "bannerId": "1NWGCb8Aq-fkHTMCX-CrTfB5Yn_uSOQCS",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1NWGCb8Aq-fkHTMCX-CrTfB5Yn_uSOQCS=w960"
  },
  "K69-TSA-HOCMAI": {
    "name": "Luyện Thi ĐGTD TSA Bách Khoa — HocMai",
    "sku": "DV69TSAHM",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1Z71HzRYKoQSv5i-qEWq1iP_icICaB3Lu",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1Z71HzRYKoQSv5i-qEWq1iP_icICaB3Lu",
    "bannerId": "1NWGCb8Aq-fkHTMCX-CrTfB5Yn_uSOQCS",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1NWGCb8Aq-fkHTMCX-CrTfB5Yn_uSOQCS=w960"
  },
  "K69-VACT-HOCMAI": {
    "name": "Luyện Thi ĐGNL V-ACT — HocMai 2K9",
    "sku": "DV69VACTHM",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1YK2IS2Hzwe4-MqFlJ2kMIJLwDsSPSKuu",
    "bannerId": "1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV=w960"
  },
  "K69-VACT-EMPIRE": {
    "name": "Luyện Thi ĐGNL V-ACT — Empire Team 2K9",
    "sku": "DV69VACTEMP",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1ic4g3roCpg7_gkj5JNz9Gre52x_BhyW6",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1ic4g3roCpg7_gkj5JNz9Gre52x_BhyW6",
    "bannerId": "1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV=w960"
  },
  "K69-VACT-MAP": {
    "name": "Luyện Thi ĐGNL V-ACT — MapStudy 2K9",
    "sku": "DV69VACTMAP",
    "tier": "subject_69k",
    "price": 69000,
    "folderId": "1dqiwh_ADEBetnPMC0S-YH8M6SLysaEQB",
    "extraFolderIds": [],
    "folderUrl": "https://drive.google.com/drive/folders/1dqiwh_ADEBetnPMC0S-YH8M6SLysaEQB",
    "bannerId": "1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV",
    "bannerUrl": "https://lh3.googleusercontent.com/d/1xzfMyWWiWa8jR5iK6GVykEtEfdZmCaoV=w960"
  }
};
const APP_DOWNLOAD_LINKS = {
"windows_zip_drive_id": "1hh3zp7-X3leDex77Rf76W9BeiJzEUZkf",
"windows_zip_direct_url": "https://drive.google.com/uc?export=download&id=1hh3zp7-X3leDex77Rf76W9BeiJzEUZkf",
"windows_exe_relative_url": "DiepVienStudy_Setup.exe",
"macos_zip_drive_id": "1WMGpwANae4qOCM9hQ8FTI5poZwVfP2lf",
"macos_zip_direct_url": "https://drive.google.com/uc?export=download&id=1WMGpwANae4qOCM9hQ8FTI5poZwVfP2lf",
"windowsZipDriveId": "1hh3zp7-X3leDex77Rf76W9BeiJzEUZkf",
"windowsZipDirectUrl": "https://drive.google.com/uc?export=download&id=1hh3zp7-X3leDex77Rf76W9BeiJzEUZkf",
"windowsZipViewUrl": "https://drive.google.com/file/d/1hh3zp7-X3leDex77Rf76W9BeiJzEUZkf/view?usp=sharing",
"windowsExeDirectUrl": "downloads/DiepVienStudy_Setup.exe",
"macosZipDriveId": "1WMGpwANae4qOCM9hQ8FTI5poZwVfP2lf",
"macosZipDirectUrl": "https://drive.google.com/uc?export=download&id=1WMGpwANae4qOCM9hQ8FTI5poZwVfP2lf",
"macosZipViewUrl": "https://drive.google.com/file/d/1WMGpwANae4qOCM9hQ8FTI5poZwVfP2lf/view?usp=sharing"
};
const PAYMENT_INFO = {
bankName: "ACB",
bankCode: "ACB",
accountName: "TRINH DUC THINH",
accountNumber: "27820961",
provider: "Ngân hàng ACB - Chuyển khoản 24/7",
qrBaseUrl: "https://img.vietqr.io/image/ACB-27820961-compact2.png"
};
const RECENT_PURCHASES_STREAM = [
{ name: "Nguyễn Minh H***", school: "NEU", item: "Mở Khóa Trọn Bộ Full Cả App Điệp Viên Study (399K)", time: "Vừa xong" },
{ name: "Trần Thu H***", school: "FTU", item: "Đề Cương Kinh Tế Lượng — FTU (50K)", time: "1 phút trước" },
{ name: "Lê Hoàng B***", school: "BKHN", item: "Khóa Đánh Giá Tư Duy TSA Bách Khoa (199K)", time: "2 phút trước" },
{ name: "Phạm Quốc T***", school: "VNU", item: "Khóa ĐGNL HSA ĐHQG Hà Nội — Phần Định Lượng (199K)", time: "3 phút trước" },
{ name: "Vũ Ngọc A***", school: "2K9", item: "Khóa Vật Lý 12 (2K9) — Thầy Vũ Ngọc Anh (199K)", time: "4 phút trước" },
{ name: "Hoàng Gia K***", school: "TMU", item: "Đặt Làm Tiểu Luận Quản Trị Học (Cọc 50K)", time: "5 phút trước" }
];
const FAQ_DATABASE = [
{
question: "1. Mua Đề cương ôn tập (50.000đ) xong thì tôi nhận và mở tài liệu như thế nào?",
answer: "Ngay sau khi bạn quét mã VietQR ngân hàng ACB hoàn tất chuyển khoản đúng nội dung đơn hàng, hệ thống đối soát tự động 24/7 trong 10 - 30 giây sẽ gửi Email bàn giao kèm đường dẫn Google Drive về đúng địa chỉ Gmail bạn đã đăng ký.\n\nĐồng thời, hệ thống cấp quyền truy cập trực tiếp trên Google Drive và đồng bộ vào mục Đề cương môn học trên App Điệp Viên Study để bạn học và tra cứu ngay lập tức."
},
{
question: "2. Khóa học Lẻ 69K, Combo Tổ hợp & ĐGNL 199K và Full Trọn Bộ 399K học trên App và Google Drive ra sao?",
answer: "Hệ thống liên kết đồng bộ hai chiều giữa Gmail - Google Drive - Web & App Điệp Viên Study:\n\n- Gói Khóa Lẻ 1 Môn (69.000đ): Mở khóa toàn bộ video bài giảng Full HD và tài liệu PDF của đúng 01 khóa học thầy cô hoặc kỳ thi bạn chọn.\n- Gói Combo Tổ Hợp & ĐGNL / ĐGTD (199.000đ): Mở khóa trọn bộ tổ hợp môn (KHTN 1-2, KHXH 1-2) hoặc khóa luyện thi ĐGNL HSA ĐHQGHN, ĐGTD TSA Bách Khoa, V-ACT ĐHQG TP.HCM.\n- Gói Full Trọn Bộ 38+ Khóa Học (399.000đ): Mở khóa 100% toàn bộ kho khóa học THPT Quốc gia, ĐGNL, ĐGTD, Đại học, Ngoại ngữ, Tin học MOS cùng mọi đợt cập nhật đề thi mới.\n\nTrên App Điệp Viên Study, bạn bấm vào từng thư mục môn/chuyên đề như trên Google Drive: bấm vào Video để phát trực tiếp ngay trong App (tự động ghi âm, tốc ký, tóm tắt AI và lưu vào Ghi chú theo ngày giờ); bấm vào Tài liệu PDF/Sheet để mở trực tiếp trên Google Drive."
},
{
question: "3. Dịch vụ Hỗ trợ học thuật, Tiểu luận & Bài tập lớn (BTL) cam kết chất lượng và chỉnh sửa như thế nào?",
answer: "Mỗi đề tài Tiểu luận, Báo cáo thực tập, Bài tập lớn và Đồ án môn học đều được đội ngũ chuyên môn nghiên cứu sâu từ tối thiểu 02 nguồn giáo trình đại học chuẩn và các văn bản pháp luật, chuẩn mực hiện hành.\n\n- Cam kết trình bày chuẩn quy định in ấn A4 (Times New Roman 13pt, căn lề chuẩn, mục lục tự động, trích dẫn học thuật APA/IEEE).\n- Kiểm duyệt nội dung chặt chẽ, cam kết không đạo văn và bàn giao đúng hạn đã hẹn.\n- Hỗ trợ chỉnh sửa miễn phí tận tâm theo nhận xét của Giảng viên hướng dẫn qua Zalo hỗ trợ."
},
{
question: "4. Vì sao tôi cần nhập đúng Gmail và Số điện thoại Zalo (chỉ nhập chữ số) khi thanh toán?",
answer: "Hệ thống vận hành theo kiến trúc bảo mật liên kết Gmail - Google Drive - Web/App:\n\n- Địa chỉ Gmail: Dùng để hệ thống tự động cấp quyền xem trực tiếp trên Google Drive chính chủ và gửi Email bàn giao tài liệu, khóa học ngay khi nhận chuyển khoản.\n- Số điện thoại Zalo (10 chữ số): Dùng để bộ phận học thuật liên hệ hỗ trợ nhanh, gửi thông báo tiến độ Bài tập lớn và hỗ trợ kỹ thuật trong suốt quá trình học."
},
{
question: "5. Tính năng Tự động ghi âm, Ghi chú bài học và Hỏi đáp AI trên App Điệp Viên Study hoạt động thế nào?",
answer: "Khi bạn mở bất kỳ video bài giảng nào trong mục Khóa học trên App Điệp Viên Study:\n\n- Ngay khi video phát, chế độ ghi âm và ghi chú nội dung tự động khởi động (bạn có thể bấm nút Tạm dừng / Tiếp tục bất cứ lúc nào).\n- Khi bạn chuyển sang video bài giảng khác hoặc bấm Quay lại, hệ thống tự động dừng ghi và lưu đồng bộ bản nháp kèm mốc [Ngày/Tháng/Năm Giờ:Phút] vào mục Ghi chú chung.\n- Bạn có thể đặt câu hỏi trực tiếp cho Trợ lý AI ngay cạnh khung video để được giải thích công thức, tóm tắt trọng tâm bài giảng theo thời gian thực."
},
{
question: "6. Thông tin cá nhân và tài khoản học tập của sinh viên có được bảo mật tuyệt đối không?",
answer: "Điệp Viên Tài Liệu cam kết bảo mật tuyệt đối 100% thông tin họ tên, Gmail, số điện thoại Zalo, tên trường và đề tài học thuật của học viên.\n\nMỗi hồ sơ khách hàng được lưu trữ bảo mật duy nhất 1 lần trên hệ thống quản trị, quyền truy cập Google Drive được phân quyền riêng biệt cho đúng Gmail đăng ký và không bao giờ chia sẻ cho bên thứ ba."
}
];
const APP_CONFIG = {
brandName: "Điệp Viên Tài Liệu",
slogan: "Bản Quyền Đề Cương & Dịch Vụ Học Thuật Số 1 Sinh Viên",
zaloUrl: "https://zalo.me/0792453169",
phone: "0792 453 169",
emailSupport: "support@diepvientailieu.vn",
defaultWebhookUrl: "https://script.google.com/macros/s/AKfycbxMOdsNkhY8-5xQtZ_86STf781VdFJbRsLkK6n8qRF4ENqreMsl4CdELYn-85wHcqvx/exec"
};
