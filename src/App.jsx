import React,{ useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from './store/useStore'
import { useCursor } from './hooks/useCursor'
import { useParticles } from './hooks/useParticles'

import LoadingScreen   from './pages/LoadingScreen'
import OnboardingScreen from './pages/OnboardingScreen'
import DashboardScreen  from './pages/DashboardScreen'
import RobotScreen      from './pages/RobotScreen'
import GameScreen       from './pages/GameScreen'
import ResultScreen     from './pages/ResultScreen'

// ── Screen transition variants ──────────────────────────────
const fadeVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit:    { opacity: 0, transition: { duration: 0.35 } },
}

// ── Screen map ───────────────────────────────────────────────
const SCREENS = {
  loading:    LoadingScreen,
  onboarding: OnboardingScreen,
  dashboard:  DashboardScreen,
  robot:      RobotScreen,
  game:       GameScreen,
  result:     ResultScreen,
}

export default function App() {
  const screen = useStore((s) => s.screen)

  useCursor()
  useParticles()

  // Prevent right-click
  useEffect(() => {
    const prevent = (e) => e.preventDefault()
    document.addEventListener('contextmenu', prevent)
    return () => document.removeEventListener('contextmenu', prevent)
  }, [])

  const Screen = SCREENS[screen] || LoadingScreen

  return (
    <>
      {/* Custom cursor */}
      <div id="cursor" />
      <div id="cursor-dot" />

      {/* Ambient particles */}
      <canvas
        id="particles-canvas"
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Screen router */}
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          variants={fadeVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0"
          style={{ zIndex: 10 }}
        >
          <Screen />
        </motion.div>
      </AnimatePresence>
    </>
  )
}
