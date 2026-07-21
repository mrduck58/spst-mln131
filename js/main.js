// ============================================================
// main.js — HỒ SƠ MẬT: engine điều tra & phân tích hồ sơ
// ============================================================
import { TAP1, TAP2, TAP3, TAP4, TAP5, TAP6, TAP7, CASES } from './data/cases.js';
import { person } from './data/people.js';
import { sfx, playBgm, stopBgm, isEnabled, setEnabled } from './audio.js';
import { confetti, toast, floatScore } from './effects.js';

const $ = (id) => document.getElementById(id);
const IMG = 'assets/img/';
const TAPS = [TAP1, TAP2, TAP3, TAP4, TAP5, TAP6, TAP7];

// ---------- trạng thái ----------
const game = {
  uytin: 50,
  results: {},     // caseId -> 'good' | 'mid' | 'bad'
  bossWon: {},     // tapId -> true
};
let current = null;      // caseId đang chơi
let currentTap = null;   // tập đang chơi
let ORDER = [];          // [...currentTap.cases, currentTap.boss]
let picks = {};       // fieldIndex -> optionIndex
let stamped = false;

function setTap(tap) {
  currentTap = tap;
  ORDER = [...tap.cases, tap.boss];
}

// ---------- lưu / khôi phục ----------
const KEY = 'hsm-save';
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(game)); } catch (e) { }
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (!s) return false;
    game.uytin = s.uytin ?? 50;
    game.results = s.results || {};
    game.bossWon = (s.bossWon && typeof s.bossWon === 'object') ? s.bossWon : {};
    return true;
  } catch (e) { return false; }
}
function hasSave() { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } }
function wipe() { try { localStorage.removeItem(KEY); } catch (e) { } }

// ---------- màn hình & modal ----------
function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(`screen-${name}`).classList.add('active');
  window.scrollTo(0, 0);
}
function openModal(html) {
  $('modal-box').innerHTML = `
    <button class="modal-close-btn" data-close title="Đóng modal">✕</button>
    <div class="modal-body">${html}</div>`;
  $('modal-backdrop').hidden = false;
  $('modal-box').querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal));
}
function closeModal() { $('modal-backdrop').hidden = true; }

// ---------- helpers ảnh ----------
// Thử lần lượt nhiều đuôi file (.jpg, .png, .jpeg, .webp); hết thì hiện khung giữ chỗ.
const IMG_EXTS = ['png', 'jpg', 'jpeg', 'webp'];
window.__imgFallback = function (img) {
  const i = (+img.dataset.i || 0) + 1;
  if (i < IMG_EXTS.length) { img.dataset.i = i; img.src = img.dataset.base + '.' + IMG_EXTS[i]; }
  else {
    img.style.display = 'none';
    const ph = img.parentElement ? img.parentElement.querySelector('.ph-fallback') : null;
    if (ph) ph.style.display = 'grid';
  }
};
function imgTag(base, alt) {
  return `<img src="${base}.${IMG_EXTS[0]}" data-base="${base}" data-i="0" alt="${alt}" onerror="__imgFallback(this)">`;
}
function portraitHtml(personId, size = 'big') {
  const p = person(personId);
  return `<div class="portrait ${size} ${p.real ? 'real' : ''}">
    ${p.img ? imgTag(IMG + p.img, p.name) : ''}
    <span class="ph">${p.ph}</span>
  </div>`;
}
function photoHtml(img, caption) {
  return `<div class="photo-frame">
      ${imgTag(IMG + img, caption)}
      <div class="ph-fallback" style="display:none;">${caption}</div>
    </div>
    <div class="photo-cap">${caption}</div>`;
}

// ============================================================
// MÀN HÌNH CHỌN TẬP
// ============================================================
function tapUnlocked(i) {
  if (i === 0) return true;
  return !!game.bossWon[TAPS[i - 1].id];
}

