// ============================================================
// effects.js — confetti (bụi giấy), điểm bay, toast
// ============================================================
const canvas = document.getElementById('fx-canvas');
const fxCtx = canvas.getContext('2d');
let particles = [];
let rafId = null;

function fitCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

const CONFETTI_COLORS = ['#A81E22', '#A9812B', '#E7DEC9', '#7A1518', '#C6B994'];

export function confetti(count = 140) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.4,
      w: 6 + Math.random() * 7,
      h: 9 + Math.random() * 9,
      vy: 2 + Math.random() * 3.2,
      vx: -1.4 + Math.random() * 2.8,
      rot: Math.random() * Math.PI,
      vr: -0.12 + Math.random() * 0.24,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    });
  }
  if (!rafId) loop();
}

function loop() {
  rafId = requestAnimationFrame(loop);
  fxCtx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter(p => p.y < canvas.height + 30);
  if (!particles.length) {
    cancelAnimationFrame(rafId);
    rafId = null;
    return;
  }
  for (const p of particles) {
    p.y += p.vy; p.x += p.vx + Math.sin(p.y * 0.02) * 0.8; p.rot += p.vr;
    fxCtx.save();
    fxCtx.translate(p.x, p.y);
    fxCtx.rotate(p.rot);
    fxCtx.fillStyle = p.color;
    fxCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    fxCtx.restore();
  }
}

// ---------- điểm bay ----------
export function floatScore(text, color, anchorEl) {
  const el = document.createElement('div');
  el.className = 'float-score';
  el.innerHTML = text;   // có thể chứa icon SVG inline
  el.style.color = color;
  const rect = anchorEl ? anchorEl.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0 };
  el.style.left = (rect.left + rect.width / 2 - 30 + Math.random() * 60) + 'px';
  el.style.top = (rect.top - 10) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1250);
}

// ---------- toast ----------
let toastTimer = null;
export function toast(msg, ms = 2400) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, ms);
}
