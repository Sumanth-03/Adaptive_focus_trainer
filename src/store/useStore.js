import { create } from 'zustand'

// ── Helper ──────────────────────────────────────────────────
const ls = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback }
  catch { return fallback }
}
const lsSave = (obj) => {
  Object.entries(obj).forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v)))
}

// ── Store ───────────────────────────────────────────────────
export const useStore = create((set, get) => ({
  // ── Navigation
  screen: 'loading',   // 'loading' | 'onboarding' | 'dashboard' | 'robot' | 'game' | 'result'
  setScreen: (screen) => set({ screen }),

  // ── Player
  playerName:  ls('aft_name',    'Neural Pilot'),
  coins:       ls('aft_coins',   0),
  gamesPlayed: ls('aft_games',   0),
  bestScore:   ls('aft_best',    0),
  winStreak:   ls('aft_wstreak', 0),
  xp:          ls('aft_xp',      340),
  onboardDone: ls('aft_onboard', false),

  setPlayerName: (name) => { set({ playerName: name }); lsSave({ aft_name: name }) },

  // ── After game finishes
  applyGameResult: (won, score, coinsEarned) => {
    const s = get()
    const gamesPlayed = s.gamesPlayed + 1
    const bestScore   = Math.max(s.bestScore, score)
    const winStreak   = won ? s.winStreak + 1 : 0
    const coins       = s.coins + coinsEarned
    const xp          = s.xp + (won ? 120 : 30)
    set({ gamesPlayed, bestScore, winStreak, coins, xp })
    lsSave({ aft_games: gamesPlayed, aft_best: bestScore, aft_wstreak: winStreak, aft_coins: coins, aft_xp: xp })
  },

  completeOnboard: () => { set({ onboardDone: true }); lsSave({ aft_onboard: true }) },
}))