function gotoTaps() {
  current = null;
  currentTap = null;
  $('taps-cred-badge').innerHTML = `Uy tín: <b>${Math.round(game.uytin)}</b>/100`;
  const stack = $('tap-stack');
  stack.innerHTML = '';
  TAPS.forEach((tap, i) => {
    const unlocked = tapUnlocked(i);
    const done = !!game.bossWon[tap.id];
    const el = document.createElement('div');
    el.className = `folder ${!unlocked ? 'locked' : ''} ${done ? 'done' : ''}`;
    el.innerHTML = `
      <div class="f-stampmark">${done ? '🗂' : unlocked ? '📁' : '🔒'}</div>
      <div>
        <div class="f-no">HỒ SƠ TẬP ${i + 1}</div>
        <div class="f-title">${unlocked ? tap.name : '████████████'}</div>
        <div class="f-concept">${unlocked ? tap.sub : 'Chưa được phép truy cập'}</div>
      </div>
      <div class="f-status">${!unlocked ? '🔒 KHÓA' : done ? '✔ HOÀN THÀNH' : 'SẴN SÀNG'}</div>`;
    if (unlocked) el.addEventListener('click', () => { sfx.click(); openTap(tap); });
    else el.addEventListener('click', () => toast('🔒 Hoàn thành tập trước để mở khóa tập này.'));
    stack.appendChild(el);
  });
  showScreen('taps');
  playBgm('menu');
}

function openTap(tap) {
  setTap(tap);
  const started = tap.cases.some(c => game.results[c]) || game.bossWon[tap.id];
  if (!started) {
    showScreen('play');
    playBgm('battle');
    $('desk-file-no').textContent = tap.name;
    runBrief({ brief: tap.intro }, () => { save(); gotoCases(); });
  } else {
    gotoCases();
  }
}

// ============================================================
// MÀN HÌNH CHỌN HỒ SƠ
// ============================================================
function isUnlocked(id) {
  const i = ORDER.indexOf(id);
  if (i === 0) return true;
  if (id === currentTap.boss) return currentTap.cases.every(c => game.results[c]);
  return !!game.results[ORDER[i - 1]];
}

function gotoCases() {
  $('tap-title').textContent = currentTap.name;
  $('tap-sub').textContent = currentTap.sub;
  $('cred-badge').innerHTML = `Uy tín: <b>${Math.round(game.uytin)}</b>/100`;

  const stack = $('folder-stack');
  stack.innerHTML = '';
  ORDER.forEach(id => {
    const c = CASES[id];
    const unlocked = isUnlocked(id);
    const grade = id === currentTap.boss ? (game.bossWon[currentTap.id] ? 'good' : null) : game.results[id];
    const done = !!grade;
    const isBoss = c.type === 'boss';

    const status = !unlocked ? '🔒 KHÓA'
      : done ? (grade === 'good' ? '✔ HOÀN HẢO' : grade === 'mid' ? '◐ ĐẠT' : '✔ ĐÃ XỬ LÝ')
        : (isBoss ? '⚠ ĐỐI CHẤT' : 'CHỜ XỬ LÝ');

    const el = document.createElement('div');
    el.className = `folder ${!unlocked ? 'locked' : ''} ${done ? 'done' : ''} ${isBoss ? 'boss' : ''}`;
    el.innerHTML = `
      <div class="f-stampmark">${isBoss ? '🕵' : done ? '🗂' : '📁'}</div>
      <div>
        <div class="f-no">HỒ SƠ #${c.no}${isBoss ? ' · TỐI MẬT' : ''}</div>
        <div class="f-title">${unlocked ? c.title : '████████████'}</div>
        <div class="f-concept">${unlocked ? c.concept : 'Chưa được phép truy cập'}</div>
      </div>
      <div class="f-status">${status}</div>`;
    if (unlocked) el.addEventListener('click', () => { sfx.click(); openCase(id); });
    else el.addEventListener('click', () => toast('🔒 Hoàn thành hồ sơ trước để mở khóa hồ sơ này.'));
    stack.appendChild(el);
  });
  showScreen('cases');
  playBgm('menu');
}

// ============================================================
// MỞ HỒ SƠ — brief dialog rồi tới dossier
// ============================================================
function openCase(id) {
  current = id;
  picks = {};
  stamped = false;
  const c = CASES[id];
  $('desk-file-no').textContent = `HỒ SƠ #${c.no}`;
  showScreen('play');
  playBgm('battle');
  runBrief(c, () => startCase(c));
}

