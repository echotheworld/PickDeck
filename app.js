/* PickDeck — Category Selector & Randomizer */

const STORAGE_KEY = 'pickdeck_state_v2';

const VIBRANT_PALETTE = [
  '#EF4444', '#F97316', '#F59E0B', '#10B981', '#06B6D4',
  '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#14B8A6',
  '#84CC16', '#E11D48', '#0EA5E9', '#A855F7'
];

const NAMED_COLORS = {
  red: '#EF4444', crimson: '#DC2626', scarlet: '#E11D48', ruby: '#BE123C', cherry: '#E11D48', maroon: '#881337', burgundy: '#800020',
  orange: '#F97316', sunset: '#FB923C', tangerine: '#EA580C', coral: '#FF6B6B', peach: '#FDBA74', amber: '#F59E0B', rust: '#C2410C',
  yellow: '#EAB308', sunshine: '#FACC15', gold: '#D97706', golden: '#EAB308', lemon: '#FDE047', mustard: '#CA8A04', cream: '#FEF08A',
  green: '#22C55E', emerald: '#10B981', lime: '#84CC16', mint: '#34D399', sage: '#84A98C', olive: '#65A30D', forest: '#15803D', jade: '#059669',
  teal: '#14B8A6', turquoise: '#06B6D4', cyan: '#06B6D4', aqua: '#22D3EE', sky: '#38BDF8',
  blue: '#3B82F6', ocean: '#0284C7', royal: '#2563EB', cobalt: '#1D4ED8', navy: '#1E3A8A', midnight: '#1E293B', denim: '#3B82F6', baby: '#60A5FA',
  indigo: '#6366F1', periwinkle: '#818CF8',
  purple: '#8B5CF6', violet: '#7C3AED', lavender: '#A78BFA', lilac: '#C084FC', plum: '#9333EA', grape: '#7E22CE', amethyst: '#9333EA',
  pink: '#EC4899', magenta: '#D946EF', fuchsia: '#E879F9', rose: '#F43F5E', blush: '#F472B6', cotton: '#F472B6', hotpink: '#EC4899', salmon: '#FB7185',
  brown: '#92400E', chocolate: '#78350F', coffee: '#6F4E37', caramel: '#B45309', beige: '#D6C7B2', tan: '#D2B48C',
  black: '#18181B', charcoal: '#3F3F46', gray: '#71717A', grey: '#71717A', silver: '#94A3B8', slate: '#64748B', white: '#E4E4E7', ivory: '#F5F5F4'
};

function makeId() {
  return Math.random().toString(36).slice(2, 10);
}

function detectColorFromText(text, fallbackIndex = 0) {
  const clean = text.toLowerCase().trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(clean)) return clean;

  // Check exact match first, then individual words (prioritizing the last word, e.g., "Ocean Blue" -> blue)
  if (NAMED_COLORS[clean]) return NAMED_COLORS[clean];
  const words = clean.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  for (let i = words.length - 1; i >= 0; i--) {
    if (NAMED_COLORS[words[i]]) return NAMED_COLORS[words[i]];
  }
  return VIBRANT_PALETTE[fallbackIndex % VIBRANT_PALETTE.length];
}

function getDefaultCategories() {
  return [
    {
      id: makeId(),
      title: 'Birth Month',
      choices: [
        { id: makeId(), label: 'January', color: '#3B82F6', eliminated: false },
        { id: makeId(), label: 'April', color: '#10B981', eliminated: false },
        { id: makeId(), label: 'July', color: '#F59E0B', eliminated: false },
        { id: makeId(), label: 'October', color: '#F97316', eliminated: false },
        { id: makeId(), label: 'December', color: '#E11D48', eliminated: false }
      ],
      pickedId: null
    },
    {
      id: makeId(),
      title: 'Favorite Sport',
      choices: [
        { id: makeId(), label: 'Volleyball', color: '#3B82F6', eliminated: false },
        { id: makeId(), label: 'Basketball', color: '#F97316', eliminated: false },
        { id: makeId(), label: 'Pickleball', color: '#10B981', eliminated: false }
      ],
      pickedId: null
    },
    {
      id: makeId(),
      title: 'Favorite Color',
      choices: [
        { id: makeId(), label: 'Violet', color: '#8B5CF6', eliminated: false },
        { id: makeId(), label: 'Orange', color: '#F97316', eliminated: false },
        { id: makeId(), label: 'Yellow', color: '#FACC15', eliminated: false },
        { id: makeId(), label: 'Blue', color: '#3B82F6', eliminated: false },
        { id: makeId(), label: 'Green', color: '#22C55E', eliminated: false }
      ],
      pickedId: null
    },
    {
      id: makeId(),
      title: 'Favorite Pet',
      choices: [
        { id: makeId(), label: 'Dog', color: '#D97706', eliminated: false },
        { id: makeId(), label: 'Cat', color: '#8B5CF6', eliminated: false },
        { id: makeId(), label: 'Bird', color: '#06B6D4', eliminated: false }
      ],
      pickedId: null
    },
    {
      id: makeId(),
      title: 'Favorite Drink',
      choices: [
        { id: makeId(), label: 'Coffee', color: '#78350F', eliminated: false },
        { id: makeId(), label: 'Milk Tea', color: '#D97706', eliminated: false },
        { id: makeId(), label: 'Softdrinks', color: '#EF4444', eliminated: false }
      ],
      pickedId: null
    },
    {
      id: makeId(),
      title: 'Address',
      choices: [
        { id: makeId(), label: 'Imus', color: '#3B82F6', eliminated: false },
        { id: makeId(), label: 'Bacoor', color: '#10B981', eliminated: false },
        { id: makeId(), label: 'Dasma', color: '#8B5CF6', eliminated: false }
      ],
      pickedId: null
    },
    {
      id: makeId(),
      title: 'Favorite Fast Food',
      choices: [
        { id: makeId(), label: 'Jollibee', color: '#EF4444', eliminated: false },
        { id: makeId(), label: 'McDo', color: '#FACC15', eliminated: false },
        { id: makeId(), label: 'Mang Inasal', color: '#16A34A', eliminated: false },
        { id: makeId(), label: 'KFC', color: '#DC2626', eliminated: false },
        { id: makeId(), label: 'Chowking', color: '#F97316', eliminated: false }
      ],
      pickedId: null
    },
    {
      id: makeId(),
      title: 'Favorite Filipino Dish',
      choices: [
        { id: makeId(), label: 'Adobo', color: '#92400E', eliminated: false },
        { id: makeId(), label: 'Sinigang', color: '#F97316', eliminated: false },
        { id: makeId(), label: 'Tinola', color: '#10B981', eliminated: false }
      ],
      pickedId: null
    },
    {
      id: makeId(),
      title: 'Favorite Online Game',
      choices: [
        { id: makeId(), label: 'Mobile Legends', color: '#3B82F6', eliminated: false },
        { id: makeId(), label: 'Candy Crush', color: '#EC4899', eliminated: false },
        { id: makeId(), label: 'Roblox', color: '#E11D48', eliminated: false },
        { id: makeId(), label: 'Minecraft', color: '#22C55E', eliminated: false },
        { id: makeId(), label: 'Call of Duty', color: '#475569', eliminated: false }
      ],
      pickedId: null
    },
    {
      id: makeId(),
      title: 'Favorite Ice Cream Flavor',
      choices: [
        { id: makeId(), label: 'Chocolate', color: '#78350F', eliminated: false },
        { id: makeId(), label: 'Vanilla', color: '#FDE68A', eliminated: false },
        { id: makeId(), label: 'Strawberry', color: '#F43F5E', eliminated: false },
        { id: makeId(), label: 'Cheese', color: '#F59E0B', eliminated: false }
      ],
      pickedId: null
    }
  ];
}

