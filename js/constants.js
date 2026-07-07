// ============================================================
// CONSTANTS & SEED DATA — Extracted from DỰ TOÁN SƠ BỘ v11.xlsx
// ============================================================

// --- 34 Vật tư (Materials) with default unit prices ---
export const MATERIALS = [
  { seq: 1,  code:'VT-001', name:'BT tươi đá 1x2 M250',     unit:'m³',   group:'BT',         price: 1450000 },
  { seq: 2,  code:'VT-002', name:'Ca bơm',                   unit:'ca',   group:'BT',         price: 3500000 },
  { seq: 3,  code:'VT-003', name:'XM PC40',                  unit:'kg',   group:'XM',         price: 2100 },
  { seq: 4,  code:'VT-004', name:'Cát đổ BT',                unit:'m³',   group:'CAT',        price: 350000 },
  { seq: 5,  code:'VT-005', name:'Đá 1x2',                   unit:'m³',   group:'DA',         price: 380000 },
  { seq: 6,  code:'VT-006', name:'Thép',                     unit:'kg',   group:'THEP',       price: 15500 },
  { seq: 7,  code:'VT-007', name:'Kẽm buộc',                 unit:'kg',   group:'THEP',       price: 25000 },
  { seq: 8,  code:'VT-008', name:'Que hàn',                  unit:'kg',   group:'THEP',       price: 22000 },
  { seq: 9,  code:'VT-009', name:'Cát xây tô',               unit:'m³',   group:'CAT',        price: 300000 },
  { seq: 10, code:'VT-010', name:'Gạch thẻ 4x8x18',         unit:'viên', group:'GACH',       price: 900 },
  { seq: 11, code:'VT-011', name:'Gạch ống 8x8x18',         unit:'viên', group:'GACH',       price: 1200 },
  { seq: 12, code:'VT-012', name:'Gạch ốp tường WC',        unit:'m²',   group:'GACH',       price: 180000 },
  { seq: 13, code:'VT-013', name:'Gạch lát nền WC',         unit:'m²',   group:'GACH',       price: 200000 },
  { seq: 14, code:'VT-014', name:'Gạch lát ban công',        unit:'m²',   group:'GACH',       price: 160000 },
  { seq: 15, code:'VT-015', name:'Gạch lát sân thượng',      unit:'m²',   group:'GACH',       price: 150000 },
  { seq: 16, code:'VT-016', name:'Gạch lát nền phần còn lại',unit:'m²',   group:'GACH',       price: 220000 },
  { seq: 17, code:'VT-017', name:'Đá granite mặt tiền',      unit:'m²',   group:'DA_OP',      price: 800000 },
  { seq: 18, code:'VT-018', name:'Đá granite bậc tam cấp',   unit:'m²',   group:'DA_OP',      price: 750000 },
  { seq: 19, code:'VT-019', name:'Đá granite bậc thang',     unit:'m²',   group:'DA_OP',      price: 700000 },
  { seq: 20, code:'VT-020', name:'Đá granite bếp',           unit:'md',   group:'DA_OP',      price: 1500000 },
  { seq: 21, code:'VT-021', name:'Trần thạch cao',           unit:'m²',   group:'TRAN',       price: 120000 },
  { seq: 22, code:'VT-022', name:'Mái tôn',                  unit:'m²',   group:'MAI',        price: 180000 },
  { seq: 23, code:'VT-023', name:'Mái ngói',                 unit:'m²',   group:'MAI',        price: 250000 },
  { seq: 24, code:'VT-024', name:'Sắt hộp',                  unit:'kg',   group:'MAI',        price: 18000 },
  { seq: 25, code:'VT-025', name:'Bột trét tường trong',     unit:'kg',   group:'BA_BOT',     price: 15000 },
  { seq: 26, code:'VT-026', name:'Bột trét tường ngoài',     unit:'kg',   group:'BA_BOT',     price: 18000 },
  { seq: 27, code:'VT-027', name:'Sơn chống thấm',           unit:'L',    group:'SON',        price: 65000 },
  { seq: 28, code:'VT-028', name:'Sơn lót tường trong',      unit:'L',    group:'SON',        price: 55000 },
  { seq: 29, code:'VT-029', name:'Sơn lót tường ngoài',      unit:'L',    group:'SON',        price: 60000 },
  { seq: 30, code:'VT-030', name:'Sơn phủ tường trong',      unit:'L',    group:'SON',        price: 75000 },
  { seq: 31, code:'VT-031', name:'Sơn phủ tường ngoài',      unit:'L',    group:'SON',        price: 85000 },
  { seq: 32, code:'VT-032', name:'Sika Latex chống thấm',    unit:'L',    group:'CHONG_THAM', price: 85000 },
  { seq: 33, code:'VT-033', name:'Keo dán gạch',             unit:'kg',   group:'GACH',       price: 8000 },
  { seq: 34, code:'VT-034', name:'Keo chà ron',              unit:'kg',   group:'GACH',       price: 12000 },
];