function runBrief(c, done) {
  const lines = c.brief || [];
  let i = 0;
  const stage = $('play-stage');
  const show = () => {
    if (i >= lines.length) { done(); return; }
    const ln = lines[i];
    const p = person(ln.who);
    stage.innerHTML = `
      <div class="brief">
        <div class="dialog-card">
          ${portraitHtml(ln.who, 'big')}
          <div><div class="who">${p.name}</div><div class="line">${ln.text}</div></div>
        </div>
        <div class="brief-actions">
          <button class="btn btn-primary" id="brief-next">${i === lines.length - 1 ? 'MỞ HỒ SƠ ▸' : 'Tiếp ▸'}</button>
        </div>
      </div>`;
    $('brief-next').addEventListener('click', () => { sfx.click(); i++; show(); });
  };
  show();
}

// ============================================================
// ENGINE NHIỀU BƯỚC
// Docs bên trái (giữ nguyên, có manh mối [[id:chữ]]) — bước phải đổi lần lượt.
// ============================================================
let cst = null;   // trạng thái hồ sơ hiện tại

// đổi [[id:phrase]] thành span manh mối bấm được
function parseClues(text) {
  return (text || '').replace(/\[\[(\w+):([^\]]+)\]\]/g,
    (_, id, phrase) => `<span class="clue" data-clue="${id}">${phrase}</span>`);
}

function docHtml(d) {
  if (d.kind === 'photo') return `<div class="doc photo">${photoHtml(d.img, d.caption)}</div>`;
  const labels = { report: 'Báo cáo', testimony: 'Lời khai', leaflet: 'Vật chứng thu được' };
  return `
    <div class="doc ${d.kind}">
      <div class="doc-label">▤ ${labels[d.kind] || 'Tài liệu'}${d.from ? ` <span class="from">— ${d.from}</span>` : ''}</div>
      <div class="doc-body">${parseClues(d.text)}</div>
      ${d.note ? `<div class="doc-note">⚠ ${parseClues(d.note)}</div>` : ''}
    </div>`;
}

function startCase(c) {
  cst = { correct: 0, total: 0, step: 0, sel: new Set(), sort: {}, picks: {}, finished: false };
  const villain = c.type === 'boss' ? person(c.villain) : null;
  $('play-stage').innerHTML = `
    <div class="dossier">
      <div class="file-col">
        <div class="col-head">◤ Tập tài liệu — Hồ sơ #${c.no}</div>
        ${villain ? `<div class="doc" style="text-align:center"><div class="doc-label">▤ Người nộp — ${villain.name}</div></div>
          <div style="display:flex;justify-content:center;margin-bottom:14px">${portraitHtml(c.villain, 'big')}</div>` : ''}
        ${c.docs.map(docHtml).join('')}
      </div>
      <div class="analysis-col" id="step-panel"></div>
    </div>`;
  runStep(c, 0);
}

function stepHead(c, extra = '') {
  return `<div class="col-head">◤ ${c.type === 'boss' ? 'Bàn đối chất' : 'Phiếu phân tích'} · Bước ${cst.step + 1}/${c.steps.length}${extra}</div>`;
}

function runStep(c, idx) {
  cst.step = idx;
  cst.sel = new Set();
  cst.locked = false;   // mở khóa nhập liệu cho bước mới (tránh kẹt sau bước có chấm điểm)
  const step = c.steps[idx];
  if (step.type === 'highlight' || step.type === 'flag') return renderClueStep(c, step);
  if (step.type === 'sort') return renderSortStep(c, step);
  if (step.type === 'analysis') return renderAnalysisStep(c, step);
  if (step.type === 'refute') return renderRefuteStep(c, step);
}

function advance(c) {
  if (cst && cst.finished) return;
  if (cst.step + 1 < c.steps.length) runStep(c, cst.step + 1);
  else finishCase(c);
}

// ---------- bước GẠCH CHÂN / SOI NGỤY TẠO (dùng clue trong docs) ----------
function renderClueStep(c, step) {
  const isFlag = step.type === 'flag';
  $('step-panel').innerHTML = `
    ${stepHead(c)}
    <h3>${isFlag ? '▎Truy tìm điểm ngụy tạo▎' : '▎Gạch chân bằng chứng▎'}</h3>
    <div class="sub">${step.prompt}</div>
    <div class="clue-hint">👆 Bấm vào ${isFlag ? 'chi tiết đáng ngờ' : 'các câu'} trong tài liệu bên trái.</div>
    <button class="stamp-btn" id="confirm" disabled>⊛ XÁC NHẬN</button>
    <div id="step-after"></div>`;
  const clues = document.querySelectorAll('.file-col .clue');
  clues.forEach(cl => {
    cl.addEventListener('click', () => {
      if (cst.locked) return;
      const id = cl.dataset.clue;
      if (cst.sel.has(id)) { cst.sel.delete(id); cl.classList.remove('sel'); }
      else { cst.sel.add(id); cl.classList.add('sel'); sfx.click(); }
      $('confirm').disabled = cst.sel.size === 0;
    });
  });
  $('confirm').addEventListener('click', () => gradeClueStep(c, step));
}

