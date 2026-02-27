import { motion } from 'framer-motion'
import React from 'react'

const STATUS_CONFIG = {
  live:   { label: '● LIVE',   cls: 'text-neon-green border-neon-green/40 bg-neon-green/10', pulse: true },
  soon:   { label: '◌ SOON',   cls: 'text-neon-gold  border-neon-gold/40  bg-neon-gold/10',  pulse: false },
  locked: { label: '🔒 LOCKED', cls: 'text-white/30   border-white/10      bg-white/5',       pulse: false },
}

export default function GameCard({ card, index, onPlay }) {
  const cfg    = STATUS_CONFIG[card.status]
  const locked = card.status === 'locked'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: [0.175, 0.885, 0.32, 1.275] }}
      whileHover={!locked ? { y: -6, scale: 1.01 } : {}}
      onClick={!locked && onPlay ? onPlay : undefined}
      className={`rounded-2xl overflow-hidden border border-white/7 relative
        ${locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
      style={{
        background: 'linear-gradient(135deg,var(--dark-card),var(--dark-surface))',
        transition: 'box-shadow 0.3s',
        ...(locked ? {} : {
          '--hover-shadow': `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${card.colorA}14`,
        }),
      }}
    >
      {/* Card image area */}
      <div className="relative h-36 overflow-hidden">
        <img
          src={card.image}
          alt={card.title}
          className="w-full h-full object-cover"
          style={{ filter: locked ? 'grayscale(0.7)' : 'none' }}
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg,${card.colorA}22,${card.colorB}22)`,
          }}
        />

        {/* Status badge */}
        <div
          className={`absolute top-3 right-3 font-orbitron text-[0.6rem] font-bold tracking-widest
            px-2.5 py-1 rounded-full border uppercase ${cfg.cls}
            ${cfg.pulse ? 'animate-pulse-glow' : ''}
          `}
        >
          {cfg.label}
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="font-orbitron text-sm font-bold tracking-wide mb-2">{card.title}</h3>
        <p className="text-sm text-white/45 leading-relaxed mb-4">{card.desc}</p>

        <div className="flex items-center justify-between">
          {/* Coins */}
          <span className="flex items-center gap-1.5 text-sm font-semibold text-neon-gold">
            ⬡ {card.coins}
          </span>

          {/* Difficulty dots */}
          <div className="flex gap-1.5">
            {Array.from({ length: 5 }, (_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full"
                style={{
                  background: i < card.diff ? card.colorA : 'rgba(255,255,255,0.1)',
                  boxShadow: i < card.diff ? `0 0 6px ${card.colorA}` : 'none',
                }}
              />
            ))}
          </div>
        </div>

        {/* Play button for live */}
        {card.status === 'live' && onPlay && (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={(e) => { e.stopPropagation(); onPlay() }}
            className="w-full mt-4 font-orbitron text-xs tracking-widest py-2.5 rounded-xl font-bold text-black uppercase"
            style={{
              background: `linear-gradient(135deg,${card.colorA},${card.colorB})`,
              boxShadow: `0 4px 20px ${card.colorA}40`,
            }}
          >
            Play Now →
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}
