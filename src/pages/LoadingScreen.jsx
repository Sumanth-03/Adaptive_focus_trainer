import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import React from 'react'

const LOAD_MESSAGES = [
  'LOADING NEURAL PATHWAYS...',
  'CALIBRATING FOCUS ENGINE...',
  'BUILDING RULE MATRIX...',
  'INITIALIZING ARENA...',
  'SYSTEMS READY...',
]

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [msgIdx, setMsgIdx]     = useState(0)
  const { setScreen, onboardDone } = useStore()
  const doneRef = useRef(false)

  useEffect(() => {
    const iv = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + Math.random() * 4 + 1)

        const step = Math.floor(next / 20)
        setMsgIdx((m) => Math.max(m, Math.min(step, LOAD_MESSAGES.length - 1)))

        if (next >= 100 && !doneRef.current) {
          doneRef.current = true
          clearInterval(iv)
          setTimeout(() => setScreen(onboardDone ? 'dashboard' : 'onboarding'), 700)
        }
        return next
      })
    }, 50)
    return () => clearInterval(iv)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-dark-bg gap-6">
      {/* Robot head image */}
      <motion.img
        src="/images/robot-head.png"
        alt="AXIOM Robot"
        className="w-36 h-36 object-contain"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ filter: 'drop-shadow(0 0 30px rgba(0,245,255,0.5))' }}
      />

      {/* Title */}
      <motion.h1
        className="font-orbitron text-3xl font-black tracking-widest gradient-text"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        ADAPTIVE FOCUS
      </motion.h1>
      <p className="font-rajdhani text-sm tracking-[0.3em] text-white/40 uppercase -mt-4">
        TRAINER v2.0
      </p>

      {/* Progress bar */}
      <div className="w-72 flex flex-col items-center gap-3">
        <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg,#00f5ff,#b441ff)',
              boxShadow: '0 0 15px #00f5ff',
              width: `${progress}%`,
            }}
            transition={{ duration: 0.05 }}
          />
        </div>
        <p className="font-mono text-xs text-neon-cyan tracking-widest">
          {progress >= 100 ? '✓ READY' : LOAD_MESSAGES[msgIdx]}
        </p>
      </div>

      {/* Corner decorations */}
      {[
        'top-4 left-4 border-t-2 border-l-2',
        'top-4 right-4 border-t-2 border-r-2',
        'bottom-4 left-4 border-b-2 border-l-2',
        'bottom-4 right-4 border-b-2 border-r-2',
      ].map((cls, i) => (
        <div
          key={i}
          className={`absolute w-8 h-8 ${cls} border-neon-cyan/30`}
        />
      ))}
    </div>
  )
}