async function fetchStaticDeckCategories() {
  try {
    const res = await fetch('/decks.json', { cache: 'no-cache' });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !Array.isArray(data.categories) || data.categories.length === 0) return null;
    return data.categories.map((cat) => ({
      id: makeId(),
      title: String(cat.title || 'Untitled Category').slice(0, 80),
      choices: (Array.isArray(cat.choices) ? cat.choices : []).map((ch, idx) => {
        const label = typeof ch === 'string' ? ch : String(ch.label || '');
        const color = (typeof ch === 'object' && ch.color) || detectColorFromText(label, idx);
        return {
          id: makeId(),
          label: label.slice(0, 60),
          color,
          eliminated: false
        };
      }),
      pickedId: null
    }));
  } catch {
    return null;
  }
}

/* ---------- Web Audio Sound Synth ---------- */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTick(pitchMultiplier = 1) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520 * pitchMultiplier, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playWin() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + idx * 0.075;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.36);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }

  playCountdownBeep(isLastSecond = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isLastSecond ? 880 : 660, now);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  playTimeUp() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [440, 349.23, 293.66].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      const start = now + idx * 0.14;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.08, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.24);
    });
  }
}

/* ---------- Confetti Burst ---------- */
class ConfettiEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.rafId = null;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  burst(primaryColor = '#6366F1') {
    const cx = window.innerWidth / 2;
    const cy = Math.min(window.innerHeight * 0.42, 340);
    const colors = [primaryColor, '#F43F5E', '#FACC15', '#10B981', '#3B82F6', '#A855F7'];

    for (let i = 0; i < 64; i++) {
      const angle = (Math.PI * 2 * i) / 64 + (Math.random() - 0.5) * 0.35;
      const speed = 4 + Math.random() * 8.5;
      this.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 5 + Math.random() * 5,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1
      });
    }
    if (!this.rafId) this.loop();
  }

  loop() {
    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    this.particles = this.particles.filter((p) => p.life > 0.02);

    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.vx *= 0.985;
      p.rot += p.vrot;
      p.life -= 0.014;

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, p.life);
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.rot);
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      this.rafId = requestAnimationFrame(() => this.loop());
    } else {
      this.rafId = null;
      this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }
}

/* ---------- Contrast Helper for Wheel Labels ---------- */
function getContrastText(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0');
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.65 ? '#18181B' : '#FFFFFF';
}

/* ---------- App State ---------- */
const state = {
  categories: getDefaultCategories(),
  currentIndex: 0,
  mode: 'reel', // 'reel' | 'wheel'
  eliminateOnPick: false,
  soundEnabled: true,
  theme: 'light',
  isSpinning: false,
  activeHighlightId: null,
  wheelAngle: 0,
  spinDuration: 3, // seconds (1 to 3600 = 60 minutes)
  spinSettingsOpen: false,
  hideRevealForCatId: null,
  timerDuration: 15, // seconds; 0 = Off
  timerRemaining: 15,
  timerRunning: false,
  timerFinished: false,
  timerAutoStart: true,
  isFullscreen: false
};

const sound = new SoundEngine();
const confetti = new ConfettiEngine(document.getElementById('confetti-canvas'));

/* ---------- DOM References ---------- */
const el = {
  categoryRail: document.getElementById('category-rail'),
  btnAddCategory: document.getElementById('btn-add-category'),
  btnDeleteCategory: document.getElementById('btn-delete-category'),
  stepBadge: document.getElementById('category-step-badge'),
  titleInput: document.getElementById('category-title-input'),
  btnSpinSettings: document.getElementById('btn-spin-settings'),
  spinDurationLabel: document.getElementById('spin-duration-label'),
  spinSettingsBar: document.getElementById('spin-settings-bar'),
  spinPresets: document.querySelectorAll('.spin-preset'),
  spinCustomMin: document.getElementById('spin-custom-min'),
  spinCustomSec: document.getElementById('spin-custom-sec'),
  spinProgressWrap: document.getElementById('spin-progress-wrap'),
  spinCountdownText: document.getElementById('spin-countdown-text'),
  spinProgressFill: document.getElementById('spin-progress-fill'),
  btnStopSpin: document.getElementById('btn-stop-spin'),
  pickedReveal: document.getElementById('picked-reveal'),
  pickedRevealPrompt: document.getElementById('picked-reveal-prompt'),
  pickedRevealSwatch: document.getElementById('picked-reveal-swatch'),
  pickedRevealValue: document.getElementById('picked-reveal-value'),
  btnRevealRepick: document.getElementById('btn-reveal-repick'),
  btnRevealShowPicker: document.getElementById('btn-reveal-show-picker'),
  modeReel: document.getElementById('mode-reel'),
  modeWheel: document.getElementById('mode-wheel'),
  reelView: document.getElementById('reel-view'),
  reelPrev: document.getElementById('reel-prev'),
  reelNext: document.getElementById('reel-next'),
  reelSwatch: document.getElementById('reel-swatch'),
  reelText: document.getElementById('reel-text'),
  reelStatus: document.getElementById('reel-status'),
  wheelView: document.getElementById('wheel-view'),
  wheelCanvas: document.getElementById('wheel-canvas'),
  wheelPointer: document.getElementById('wheel-pointer'),
  wheelCenterBtn: document.getElementById('wheel-center-btn'),
  wheelResultSwatch: document.getElementById('wheel-result-swatch'),
  wheelResultText: document.getElementById('wheel-result-text'),
  btnPrev: document.getElementById('btn-prev'),
  btnPick: document.getElementById('btn-pick'),
  btnPickLabel: document.getElementById('btn-pick-label'),
  btnNext: document.getElementById('btn-next'),
  btnNextLabel: document.getElementById('btn-next-label'),
  choicesCount: document.getElementById('choices-count'),
  choicesList: document.getElementById('choices-list'),
  choicesEmpty: document.getElementById('choices-empty'),
  addChoiceForm: document.getElementById('add-choice-form'),
  newChoiceInput: document.getElementById('new-choice-input'),
  newChoiceColor: document.getElementById('new-choice-color'),
  newChoiceColorPreview: document.getElementById('new-choice-color-preview'),
  toggleEliminate: document.getElementById('toggle-eliminate'),
  btnRestoreEliminated: document.getElementById('btn-restore-eliminated'),
  btnResetDefaults: document.getElementById('btn-reset-defaults'),
  btnShuffleChoices: document.getElementById('btn-shuffle-choices'),
  btnBulkAdd: document.getElementById('btn-bulk-add'),
  btnResults: document.getElementById('btn-results'),
  pickedCountBadge: document.getElementById('picked-count-badge'),
  btnShare: document.getElementById('btn-share'),
  btnSound: document.getElementById('btn-sound'),
  iconSoundOn: document.getElementById('icon-sound-on'),
  iconSoundOff: document.getElementById('icon-sound-off'),
  btnTheme: document.getElementById('btn-theme'),
  iconMoon: document.getElementById('icon-moon'),
  iconSun: document.getElementById('icon-sun'),
  btnFullscreen: document.getElementById('btn-fullscreen'),
  btnFullscreenLabel: document.getElementById('btn-fullscreen-label'),
  iconFsEnter: document.getElementById('icon-fs-enter'),
  iconFsExit: document.getElementById('icon-fs-exit'),
  btnStageFullscreen: document.getElementById('btn-stage-fullscreen'),
  timerPanel: document.getElementById('timer-panel'),
  timerDisplay: document.getElementById('timer-display'),
  timerStatusBadge: document.getElementById('timer-status-badge'),
  timerProgressBar: document.getElementById('timer-progress-bar'),
  timerCustomInput: document.getElementById('timer-custom-input'),
  btnTimerToggle: document.getElementById('btn-timer-toggle'),
  btnTimerToggleLabel: document.getElementById('btn-timer-toggle-label'),
  iconTimerPlay: document.getElementById('icon-timer-play'),
  iconTimerPause: document.getElementById('icon-timer-pause'),
  btnTimerReset: document.getElementById('btn-timer-reset'),
  toggleTimerAuto: document.getElementById('toggle-timer-auto'),
  timerPresets: document.querySelectorAll('.timer-preset'),
  modalResults: document.getElementById('modal-results'),
  resultsList: document.getElementById('results-list'),
  btnPickAllRemaining: document.getElementById('btn-pick-all-remaining'),
  btnClearPicks: document.getElementById('btn-clear-picks'),
  btnCopyResults: document.getElementById('btn-copy-results'),
  modalBulk: document.getElementById('modal-bulk'),
  bulkTextarea: document.getElementById('bulk-textarea'),
  btnSaveBulk: document.getElementById('btn-save-bulk'),
  modalNewCat: document.getElementById('modal-new-cat'),
  newCategoryForm: document.getElementById('new-category-form'),
  newCatTitle: document.getElementById('new-cat-title'),
  newCatChoices: document.getElementById('new-cat-choices'),
  toast: document.getElementById('toast')
};

