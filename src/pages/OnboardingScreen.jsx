import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store/useStore'
import { ONBOARD_STEPS } from '../game/config'
import React from 'react'

export default function OnboardingScreen() {
  const [step, setStep] = useState(0)
  const { setScreen, completeOnboard } = useStore()

  const finish = () => {
    completeOnboard()
    setScreen('dashboard')
  }

  const next = () => {
    if (step < ONBOARD_STEPS.length - 1) setStep(step + 1)
    else finish()
  }

  const s = ONBOARD_STEPS[step]

  return (
    <div
      className="flex items-center justify-center h-screen"
      style={{
        background: 'rgba(5,5,16,0.96)',
        backdropFilter: 'blur(30px)',
      }}
    >
      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 25%, rgba(5,5,16,0.9) 70%)',
        }}
      />

      {/* Grid lines ambience */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,245,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(0,245,255,1) 1px,transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -40, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.175, 0.885, 0.32, 1.275] }}
          className="glass-card rounded-3xl p-12 max-w-xl w-[90%] relative z-10"
          style={{ boxShadow: '0 0 60px rgba(0,245,255,0.08),0 40px 80px rgba(0,0,0,0.5)' }}
        >
          {/* Step dots */}
          <div className="flex gap-2 justify-center mb-8">
            {ONBOARD_STEPS.map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  width: i === step ? 24 : 8,
                  background:
                    i === step
                      ? '#00f5ff'
                      : i < step
                      ? 'rgba(0,245,255,0.4)'
                      : 'rgba(255,255,255,0.15)',
                  boxShadow: i === step ? '0 0 10px #00f5ff' : 'none',
                }}
                className="h-2 rounded-full"
                transition={{ duration: 0.3 }}
              />
            ))}
          </div>

          {/* Icon */}
          <motion.div
            key={'icon' + step}
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="text-5xl text-center mb-5"
            style={{ filter: 'drop-shadow(0 0 20px rgba(0,245,255,0.6))' }}
          >
            {s.icon}
          </motion.div>

          {/* Title */}
          <h2 className="font-orbitron text-xl font-bold text-center mb-4 gradient-text">
            {s.title}
          </h2>

          {/* Desc */}
          <p className="text-white/60 text-center leading-relaxed text-lg mb-10">
            {s.desc}
          </p>

          {/* Buttons */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={finish}
              className="font-orbitron text-xs tracking-widest px-6 py-3 rounded-full border border-white/10 text-white/40 hover:text-white/70 hover:border-white/20 transition-all uppercase"
            >
              Skip All
            </button>
            <motion.button
              onClick={next}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="font-orbitron text-xs tracking-widest px-8 py-3 rounded-full font-bold uppercase text-black"
              style={{
                background: 'linear-gradient(135deg,#00f5ff,#b441ff)',
                boxShadow: '0 4px 30px rgba(0,245,255,0.35)',
              }}
            >
              {step === ONBOARD_STEPS.length - 1 ? 'Enter Arena →' : 'Next →'}
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