// --- Bảng 2: Hàm lượng thép (kg/m³) ---
export const STEEL_RATIOS = {
  san: 90, dam: 160, da_kieng: 120, cot: 170,
  mong_bang: 120, nen: 50, cau_thang: 120,
};

// --- Bảng 3: Định mức gia công cốt thép ---
export const STEEL_WORK = { thep: 1.03, kem_buoc: 0.015, que_han: 0.005 };

// --- Bảng 1: Định mức BT, xây tô ---
export const NORM_BT = {
  bt_lot_m100: { xm: 220, cat: 0.55, da: 0.9 },
  bt_m250:     { xm: 350, cat: 0.5,  da: 0.9 },
  xay_tuong_ong: { xm: 5.5, cat_xayto: 0.025, gach_ong: 62 },
  xay_tuong_the: { xm: 80,  cat_xayto: 0.35, gach_the: 1150 },
  to_trat:       { xm: 4.5, cat_xayto: 0.02 },
};

// --- Bảng 4: Ốp & lát gạch ---
export const NORM_GACH = {
  op_gach_wc:     { gach: 1.06, keo_dan: 6, keo_ron: 0.35 },
  lat_gach_ct:    { gach: 1.08, keo_dan: 6, keo_ron: 0.33 },
  lat_gach_thuong:{ gach: 1.10, xm: 10, cat_xayto: 0.028, keo_ron: 0.30 },
};

// --- Bảng 5: Định mức ốp đá granite ---
export const NORM_DA = {
  op_da_bep:  { xm: 9,  cat_xayto: 0.022 },
  op_da_khac: { xm: 13, cat_xayto: 0.035 },
};

// --- Bảng 6: Định mức lợp mái ---
export const NORM_MAI = {
  ton:  { hcb: 1.01, vt: 1.10, sat_hop: 5 },
  ngoi: { hcb: 1.12, vt: 1.10, sat_hop: 12 },
};

// --- Bảng 7: Định mức bả bột ---
export const NORM_BA_BOT = { trong: 1.5, ngoai: 1.5 };

// --- Bảng 8: Định mức sơn nước ---
export const NORM_SON = {
  trong: { lot: 0.2, phu: 0.2 },
  ngoai: { chong_tham: 0.25, lot: 0.2, phu: 0.2 },
};

// --- Bảng 9: Định mức chống thấm Sika Latex ---
export const NORM_SIKA = {
  quet: { xm: 1, sika: 0.25 },
  can_ho: { xm: 11, cat_xayto: 0.03, sika: 1 },
};

// --- Thông số mẫu benchmark (file v11) ---
export const BENCHMARK_INPUTS = {
  a: 20, b: 4, na: 2, nb: 6,
  h1: 3, h2: 2.8, h: 3.3, n: 4,
  am: 6, a2: 16, ast: 1, sbc: 8,
  nwc: 8, lb: 2, sc: 100, sc1: 50,
  sxq: 150, sc2: 6, hd_stone: 5.5, ntc: 3,
};

export const BENCHMARK_OPTIONS = {
  roof_option: 'A1', ceiling_option: 'C1',
  rn_concrete: 1150000, labor_rate: 2000000,
};