/* ---------- State Helpers ---------- */
function getCurrentCategory() {
  if (state.currentIndex < 0) state.currentIndex = 0;
  if (state.currentIndex >= state.categories.length) {
    state.currentIndex = state.categories.length - 1;
  }
  return state.categories[state.currentIndex];
}

function getAvailableChoices(cat = getCurrentCategory()) {
  return cat.choices.filter((c) => !c.eliminated);
}

function saveState() {
  try {
    const payload = {
      categories: state.categories,
      currentIndex: state.currentIndex,
      mode: state.mode,
      eliminateOnPick: state.eliminateOnPick,
      soundEnabled: state.soundEnabled,
      theme: state.theme,
      spinDuration: state.spinDuration,
      timerDuration: state.timerDuration,
      timerAutoStart: state.timerAutoStart
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

function loadState() {
  // 1. Check URL hash for a shared deck first
  if (window.location.hash.startsWith('#deck=')) {
    try {
      const encoded = window.location.hash.slice('#deck='.length);
      const json = decodeURIComponent(escape(atob(encoded)));
      const shared = JSON.parse(json);
      if (Array.isArray(shared) && shared.length > 0) {
        state.categories = shared.map((cat) => ({
          id: makeId(),
          title: String(cat.t || 'Untitled Category').slice(0, 80),
          choices: (Array.isArray(cat.c) ? cat.c : []).map((item, idx) => ({
            id: makeId(),
            label: String(item.l || item).slice(0, 80),
            color: item.k || detectColorFromText(String(item.l || item), idx),
            eliminated: false
          })),
          pickedId: null
        }));
        state.currentIndex = 0;
        history.replaceState(null, '', window.location.pathname + window.location.search);
        showToast('Loaded shared category deck!');
        return;
      }
    } catch {
      // Fall back to localStorage
    }
  }

  // 2. Load from localStorage
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (Array.isArray(saved.categories) && saved.categories.length > 0) {
      state.categories = saved.categories;
    }
    if (typeof saved.currentIndex === 'number') {
      state.currentIndex = Math.min(Math.max(0, saved.currentIndex), state.categories.length - 1);
    }
    if (saved.mode === 'reel' || saved.mode === 'wheel') state.mode = saved.mode;
    if (typeof saved.eliminateOnPick === 'boolean') state.eliminateOnPick = saved.eliminateOnPick;
    if (typeof saved.soundEnabled === 'boolean') state.soundEnabled = saved.soundEnabled;
    if (saved.theme === 'dark' || saved.theme === 'light') state.theme = saved.theme;
    if (typeof saved.spinDuration === 'number' && saved.spinDuration >= 1 && saved.spinDuration <= 3600) {
      state.spinDuration = saved.spinDuration;
    }
    if (typeof saved.timerDuration === 'number' && saved.timerDuration >= 0 && saved.timerDuration <= 3600) {
      state.timerDuration = saved.timerDuration;
      state.timerRemaining = saved.timerDuration;
    }
    if (typeof saved.timerAutoStart === 'boolean') {
      state.timerAutoStart = saved.timerAutoStart;
    }
  } catch {
    // Ignore corrupt localStorage
  }
}

/* ---------- Toast ---------- */
let toastTimer = null;
function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.classList.add('hidden');
  }, 2400);
}

/* ---------- Theme & Sound UI ---------- */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  el.iconMoon.classList.toggle('hidden', state.theme === 'dark');
  el.iconSun.classList.toggle('hidden', state.theme === 'light');
  drawWheel();
}

function applySoundUI() {
  sound.enabled = state.soundEnabled;
  el.btnSound.setAttribute('aria-pressed', String(state.soundEnabled));
  el.iconSoundOn.classList.toggle('hidden', !state.soundEnabled);
  el.iconSoundOff.classList.toggle('hidden', state.soundEnabled);
}

/* ---------- Countdown Timer Engine ---------- */
let timerInterval = null;
let timerLastTickTime = 0;
let timerLastWholeSec = -1;

