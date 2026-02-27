import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { launchConfetti, scoreLabel } from '../utils/helpers'
import { CONFIG } from '../game/config'
import React from 'react'

export default function ResultScreen() {
  const setScreen = useStore((s) => s.setScreen)
  const [data, setData] = useState(null)

  // ── Wave animation ──────────────────────────────────
  const waveRef = useRef(null)
  useEffect(() => {
    let t = 0
    const id = setInterval(() => {
      t += 0.02
      if (waveRef.current) {
        waveRef.current.setAttribute(
          'd',
          `M0,${40 + Math.sin(t) * 8} C100,${0 + Math.sin(t + 1) * 15} 200,${80 + Math.cos(t) * 15} 400,${40 + Math.sin(t + 2) * 8} L400,80 L0,80 Z`,
        )
      }
    }, 33)
    return () => clearInterval(id)
  }, [])

  // ── Load result data ─────────────────────────────────
  useEffect(() => {
    const raw = sessionStorage.getItem('aft_result')
    if (raw) {
      const d = JSON.parse(raw)
      setData(d)
      if (d.won) setTimeout(() => launchConfetti(), 500)
    }
  }, [])

  if (!data) return null

  const { won, score, accuracy, bestStreak, coinsEarned, adaptScore, focusScore, impulseScore } = data

  const goToDashboard = () => setScreen('dashboard')
  const playAgain     = () => setScreen('robot')

  return (
    <div
      className="fixed inset-0 flex items-end justify-center"
      style={{ background: 'rgba(5,5,16,0.92)', backdropFilter: 'blur(20px)' }}
    >
      {/* Background radial */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: won
            ? 'radial-gradient(ellipse at 50% 100%,rgba(0,245,255,0.08) 0%,transparent 60%)'
            : 'radial-gradient(ellipse at 50% 100%,rgba(255,45,120,0.06) 0%,transparent 60%)',
        }}
      />

      {/* Result card */}
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 28, delay: 0.1 }}
        className="relative w-full max-w-lg rounded-t-3xl pb-14 pt-10 px-10 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg,rgba(10,10,31,0.98),rgba(15,15,46,0.98))',
          borderTop: `2px solid ${won ? '#00f5ff' : 'rgba(255,45,120,0.4)'}`,
          borderLeft: '1px solid rgba(255,255,255,0.07)',
          borderRight: '1px solid rgba(255,255,255,0.07)',
          boxShadow: won
            ? '0 -20px 80px rgba(0,245,255,0.12)'
            : '0 -20px 60px rgba(255,45,120,0.08)',
        }}
      >
        {/* Wave SVG */}
        <div className="absolute bottom-0 left-0 right-0 opacity-15 pointer-events-none">
          <svg viewBox="0 0 400 80" preserveAspectRatio="none" style={{ width: '100%', height: 80 }}>
            <path ref={waveRef} d="M0,40 C100,0 200,80 400,40 L400,80 L0,80 Z" fill={won ? '#00f5ff' : '#ff2d78'} />
            <path d="M0,50 C80,20 250,70 400,30 L400,80 L0,80 Z" fill={won ? '#b441ff' : '#b441ff'} opacity="0.5" />
          </svg>
        </div>

        {/* Emoji */}
        <div className="text-6xl text-center float-emoji mb-4">
          {won ? '🏆' : '💀'}
        </div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-orbitron text-3xl font-black text-center mb-2 tracking-wide"
          style={{
            background: won
              ? 'linear-gradient(135deg,#00f5ff,#b441ff)'
              : 'linear-gradient(135deg,#ff2d78,#b441ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {won ? 'Victory!' : 'Game Over'}
        </motion.h2>
        <p className="text-white/45 text-center mb-8 text-base">
          {won
            ? `${score} points — Neural Pathways Expanded!`
            : 'Defeated — Train Harder, Trainee!'}
        </p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-3 gap-4 mb-5"
        >
          {[
            { val: score,       lbl: 'Score',    col: '#00f5ff' },
            { val: accuracy + '%', lbl: 'Accuracy', col: '#b441ff' },
            { val: bestStreak,  lbl: 'Best Streak', col: '#39ff14' },
          ].map(({ val, lbl, col }) => (
            <div
              key={lbl}
              className="text-center rounded-2xl p-4 border border-white/7"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              <div className="font-orbitron text-xl font-bold mb-1" style={{ color: col, textShadow: `0 0 15px ${col}80` }}>
                {val}
              </div>
              <div className="font-orbitron text-[0.6rem] tracking-widest text-white/30 uppercase">{lbl}</div>
            </div>
          ))}
        </motion.div>

        {/* Coins earned */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-3 rounded-2xl p-4 mb-5 font-orbitron text-xl font-bold text-neon-gold border"
          style={{ background: 'rgba(255,215,0,0.07)', borderColor: 'rgba(255,215,0,0.2)' }}
        >
          ⬡ +{coinsEarned} Coins Earned!
        </motion.div>

        {/* Brain performance report */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl p-5 mb-6 border border-white/7"
          style={{ background: 'rgba(255,255,255,0.02)' }}
        >
          <p className="font-orbitron text-[0.6rem] tracking-widest text-white/30 uppercase mb-4">
            Brain Performance Report
          </p>
          <div className="flex justify-around">
            {[
              { val: scoreLabel(adaptScore),  lbl: 'Adaptation Speed', col: '#00f5ff' },
              { val: scoreLabel(focusScore),  lbl: 'Pattern Focus',    col: '#39ff14' },
              { val: scoreLabel(impulseScore),lbl: 'Impulse Control',  col: '#ffd700' },
            ].map(({ val, lbl, col }) => (
              <div key={lbl} className="text-center">
                <div className="font-orbitron text-sm font-bold mb-1" style={{ color: col }}>{val}</div>
                <div className="text-[0.65rem] text-white/35">{lbl}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex gap-3 justify-center"
        >
          <button
            onClick={goToDashboard}
            className="font-orbitron text-xs tracking-widest px-6 py-3 rounded-full border border-white/10 text-white/40 hover:text-white/70 transition-all uppercase"
          >
            ← Dashboard
          </button>
          <motion.button
            onClick={playAgain}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="font-orbitron text-xs tracking-widest px-8 py-3 rounded-full font-bold uppercase text-black"
            style={{
              background: 'linear-gradient(135deg,#00f5ff,#b441ff)',
              boxShadow: '0 4px 30px rgba(0,245,255,0.35)',
            }}
          >
            Play Again ↺
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}