function gradeClueStep(c, step) {
  cst.locked = true;
  sfx.card();
  const need = new Set(step.need);
  let hit = 0;
  document.querySelectorAll('.file-col .clue').forEach(cl => {
    const id = cl.dataset.clue;
    const picked = cst.sel.has(id);
    cl.classList.remove('sel'); cl.classList.add('clue-locked');
    if (need.has(id)) { cl.classList.add(picked ? 'clue-ok' : 'clue-miss'); if (picked) hit++; }
    else if (picked) cl.classList.add('clue-wrong');
  });
  cst.correct += hit;
  cst.total += need.size;
  cst.locked = false;
  const allRight = hit === need.size && [...cst.sel].every(id => need.has(id));
  $('confirm').classList.add('stamped'); $('confirm').textContent = '⊛ ĐÃ XÁC NHẬN'; $('confirm').disabled = true;
  if (allRight) sfx.correct(); else sfx.wrong();
  $('step-after').innerHTML = `
    <div class="field-explain ${allRight ? '' : 'bad'}"><b>${allRight ? '✔ Chính xác' : '◐ Chưa trọn vẹn'}.</b> ${step.explain}</div>
    <div class="enc-actions"><button class="btn btn-primary" id="step-next">Tiếp ▸</button></div>`;
  $('step-next').addEventListener('click', (e) => { e.target.disabled = true; advance(c); });
}

// ---------- bước KÉO-THẢ PHÂN LOẠI ----------
function renderSortStep(c, step) {
  cst.sort = {};
  $('step-panel').innerHTML = `
    ${stepHead(c)}
    <h3>▎Phân loại giai cấp▎</h3>
    <div class="sub">${step.prompt}</div>
    <div class="sort-pool" id="sort-pool">
      ${step.items.map((it, i) => `<button class="sort-item" data-i="${i}"><span class="item-text">${it.name}</span><span class="sort-remove" title="Trả về hàng chờ">✕</span></button>`).join('')}
    </div>
    <div class="sort-bins">
      ${step.bins.map(b => `<div class="sort-bin" data-bin="${b.id}"><div class="bin-label">${b.label}</div><div class="bin-drop"></div></div>`).join('')}
    </div>
    <button class="stamp-btn" id="confirm" disabled>⊛ XÁC NHẬN</button>
    <div id="step-after"></div>`;

  let selected = null;
  const panel = $('step-panel');
  function refreshConfirm() { $('confirm').disabled = Object.keys(cst.sort).length < step.items.length; }

  $('sort-pool').addEventListener('click', (e) => {
    if (cst.locked || !selected) return;
    const itemIdx = selected.dataset.i;
    if (cst.sort[itemIdx]) {
      delete cst.sort[itemIdx];
      $('sort-pool').appendChild(selected);
      selected.classList.remove('sel');
      selected = null;
      sfx.card();
      refreshConfirm();
    }
  });

  panel.querySelectorAll('.sort-item').forEach(it => {
    const removeBtn = it.querySelector('.sort-remove');
    if (removeBtn) {
      removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (cst.locked) return;
        const itemIdx = it.dataset.i;
        if (cst.sort[itemIdx]) {
          delete cst.sort[itemIdx];
          $('sort-pool').appendChild(it);
          it.classList.remove('sel');
          if (selected === it) selected = null;
          sfx.card();
          refreshConfirm();
        }
      });
    }

    it.addEventListener('click', (e) => {
      e.stopPropagation();
      if (cst.locked) return;
      if (selected === it) {
        it.classList.remove('sel');
        selected = null;
      } else {
        panel.querySelectorAll('.sort-item').forEach(x => x.classList.remove('sel'));
        selected = it;
        it.classList.add('sel');
        sfx.click();
      }
    });
  });

  panel.querySelectorAll('.sort-bin').forEach(bin => {
    bin.addEventListener('click', () => {
      if (cst.locked || !selected) return;
      cst.sort[selected.dataset.i] = bin.dataset.bin;
      bin.querySelector('.bin-drop').appendChild(selected);
      selected.classList.remove('sel');
      selected = null;
      sfx.card();
      refreshConfirm();
    });
  });
  $('confirm').addEventListener('click', () => gradeSortStep(c, step));
}