function formatTimer(seconds) {
  if (state.timerDuration <= 0) return 'Off';
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function renderTimer() {
  const isOff = state.timerDuration <= 0;
  const pct = isOff ? 0 : Math.max(0, Math.min(100, (state.timerRemaining / state.timerDuration) * 100));
  const wholeRemaining = Math.ceil(state.timerRemaining);

  el.timerDisplay.textContent = formatTimer(state.timerRemaining);
  el.timerProgressBar.style.width = `${pct}%`;

  el.timerPanel.classList.toggle('is-off', isOff);
  el.timerPanel.classList.toggle('is-warning', !isOff && !state.timerFinished && state.timerRunning && wholeRemaining <= 5 && wholeRemaining > 3);
  el.timerPanel.classList.toggle('is-danger', !isOff && !state.timerFinished && state.timerRunning && wholeRemaining <= 3 && wholeRemaining > 0);
  el.timerPanel.classList.toggle('is-finished', !isOff && state.timerFinished);
  el.timerStatusBadge.classList.toggle('hidden', !state.timerFinished);

  el.btnTimerToggle.disabled = isOff;
  el.btnTimerReset.disabled = isOff;
  el.iconTimerPlay.classList.toggle('hidden', state.timerRunning);
  el.iconTimerPause.classList.toggle('hidden', !state.timerRunning);
  el.btnTimerToggleLabel.textContent = state.timerRunning
    ? 'Pause'
    : state.timerFinished ? 'Restart' : 'Start';

  el.toggleTimerAuto.checked = state.timerAutoStart;
  el.toggleTimerAuto.disabled = isOff;

  const presetValues = [0, 10, 15, 30, 60, 180];
  el.timerPresets.forEach((btn) => {
    const val = Number(btn.dataset.seconds);
    btn.classList.toggle('active', val === state.timerDuration);
  });
  if (document.activeElement !== el.timerCustomInput) {
    el.timerCustomInput.value = presetValues.includes(state.timerDuration) ? '' : String(state.timerDuration);
  }
}

/* ---------- Spin Duration Settings ---------- */
function formatSpinDurationShort(totalSeconds) {
  const s = Math.max(1, Math.round(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  if (mins === 0) return `${secs}s`;
  if (secs === 0) return `${mins}m`;
  return `${mins}m ${secs}s`;
}

function formatClockMMSS(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function renderSpinSettings() {
  el.spinDurationLabel.textContent = formatSpinDurationShort(state.spinDuration);
  el.spinSettingsBar.classList.toggle('hidden', !state.spinSettingsOpen);
  el.btnSpinSettings.classList.toggle('open', state.spinSettingsOpen);
  el.btnSpinSettings.setAttribute('aria-expanded', String(state.spinSettingsOpen));

  el.spinPresets.forEach((btn) => {
    const val = Number(btn.dataset.spinSeconds);
    btn.classList.toggle('active', val === state.spinDuration);
  });

  const mins = Math.floor(state.spinDuration / 60);
  const secs = state.spinDuration % 60;
  if (document.activeElement !== el.spinCustomMin) {
    el.spinCustomMin.value = String(mins);
  }
  if (document.activeElement !== el.spinCustomSec) {
    el.spinCustomSec.value = String(secs);
  }
}

function setSpinDuration(totalSeconds) {
  const safe = Math.max(1, Math.min(3600, Math.round(totalSeconds)));
  state.spinDuration = safe;
  saveState();
  renderSpinSettings();
}

function stopTimerInterval() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  state.timerRunning = false;
}

function resetTimer(autoRender = true) {
  stopTimerInterval();
  state.timerRemaining = state.timerDuration;
  state.timerFinished = false;
  timerLastWholeSec = Math.ceil(state.timerRemaining);
  el.timerProgressBar.style.transition = 'none';
  if (autoRender) renderTimer();
  requestAnimationFrame(() => {
    el.timerProgressBar.style.transition = '';
  });
}

function startTimer() {
  if (state.timerDuration <= 0) return;
  if (state.timerFinished || state.timerRemaining <= 0.05) {
    state.timerRemaining = state.timerDuration;
    state.timerFinished = false;
  }
  if (state.timerRunning) return;

  state.timerRunning = true;
  timerLastTickTime = performance.now();
  timerLastWholeSec = Math.ceil(state.timerRemaining);
  renderTimer();

  timerInterval = setInterval(() => {
    const now = performance.now();
    const deltaSec = (now - timerLastTickTime) / 1000;
    timerLastTickTime = now;
    state.timerRemaining = Math.max(0, state.timerRemaining - deltaSec);

    const wholeSec = Math.ceil(state.timerRemaining);
    if (wholeSec !== timerLastWholeSec && wholeSec > 0 && wholeSec <= 3) {
      sound.playCountdownBeep(wholeSec === 1);
    }
    timerLastWholeSec = wholeSec;

    if (state.timerRemaining <= 0) {
      stopTimerInterval();
      state.timerRemaining = 0;
      state.timerFinished = true;
      sound.playTimeUp();
      renderTimer();
      showToast("Time's up!");
      return;
    }

    renderTimer();
  }, 100);
}

function toggleTimer() {
  if (state.timerDuration <= 0) {
    showToast('Select a timer duration first (e.g. 15s)');
    return;
  }
  if (state.timerRunning) {
    stopTimerInterval();
    renderTimer();
  } else {
    startTimer();
  }
}

function setTimerDuration(seconds) {
  const safe = Math.max(0, Math.min(3600, Math.round(seconds)));
  state.timerDuration = safe;
  resetTimer(false);
  saveState();
  renderTimer();
}

/* ---------- Full Screen Mode ---------- */
function syncFullscreenUI() {
  document.body.classList.toggle('is-fullscreen', state.isFullscreen);
  el.iconFsEnter.classList.toggle('hidden', state.isFullscreen);
  el.iconFsExit.classList.toggle('hidden', !state.isFullscreen);
  el.btnFullscreenLabel.textContent = state.isFullscreen ? 'Exit Full Screen' : 'Full Screen';

  const stageEnter = el.btnStageFullscreen.querySelector('.fs-enter-icon');
  const stageExit = el.btnStageFullscreen.querySelector('.fs-exit-icon');
  if (stageEnter && stageExit) {
    stageEnter.classList.toggle('hidden', state.isFullscreen);
    stageExit.classList.toggle('hidden', !state.isFullscreen);
  }
  drawWheel();
}

async function toggleFullscreen() {
  const next = !state.isFullscreen;
  if (next) {
    state.isFullscreen = true;
    syncFullscreenUI();
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Fallback CSS fullscreen stays active seamlessly
    }
  } else {
    state.isFullscreen = false;
    syncFullscreenUI();
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore exit errors
    }
  }
}

document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && state.isFullscreen) {
    state.isFullscreen = false;
    syncFullscreenUI();
  }
});

/* ---------- Wheel Renderer ---------- */
function drawWheel(angle = state.wheelAngle) {
  const canvas = el.wheelCanvas;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = state.isFullscreen ? 340 : 286;
  if (canvas.width !== size * dpr) {
    canvas.width = size * dpr;
    canvas.height = size * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, size, size);

  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 4;
  const cat = getCurrentCategory();
  const pool = getAvailableChoices(cat);

  if (pool.length === 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = state.theme === 'dark' ? '#27272A' : '#E4E4E7';
    ctx.fill();
    ctx.fillStyle = state.theme === 'dark' ? '#A1A1AA' : '#71717A';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Add choices to spin', cx, cy - 42);
    return;
  }

  const sliceAngle = (Math.PI * 2) / pool.length;

  pool.forEach((choice, idx) => {
    const start = angle + idx * sliceAngle - Math.PI / 2;
    const end = start + sliceAngle;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = choice.color;
    ctx.fill();

    ctx.lineWidth = 2;
    ctx.strokeStyle = state.theme === 'dark' ? '#16161B' : '#FFFFFF';
    ctx.stroke();

    // Slice Label
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + sliceAngle / 2);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = getContrastText(choice.color);
    const fontSize = pool.length > 10 ? 11 : 12.5;
    ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
    const maxChars = pool.length > 10 ? 11 : 15;
    const text = choice.label.length > maxChars
      ? choice.label.slice(0, maxChars - 1) + '…'
      : choice.label;
    ctx.fillText(text, radius - 14, 0);
    ctx.restore();
  });

  // Outer ring highlight
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = state.theme === 'dark' ? 'rgba(255,255,255,0.16)' : 'rgba(24,24,27,0.12)';
  ctx.stroke();
}

