// ============================================================
// GAME CONFIGURATION — Edit these values to tweak gameplay
// ============================================================
export const CONFIG = {
  GAME_DURATION:          60,     // seconds
  INITIAL_SPAWN_INTERVAL: 1400,   // ms between shape spawns
  SPEED_INCREASE_EVERY:   15,     // seconds before speed bump
  SPEED_MULTIPLIER:       0.78,   // interval multiplied each speed level
  MAX_SHAPES_ON_SCREEN:   12,
  SHAPE_LIFETIME:         3500,   // ms before shape auto-despawns
  LIVES:                  3,
  COINS_WIN:              80,     // coins awarded on win
  COINS_LOSE:             12,     // coins awarded on loss
  RULE_CHANGE_INTERVAL:   14,     // seconds between rule mutations
  DISTRACTOR_CHANCE:      0.18,   // 0–1 probability of distractor shape
  TRAP_CHANCE:            0.10,   // 0–1 probability of color trap
  STREAK_BONUS_EVERY:     3,      // correct hits to earn bonus points
  STREAK_BONUS_POINTS:    5,      // extra points per streak tier
  BASE_POINTS:            10,     // base points per correct click
}

// ── Colors available in the game ──
export const COLORS = {
  RED:    '#ff2d78',
  BLUE:   '#00b4ff',
  GREEN:  '#39ff14',
  YELLOW: '#ffd700',
  PURPLE: '#b441ff',
  CYAN:   '#00f5ff',
  ORANGE: '#ff8c00',
}
export const COLOR_NAMES = Object.keys(COLORS)

// ── Shapes available ──
export const SHAPES   = ['CIRCLE', 'SQUARE', 'TRIANGLE', 'DIAMOND']

// ── Sizes available ──
export const SIZES    = ['SMALL', 'MEDIUM', 'LARGE']
export const SIZE_PX  = { SMALL: 36, MEDIUM: 52, LARGE: 70 }

// ── Rule types ──
export const RULE_TYPES = [
  {
    key: 'color',
    label: (c) => `Click ${c.color} shapes`,
    match: (s, c) => s.color === c.color,
  },
  {
    key: 'shape',
    label: (c) => `Click ${c.shape}S`,
    match: (s, c) => s.shape === c.shape,
  },
  {
    key: 'size',
    label: (c) => `Click ${c.size} shapes`,
    match: (s, c) => s.size === c.size,
  },
  {
    key: 'color+shape',
    label: (c) => `Click ${c.color} ${c.shape}S`,
    match: (s, c) => s.color === c.color && s.shape === c.shape,
  },
  {
    key: 'color+size',
    label: (c) => `Click ${c.color} ${c.size}`,
    match: (s, c) => s.color === c.color && s.size === c.size,
  },
  {
    key: 'border',
    label: ()  => `Click shapes WITHOUT border`,
    match: (s) => !s.hasBorder,
  },
]

// ── Game card metadata (dashboard) ──
export const GAME_CARDS = [
  {
    id:      'focus-trainer',
    title:   'Focus Trainer',
    desc:    'Click correct shapes as rules silently mutate. Tests adaptation speed and impulse control.',
    status:  'live',   // 'live' | 'soon' | 'locked'
    coins:   '12–80',
    diff:    4,
    colorA:  '#00f5ff',
    colorB:  '#b441ff',
    image:   '/images/focus-trainer-card.png',
  },
  {
    id:      'memory-matrix',
    title:   'Memory Matrix',
    desc:    'Memorize grid patterns and recreate them under time pressure.',
    status:  'soon',
    coins:   '20–100',
    diff:    3,
    colorA:  '#ff2d78',
    colorB:  '#ffd700',
    image:   '/images/memory-matrix-card.png',
  },
  {
    id:      'reaction-chain',
    title:   'Reaction Chain',
    desc:    'Follow rapid prompt sequences without breaking the chain.',
    status:  'soon',
    coins:   '15–60',
    diff:    2,
    colorA:  '#39ff14',
    colorB:  '#00f5ff',
    image:   '/images/reaction-chain-card.png',
  },
  {
    id:      'bias-detector',
    title:   'Bias Detector',
    desc:    'Detect statistical anomalies in shape frequency. Advanced module.',
    status:  'locked',
    coins:   '50–200',
    diff:    5,
    colorA:  '#b441ff',
    colorB:  '#ff2d78',
    image:   '/images/bias-detector-card.png',
  },
  {
    id:      'flow-state',
    title:   'Flow State',
    desc:    'Endless mode with ambient visuals. Survive as long as possible.',
    status:  'soon',
    coins:   '5–∞',
    diff:    3,
    colorA:  '#ffd700',
    colorB:  '#39ff14',
    image:   '/images/flow-state-card.png',
  },
  {
    id:      'dual-task',
    title:   'Dual Task Engine',
    desc:    'Handle two simultaneous rule sets. Split-screen control.',
    status:  'locked',
    coins:   '100–500',
    diff:    5,
    colorA:  '#ff2d78',
    colorB:  '#00f5ff',
    image:   '/images/dual-task-card.png',
  },
]

