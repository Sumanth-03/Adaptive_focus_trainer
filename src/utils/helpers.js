// ── Random pick ──────────────────────────────────────────────
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

// ── Confetti launcher ────────────────────────────────────────
export function launchConfetti() {
  const colors = ['#00f5ff','#b441ff','#ff2d78','#ffd700','#39ff14','#ff8c00','#ffffff']
  for (let i = 0; i < 90; i++) {
    setTimeout(() => {
      const el = document.createElement('div')
      el.className = 'confetti-piece'
      const size = 6 + Math.random() * 8
      el.style.cssText = `
        left:${Math.random() * 100}vw;
        top:-10px;
        width:${size}px;
        height:${size}px;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
        animation: confettiFall ${2 + Math.random() * 2}s linear forwards;
      `
      document.body.appendChild(el)
      setTimeout(() => el.remove(), 4500)
    }, Math.random() * 1600)
  }
}

// inject confetti keyframe once
if (!document.getElementById('confetti-style')) {
  const s = document.createElement('style')
  s.id = 'confetti-style'
  s.textContent = `
    @keyframes confettiFall {
      0%   { transform: translateY(-20px) rotate(0deg); opacity:1; }
      100% { transform: translateY(110vh) rotate(720deg); opacity:0; }
    }
  `
  document.head.appendChild(s)
}

// ── Floating points ───────────────────────────────────────────
export function showFloatingPoints(x, y, text, color = '#39ff14') {
  const el = document.createElement('div')
  el.style.cssText = `
    position:fixed;left:${x}px;top:${y}px;
    color:${color};
    font-family:'Orbitron',sans-serif;
    font-size:0.85rem;font-weight:700;
    pointer-events:none;z-index:9999;
    letter-spacing:0.1em;
    transform:translate(-50%,-50%);
  `
  el.textContent = text
  document.body.appendChild(el)
  let t = 0
  const iv = setInterval(() => {
    t++
    el.style.top = (parseFloat(el.style.top) - 1.5) + 'px'
    el.style.opacity = Math.max(0, 1 - t / 40)
    if (t >= 40) { clearInterval(iv); el.remove() }
  }, 16)
}

// ── Screen flash ─────────────────────────────────────────────
export function screenFlash(className) {
  const el = document.createElement('div')
  el.className = className
  el.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9998;'
  document.body.appendChild(el)
  setTimeout(() => el.remove(), 500)
}

// ── Ripple ───────────────────────────────────────────────────
export function createRipple(x, y, color) {
  const el = document.createElement('div')
  el.className = 'ripple-anim'
  el.style.cssText = `
    position:fixed;
    left:${x - 30}px;top:${y - 30}px;
    width:60px;height:60px;
    border:2px solid ${color};
    border-radius:50%;
    pointer-events:none;z-index:9997;
  `
  document.body.appendChild(el)
  setTimeout(() => el.remove(), 700)
}

// ── Label from score 0-100 ───────────────────────────────────
export function scoreLabel(v) {
  if (v >= 80) return 'Elite'
  if (v >= 60) return 'High'
  if (v >= 40) return 'Medium'
  return 'Low'
}
