import { useEffect, useRef, useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store/useStore'
import {
  CONFIG, COLORS, COLOR_NAMES, SHAPES, SIZES, SIZE_PX, RULE_TYPES,
} from '../game/config'
import {
  pick, showFloatingPoints, screenFlash, createRipple, scoreLabel,
} from '../utils/helpers'
import React from 'react'


// ── Generate random criteria ──────────────────────────────
const genCriteria = () => ({
  color: pick(COLOR_NAMES),
  shape: pick(SHAPES),
  size:  pick(SIZES),
})

// ── Initial game state ────────────────────────────────────
const initGs = () => ({
  score:         0,
  lives:         CONFIG.LIVES,
  timeLeft:      CONFIG.GAME_DURATION,
  streak:        0,
  bestStreak:    0,
  totalClicks:   0,
  correctClicks: 0,
  wrongClicks:   0,
  spawnInterval: CONFIG.INITIAL_SPAWN_INTERVAL,
  ruleTypeIdx:   0,
  currentRuleType:   RULE_TYPES[0],
  currentCriteria:   genCriteria(),
  ruleChangeCount:   0,
  speedLevel:        1,
  adaptScore:        0,
  focusScore:        100,
  impulseScore:      100,
})

// ── SVG Shape renderer ────────────────────────────────────
function ShapeElement({ data, size, onClickShape }) {
  const color    = COLORS[data.color]
  const half     = size / 2
  const inner    = half - (data.hasBorder ? 3 : 0) - 4
  const gId      = useRef(`g${Math.random().toString(36).slice(2, 7)}`).current

  let shapeEl = null
  if (data.shape === 'CIRCLE') {
    shapeEl = <circle cx={half} cy={half} r={inner} fill={`url(#${gId})`} stroke={data.hasBorder ? color : 'none'} strokeWidth={2} />
  } else if (data.shape === 'SQUARE') {
    shapeEl = <rect x={half - inner} y={half - inner} width={inner * 2} height={inner * 2} rx={4} fill={`url(#${gId})`} stroke={data.hasBorder ? color : 'none'} strokeWidth={2} />
  } else if (data.shape === 'TRIANGLE') {
    const pts = `${half},${half - inner} ${half + inner * 0.87},${half + inner * 0.5} ${half - inner * 0.87},${half + inner * 0.5}`
    shapeEl = <polygon points={pts} fill={`url(#${gId})`} stroke={data.hasBorder ? color : 'none'} strokeWidth={2} />
  } else if (data.shape === 'DIAMOND') {
    const pts = `${half},${half - inner} ${half + inner},${half} ${half},${half + inner} ${half - inner},${half}`
    shapeEl = <polygon points={pts} fill={`url(#${gId})`} stroke={data.hasBorder ? color : 'none'} strokeWidth={2} />
  }

  return (
    <motion.div
      className={`shape-obj ${data.isDistractor ? 'distractor-pulse' : ''}`}
      style={{ position: 'absolute', left: data.x, top: data.y, width: size, height: size, cursor: 'pointer' }}
      initial={{ scale: 0, rotate: 180, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      exit={{ scale: 0, rotate: -90, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      onClick={(e) => { e.stopPropagation(); onClickShape(e, data) }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ filter: `drop-shadow(0 0 8px ${color}80)` }}>
        <defs>
          <radialGradient id={gId}>
            <stop offset="0%" stopColor="#fff" stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.85" />
          </radialGradient>
        </defs>
        {shapeEl}
      </svg>
    </motion.div>
  )
}

export default function GameScreen() {
  const setScreen      = useStore((s) => s.setScreen)
  const applyResult    = useStore((s) => s.applyGameResult)

  const gsRef          = useRef(initGs())
  const shapesRef      = useRef([])
  const [shapes, setShapes] = useState([])
  const [hudState, setHudState] = useState({
    score: 0, lives: CONFIG.LIVES, timeLeft: CONFIG.GAME_DURATION,
    streak: 0, rule: RULE_TYPES[0].label(genCriteria()),
    ruleColor: '#00f5ff', speedLevel: 1,
    adaptScore: 0, focusScore: 100, impulseScore: 100,
  })
  const [ruleBanner, setRuleBanner]   = useState({ show: false, text: '' })
  const [speedWarn, setSpeedWarn]     = useState(false)
  const [resultData, setResultData]   = useState(null)

  const timersRef = useRef({})

  // ── HUD sync ──────────────────────────────────────────
  const syncHud = useCallback(() => {
    const gs = gsRef.current
    const accuracy = gs.totalClicks > 0 ? gs.correctClicks / gs.totalClicks : 1
    const adaptScore  = Math.min(100, gs.ruleChangeCount * 15 + gs.streak * 3)
    const focusScore  = Math.round(accuracy * 100)
    const impulseScore = Math.max(0, 100 - gs.wrongClicks * 12)
    gs.adaptScore  = adaptScore
    gs.focusScore  = focusScore
    gs.impulseScore = impulseScore

    setHudState({
      score: gs.score,
      lives: gs.lives,
      timeLeft: gs.timeLeft,
      streak: gs.streak,
      rule: gs.currentRuleType.label(gs.currentCriteria),
      ruleColor: COLORS[gs.currentCriteria.color] || '#00f5ff',
      speedLevel: gs.speedLevel,
      adaptScore, focusScore, impulseScore,
    })
  }, [])

  // ── Spawn shape ───────────────────────────────────────
  const spawnShape = useCallback(() => {
    const arena = document.getElementById('game-arena')
    if (!arena) return
    if (shapesRef.current.length >= CONFIG.MAX_SHAPES_ON_SCREEN) return

    const W = arena.clientWidth, H = arena.clientHeight
    const color    = pick(COLOR_NAMES)
    const shape    = pick(SHAPES)
    const size     = pick(SIZES)
    const px       = SIZE_PX[size]
    const hasBorder = Math.random() > 0.5
    const isDistractor = Math.random() < CONFIG.DISTRACTOR_CHANCE

    // Trap: occasionally over-represent a wrong color
    let finalColor = color
    if (Math.random() < CONFIG.TRAP_CHANCE) {
      const wrong = COLOR_NAMES.filter((c) => c !== gsRef.current.currentCriteria.color)
      finalColor = pick(wrong)
    }

    const margin = 60
    const x = margin + Math.random() * (W - margin * 2 - px)
    const y = margin + Math.random() * (H - margin * 2 - px)
    const id = Date.now() + Math.random()

    const shapeData = { id, color: finalColor, shape, size, hasBorder, x, y, px, isDistractor }
    shapesRef.current = [...shapesRef.current, shapeData]
    setShapes([...shapesRef.current])

    // Auto-remove after lifetime
    const lifetime = CONFIG.SHAPE_LIFETIME + Math.random() * 1000
    setTimeout(() => removeShape(id), lifetime)
  }, [])

  const removeShape = (id) => {
    shapesRef.current = shapesRef.current.filter((s) => s.id !== id)
    setShapes([...shapesRef.current])
  }

  // ── Mutate rule ───────────────────────────────────────
  const mutateRule = useCallback(() => {
    const gs = gsRef.current
    gs.ruleChangeCount++
    const mutations = [
      () => { gs.currentRuleType = RULE_TYPES[gs.ruleTypeIdx % RULE_TYPES.length]; gs.ruleTypeIdx++ },
      () => { gs.currentCriteria.color = pick(COLOR_NAMES) },
      () => { gs.currentCriteria.shape = pick(SHAPES) },
      () => { gs.currentCriteria.size  = pick(SIZES) },
    ]
    pick(mutations)()
    const text = gs.currentRuleType.label(gs.currentCriteria)
    setRuleBanner({ show: true, text })
    setTimeout(() => setRuleBanner({ show: false, text: '' }), 2800)
    syncHud()
  }, [syncHud])

  // ── Shape click ───────────────────────────────────────
  const handleShapeClick = useCallback((e, data) => {
    const gs      = gsRef.current
    const correct = gs.currentRuleType.match(data, gs.currentCriteria)
    gs.totalClicks++

    if (correct) {
      gs.correctClicks++
      gs.streak++
      if (gs.streak > gs.bestStreak) gs.bestStreak = gs.streak
      const bonus  = Math.floor(gs.streak / CONFIG.STREAK_BONUS_EVERY) * CONFIG.STREAK_BONUS_POINTS
      gs.score    += CONFIG.BASE_POINTS + bonus
      removeShape(data.id)
      screenFlash('correct-flash-anim')
      createRipple(e.clientX, e.clientY, '#39ff14')
      showFloatingPoints(e.clientX, e.clientY, '+' + (CONFIG.BASE_POINTS + bonus), '#39ff14')
    } else {
      gs.wrongClicks++
      gs.streak  = 0
      gs.lives--
      removeShape(data.id)
      screenFlash('wrong-flash-anim')
      createRipple(e.clientX, e.clientY, '#ff2d78')
      showFloatingPoints(e.clientX, e.clientY, '-LIFE', '#ff2d78')
      if (gs.lives <= 0) {
        setTimeout(() => endGame(false), 350)
        return
      }
    }
    syncHud()
  }, [syncHud])

  // ── End game ──────────────────────────────────────────
  const endGame = useCallback((didWin) => {
    Object.values(timersRef.current).forEach(clearInterval)
    const gs  = gsRef.current
    const acc = gs.totalClicks > 0 ? Math.round((gs.correctClicks / gs.totalClicks) * 100) : 0
    const coinsEarned = didWin ? CONFIG.COINS_WIN : CONFIG.COINS_LOSE
    applyResult(didWin, gs.score, coinsEarned)
    setResultData({
      won: didWin, score: gs.score, accuracy: acc,
      bestStreak: gs.bestStreak, coinsEarned,
      adaptScore: gs.adaptScore, focusScore: gs.focusScore, impulseScore: gs.impulseScore,
    })
    setScreen('result')
    // Pass data via sessionStorage for ResultScreen
    sessionStorage.setItem('aft_result', JSON.stringify({
      won: didWin, score: gs.score, accuracy: acc,
      bestStreak: gs.bestStreak, coinsEarned,
      adaptScore: gs.adaptScore, focusScore: gs.focusScore, impulseScore: gs.impulseScore,
    }))
  }, [applyResult, setScreen])

  // ── Start timers ──────────────────────────────────────
  useEffect(() => {
    const gs = gsRef.current

    // Spawn
    spawnShape()
    timersRef.current.spawn = setInterval(spawnShape, gs.spawnInterval)

    // Countdown
    timersRef.current.timer = setInterval(() => {
      gsRef.current.timeLeft--
      syncHud()
      if (gsRef.current.timeLeft <= 0) endGame(true)
    }, 1000)

    // Speed increase
    timersRef.current.speed = setInterval(() => {
      const g = gsRef.current
      if (g.spawnInterval > 400) {
        g.spawnInterval = Math.floor(g.spawnInterval * CONFIG.SPEED_MULTIPLIER)
        g.speedLevel++
        clearInterval(timersRef.current.spawn)
        timersRef.current.spawn = setInterval(spawnShape, g.spawnInterval)
        setSpeedWarn(true)
        setTimeout(() => setSpeedWarn(false), 2500)
        syncHud()
      }
    }, CONFIG.SPEED_INCREASE_EVERY * 1000)

    // Rule mutation
    timersRef.current.rule = setInterval(mutateRule, CONFIG.RULE_CHANGE_INTERVAL * 1000)

    return () => Object.values(timersRef.current).forEach(clearInterval)
  }, [])

  // ── Timer ring ────────────────────────────────────────
  const timerPct = hudState.timeLeft / CONFIG.GAME_DURATION
  const circumference = 138.2
  const timerOffset   = circumference * (1 - timerPct)
  const timerColor    = hudState.timeLeft <= 10 ? '#ff2d78' : 'url(#timerGrad)'

  return (
    <div className="flex flex-col h-screen" style={{ background: 'var(--dark-bg)' }}>
      {/* ── HUD ── */}
      <div
        className="flex items-center gap-4 px-6 py-3 flex-shrink-0"
        style={{
          background: 'rgba(10,10,31,0.92)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          backdropFilter: 'blur(20px)',
          zIndex: 10,
        }}
      >
        {/* Score */}
        <div className="text-center min-w-[60px]">
          <div className="font-orbitron text-xl font-bold text-neon-cyan">{hudState.score}</div>
          <div className="font-orbitron text-[0.55rem] tracking-widest text-white/30 uppercase">Score</div>
        </div>

        {/* Rule display */}
        <div className="flex-1 text-center">
          <div className="font-orbitron text-[0.6rem] tracking-widest text-white/30 uppercase mb-1">Current Rule</div>
          <AnimatePresence mode="wait">
            <motion.div
              key={hudState.rule}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="font-orbitron text-sm font-bold tracking-wide"
              style={{ color: hudState.ruleColor, textShadow: `0 0 20px ${hudState.ruleColor}80` }}
            >
              {hudState.rule}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Lives */}
        <div className="text-center min-w-[80px]">
          <div className="text-base">
            {'❤️'.repeat(hudState.lives) + '🖤'.repeat(CONFIG.LIVES - hudState.lives)}
          </div>
          <div className="font-orbitron text-[0.55rem] tracking-widest text-white/30 uppercase">Lives</div>
        </div>

        {/* Timer ring */}
        <svg width="52" height="52" viewBox="0 0 52 52" className="flex-shrink-0">
          <circle cx="26" cy="26" r="22" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
          <circle
            cx="26" cy="26" r="22" fill="none"
            stroke={timerColor} strokeWidth="3"
            strokeDasharray={circumference}
            strokeDashoffset={timerOffset}
            strokeLinecap="round"
            transform="rotate(-90 26 26)"
            style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.5s' }}
          />
          <defs>
            <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f5ff" />
              <stop offset="100%" stopColor="#b441ff" />
            </linearGradient>
          </defs>
          <text x="26" y="31" textAnchor="middle" fill="#fff" fontFamily="Orbitron" fontSize="11">
            {hudState.timeLeft}
          </text>
        </svg>
      </div>

      {/* ── Game arena ── */}
      <div
        id="game-arena"
        className="flex-1 relative overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse at center,rgba(15,15,46,0.8) 0%,var(--dark-bg) 70%)',
        }}
      >
        {/* Flow mode bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%,rgba(0,245,255,0.03) 0%,transparent 60%),' +
              'radial-gradient(ellipse at 70% 50%,rgba(180,65,255,0.03) 0%,transparent 60%)',
            animation: 'flowBreath 8s ease-in-out infinite',
          }}
        />

        {/* Streak display */}
        <AnimatePresence>
          {hudState.streak >= 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-4 left-4 flex items-center gap-2 font-orbitron text-xs font-bold px-3 py-1.5 rounded-full border text-neon-gold z-10"
              style={{
                background: 'rgba(255,215,0,0.08)',
                borderColor: hudState.streak >= 10 ? 'rgba(255,215,0,0.6)' : 'rgba(255,215,0,0.25)',
                boxShadow: hudState.streak >= 10 ? '0 0 20px rgba(255,215,0,0.3)' : 'none',
              }}
            >
              🔥 {hudState.streak} Streak
            </motion.div>
          )}
        </AnimatePresence>

        {/* Speed warning */}
        <AnimatePresence>
          {speedWarn && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-4 left-1/2 -translate-x-1/2 font-orbitron text-[0.6rem] tracking-widest text-neon-pink uppercase px-4 py-1.5 rounded-full border z-10"
              style={{ background: 'rgba(255,45,120,0.08)', borderColor: 'rgba(255,45,120,0.3)' }}
            >
              ⚡ SPEED INCREASING
            </motion.div>
          )}
        </AnimatePresence>

        {/* Rule change banner */}
        <AnimatePresence>
          {ruleBanner.show && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-50 pointer-events-none px-10 py-6 rounded-2xl"
              style={{
                background: 'rgba(10,10,31,0.98)',
                border: '1px solid #00f5ff',
                boxShadow: '0 0 60px rgba(0,245,255,0.2)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <p className="font-orbitron text-[0.6rem] tracking-widest text-neon-cyan mb-2 uppercase">
                🔄 Rule Mutation
              </p>
              <p className="font-orbitron text-xl font-bold">{ruleBanner.text}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Confidence panel */}
        <div
          className="absolute top-4 right-4 rounded-2xl p-4 min-w-[160px] z-10"
          style={{
            background: 'rgba(10,10,31,0.9)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <p className="font-orbitron text-[0.55rem] tracking-widest text-white/30 uppercase mb-3">
            Neural Analysis
          </p>
          {[
            { label: 'Adaptation', val: hudState.adaptScore, col: '#00f5ff', bg: 'linear-gradient(90deg,#00f5ff,#b441ff)', valLabel: scoreLabel(hudState.adaptScore) },
            { label: 'Focus',      val: hudState.focusScore,  col: '#39ff14', bg: 'linear-gradient(90deg,#39ff14,#00f5ff)', valLabel: scoreLabel(hudState.focusScore) },
            { label: 'Impulse',    val: hudState.impulseScore, col: '#ffd700', bg: 'linear-gradient(90deg,#ffd700,#ff2d78)', valLabel: scoreLabel(hudState.impulseScore) },
          ].map(({ label, val, col, bg, valLabel }) => (
            <div key={label} className="mb-2.5">
              <div className="flex justify-between mb-1">
                <span className="text-[0.7rem] text-white/55">{label}</span>
                <span className="text-[0.7rem] font-bold" style={{ color: col }}>{valLabel}</span>
              </div>
              <div className="h-[3px] bg-white/8 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  animate={{ width: `${val}%` }}
                  transition={{ duration: 0.8 }}
                  style={{ background: bg }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Speed level indicator */}
        {hudState.speedLevel > 1 && (
          <div className="absolute bottom-4 right-4 font-orbitron text-[0.6rem] tracking-widest text-neon-pink/70 uppercase z-10">
            Speed ×{hudState.speedLevel}
          </div>
        )}

        {/* Shapes */}
        <AnimatePresence>
          {shapes.map((shape) => (
            <ShapeElement
              key={shape.id}
              data={shape}
              size={SIZE_PX[shape.size]}
              onClickShape={handleShapeClick}
            />
          ))}
        </AnimatePresence>
      </div>

      <style>{`
        @keyframes flowBreath { 0%,100%{opacity:0.5} 50%{opacity:1} }
      `}</style>
    </div>
  )
}
