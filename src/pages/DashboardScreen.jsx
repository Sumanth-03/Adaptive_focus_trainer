import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { GAME_CARDS } from '../game/config'
import GameCard from '../components/GameCard'
import React from 'react'

export default function DashboardScreen() {
  const { coins, playerName, gamesPlayed, bestScore, winStreak, xp, setScreen } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)

  const xpMax = 1000
  const xpPct = Math.min(100, (xp / xpMax) * 100)

  const goToGame = () => setScreen('robot')

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest('#avatar-zone')) setMenuOpen(false)
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  return (
    <div
      id="screen-dashboard"
      className="flex flex-col w-full h-screen"
      style={{ background: 'var(--dark-bg)' }}
    >
      {/* ── Top Nav ── */}
      <nav
        className="flex items-center justify-between px-8 py-4 sticky top-0 z-50"
        style={{
          background: 'rgba(10,10,31,0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        <div className="font-orbitron font-black tracking-widest text-sm gradient-text">
          ⬡ AFT
        </div>

        {/* Coins */}
        <motion.div
          whileHover={{ scale: 1.04 }}
          className="flex items-center gap-2 px-5 py-2 rounded-full border text-neon-gold font-orbitron text-sm font-bold cursor-pointer"
          style={{
            background: 'rgba(255,215,0,0.08)',
            borderColor: 'rgba(255,215,0,0.22)',
          }}
        >
          ⬡ {coins}
        </motion.div>

        {/* Avatar + dropdown */}
        <div id="avatar-zone" className="relative">
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setMenuOpen((o) => !o)}
            className="w-11 h-11 rounded-full flex items-center justify-center text-xl border-2"
            style={{
              background: 'linear-gradient(135deg,#b441ff,#ff2d78)',
              borderColor: 'rgba(180,65,255,0.4)',
              boxShadow: '0 0 20px rgba(180,65,255,0.3)',
            }}
          >
            🤖
          </motion.button>

          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="absolute right-0 top-14 rounded-2xl p-2 min-w-[200px] z-50"
              style={{
                background: 'rgba(10,10,31,0.98)',
                border: '1px solid rgba(180,65,255,0.18)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
                backdropFilter: 'blur(20px)',
              }}
            >
              {[
                ['👤', 'Profile'],
                ['⬡', 'Withdraw Coins'],
                ['🏆', 'Leaderboard'],
                ['⚙️', 'Settings'],
              ].map(([icon, label]) => (
                <div
                  key={label}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-white/60 hover:text-white hover:bg-white/5 transition-all text-sm"
                >
                  {icon} {label}
                </div>
              ))}
              <div className="my-1 border-t border-white/8" />
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-neon-pink hover:bg-white/5 transition-all text-sm">
                🚪 Logout
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* ── Profile stripe ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-6 px-8 py-6 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg,rgba(15,15,46,0.7),rgba(10,10,31,0.7))',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {/* Glow orb */}
          <div
            className="absolute -right-20 -top-20 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle,rgba(180,65,255,0.07) 0%,transparent 70%)' }}
          />

          {/* Avatar */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-3xl border-2 flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg,#b441ff,#ff2d78,#00f5ff)',
              borderColor: 'rgba(180,65,255,0.4)',
              boxShadow: '0 0 30px rgba(180,65,255,0.3)',
            }}
          >
            🤖
          </div>

          {/* Info */}
          <div>
            <h2 className="font-orbitron font-bold text-lg mb-1">{playerName}</h2>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-neon-gold mb-2"
              style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.2)' }}
            >
              ⭐ Rank: Apprentice
            </div>
            <div className="flex items-center gap-3">
              <div className="w-44 h-1 bg-white/8 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full xp-bar-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${xpPct}%` }}
                  transition={{ delay: 0.5, duration: 1 }}
                  style={{ background: 'linear-gradient(90deg,#00f5ff,#b441ff)', boxShadow: '0 0 8px #00f5ff' }}
                />
              </div>
              <span className="text-xs text-white/35">{xp} / {xpMax} XP</span>
            </div>
          </div>

          {/* Stats */}
          <div className="ml-auto hidden md:flex gap-8">
            {[
              ['Games', gamesPlayed],
              ['Best', bestScore],
              ['Streak', winStreak],
            ].map(([lbl, val]) => (
              <div key={lbl} className="text-center">
                <div className="font-orbitron text-2xl font-bold gradient-text">{val}</div>
                <div className="text-xs text-white/35 tracking-widest uppercase mt-1">{lbl}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Games grid ── */}
        <div className="px-8 py-8">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-orbitron text-xs tracking-widest text-white/30 uppercase">🎮 Training Modules</span>
            <div className="flex-1 h-px bg-white/7" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GAME_CARDS.map((card, i) => (
              <GameCard
                key={card.id}
                card={card}
                index={i}
                onPlay={card.status === 'live' ? goToGame : null}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