function gradeSortStep(c, step) {
  cst.locked = true; sfx.card();
  let hit = 0;
  step.items.forEach((it, i) => {
    const placed = cst.sort[i];
    const ok = placed === it.bin;
    if (ok) hit++;
    const el = document.querySelector(`.sort-item[data-i="${i}"]`);
    el.classList.add(ok ? 'item-ok' : 'item-wrong');
  });
  cst.correct += hit; cst.total += step.items.length;
  $('confirm').classList.add('stamped'); $('confirm').textContent = '⊛ ĐÃ XÁC NHẬN'; $('confirm').disabled = true;
  if (hit === step.items.length) sfx.correct(); else sfx.wrong();
  $('step-after').innerHTML = `
    <div class="field-explain ${hit === step.items.length ? '' : 'bad'}"><b>${hit}/${step.items.length} đúng.</b> ${step.explain}</div>
    <div class="enc-actions"><button class="btn btn-primary" id="step-next">Tiếp ▸</button></div>`;
  $('step-next').addEventListener('click', (e) => { e.target.disabled = true; advance(c); });
}

// ---------- bước PHÂN TÍCH (trắc nghiệm) ----------
function renderAnalysisStep(c, step) {
  cst.picks = {};
  $('step-panel').innerHTML = `
    ${stepHead(c)}
    <h3>▎Kết luận của cán bộ▎</h3>
    <div class="sub">Chọn kết luận cho mỗi mục rồi đóng dấu.</div>
    ${step.fields.map((f, i) => `
      <div class="field" data-f="${i}"><div class="q">${f.q}</div>
        <div class="opts">${f.options.map((o, oi) => `<button class="opt" data-f="${i}" data-o="${oi}">${o}</button>`).join('')}</div>
      </div>`).join('')}
    <button class="stamp-btn" id="confirm" disabled>⊛ ĐÓNG DẤU KẾT LUẬN</button>
    <div id="step-after"></div>`;
  const panel = $('step-panel');
  panel.querySelectorAll('.opt').forEach(btn => {
    btn.addEventListener('click', () => {
      if (cst.locked) return;
      const fi = +btn.dataset.f;
      cst.picks[fi] = +btn.dataset.o; sfx.click();
      panel.querySelectorAll(`.opt[data-f="${fi}"]`).forEach(b => b.classList.remove('picked'));
      btn.classList.add('picked');
      $('confirm').disabled = Object.keys(cst.picks).length < step.fields.length;
    });
  });
  $('confirm').addEventListener('click', () => gradeAnalysisStep(c, step));
}

function gradeAnalysisStep(c, step) {
  cst.locked = true; sfx.card();
  let hit = 0;
  step.fields.forEach((f, fi) => {
    const chosen = cst.picks[fi];
    const ok = chosen === f.answer; if (ok) hit++;
    const fieldEl = document.querySelector(`.field[data-f="${fi}"]`);
    fieldEl.querySelectorAll('.opt').forEach(b => {
      b.classList.add('locked');
      const oi = +b.dataset.o;
      if (oi === f.answer) b.classList.add('correct');
      else if (oi === chosen) b.classList.add('wrong');
    });
    fieldEl.insertAdjacentHTML('beforeend',
      `<div class="field-explain ${ok ? '' : 'bad'}"><b>${ok ? '✔ Đúng' : '✘ Chưa đúng'}.</b> ${f.explain}</div>`);
  });
  cst.correct += hit; cst.total += step.fields.length;
  $('confirm').classList.add('stamped'); $('confirm').textContent = '⊛ ĐÃ ĐÓNG DẤU'; $('confirm').disabled = true;
  $('step-after').innerHTML = `<div class="enc-actions"><button class="btn btn-primary" id="step-next">${cst.step + 1 < c.steps.length ? 'Tiếp ▸' : 'Xem kết quả ▸'}</button></div>`;
  $('step-next').addEventListener('click', (e) => { e.target.disabled = true; advance(c); });
}