// --- Nhãn tiếng Việt cho các bước stepper ---
export const STEP_LABELS = [
  'Kích thước nhà',
  'Cấu trúc tầng',
  'Diện tích phụ',
  'Phương án',
];

// --- Input field definitions (20 inputs grouped by step) ---
export const INPUT_FIELDS = [
  // Step 0: Kích thước
  { key:'a',  label:'Chiều dài nhà',          unit:'m',    step:0, default:20,  min:0.1, type:'float', tooltip:'Kích thước theo chiều dài nhà (trục dọc)' },
  { key:'b',  label:'Chiều rộng nhà',         unit:'m',    step:0, default:4,   min:0.1, type:'float', tooltip:'Kích thước theo chiều ngang (trục ngắn)' },
  { key:'na', label:'Số trục cột theo chiều dài', unit:'trục', step:0, default:2, min:1, type:'int', tooltip:'Số hàng cột theo chiều dài nhà' },
  { key:'nb', label:'Số trục cột theo chiều ngang',unit:'trục', step:0, default:6, min:2, type:'int', tooltip:'Số hàng cột theo chiều ngang' },

  // Step 1: Cấu trúc tầng
  { key:'h1', label:'Chiều cao tầng trệt',    unit:'m',    step:1, default:3,   min:0.1, type:'float', tooltip:'Chiều cao thông thủy tầng 1' },
  { key:'h2', label:'Chiều cao tầng lửng',     unit:'m',    step:1, default:2.8, min:0.1, type:'float', tooltip:'Chiều cao thông thủy tầng 2' },
  { key:'h',  label:'Chiều cao tầng còn lại',  unit:'m',    step:1, default:3.3, min:0.1, type:'float', tooltip:'Chiều cao các tầng từ tầng 3 trở lên' },
  { key:'n',  label:'Số tầng',                 unit:'tầng', step:1, default:4,   min:2,   type:'int',   tooltip:'Tổng số tầng (tối thiểu 2)' },
  { key:'am', label:'Chiều dài phòng che thang',unit:'m',   step:1, default:6,   min:0.1, type:'float', tooltip:'Phần nhà chứa cầu thang, ≤ chiều dài nhà' },
  { key:'a2', label:'Chiều dài sàn tầng 2',    unit:'m',    step:1, default:16,  min:0.1, type:'float', tooltip:'Chiều dài sàn tầng 2 (lửng), ≤ chiều dài nhà' },

  // Step 2: Diện tích phụ
  { key:'ast',      label:'Phần sân thượng vươn ra', unit:'m',    step:2, default:1,   min:0, type:'float' },
  { key:'sbc',      label:'Tổng DT ban công',       unit:'m²',   step:2, default:8,   min:0, type:'float' },
  { key:'nwc',      label:'Số lượng WC',             unit:'phòng',step:2, default:8,   min:0, type:'int' },
  { key:'lb',       label:'Chiều dài bếp',           unit:'m',    step:2, default:2,   min:0, type:'float' },
  { key:'sc',       label:'Tổng DT cửa',             unit:'m²',   step:2, default:100, min:0, type:'float' },
  { key:'sc1',      label:'DT cửa tường bao',        unit:'m²',   step:2, default:50,  min:0, type:'float' },
  { key:'sxq',      label:'DT tường giáp nhà xung quanh',unit:'m²', step:2, default:150, min:0, type:'float' },
  { key:'sc2',      label:'DT cửa mặt tiền',         unit:'m²',   step:2, default:6,   min:0, type:'float' },
  { key:'hd_stone', label:'Chiều cao ốp đá granite MT',unit:'m',   step:2, default:5.5, min:0, type:'float' },
  { key:'ntc',      label:'Số bậc tam cấp',          unit:'bậc',  step:2, default:3,   min:0, type:'int' },
];

// Tường gạch ống: file v11 dùng 65 viên/m² (chuyển từ Bảng 1 m³→m²)
export const WALL_BRICK_PER_M2 = 65;
// Tường gạch ống: XM 5.5 kg/m², cát 0.025 m³/m²
export const WALL_XM_PER_M2 = 5.5;
export const WALL_CAT_PER_M2 = 0.025;