/* ---------- Render All ---------- */
function render() {
  const cat = getCurrentCategory();
  const pool = getAvailableChoices(cat);
  const pickedChoice = cat.choices.find((c) => c.id === cat.pickedId) || null;
  const totalPicked = state.categories.filter((c) => c.pickedId && c.choices.some((ch) => ch.id === c.pickedId)).length;

  // Topbar picked count
  el.pickedCountBadge.textContent = `${totalPicked}/${state.categories.length}`;

  // Category stepper rail
  el.categoryRail.innerHTML = '';
  state.categories.forEach((c, idx) => {
    const picked = c.choices.find((ch) => ch.id === c.pickedId);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-pill${idx === state.currentIndex ? ' active' : ''}`;
    btn.disabled = state.isSpinning;

    const num = document.createElement('span');
    num.className = 'cat-pill-num';
    num.textContent = String(idx + 1);
    btn.appendChild(num);

    const name = document.createElement('span');
    name.textContent = c.title.trim() || `Category ${idx + 1}`;
    btn.appendChild(name);

    if (picked) {
      const dot = document.createElement('span');
      dot.className = 'cat-pill-dot';
      dot.style.background = picked.color;
      dot.title = `Picked: ${picked.label}`;
      btn.appendChild(dot);

      const pickedTag = document.createElement('span');
      pickedTag.className = 'cat-pill-picked';
      pickedTag.textContent = picked.label;
      btn.appendChild(pickedTag);
    }

    btn.addEventListener('click', () => {
      if (state.isSpinning) return;
      state.currentIndex = idx;
      state.activeHighlightId = null;
      state.hideRevealForCatId = null;
      el.choicesList.scrollTop = 0;
      resetTimer();
      saveState();
      render();
    });
    el.categoryRail.appendChild(btn);
  });

  // Stage header
  el.stepBadge.textContent = `Category ${state.currentIndex + 1} of ${state.categories.length}`;
  if (document.activeElement !== el.titleInput) {
    el.titleInput.value = cat.title;
  }
  el.btnDeleteCategory.disabled = state.categories.length <= 1 || state.isSpinning;
  renderSpinSettings();

  // Mode toggle & Locked-In Pick Reveal
  const showLockedReveal = !state.isSpinning && Boolean(pickedChoice) && state.hideRevealForCatId !== cat.id;

  el.modeReel.classList.toggle('active', state.mode === 'reel');
  el.modeReel.setAttribute('aria-selected', String(state.mode === 'reel'));
  el.modeWheel.classList.toggle('active', state.mode === 'wheel');
  el.modeWheel.setAttribute('aria-selected', String(state.mode === 'wheel'));

  el.pickedReveal.classList.toggle('hidden', !showLockedReveal);
  el.reelView.classList.toggle('hidden', showLockedReveal || state.mode !== 'reel');
  el.wheelView.classList.toggle('hidden', showLockedReveal || state.mode !== 'wheel');
  el.spinProgressWrap.classList.toggle('hidden', !state.isSpinning);

  if (showLockedReveal && pickedChoice) {
    document.documentElement.style.setProperty('--pick-color', pickedChoice.color);
    el.pickedRevealPrompt.textContent = cat.title.trim() || `Category ${state.currentIndex + 1}`;
    el.pickedRevealSwatch.style.background = pickedChoice.color;
    el.pickedRevealValue.textContent = pickedChoice.label;
  }

  // Reel display (when idle)
  if (!state.isSpinning) {
    el.reelView.classList.remove('spinning');
    if (pickedChoice) {
      el.reelView.classList.add('winner');
      document.documentElement.style.setProperty('--pick-color', pickedChoice.color);
      el.reelSwatch.classList.remove('empty');
      el.reelSwatch.style.background = pickedChoice.color;
      el.reelText.textContent = pickedChoice.label;

      const idx = cat.choices.findIndex((c) => c.id === pickedChoice.id);
      const prevItem = cat.choices.length > 1 ? cat.choices[(idx - 1 + cat.choices.length) % cat.choices.length] : null;
      const nextItem = cat.choices.length > 1 ? cat.choices[(idx + 1) % cat.choices.length] : null;
      el.reelPrev.textContent = prevItem ? prevItem.label : '';
      el.reelNext.textContent = nextItem ? nextItem.label : '';

      el.reelStatus.innerHTML = 'Picked! Hit <strong>Pick Again</strong> to re-roll or <strong>Next</strong> to continue';
      el.wheelResultSwatch.classList.remove('empty');
      el.wheelResultSwatch.style.background = pickedChoice.color;
      el.wheelResultText.textContent = pickedChoice.label;
    } else {
      el.reelView.classList.remove('winner');
      document.documentElement.style.setProperty('--pick-color', '#6366F1');
      el.reelSwatch.classList.add('empty');
      el.reelText.textContent = pool.length > 0 ? 'Ready to pick!' : 'Add choices first';
      el.reelPrev.textContent = pool.length > 0 ? pool[pool.length - 1].label : '';
      el.reelNext.textContent = pool.length > 1 ? pool[0].label : '';
      el.reelStatus.innerHTML = pool.length > 0
        ? 'Press <strong>Pick Random</strong> or hit <kbd>Space</kbd>'
        : 'Add at least 1 choice on the right to start';
      el.wheelResultSwatch.classList.add('empty');
      el.wheelResultText.textContent = pool.length > 0 ? 'Tap SPIN or Pick Random' : 'Add choices to spin';
    }
  }

  drawWheel();

  // Stage Controls
  el.btnPrev.disabled = state.currentIndex === 0 || state.isSpinning;
  el.btnPick.disabled = (!state.isSpinning && pool.length === 0);
  el.wheelCenterBtn.disabled = pool.length === 0 || state.isSpinning;
  el.btnPick.classList.toggle('spinning', state.isSpinning);
  el.btnPickLabel.textContent = state.isSpinning
    ? 'Stop & Reveal'
    : pickedChoice ? 'Pick Again' : 'Pick Random';

  const isLast = state.currentIndex === state.categories.length - 1;
  el.btnNext.disabled = state.isSpinning;
  el.btnNextLabel.textContent = isLast ? 'Summary' : 'Next';
  el.btnNext.classList.toggle('btn-primary', Boolean(pickedChoice) && !state.isSpinning);
  el.btnNext.classList.toggle('btn-next', !pickedChoice || state.isSpinning);

  // Choices panel
  const eliminatedCount = cat.choices.filter((c) => c.eliminated).length;
  el.choicesCount.textContent = eliminatedCount > 0
    ? `${pool.length}/${cat.choices.length}`
    : String(cat.choices.length);

  el.toggleEliminate.checked = state.eliminateOnPick;
  el.btnRestoreEliminated.classList.toggle('hidden', eliminatedCount === 0);
  el.choicesEmpty.classList.toggle('hidden', cat.choices.length > 0);
  el.choicesList.classList.toggle('hidden', cat.choices.length === 0);

  el.choicesList.innerHTML = '';
  cat.choices.forEach((choice) => {
    const li = document.createElement('li');
    const isHighlighted = state.activeHighlightId === choice.id;
    const isWinner = !state.isSpinning && cat.pickedId === choice.id;
    li.className = [
      'choice-item',
      isHighlighted ? 'is-active' : '',
      isWinner ? 'is-winner' : '',
      choice.eliminated ? 'is-eliminated' : ''
    ].filter(Boolean).join(' ');
    li.dataset.choiceId = choice.id;

    const colorBtn = document.createElement('label');
    colorBtn.className = 'choice-color-btn';
    colorBtn.style.background = choice.color;
    colorBtn.title = 'Change choice color';

    const colorInput = document.createElement('input');
    colorInput.type = 'color';
    colorInput.value = choice.color;
    colorInput.setAttribute('aria-label', `Change color for ${choice.label}`);
    colorInput.addEventListener('input', (e) => {
      choice.color = e.target.value;
      colorBtn.style.background = choice.color;
      if (cat.pickedId === choice.id) {
        document.documentElement.style.setProperty('--pick-color', choice.color);
        el.reelSwatch.style.background = choice.color;
        el.wheelResultSwatch.style.background = choice.color;
      }
      drawWheel();
    });
    colorInput.addEventListener('change', () => {
      saveState();
      render();
    });
    colorBtn.appendChild(colorInput);
    li.appendChild(colorBtn);

    const labelSpan = document.createElement('span');
    labelSpan.className = 'choice-label';
    labelSpan.textContent = choice.label;
    labelSpan.title = choice.label;
    li.appendChild(labelSpan);

    if (isWinner) {
      const badge = document.createElement('span');
      badge.className = 'choice-winner-tag';
      badge.textContent = 'Picked';
      li.appendChild(badge);
    }

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'choice-remove';
    delBtn.title = `Remove ${choice.label}`;
    delBtn.setAttribute('aria-label', `Remove ${choice.label}`);
    delBtn.disabled = state.isSpinning;
    delBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    delBtn.addEventListener('click', () => {
      if (state.isSpinning) return;
      cat.choices = cat.choices.filter((c) => c.id !== choice.id);
      if (cat.pickedId === choice.id) cat.pickedId = null;
      saveState();
      render();
    });
    li.appendChild(delBtn);

    el.choicesList.appendChild(li);
  });

  // Auto-scroll active category pill into view
  const activePill = el.categoryRail.querySelector('.cat-pill.active');
  if (activePill) {
    activePill.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
  }
}

/* ---------- Highlight Choice in List During Spin ---------- */
function highlightChoiceInList(choiceId) {
  state.activeHighlightId = choiceId;
  el.choicesList.querySelectorAll('.choice-item').forEach((node) => {
    node.classList.toggle('is-active', node.dataset.choiceId === choiceId);
  });
}

/* ---------- Picking / Randomizer Engine ---------- */
let activeSpinCancel = null;

function stopActiveSpinImmediately() {
  if (activeSpinCancel) {
    const cancel = activeSpinCancel;
    activeSpinCancel = null;
    cancel();
  }
}

function updateSpinProgressUI(remainingSec, totalSec) {
  const pct = totalSec > 0 ? Math.max(0, Math.min(100, (remainingSec / totalSec) * 100)) : 0;
  el.spinCountdownText.textContent = `Spinning… ${formatClockMMSS(remainingSec)}`;
  el.spinProgressFill.style.width = `${pct}%`;
}

function triggerPick() {
  if (state.isSpinning) {
    stopActiveSpinImmediately();
    return;
  }
  const cat = getCurrentCategory();
  const pool = getAvailableChoices(cat);

  if (pool.length === 0) {
    showToast('Add choices (or restore eliminated ones) first!');
    return;
  }

  // Pick truly random winner
  const winnerIdx = Math.floor(Math.random() * pool.length);
  const winner = pool[winnerIdx];
  state.hideRevealForCatId = null;
  resetTimer();

  if (pool.length === 1) {
    finalizePick(cat, winner);
    return;
  }

  state.isSpinning = true;
  el.pickedReveal.classList.add('hidden');
  el.reelView.classList.toggle('hidden', state.mode !== 'reel');
  el.wheelView.classList.toggle('hidden', state.mode !== 'wheel');
  el.spinProgressWrap.classList.remove('hidden');

  el.btnPick.disabled = false;
  el.wheelCenterBtn.disabled = true;
  el.btnPrev.disabled = true;
  el.btnNext.disabled = true;
  el.btnPick.classList.add('spinning');
  el.btnPickLabel.textContent = 'Stop & Reveal';
  updateSpinProgressUI(state.spinDuration, state.spinDuration);

  if (state.mode === 'wheel') {
    runWheelSpin(cat, pool, winnerIdx);
  } else {
    runReelSpin(cat, pool, winnerIdx);
  }
}

function runReelSpin(cat, pool, winnerIdx) {
  el.reelView.classList.remove('winner');
  el.reelView.classList.add('spinning');
  el.reelSwatch.classList.remove('empty');
  el.reelStatus.textContent = 'Randomizing...';

  const durationMs = Math.max(1000, state.spinDuration * 1000);
  const startTime = performance.now();
  const slowPhaseMs = Math.min(2600, durationMs * 0.45);
  let cursor = Math.floor(Math.random() * pool.length);
  let tickTimer = null;
  let progressRaf = null;
  let stopped = false;

  function updateProgress(now) {
    if (stopped) return;
    const elapsed = now - startTime;
    const remSec = Math.max(0, (durationMs - elapsed) / 1000);
    updateSpinProgressUI(remSec, state.spinDuration);
    if (elapsed < durationMs) {
      progressRaf = requestAnimationFrame(updateProgress);
    }
  }
  progressRaf = requestAnimationFrame(updateProgress);

  function finishNow() {
    if (stopped) return;
    stopped = true;
    clearTimeout(tickTimer);
    cancelAnimationFrame(progressRaf);
    activeSpinCancel = null;
    finalizePick(cat, pool[winnerIdx]);
  }

  activeSpinCancel = finishNow;

  function stepTick() {
    if (stopped) return;
    const elapsed = performance.now() - startTime;
    const remainingMs = durationMs - elapsed;

    if (remainingMs <= 80) {
      finishNow();
      return;
    }

    cursor = (cursor + 1) % pool.length;
    const prevItem = pool[(cursor - 1 + pool.length) % pool.length];
    const currentItem = pool[cursor];
    const nextItem = pool[(cursor + 1) % pool.length];

    document.documentElement.style.setProperty('--pick-color', currentItem.color);
    el.reelSwatch.style.background = currentItem.color;
    el.reelText.textContent = currentItem.label;
    el.reelPrev.textContent = prevItem.label;
    el.reelNext.textContent = nextItem.label;
    highlightChoiceInList(currentItem.id);

    const slowProgress = remainingMs < slowPhaseMs
      ? 1 - (remainingMs / slowPhaseMs)
      : 0;
    sound.playTick(0.85 + (1 - slowProgress) * 0.45);

    const delay = 55 + Math.pow(slowProgress, 2.6) * 260;
    tickTimer = setTimeout(stepTick, Math.min(delay, Math.max(40, remainingMs)));
  }

  stepTick();
}

function runWheelSpin(cat, pool, winnerIdx) {
  const sliceAngle = (Math.PI * 2) / pool.length;
  const targetMod = (Math.PI * 2 - ((winnerIdx + 0.5) * sliceAngle) % (Math.PI * 2)) % (Math.PI * 2);
  const jitter = (Math.random() - 0.5) * sliceAngle * 0.55;

  const durationMs = Math.max(1000, state.spinDuration * 1000);
  // Scale rotations with spin duration (~1.8 rotations/sec average so long spins stay lively)
  const rotationsCount = Math.max(5, Math.round(state.spinDuration * 1.8));
  const fullRotations = rotationsCount * Math.PI * 2;

  const startAngle = state.wheelAngle;
  const currentMod = ((startAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  let delta = targetMod - currentMod;
  if (delta <= 0) delta += Math.PI * 2;
  const totalDelta = fullRotations + delta + jitter;

  const startTime = performance.now();
  let lastSliceIdx = -1;
  let rafId = null;
  let stopped = false;

  el.wheelResultText.textContent = 'Spinning...';
  el.wheelResultSwatch.classList.add('empty');

  function finishNow() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(rafId);
    activeSpinCancel = null;
    state.wheelAngle = (startAngle + totalDelta) % (Math.PI * 2);
    drawWheel(state.wheelAngle);
    finalizePick(cat, pool[winnerIdx]);
  }

  activeSpinCancel = finishNow;

  // Smooth curve: constant brisk spin for long durations, smooth ease-out tail
  function easeProgress(t) {
    if (durationMs <= 6000) {
      return 1 - Math.pow(1 - t, 3.6);
    }
    const tailFrac = Math.min(0.35, 3200 / durationMs);
    const cruiseFrac = 1 - tailFrac;
    // Match velocity at junction between linear cruise and cubic ease-out tail
    const totalArea = cruiseFrac + tailFrac / 3;
    if (t <= cruiseFrac) {
      return t / totalArea;
    }
    const u = (t - cruiseFrac) / tailFrac; // 0..1
    const tailIntegral = (tailFrac / 3) * (1 - Math.pow(1 - u, 3));
    return (cruiseFrac + tailIntegral) / totalArea;
  }

  function frame(now) {
    if (stopped) return;
    const elapsed = now - startTime;
    const t = Math.min(elapsed / durationMs, 1);
    const remSec = Math.max(0, (durationMs - elapsed) / 1000);
    updateSpinProgressUI(remSec, state.spinDuration);

    const eased = easeProgress(t);
    state.wheelAngle = startAngle + totalDelta * eased;
    drawWheel(state.wheelAngle);

    const norm = (((-state.wheelAngle) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const currentSlice = Math.floor(norm / sliceAngle) % pool.length;
    if (currentSlice !== lastSliceIdx) {
      lastSliceIdx = currentSlice;
      const item = pool[currentSlice];
      highlightChoiceInList(item.id);
      sound.playTick(0.9 + (1 - t) * 0.4);
      el.wheelPointer.classList.add('tick');
      setTimeout(() => el.wheelPointer.classList.remove('tick'), 65);
    }

    if (t < 1) {
      rafId = requestAnimationFrame(frame);
    } else {
      finishNow();
    }
  }

  rafId = requestAnimationFrame(frame);
}

function finalizePick(cat, winner) {
  state.isSpinning = false;
  state.activeHighlightId = null;
  state.hideRevealForCatId = null;
  activeSpinCancel = null;
  cat.pickedId = winner.id;
  if (state.eliminateOnPick) {
    winner.eliminated = true;
  }
  saveState();
  render();
  sound.playWin();
  confetti.burst(winner.color);
  if (state.timerDuration > 0 && state.timerAutoStart) {
    resetTimer(false);
    startTimer();
  }
}

/* ---------- Choices Actions ---------- */
function addChoicesFromText(rawText, customColor = null) {
  const cat = getCurrentCategory();
  // Allow pasting comma-separated or newline-separated values
  const parts = rawText
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length === 0) return;

  parts.forEach((label, idx) => {
    const color = parts.length === 1 && customColor
      ? customColor
      : detectColorFromText(label, cat.choices.length + idx);
    cat.choices.push({
      id: makeId(),
      label: label.slice(0, 60),
      color,
      eliminated: false
    });
  });

  saveState();
  render();
  if (parts.length > 1) {
    showToast(`Added ${parts.length} choices!`);
  }
}

/* ---------- Modals ---------- */
function openModal(modalEl) {
  modalEl.classList.remove('hidden');
}

function closeModal(modalEl) {
  modalEl.classList.add('hidden');
}

function openResultsModal() {
  renderResultsList();
  openModal(el.modalResults);
}

function renderResultsList() {
  el.resultsList.innerHTML = '';
  state.categories.forEach((cat, idx) => {
    const picked = cat.choices.find((c) => c.id === cat.pickedId);
    const row = document.createElement('div');
    row.className = 'result-row';

    const left = document.createElement('div');
    left.className = 'result-cat';
    left.textContent = `${idx + 1}. ${cat.title || 'Untitled Category'}`;
    row.appendChild(left);

    const right = document.createElement('div');
    if (picked) {
      right.className = 'result-val';
      const sw = document.createElement('span');
      sw.className = 'reel-swatch sm';
      sw.style.background = picked.color;
      right.appendChild(sw);
      const txt = document.createElement('span');
      txt.textContent = picked.label;
      right.appendChild(txt);
    } else {
      right.className = 'result-unpicked';
      right.textContent = 'Not picked yet';
    }
    row.appendChild(right);
    el.resultsList.appendChild(row);
  });
}

/* ---------- Event Listeners ---------- */
let userChoseManualColor = false;

el.newChoiceInput.addEventListener('input', () => {
  if (!userChoseManualColor) {
    const detected = detectColorFromText(el.newChoiceInput.value, getCurrentCategory().choices.length);
    el.newChoiceColor.value = detected;
    el.newChoiceColorPreview.style.background = detected;
  }
});

el.newChoiceColor.addEventListener('input', () => {
  userChoseManualColor = true;
  el.newChoiceColorPreview.style.background = el.newChoiceColor.value;
});

el.addChoiceForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = el.newChoiceInput.value.trim();
  if (!value) return;
  addChoicesFromText(value, userChoseManualColor ? el.newChoiceColor.value : null);
  el.newChoiceInput.value = '';
  userChoseManualColor = false;
  const nextCol = VIBRANT_PALETTE[getCurrentCategory().choices.length % VIBRANT_PALETTE.length];
  el.newChoiceColor.value = nextCol;
  el.newChoiceColorPreview.style.background = nextCol;
  el.newChoiceInput.focus();
});

el.titleInput.addEventListener('input', () => {
  const cat = getCurrentCategory();
  cat.title = el.titleInput.value;
  el.pickedRevealPrompt.textContent = cat.title.trim() || `Category ${state.currentIndex + 1}`;
  saveState();
  // Live-update active pill text without re-rendering input focus
  const activePill = el.categoryRail.children[state.currentIndex];
  if (activePill && activePill.children[1]) {
    activePill.children[1].textContent = cat.title.trim() || `Category ${state.currentIndex + 1}`;
  }
});

/* Spin Duration Settings Controls */
el.btnSpinSettings.addEventListener('click', () => {
  state.spinSettingsOpen = !state.spinSettingsOpen;
  renderSpinSettings();
});

el.spinPresets.forEach((btn) => {
  btn.addEventListener('click', () => {
    setSpinDuration(Number(btn.dataset.spinSeconds));
    showToast(`Spin time set to ${formatSpinDurationShort(state.spinDuration)}`);
  });
});

function applyCustomSpinTime() {
  const mins = Math.max(0, Math.min(60, parseInt(el.spinCustomMin.value, 10) || 0));
  const secs = Math.max(0, Math.min(59, parseInt(el.spinCustomSec.value, 10) || 0));
  const total = mins * 60 + secs;
  setSpinDuration(Math.max(1, total));
}

el.spinCustomMin.addEventListener('change', applyCustomSpinTime);
el.spinCustomSec.addEventListener('change', applyCustomSpinTime);

el.btnStopSpin.addEventListener('click', stopActiveSpinImmediately);

el.btnRevealRepick.addEventListener('click', () => {
  state.hideRevealForCatId = null;
  triggerPick();
});

el.btnRevealShowPicker.addEventListener('click', () => {
  state.hideRevealForCatId = getCurrentCategory().id;
  render();
});

el.modeReel.addEventListener('click', () => {
  if (state.isSpinning) return;
  state.mode = 'reel';
  state.hideRevealForCatId = getCurrentCategory().id;
  saveState();
  render();
});

el.modeWheel.addEventListener('click', () => {
  if (state.isSpinning) return;
  state.mode = 'wheel';
  state.hideRevealForCatId = getCurrentCategory().id;
  saveState();
  render();
});

el.btnPick.addEventListener('click', triggerPick);
el.wheelCenterBtn.addEventListener('click', triggerPick);

el.btnPrev.addEventListener('click', () => {
  if (state.isSpinning || state.currentIndex <= 0) return;
  state.currentIndex -= 1;
  state.activeHighlightId = null;
  state.hideRevealForCatId = null;
  el.choicesList.scrollTop = 0;
  resetTimer();
  saveState();
  render();
});

el.btnNext.addEventListener('click', () => {
  if (state.isSpinning) return;
  if (state.currentIndex < state.categories.length - 1) {
    state.currentIndex += 1;
    state.activeHighlightId = null;
    state.hideRevealForCatId = null;
    el.choicesList.scrollTop = 0;
    resetTimer();
    saveState();
    render();
  } else {
    stopTimerInterval();
    renderTimer();
    openResultsModal();
  }
});

el.toggleEliminate.addEventListener('change', () => {
  state.eliminateOnPick = el.toggleEliminate.checked;
  saveState();
});

el.btnRestoreEliminated.addEventListener('click', () => {
  const cat = getCurrentCategory();
  cat.choices.forEach((c) => { c.eliminated = false; });
  saveState();
  render();
  showToast('Restored all choices in this category');
});

el.btnResetDefaults.addEventListener('click', async () => {
  if (state.isSpinning) return;
  const staticCats = await fetchStaticDeckCategories();
  state.categories = staticCats || getDefaultCategories();
  state.currentIndex = 0;
  state.eliminateOnPick = false;
  state.hideRevealForCatId = null;
  resetTimer();
  saveState();
  render();
  showToast('Reset to default categories');
});

el.btnShuffleChoices.addEventListener('click', () => {
  if (state.isSpinning) return;
  const cat = getCurrentCategory();
  for (let i = cat.choices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cat.choices[i], cat.choices[j]] = [cat.choices[j], cat.choices[i]];
  }
  saveState();
  render();
  showToast('Shuffled choice order');
});

/* Bulk Edit Modal */
el.btnBulkAdd.addEventListener('click', () => {
  const cat = getCurrentCategory();
  el.bulkTextarea.value = cat.choices.map((c) => c.label).join('\n');
  openModal(el.modalBulk);
  el.bulkTextarea.focus();
});

el.btnSaveBulk.addEventListener('click', () => {
  const cat = getCurrentCategory();
  const lines = el.bulkTextarea.value
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const existingByLabel = new Map(cat.choices.map((c) => [c.label.toLowerCase(), c]));
  cat.choices = lines.map((label, idx) => {
    const prev = existingByLabel.get(label.toLowerCase());
    if (prev) return prev;
    return {
      id: makeId(),
      label: label.slice(0, 60),
      color: detectColorFromText(label, idx),
      eliminated: false
    };
  });
  if (!cat.choices.some((c) => c.id === cat.pickedId)) {
    cat.pickedId = null;
  }
  saveState();
  render();
  closeModal(el.modalBulk);
  showToast(`Saved ${cat.choices.length} choices`);
});

/* Add / Delete Category */
el.btnAddCategory.addEventListener('click', () => {
  el.newCatTitle.value = '';
  el.newCatChoices.value = '';
  openModal(el.modalNewCat);
  el.newCatTitle.focus();
});

el.newCategoryForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = el.newCatTitle.value.trim();
  if (!title) return;

  const rawItems = el.newCatChoices.value
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const newCat = {
    id: makeId(),
    title,
    choices: rawItems.map((label, idx) => ({
      id: makeId(),
      label: label.slice(0, 60),
      color: detectColorFromText(label, idx),
      eliminated: false
    })),
    pickedId: null
  };

  state.categories.push(newCat);
  state.currentIndex = state.categories.length - 1;
  saveState();
  render();
  closeModal(el.modalNewCat);
  showToast(`Added "${title}"`);
});

el.btnDeleteCategory.addEventListener('click', () => {
  if (state.categories.length <= 1 || state.isSpinning) return;
  const removed = state.categories.splice(state.currentIndex, 1)[0];
  if (state.currentIndex >= state.categories.length) {
    state.currentIndex = state.categories.length - 1;
  }
  saveState();
  render();
  showToast(`Deleted "${removed.title || 'Category'}"`);
});

/* Results Summary Modal */
el.btnResults.addEventListener('click', openResultsModal);

el.btnPickAllRemaining.addEventListener('click', () => {
  let newlyPicked = 0;
  state.categories.forEach((cat) => {
    const hasPick = cat.pickedId && cat.choices.some((c) => c.id === cat.pickedId);
    if (!hasPick) {
      const pool = getAvailableChoices(cat);
      if (pool.length > 0) {
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        cat.pickedId = chosen.id;
        if (state.eliminateOnPick) chosen.eliminated = true;
        newlyPicked += 1;
      }
    }
  });
  saveState();
  render();
  renderResultsList();
  if (newlyPicked > 0) {
    sound.playWin();
    confetti.burst('#6366F1');
    showToast(`Picked ${newlyPicked} remaining ${newlyPicked === 1 ? 'category' : 'categories'}!`);
  } else {
    showToast('All categories already picked!');
  }
});

el.btnClearPicks.addEventListener('click', () => {
  state.categories.forEach((cat) => {
    cat.pickedId = null;
    cat.choices.forEach((c) => { c.eliminated = false; });
  });
  saveState();
  render();
  renderResultsList();
  showToast('Cleared all picks for a fresh round');
});

el.btnCopyResults.addEventListener('click', async () => {
  const lines = state.categories.map((cat, idx) => {
    const picked = cat.choices.find((c) => c.id === cat.pickedId);
    return `${idx + 1}. ${cat.title}: ${picked ? picked.label : '(not picked)'}`;
  });
  const text = `PickDeck Results\n${lines.join('\n')}`;
  try {
    await navigator.clipboard.writeText(text);
    showToast('Results copied to clipboard!');
  } catch {
    showToast('Could not copy automatically');
  }
});

/* Share Setup Link */
el.btnShare.addEventListener('click', async () => {
  try {
    const compact = state.categories.map((cat) => ({
      t: cat.title,
      c: cat.choices.map((ch) => ({ l: ch.label, k: ch.color }))
    }));
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(compact))));
    const url = `${window.location.origin}${window.location.pathname}#deck=${encoded}`;
    await navigator.clipboard.writeText(url);
    showToast('Shareable deck link copied!');
  } catch {
    showToast('Could not copy share link');
  }
});