// ---------- bước PHẢN BÁC (trùm) ----------
function renderRefuteStep(c, step) {
  cst.picks = {};
  $('step-panel').innerHTML = `
    ${stepHead(c)}
    <h3>▎Đối chất Ông Cố Vấn▎</h3>
    <div class="boss-orbs" id="boss-orbs">${step.claims.map(() => '<span class="orb"></span>').join('')}</div>
    ${step.claims.map((cl, i) => `
      <div class="field" data-f="${i}">
        <div class="boss-claim">🗯 ${cl.claim}</div>
        <div class="opts">${cl.options.map((o, oi) => `<button class="opt" data-f="${i}" data-o="${oi}">${o}</button>`).join('')}</div>
      </div>`).join('')}
    <button class="stamp-btn" id="confirm" disabled>⊛ CÔNG BỐ PHẢN BÁC</button>
    <div id="step-after"></div>`;
  const panel = $('step-panel');
  panel.querySelectorAll('.opt').forEach(btn => {
    btn.addEventListener('click', () => {
      if (cst.locked) return;
      const fi = +btn.dataset.f;
      cst.picks[fi] = +btn.dataset.o; sfx.click();
      panel.querySelectorAll(`.opt[data-f="${fi}"]`).forEach(b => b.classList.remove('picked'));
      btn.classList.add('picked');
      $('confirm').disabled = Object.keys(cst.picks).length < step.claims.length;
    });
  });
  $('confirm').addEventListener('click', () => gradeBoss(c, step));
}

function gradeBoss(c, step) {
  if (cst && cst.finished) return;
  if (cst) cst.finished = true;
  cst.locked = true; sfx.card();
  let refuted = 0;
  const orbs = document.querySelectorAll('#boss-orbs .orb');
  step.claims.forEach((cl, fi) => {
    const chosen = cst.picks[fi];
    const ok = chosen === cl.answer; if (ok) refuted++;
    orbs[fi].classList.add(ok ? 'ok' : 'bad');
    const fieldEl = document.querySelector(`.field[data-f="${fi}"]`);
    fieldEl.querySelectorAll('.opt').forEach(b => {
      b.classList.add('locked');
      const oi = +b.dataset.o;
      if (oi === cl.answer) b.classList.add('correct');
      else if (oi === chosen) b.classList.add('wrong');
    });
    fieldEl.insertAdjacentHTML('beforeend',
      `<div class="field-explain ${ok ? '' : 'bad'}"><b>${ok ? '✔ Phản bác chuẩn' : '✘ Bị luận điệu qua mặt'}.</b> ${cl.explain}</div>`);
  });
  $('confirm').classList.add('stamped'); $('confirm').textContent = '⊛ ĐÃ CÔNG BỐ'; $('confirm').disabled = true;

  const won = refuted >= 2;
  const verdict = document.createElement('div');
  verdict.className = `verdict ${won ? 'good' : ''}`;
  if (won) {
    game.bossWon[currentTap.id] = true;
    game.results[current] = 'good';
    game.uytin = Math.min(100, game.uytin + c.uytinWin);
    save(); sfx.win(); confetti(160);
    verdict.innerHTML = `
      <div class="v-headline">✔ VẠCH TRẦN THÀNH CÔNG (${refuted}/3)</div>
      <div class="v-news">${c.winText}</div>
      <div class="v-delta"><span class="delta up">Uy tín cán bộ +${c.uytinWin}</span></div>
      <div class="v-actions">
        <button class="btn btn-outline" id="v-note">Đọc ghi chú lý luận</button>
        <button class="btn btn-primary" id="v-next">HOÀN THÀNH ${currentTap.name} ▸</button>
      </div>`;
  } else {
    game.uytin = Math.max(0, game.uytin - 10);
    save(); sfx.lose();
    verdict.innerHTML = `
      <div class="v-headline">✘ CHƯA HẠ ĐƯỢC (${refuted}/3)</div>
      <div class="v-news">${c.loseText}</div>
      <div class="v-delta"><span class="delta dn">Uy tín cán bộ -10</span></div>
      <div class="v-actions"><button class="btn btn-primary" id="v-next">Đối chất lại ▸</button></div>`;
  }
  document.querySelector('.dossier').appendChild(verdict);
  verdict.scrollIntoView({ behavior: 'smooth', block: 'end' });
  const note = $('v-note'); if (note) note.addEventListener('click', () => showNote(c));
  $('v-next').addEventListener('click', () => won ? finishTap() : openCase(current));
}