// ── Onboarding steps ──
export const ONBOARD_STEPS = [
  {
    icon:  '🧠',
    title: 'Welcome to the Arena',
    desc:  'Train your brain with adaptive challenges that evolve as you play. Each session sharpens different cognitive skills.',
  },
  {
    icon:  '🎮',
    title: 'Multiple Training Modules',
    desc:  'Choose from a growing library of brain-training games — each targeting focus, memory, pattern recognition, and more.',
  },
  {
    icon:  '🔄',
    title: 'Rules Mutate Mid-Game',
    desc:  'Rules change silently and unexpectedly mid-session. Adapt fast to score higher. This is what makes the training truly effective.',
  },
  {
    icon:  '📊',
    title: 'Neural Performance Report',
    desc:  'After each session, get a detailed breakdown of Adaptation Speed, Pattern Focus, and Impulse Control — powered by real-time data.',
  },
  {
    icon:  '⬡',
    title: 'Earn Coins, Level Up',
    desc:  'Score well to earn coins. Use them to unlock advanced modules and customization. Your rank grows with every session.',
  },
]

// ── Robot tutorial steps ──
export const ROBOT_STEPS = [
  {
    text: "Hello, Trainee! I'm AXIOM, your neural training AI. Prepare yourself for an intense cognitive session. The arena is ready.",
    tags: [],
  },
  {
    text: "Shapes will spawn across the arena. Your job is to CLICK only the shapes that match the current rule displayed above.",
    tags: [
      { text: 'Click Correct Shapes', color: '#00f5ff' },
      { text: 'Ignore Others',        color: 'rgba(255,255,255,0.3)' },
    ],
  },
  {
    text: "Rules MUTATE silently mid-session. What was correct before may no longer be. Stay sharp — adapt or perish!",
    tags: [
      { text: 'Rule Mutations', color: '#b441ff' },
      { text: 'Adapt Fast',     color: '#ff2d78' },
      { text: 'Stay Alert',     color: '#ffd700' },
    ],
  },
  {
    text: "Wrong clicks cost you a life. Lose all 3 lives and the session ends. Consecutive correct hits build your Streak multiplier.",
    tags: [
      { text: '3 Lives',      color: '#ff2d78' },
      { text: 'Streak Bonus', color: '#ffd700' },
    ],
  },
  {
    text: "I'll analyze your Adaptation Speed, Pattern Focus, and Impulse Control in real-time. Your brain's performance profile awaits.",
    tags: [
      { text: 'Neural Analysis',    color: '#00f5ff' },
      { text: 'Performance Report', color: '#39ff14' },
    ],
  },
  {
    text: "Speed increases every 15 seconds. Distractors will try to trick you. Trust the rule. Ready, Trainee?",
    tags: [
      { text: 'Speed Escalates',  color: '#ff2d78' },
      { text: '⚡ Distractor Mode', color: '#b441ff' },
    ],
  },
]