/* Timer & Fullscreen Controls */
el.timerPresets.forEach((btn) => {
  btn.addEventListener('click', () => {
    setTimerDuration(Number(btn.dataset.seconds));
  });
});

el.timerCustomInput.addEventListener('change', () => {
  const val = parseInt(el.timerCustomInput.value, 10);
  if (!Number.isNaN(val) && val >= 1) {
    setTimerDuration(val);
  }
});

el.timerCustomInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    const val = parseInt(el.timerCustomInput.value, 10);
    if (!Number.isNaN(val) && val >= 1) {
      setTimerDuration(val);
    }
    el.timerCustomInput.blur();
  }
});

el.btnTimerToggle.addEventListener('click', toggleTimer);
el.btnTimerReset.addEventListener('click', () => resetTimer());

el.toggleTimerAuto.addEventListener('change', () => {
  state.timerAutoStart = el.toggleTimerAuto.checked;
  saveState();
});

el.btnFullscreen.addEventListener('click', toggleFullscreen);
el.btnStageFullscreen.addEventListener('click', toggleFullscreen);

/* Sound & Theme Toggles */
el.btnSound.addEventListener('click', () => {
  state.soundEnabled = !state.soundEnabled;
  applySoundUI();
  saveState();
  showToast(state.soundEnabled ? 'Sound effects on' : 'Sound effects muted');
});