// ---------- chốt hồ sơ thường ----------
function finishCase(c) {
  if (cst && cst.finished) return;
  if (cst) cst.finished = true;
  const ratio = cst.total ? cst.correct / cst.total : 0;
  const grade = ratio >= 0.99 ? 'good' : ratio >= 0.5 ? 'mid' : 'bad';
  const out = c.outcomes[grade];
  game.results[current] = grade;
  game.uytin = Math.max(0, Math.min(100, game.uytin + out.uytin));
  save();
  if (grade === 'good') { sfx.win(); confetti(90); } else if (grade === 'bad') sfx.lose();

  const verdict = document.createElement('div');
  verdict.className = `verdict ${grade === 'good' ? 'good' : ''}`;
  verdict.innerHTML = `
    <div class="v-headline">${out.headline}</div>
    <div class="v-news">${out.news}</div>
    <div class="v-delta">
      <span class="delta ${out.uytin >= 0 ? 'up' : 'dn'}">Uy tín cán bộ ${out.uytin >= 0 ? '+' : ''}${out.uytin}</span>
      <span class="delta up">Điều tra đúng ${cst.correct}/${cst.total}</span>
      <span class="delta up">📔 +1 trang Sổ tay</span>
    </div>
    <div class="v-actions">
      <button class="btn btn-outline" id="v-note">Đọc ghi chú lý luận</button>
      ${grade !== 'good' ? '<button class="btn btn-outline" id="v-retry">Điều tra lại</button>' : ''}
      <button class="btn btn-primary" id="v-next">${nextLabel()}</button>
    </div>`;
  document.querySelector('.dossier').appendChild(verdict);
  verdict.scrollIntoView({ behavior: 'smooth', block: 'end' });
  $('v-note').addEventListener('click', () => showNote(c));
  const retry = $('v-retry'); if (retry) retry.addEventListener('click', () => openCase(current));
  $('v-next').addEventListener('click', afterCase);
}

function getNextCase() {
  if (!ORDER || !current) return null;
  const i = ORDER.indexOf(current);
  if (i < 0 || i >= ORDER.length - 1) return null;
  const next = ORDER[i + 1];
  return isUnlocked(next) ? next : null;
}

function nextLabel() {
  const next = getNextCase();
  return next ? 'Hồ sơ tiếp theo ▸' : 'Về bàn hồ sơ ▸';
}
function afterCase() {
  const next = getNextCase();
  if (next) openCase(next);
  else gotoCases();
}

function finishTap() {
  const d = currentTap.done;
  confetti(200);
  setTimeout(() => confetti(160), 1000);
  openModal(`
    <h2 class="good">${d.title}</h2>
    <div class="big-stamp">HOÀN TẤT</div>
    <p style="text-align:center">${d.text}</p>
    <p style="text-align:center" class="m-sub">${d.next}</p>
    <div class="m-actions"><button class="btn btn-primary" data-close id="done-ok">Chọn tập tiếp theo</button></div>`);
  $('done-ok').addEventListener('click', gotoTaps);
}

// ============================================================
// SỔ TAY LÝ LUẬN
// ============================================================
function showNote(c) {
  const n = c.note;
  openModal(`
    <h2>📔 Ghi chú lý luận</h2>
    <div class="nb-entry">
      <div class="nb-title">${n.title}</div>
      <div class="nb-text">${n.text}</div>
      <div class="nb-ref">${n.ref}</div>
    </div>
    <div class="m-actions"><button class="btn btn-primary" data-close>Đã ghi nhớ</button></div>`);
}

function openNotebook() {
  const entries = [];
  TAPS.forEach(tap => [...tap.cases, tap.boss].forEach(id => entries.push({ id, tapId: tap.id })));
  const unlocked = entries
    .filter(({ id, tapId }) => CASES[id].type === 'boss' ? game.bossWon[tapId] : game.results[id])
    .map(({ id }) => id);
  const total = entries.length;
  let body;
  if (!unlocked.length) {
    body = `<div class="nb-locked">Sổ tay còn trống.<br>Hoàn thành các hồ sơ để ghi lại tri thức lý luận.</div>`;
  } else {
    body = unlocked.map(id => {
      const n = CASES[id].note;
      return `<div class="nb-entry"><div class="nb-title">${n.title}</div><div class="nb-text">${n.text}</div><div class="nb-ref">${n.ref}</div></div>`;
    }).join('');
  }
  openModal(`
    <h2>📔 Sổ Tay Lý Luận</h2>
    <div class="nb-progress">Đã ghi <b>${unlocked.length}/${total}</b> ghi chú</div>
    ${body}
    <div class="m-actions"><button class="btn btn-primary" data-close>Đóng</button></div>`);
}

