// ============================================================
// people.js — nhân vật game + nhân vật lịch sử.
// img: tên file trong assets/img/. Thiếu ảnh -> khung giữ chỗ.
// ============================================================

export const PEOPLE = {
  // ---- nhân vật của game (ảnh AI) ----
  narrator: { name: 'Hồ sơ mật', img: null, ph: 'HỒ SƠ', color: '#7A1518' },
  chunhiem: { name: 'Đồng chí Chủ nhiệm', img: 'npc-chunhiem', ph: 'CHỦ NHIỆM', color: '#5C4F3B' },
  covan:    { name: 'Ông Cố Vấn',          img: 'npc-covan',    ph: 'CỐ VẤN',   color: '#4A3A2E' },
  lan:      { name: 'Giao liên Lan',       img: 'npc-lan',      ph: 'LAN',      color: '#7A1518' },

  // ---- nhân vật lịch sử (ảnh tư liệu thật) ----
  marx:   { name: 'C. Mác',       img: 'marx',   ph: 'C. MÁC',   color: '#3A3226', real: true },
  engels: { name: 'Ph. Ăng-ghen', img: 'engels', ph: 'ĂNG-GHEN', color: '#3A3226', real: true },
  lenin:  { name: 'V.I. Lênin',   img: 'lenin',  ph: 'LÊNIN',    color: '#3A3226', real: true },
};

export function person(id) {
  return PEOPLE[id] || PEOPLE.narrator;
}