el.btnTheme.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
});

/* Modal Close Buttons & Backdrop */
document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.closeModal);
    if (target) closeModal(target);
  });
});

[el.modalResults, el.modalBulk, el.modalNewCat].forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal(backdrop);
  });
});

/* Keyboard Shortcuts */
document.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA';

  if (e.key === 'Escape') {
    const hadModal = ![el.modalResults, el.modalBulk, el.modalNewCat].every((m) =>
      m.classList.contains('hidden')
    );
    [el.modalResults, el.modalBulk, el.modalNewCat].forEach(closeModal);
    if (!hadModal && state.isFullscreen) {
      toggleFullscreen();
    }
    return;
  }

  const anyModalOpen = ![el.modalResults, el.modalBulk, el.modalNewCat].every((m) =>
    m.classList.contains('hidden')
  );
  if (isTyping || anyModalOpen) return;

  if (e.code === 'Space') {
    e.preventDefault();
    triggerPick();
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    el.btnNext.click();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    el.btnPrev.click();
  } else if (e.key.toLowerCase() === 't') {
    e.preventDefault();
    toggleTimer();
  } else if (e.key.toLowerCase() === 'f') {
    e.preventDefault();
    toggleFullscreen();
  }
});

/* ---------- Init ---------- */
async function initApp() {
  const hasSavedState = Boolean(localStorage.getItem(STORAGE_KEY));
  const hasSharedDeck = window.location.hash.startsWith('#deck=');

  loadState();

  // On a fresh visit (no localStorage or shared hash yet), load decks.json if available
  if (!hasSavedState && !hasSharedDeck) {
    const staticCats = await fetchStaticDeckCategories();
    if (staticCats) {
      state.categories = staticCats;
    }
  }

  applyTheme();
  applySoundUI();
  syncFullscreenUI();
  renderTimer();
  el.newChoiceColorPreview.style.background = el.newChoiceColor.value;
  render();
}

initApp();