// ============================================================
// HƯỚNG DẪN
// ============================================================
function showGuide() {
  openModal(`
    <h2>Hướng Dẫn Điều Tra</h2>
    <p class="m-sub">Bạn là cán bộ phân tích. Không có trắc nghiệm học thuộc — chỉ có suy luận.</p>
    <div class="guide-step"><div class="gn">1</div><div class="gt"><b>Đọc tập tài liệu.</b> Báo cáo, ảnh tư liệu, lời khai, vật chứng — lý thuyết được cài trong chính nội dung. Để ý chi tiết bất thường (một truyền đơn "lạ", một con số vô lý).</div></div>
    <div class="guide-step"><div class="gn">2</div><div class="gt"><b>Điền phiếu phân tích.</b> Mỗi mục là một phán đoán lý luận: nhận diện giai cấp, xác định mâu thuẫn, chọn đường lối. Mỗi mục chỉ có một kết luận đúng.</div></div>
    <div class="guide-step"><div class="gn">3</div><div class="gt"><b>Đóng dấu &amp; gánh hậu quả.</b> Phân tích đúng thì đất nước có lợi; sai thì hậu quả hiện ra qua tít báo và diễn biến. Bạn có thể phân tích lại nếu chưa đạt.</div></div>
    <div class="guide-step"><div class="gn">4</div><div class="gt"><b>Hồ sơ trùm.</b> Cuối tập, Ông Cố Vấn tung luận điệu xuyên tạc — phản bác đúng ít nhất 2/3 để vạch mặt hắn.</div></div>
    <p style="font-size:13px;color:var(--ink-soft)">Mỗi hồ sơ hoàn thành sẽ ghi một trang vào <b>Sổ tay lý luận</b> để bạn ôn tập.</p>
    <div class="m-actions"><button class="btn btn-primary" data-close>Bắt đầu điều tra</button></div>`);
}

// ============================================================
// KHỞI TẠO
// ============================================================
function updateStartButtons() {
  const has = hasSave();
  $('btn-play').textContent = has ? 'TIẾP TỤC ĐIỀU TRA' : 'MỞ HỒ SƠ ĐẦU TIÊN';
  $('btn-reset').hidden = !has;
}

function startPlay() {
  if (hasSave()) load();
  gotoTaps();
}

function init() {
  updateStartButtons();
  showScreen('start');

  $('btn-play').addEventListener('click', () => { sfx.click(); startPlay(); });
  $('btn-notebook').addEventListener('click', () => { sfx.click(); openNotebook(); });
  $('btn-guide').addEventListener('click', () => { sfx.click(); showGuide(); });
  $('btn-reset').addEventListener('click', () => {
    openModal(`<h2>Xóa tiến trình?</h2><p style="text-align:center">Toàn bộ hồ sơ đã xử lý và sổ tay sẽ bị xóa.</p>
      <div class="m-actions"><button class="btn btn-outline" data-close>Giữ lại</button>
      <button class="btn btn-primary" id="rs-ok">Xóa hết</button></div>`);
    $('rs-ok').addEventListener('click', () => {
      wipe(); game.uytin = 50; game.results = {}; game.bossWon = {};
      closeModal(); updateStartButtons(); toast('Đã xóa tiến trình.');
    });
  });

  $('btn-back-start').addEventListener('click', () => { showScreen('start'); playBgm('menu'); });
  $('btn-back-taps').addEventListener('click', () => { sfx.click(); gotoTaps(); });
  $('btn-abort').addEventListener('click', () => {
    if (stamped) { gotoCases(); return; }
    gotoCases();
  });
  $('btn-sound').addEventListener('click', () => {
    const on = !isEnabled();
    setEnabled(on);
    $('btn-sound').textContent = on ? '♪' : '✕';
    if (on) playBgm($('screen-play').classList.contains('active') ? 'battle' : 'menu');
    toast(on ? 'Đã bật âm thanh' : 'Đã tắt âm thanh');
  });

  const boot = () => { if ($('screen-start').classList.contains('active')) playBgm('menu'); document.removeEventListener('pointerdown', boot); };
  document.addEventListener('pointerdown', boot);
}

init();
