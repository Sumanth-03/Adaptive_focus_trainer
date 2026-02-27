import { useState, useEffect, useRef } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useStore } from '../store/useStore'
import { ROBOT_STEPS } from '../game/config'
import React from 'react'

// ── Typing effect hook ──────────────────────────────────────
function useTypewriter(text, speed = 22) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone]           = useState(false)
  const ivRef = useRef(null)

  useEffect(() => {
    setDisplayed('')
    setDone(false)
    let i = 0
    clearInterval(ivRef.current)
    ivRef.current = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) { clearInterval(ivRef.current); setDone(true) }
    }, speed)
    return () => clearInterval(ivRef.current)
  }, [text])

  return { displayed, done }
}

export default function RobotScreen() {
  const setScreen   = useStore((s) => s.setScreen)
  const controls    = useAnimation()
  const [step, setStep] = useState(0)
  const [robotReady, setRobotReady] = useState(false)
  const { displayed, done } = useTypewriter(ROBOT_STEPS[step].text)

  // ── Wave-path robot entrance ──
  useEffect(() => {
    let t = 0
    const total = 120
    const id = setInterval(() => {
      t++
      const prog  = t / total
      const eased = 1 - Math.pow(1 - prog, 3)
      const wave  = Math.sin(prog * Math.PI * 2) * 60 * (1 - prog)
      const bottom = -220 + (30 + 220) * eased + wave
      const left   = -80  + (20 + 80)  * eased
      const rot    = Math.sin(prog * Math.PI * 3) * 8 * (1 - prog)

      controls.set({ bottom, left, rotate: rot })

      if (t >= total) {
        clearInterval(id)
        controls.start({ bottom: 30, left: 20, rotate: 0, transition: { duration: 0.3 } })
        setTimeout(() => setRobotReady(true), 300)
      }
    }, 16)
    return () => clearInterval(id)
  }, [])

  const next = () => {
    if (step < ROBOT_STEPS.length - 1) setStep(step + 1)
    else exitAndStart()
  }
  const prev = () => { if (step > 0) setStep(step - 1) }

  const exitAndStart = () => {
    let t = 0
    const id = setInterval(() => {
      t++
      const prog  = t / 60
      const waveX = Math.sin(prog * Math.PI * 2) * 30
      controls.set({ bottom: 30 - 280 * prog, left: 20 + waveX })
      if (t >= 60) { clearInterval(id); setScreen('game') }
    }, 16)
  }

  const s = ROBOT_STEPS[step]

  return (
    <div
      className="fixed inset-0 flex items-end justify-start overflow-hidden"
      style={{ background: 'rgba(5,5,16,0.92)', backdropFilter: 'blur(30px)' }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 80%,rgba(0,245,255,0.06) 0%,transparent 50%),' +
            'radial-gradient(ellipse at 80% 20%,rgba(180,65,255,0.06) 0%,transparent 50%)',
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,245,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(0,245,255,1) 1px,transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* ── Robot ── */}
      <motion.div
        animate={controls}
        className="absolute"
        style={{ bottom: -220, left: -80, width: 180 }}
      >
        <motion.img
          src="/images/robot-head.png"
          alt="AXIOM"
          style={{
            width: 180,
            filter: 'drop-shadow(0 0 40px rgba(0,245,255,0.5))',
          }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />
      </motion.div>

      {/* ── Chat bubble ── */}
      {robotReady && (
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute"
          style={{ bottom: 40, left: 220, maxWidth: 480, width: 'calc(100% - 260px)' }}
        >
          <motion.div
            className="glass-card rounded-[20px_20px_20px_4px] p-7 mb-4"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            key={step}
          >
            <p className="font-orbitron text-[0.6rem] tracking-[0.15em] text-neon-cyan mb-3 uppercase">
              🤖 AXIOM — AI TRAINER
            </p>

            {/* Typed text */}
            <p className="text-white/85 text-lg leading-relaxed min-h-[56px]">
              {displayed}
              {!done && <span className="type-cursor" />}
            </p>

            {/* Tags */}
            {done && s.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {s.tags.map((tag, i) => (
                  <motion.span
                    key={tag.text}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.12 }}
                    className="px-3 py-1 rounded-full text-xs font-semibold border"
                    style={{
                      color: tag.color,
                      background: tag.color + '22',
                      borderColor: tag.color + '66',
                    }}
                  >
                    {tag.text}
                  </motion.span>
                ))}
              </div>
            )}
          </motion.div>

          {/* Step counter */}
          <div className="flex items-center gap-2 mb-3 ml-1">
            {ROBOT_STEPS.map((_, i) => (
              <div
                key={i}
                className="h-1 rounded-full transition-all duration-300"
                style={{
                  width: i === step ? 20 : 6,
                  background: i === step ? '#00f5ff' : i < step ? 'rgba(0,245,255,0.4)' : 'rgba(255,255,255,0.15)',
                  boxShadow: i === step ? '0 0 8px #00f5ff' : 'none',
                }}
              />
            ))}
          </div>

          {/* Buttons */}
          {done && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: s.tags.length * 0.12 + 0.2 }}
              className="flex gap-3"
            >
              {step > 0 && (
                <button
                  onClick={prev}
                  className="font-orbitron text-xs tracking-widest px-5 py-3 rounded-full border border-white/10 text-white/40 hover:text-white/70 transition-all uppercase"
                >
                  ← Back
                </button>
              )}
              <motion.button
                onClick={next}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="font-orbitron text-xs tracking-widest px-7 py-3 rounded-full font-bold uppercase text-black"
                style={{
                  background: 'linear-gradient(135deg,#00f5ff,#b441ff)',
                  boxShadow: '0 4px 30px rgba(0,245,255,0.35)',
                }}
              >
                {step === ROBOT_STEPS.length - 1 ? '🎮 Start Training!' : 'Next →'}
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  )
}
