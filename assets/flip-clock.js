/* Tockett Online Flip Clock — Pure front-end, zero tracking, zero ads.
 * Uses app-derived Airport Board DIN vector digit paths for crisp cross-OS rendering.
 */
(() => {
  'use strict';

  const DIGIT_PATHS = {"0":"M3.4 -56.5Q3.4 -60.1 4.65 -62.9Q5.9 -65.7 8 -67.7Q10.1 -69.7 12.85 -70.75Q15.6 -71.8 18.6 -71.8Q21.6 -71.8 24.35 -70.75Q27.1 -69.7 29.2 -67.7Q31.3 -65.7 32.55 -62.9Q33.8 -60.1 33.8 -56.5L33.8 -14.7Q33.8 -11.1 32.55 -8.3Q31.3 -5.5 29.2 -3.5Q27.1 -1.5 24.35 -0.45Q21.6 0.6 18.6 0.6Q15.6 0.6 12.85 -0.45Q10.1 -1.5 8 -3.5Q5.9 -5.5 4.65 -8.3Q3.4 -11.1 3.4 -14.7ZM13.6 -14.7Q13.6 -12.5 15 -11.05Q16.4 -9.6 18.6 -9.6Q20.8 -9.6 22.2 -11.05Q23.6 -12.5 23.6 -14.7L23.6 -56.5Q23.6 -58.7 22.2 -60.15Q20.8 -61.6 18.6 -61.6Q16.4 -61.6 15 -60.15Q13.6 -58.7 13.6 -56.5Z","1":"M15.5 -0L15.5 -60.4L5.3 -52.9L5.3 -63.7L15.5 -71.2L25.7 -71.2L25.7 -0Z","2":"M3.4 -0L3.4 -9.6L21.8 -44.3Q23.2 -46.9 23.4 -48.85Q23.6 -50.8 23.6 -53.7Q23.6 -55 23.55 -56.45Q23.5 -57.9 23 -59Q22.5 -60.1 21.5 -60.85Q20.5 -61.6 18.6 -61.6Q16.3 -61.6 14.95 -60.3Q13.6 -59 13.6 -56.5L13.6 -50.7L3.4 -50.7L3.4 -56.3Q3.4 -59.5 4.6 -62.3Q5.8 -65.1 7.9 -67.2Q9.9 -69.3 12.7 -70.55Q15.5 -71.8 18.7 -71.8Q22.7 -71.8 25.55 -70.35Q28.4 -68.9 30.3 -66.4Q32.1 -63.9 32.95 -60.7Q33.8 -57.5 33.8 -53.9Q33.8 -51.3 33.7 -49.55Q33.6 -47.8 33.3 -46.2Q33 -44.6 32.3 -43Q31.6 -41.4 30.4 -39.1L15.4 -10.2L33.8 -10.2L33.8 -0Z","3":"M15.5 -41.2Q20.1 -41.2 21.85 -42.3Q23.6 -43.4 23.6 -47.4L23.6 -56.6Q23.6 -58.8 22.25 -60.2Q20.9 -61.6 18.6 -61.6Q15.9 -61.6 14.75 -59.9Q13.6 -58.2 13.6 -56.6L13.6 -50.8L3.4 -50.8L3.4 -56.7Q3.4 -59.8 4.6 -62.6Q5.8 -65.4 7.9 -67.4Q10 -69.4 12.8 -70.6Q15.6 -71.8 18.8 -71.8Q23 -71.8 25.75 -70.15Q28.5 -68.5 29.9 -66.8Q30.9 -65.6 31.65 -64.4Q32.4 -63.2 32.9 -61.5Q33.8 -58.2 33.8 -51.7Q33.8 -48 33.65 -45.7Q33.5 -43.4 32.9 -41.9Q32.2 -40.3 30.95 -39.2Q29.7 -38.1 27.5 -36.8Q29.9 -35.3 31.15 -34Q32.4 -32.7 33 -31Q33.6 -29.2 33.7 -26.75Q33.8 -24.3 33.8 -20.5Q33.8 -17 33.65 -14.7Q33.5 -12.4 33.2 -10.9Q32.9 -9.3 32.4 -8.2Q31.9 -7.1 31.1 -5.9Q29.2 -3.1 26.25 -1.25Q23.3 0.6 18.5 0.6Q16.1 0.6 13.4 -0.2Q10.7 -1 8.5 -2.8Q6.3 -4.6 4.85 -7.5Q3.4 -10.4 3.4 -14.6L3.4 -20.4L13.6 -20.4L13.6 -15.1Q13.6 -12.7 14.95 -11.15Q16.3 -9.6 18.6 -9.6Q20.9 -9.6 22.25 -11.15Q23.6 -12.7 23.6 -15.3L23.6 -25.5Q23.6 -29.7 22 -31Q21.1 -31.8 19.55 -32Q18 -32.2 15.5 -32.2Z","4":"M21.2 -0L21.2 -10.6L0.9 -10.6L0.9 -20.2L15.6 -71.2L26.4 -71.2L11.1 -20.2L21.2 -20.2L21.2 -40.5L31.4 -40.5L31.4 -20.2L36.3 -20.2L36.3 -10.6L31.4 -10.6L31.4 -0Z","5":"M33.8 -71.2L33.8 -61.6L13.6 -61.6L13.6 -42.4Q15 -43.8 17.2 -44.75Q19.4 -45.7 22.1 -45.7Q27.3 -45.7 30.55 -42.55Q33.8 -39.4 33.8 -33.1L33.8 -14.7Q33.8 -11.1 32.55 -8.3Q31.3 -5.5 29.2 -3.5Q27.1 -1.5 24.35 -0.45Q21.6 0.6 18.6 0.6Q15.6 0.6 12.85 -0.45Q10.1 -1.5 8 -3.5Q5.9 -5.5 4.65 -8.3Q3.4 -11.1 3.4 -14.7L3.4 -17.7L13.6 -17.7L13.6 -15.1Q13.6 -12.5 15.05 -11.05Q16.5 -9.6 18.8 -9.6Q21.1 -9.6 22.35 -11Q23.6 -12.4 23.6 -14.9L23.6 -31.6Q23.6 -33.7 22.25 -35.2Q20.9 -36.7 18.8 -36.7Q17.5 -36.7 16.6 -36.25Q15.7 -35.8 15.1 -35.2Q14.5 -34.6 14.2 -33.9Q13.7 -33 13.6 -32.8L4.6 -32.8L4.6 -71.2Z","6":"M30.1 -71.2L18.5 -41.3L18.7 -41.1Q19.2 -41.5 20.25 -41.75Q21.3 -42 23 -42Q25.7 -42 28 -40.7Q30.3 -39.4 31.6 -37.4Q32.3 -36.3 32.7 -35.2Q33.1 -34.1 33.4 -32.3Q33.6 -30.5 33.7 -27.75Q33.8 -25 33.8 -20.8Q33.8 -17.3 33.7 -15.05Q33.6 -12.8 33.4 -11.3Q33.1 -9.7 32.65 -8.6Q32.2 -7.5 31.5 -6.3Q29.5 -3 26.15 -1.2Q22.8 0.6 18.6 0.6Q14.4 0.6 11.1 -1.25Q7.8 -3.1 5.8 -6.3Q5 -7.5 4.55 -8.6Q4.1 -9.7 3.9 -11.3Q3.6 -12.8 3.5 -15.05Q3.4 -17.3 3.4 -20.8Q3.4 -24.1 3.5 -26.25Q3.6 -28.4 3.8 -30Q4 -31.5 4.4 -32.75Q4.8 -34 5.3 -35.4L18.7 -71.2ZM23.6 -27.9Q23.6 -30.2 22.1 -31.6Q20.6 -33 18.6 -33Q16.6 -33 15.1 -31.6Q13.6 -30.2 13.6 -27.9L13.6 -14.7Q13.6 -12.4 15.1 -11Q16.6 -9.6 18.6 -9.6Q20.6 -9.6 22.1 -11Q23.6 -12.4 23.6 -14.7Z","7":"M5.7 -0L23.6 -61.6L12.4 -61.6L12.4 -53.4L3.4 -53.4L3.4 -71.2L33.8 -71.2L33.8 -61L16.5 -0Z","8":"M23.6 -56.6Q23.6 -58.7 22.1 -60.15Q20.6 -61.6 18.6 -61.6Q16.6 -61.6 15.1 -60.15Q13.6 -58.7 13.6 -56.6L13.6 -46.2Q13.6 -44.1 15.1 -42.65Q16.6 -41.2 18.6 -41.2Q20.6 -41.2 22.1 -42.65Q23.6 -44.1 23.6 -46.2ZM3.4 -52.6Q3.4 -55.5 3.6 -57.55Q3.8 -59.6 4.3 -61.1Q4.8 -62.6 5.45 -63.8Q6.1 -65 7.1 -66.3Q9.1 -68.9 12.1 -70.35Q15.1 -71.8 18.6 -71.8Q22.1 -71.8 25.1 -70.35Q28.1 -68.9 30.1 -66.3Q31.1 -65 31.8 -63.8Q32.5 -62.6 33 -61.1Q33.5 -59.6 33.65 -57.55Q33.8 -55.5 33.8 -52.6Q33.8 -49.4 33.7 -47.2Q33.6 -45 33.1 -43.3Q32.6 -41.6 31.55 -40.25Q30.5 -38.9 28.7 -37.4Q30.5 -36 31.55 -34.6Q32.6 -33.2 33.1 -31.3Q33.6 -29.4 33.7 -26.65Q33.8 -23.9 33.8 -19.9Q33.8 -16.6 33.65 -14.45Q33.5 -12.3 33.2 -10.7Q32.9 -9.1 32.35 -8Q31.8 -6.9 31 -5.7Q29.3 -3.1 26.2 -1.25Q23.1 0.6 18.6 0.6Q14.1 0.6 11 -1.25Q7.9 -3.1 6.2 -5.7Q5.4 -6.9 4.85 -8Q4.3 -9.1 4 -10.7Q3.7 -12.3 3.55 -14.45Q3.4 -16.6 3.4 -19.9Q3.4 -23.9 3.5 -26.65Q3.6 -29.4 4.1 -31.3Q4.6 -33.2 5.65 -34.6Q6.7 -36 8.5 -37.4Q6.7 -38.9 5.65 -40.25Q4.6 -41.6 4.1 -43.3Q3.6 -45 3.5 -47.2Q3.4 -49.4 3.4 -52.6ZM23.6 -28.6Q23.6 -30.7 22.1 -32.15Q20.6 -33.6 18.6 -33.6Q16.6 -33.6 15.1 -32.15Q13.6 -30.7 13.6 -28.6L13.6 -14.6Q13.6 -12.5 15.1 -11.05Q16.6 -9.6 18.6 -9.6Q20.6 -9.6 22.1 -11.05Q23.6 -12.5 23.6 -14.6Z","9":"M7.1 -0L18.7 -29.9L18.5 -30.1Q18 -29.7 16.95 -29.45Q15.9 -29.2 14.2 -29.2Q11.5 -29.2 9.2 -30.5Q6.9 -31.8 5.6 -33.8Q4.9 -34.8 4.5 -35.95Q4.1 -37.1 3.9 -38.9Q3.6 -40.7 3.5 -43.45Q3.4 -46.2 3.4 -50.4Q3.4 -53.9 3.5 -56.15Q3.6 -58.4 3.9 -60Q4.1 -61.5 4.55 -62.6Q5 -63.7 5.7 -64.9Q7.7 -68.2 11.05 -70Q14.4 -71.8 18.6 -71.8Q22.8 -71.8 26.1 -69.95Q29.4 -68.1 31.4 -64.9Q32.1 -63.7 32.6 -62.6Q33.1 -61.5 33.4 -60Q33.6 -58.4 33.7 -56.15Q33.8 -53.9 33.8 -50.4Q33.8 -47.1 33.7 -44.95Q33.6 -42.8 33.4 -41.3Q33.1 -39.7 32.75 -38.45Q32.4 -37.2 31.9 -35.8L18.5 -0ZM13.6 -43.3Q13.6 -41 15.1 -39.6Q16.6 -38.2 18.6 -38.2Q20.6 -38.2 22.1 -39.6Q23.6 -41 23.6 -43.3L23.6 -56.5Q23.6 -58.8 22.1 -60.2Q20.6 -61.6 18.6 -61.6Q16.6 -61.6 15.1 -60.2Q13.6 -58.8 13.6 -56.5Z"};
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const STORAGE_KEY = 'tockett_flip_clock_prefs_v1';

  const root = document.getElementById('flip-clock-stage');
  if (!root) return;

  const isZh = (document.documentElement.lang || '').toLowerCase().startsWith('zh');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const I18N = isZh ? {
    localCity: '本地时间',
    dayLabel: '日间',
    nightLabel: '夜间',
    hours: '时',
    minutes: '分',
    seconds: '秒',
    focusHeading: '专注倒计时',
    focusRunning: '专注进行中',
    focusPaused: '已暂停',
    focusDone: '专注完成 — 点击重置或选择新时长',
    start: '开始',
    pause: '暂停',
    resume: '继续',
    fullscreenEnter: '全屏',
    fullscreenExit: '退出全屏',
    soundOn: '轻音开',
    soundOff: '静音',
    secOn: '秒数',
    secOff: '无秒',
    birdLabel: '报时鸟',
    birdPreviewTitle: '点击预览跨分钟小鸟动画（探头 / 展翅 / 咳嗽）',
    keepAwake: '防休眠',
    modeClockAria: '实时时钟模式',
    modeFocusAria: '专注倒计时模式',
  } : {
    localCity: 'LOCAL TIME',
    dayLabel: 'DAY',
    nightLabel: 'NIGHT',
    hours: 'HOURS',
    minutes: 'MINUTES',
    seconds: 'SECONDS',
    focusHeading: 'FOCUS TIMER',
    focusRunning: 'RUNNING',
    focusPaused: 'PAUSED',
    focusDone: 'Session complete — press Reset or pick a preset',
    start: 'Start',
    pause: 'Pause',
    resume: 'Resume',
    fullscreenEnter: 'Fullscreen',
    fullscreenExit: 'Exit Fullscreen',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    secOn: 'Seconds',
    secOff: 'No Sec',
    birdLabel: 'Bird',
    birdPreviewTitle: 'Click to preview minute bird animation (Peek / Wing / Cough)',
    keepAwake: 'Awake',
    modeClockAria: 'Live clock mode',
    modeFocusAria: 'Focus countdown mode',
  };

  const BIRD_ACTIONS = [
    { id: 'peek', code: 'A', src: '/assets/cuckoo-bird-peek.webp?v=20261207-flip6', zh: '探头', en: 'Peek' },
    { id: 'wing', code: 'C', src: '/assets/cuckoo-bird-wing.webp?v=20261207-flip6', zh: '展翅', en: 'Wing' },
    { id: 'cough', code: 'E', src: '/assets/cuckoo-bird-cough.webp?v=20261207-flip6', zh: '咳嗽', en: 'Cough' },
  ];
  const BIRD_FW = 620;
  const BIRD_FH = 496;
  const BIRD_COLS = 6;
  const BIRD_FIRST_FRAME = 2;
  const BIRD_LAST_FRAME = 46;
  const BIRD_FRAMES = 54;
  const BIRD_DURATION_MS = 1920;

  // Exact closed-door fractions ported from App/Shared/CuckooMoment.swift (CuckooDoorPose)
  function doorPose(frame) {
    if (frame <= 1 || frame >= 47) return [1, 1];
    switch (frame) {
      case 2: return [0.85, 0.86];
      case 3: return [0.66, 0.75];
      case 4: return [0.46, 0.61];
      case 5: return [0.24, 0.32];
      case 6: return [0.08, 0.08];
      case 40: return [0.08, 0.18];
      case 41: return [0.16, 0.28];
      case 42: return [0.26, 0.40];
      case 43: return [0.40, 0.56];
      case 44: return [0.60, 0.75];
      case 45: return [0.78, 0.89];
      case 46: return [0.93, 0.98];
      default: return [0, 0];
    }
  }

  const TIMEZONES = [
    { id: 'local', zh: '本地时间', en: 'Local Time', codeZh: '本地时间', codeEn: 'LOCAL' },
    { id: 'Asia/Shanghai', zh: '北京 / 上海', en: 'Beijing / Shanghai', codeZh: '上海 · 北京', codeEn: 'SHANGHAI' },
    { id: 'Asia/Taipei', zh: '台北', en: 'Taipei', codeZh: '台北', codeEn: 'TAIPEI' },
    { id: 'Asia/Tokyo', zh: '东京', en: 'Tokyo', codeZh: '东京', codeEn: 'TOKYO' },
    { id: 'Asia/Seoul', zh: '首尔', en: 'Seoul', codeZh: '首尔', codeEn: 'SEOUL' },
    { id: 'Asia/Hong_Kong', zh: '香港', en: 'Hong Kong', codeZh: '香港', codeEn: 'HONG KONG' },
    { id: 'Asia/Singapore', zh: '新加坡', en: 'Singapore', codeZh: '新加坡', codeEn: 'SINGAPORE' },
    { id: 'Australia/Sydney', zh: '悉尼', en: 'Sydney', codeZh: '悉尼', codeEn: 'SYDNEY' },
    { id: 'Europe/London', zh: '伦敦', en: 'London', codeZh: '伦敦', codeEn: 'LONDON' },
    { id: 'Europe/Paris', zh: '巴黎', en: 'Paris', codeZh: '巴黎', codeEn: 'PARIS' },
    { id: 'America/New_York', zh: '纽约', en: 'New York', codeZh: '纽约', codeEn: 'NEW YORK' },
    { id: 'America/Chicago', zh: '芝加哥', en: 'Chicago', codeZh: '芝加哥', codeEn: 'CHICAGO' },
    { id: 'America/Los_Angeles', zh: '旧金山 / 洛杉矶', en: 'San Francisco / LA', codeZh: '旧金山 · 洛杉矶', codeEn: 'SAN FRANCISCO' },
    { id: 'UTC', zh: '协调世界时 (UTC)', en: 'UTC', codeZh: 'UTC', codeEn: 'UTC' },
  ];

  // DOM References
  const boardEl = root.querySelector('#fc-board');
  const groupHoursEl = root.querySelector('#fc-group-hours');
  const colonHmEl = root.querySelector('#fc-colon-hm');
  const groupMinutesEl = root.querySelector('#fc-group-minutes');
  const colonMsEl = root.querySelector('#fc-colon-ms');
  const groupSecondsEl = root.querySelector('#fc-group-seconds');
  const labelHoursEl = root.querySelector('#fc-label-hours');
  const labelMinutesEl = root.querySelector('#fc-label-minutes');
  const labelSecondsEl = root.querySelector('#fc-label-seconds');
  const ampmEl = root.querySelector('#fc-ampm');
  const srTimeEl = root.querySelector('#fc-sr-time');

  const dnIconEl = root.querySelector('#fc-dn-icon');
  const cityLabelEl = root.querySelector('#fc-city-label');
  const utcBadgeEl = root.querySelector('#fc-utc-badge');
  const dateReadoutEl = root.querySelector('#fc-date-readout');
  const wakeLockPillEl = root.querySelector('#fc-wakelock-pill');
  const birdPillEl = root.querySelector('#fc-bird-pill');
  const pairMinutesEl = root.querySelector('#fc-pair-minutes');
  const pairSecondsEl = root.querySelector('#fc-pair-seconds');
  const birdCanvasMinutes = root.querySelector('#fc-bird-minutes');
  const birdCanvasSeconds = root.querySelector('#fc-bird-seconds');

  const progressWrapEl = root.querySelector('#fc-focus-progress');
  const progressFillEl = root.querySelector('#fc-focus-progress-fill');
  const focusBannerEl = root.querySelector('#fc-focus-banner');
  const focusControlsEl = root.querySelector('#fc-focus-controls');

  const btnModeClock = root.querySelector('#fc-mode-clock');
  const btnModeFocus = root.querySelector('#fc-mode-focus');
  const tzWrapEl = root.querySelector('#fc-tz-wrap');
  const tzSelectEl = root.querySelector('#fc-tz-select');
  const btnFormat = root.querySelector('#fc-toggle-format');
  const btnSeconds = root.querySelector('#fc-toggle-seconds');
  const birdGroupEl = root.querySelector('#fc-bird-group');
  const btnBirdAuto = root.querySelector('#fc-toggle-bird');
  const btnBirdPreview = root.querySelector('#fc-preview-bird');
  const btnSound = root.querySelector('#fc-toggle-sound');
  const btnFullscreen = root.querySelector('#fc-toggle-fullscreen');

  const presetBtns = [...root.querySelectorAll('[data-focus-preset]')];
  const customFormEl = root.querySelector('#fc-custom-form');
  const customInputEl = root.querySelector('#fc-custom-minutes');
  const btnFocusToggle = root.querySelector('#fc-focus-toggle');
  const btnFocusReset = root.querySelector('#fc-focus-reset');

  const tileEls = ['hh', 'mm', 'ss'].map(id => root.querySelector(`[data-tile="${id}"]`));

  // Load persisted UI preferences (sound is ALWAYS default OFF on fresh load)
  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return typeof parsed === 'object' && parsed ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        hour12: state.hour12,
        showSeconds: state.showSeconds,
        tz: state.tz,
        birdAuto: state.birdAuto,
      }));
    } catch (_) {
      // Ignore storage failures (private browsing / disabled storage)
    }
  }

  const saved = loadPrefs();
  const validTz = TIMEZONES.some(z => z.id === saved.tz) ? saved.tz : 'local';

  const state = {
    mode: 'clock', // 'clock' | 'focus'
    hour12: Boolean(saved.hour12),
    showSeconds: saved.showSeconds !== undefined ? Boolean(saved.showSeconds) : true,
    tz: validTz,
    birdAuto: saved.birdAuto !== undefined ? Boolean(saved.birdAuto) : true,
    birdPlaying: false,
    birdAction: null,
    birdTarget: null,
    birdNextIndex: 0,
    birdPlayCount: 0,
    lastClockSec: null,
    lastClockMinute: null,
    sound: false, // STRICTLY default muted
    pseudoFullscreen: false,
    focusTotalSec: 25 * 60,
    focusRemainingSec: 25 * 60,
    focusRunning: false,
    focusDone: false,
    focusEndAt: 0,
    lastDigits: ['', '', '', '', '', ''],
    lastAmPm: '',
    wakeLockActive: false,
  };

  // Populate timezone selector
  TIMEZONES.forEach(item => {
    const opt = document.createElement('option');
    opt.value = item.id;
    opt.textContent = isZh ? item.zh : item.en;
    tzSelectEl.appendChild(opt);
  });
  tzSelectEl.value = state.tz;

  // Build crisp 2-digit Airport DIN SVG inside each unified split-flap card
  function makePairSvg(pairStr) {
    const s = String(pairStr || '00').padStart(2, '0');
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '-12 -79.2 106.4 87.2');
    svg.setAttribute('aria-hidden', 'true');
    const p1 = document.createElementNS(SVG_NS, 'path');
    p1.setAttribute('d', DIGIT_PATHS[s[0]] || DIGIT_PATHS['0']);
    const p2 = document.createElementNS(SVG_NS, 'path');
    p2.setAttribute('d', DIGIT_PATHS[s[1]] || DIGIT_PATHS['0']);
    p2.setAttribute('transform', 'translate(45.2 0)');
    svg.appendChild(p1);
    svg.appendChild(p2);
    return svg;
  }

  function setGlyph(container, pairStr) {
    const s = String(pairStr || '00').padStart(2, '0');
    const paths = container.querySelectorAll('path');
    if (paths.length !== 2) {
      container.replaceChildren(makePairSvg(s));
      return;
    }
    paths[0].setAttribute('d', DIGIT_PATHS[s[0]] || DIGIT_PATHS['0']);
    paths[1].setAttribute('d', DIGIT_PATHS[s[1]] || DIGIT_PATHS['0']);
  }

  const tiles = tileEls.map(el => {
    const topStatic = el.querySelector('.fc-half--top .fc-glyph');
    const bottomStatic = el.querySelector('.fc-half--bottom .fc-glyph');
    const topFlap = el.querySelector('.fc-flap--top .fc-glyph');
    const bottomFlap = el.querySelector('.fc-flap--bottom .fc-glyph');
    return {
      el,
      topStatic,
      bottomStatic,
      topFlap,
      bottomFlap,
      value: null,
      timer: 0,
    };
  });

  // Web Audio mechanical split-flap clack (only instantiated if user enables Sound)
  let audioCtx = null;
  let noiseBuffer = null;

  function ensureAudio() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
      const length = Math.floor(audioCtx.sampleRate * 0.028);
      noiseBuffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.28));
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playMechanicalClick(delaySec = 0) {
    if (!state.sound) return;
    const ctx = ensureAudio();
    if (!ctx || !noiseBuffer) return;
    try {
      const t0 = ctx.currentTime + delaySec;

      // Crisp short split-flap snap (filtered noise)
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1450, t0);
      filter.Q.setValueAtTime(1.8, t0);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.06, t0);
      nGain.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.022);
      noise.connect(filter).connect(nGain).connect(ctx.destination);
      noise.start(t0);
      noise.stop(t0 + 0.026);

      // Subtle low-mid card impact body
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(215, t0);
      osc.frequency.exponentialRampToValueAtTime(92, t0 + 0.024);
      const oGain = ctx.createGain();
      oGain.gain.setValueAtTime(0.04, t0);
      oGain.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.026);
      osc.connect(oGain).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.028);
    } catch (_) {
      // Audio playback blocked or unavailable
    }
  }

  function playCompletionCadence() {
    if (!state.sound) return;
    playMechanicalClick(0);
    playMechanicalClick(0.11);
    playMechanicalClick(0.22);
  }

  function playBirdSound(actionId) {
    if (!state.sound) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    playMechanicalClick(0.02);
    try {
      const t0 = ctx.currentTime + 0.42;
      const playTone = (freqStart, freqEnd, offset, dur, peak) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freqStart, t0 + offset);
        osc.frequency.exponentialRampToValueAtTime(freqEnd, t0 + offset + dur);
        gain.gain.setValueAtTime(0.0005, t0 + offset);
        gain.gain.linearRampToValueAtTime(peak, t0 + offset + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0005, t0 + offset + dur);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t0 + offset);
        osc.stop(t0 + offset + dur + 0.01);
      };
      if (actionId === 'wing') {
        playTone(784, 1046, 0, 0.11, 0.032);
        playTone(988, 1318, 0.13, 0.14, 0.03);
      } else if (actionId === 'cough') {
        playTone(540, 390, 0, 0.075, 0.03);
        playTone(490, 350, 0.11, 0.085, 0.028);
      } else {
        playTone(1046, 1244, 0, 0.09, 0.03);
        playTone(880, 740, 0.12, 0.13, 0.032);
      }
    } catch (_) {
      // Ignore audio errors
    }
    playMechanicalClick(1.74);
  }

  // 3-Action Cuckoo Bird Sprite Engine (Peek / Wing / Cough)
  const birdSheets = new Map();
  let birdRaf = 0;
  let birdReducedTimer = 0;
  let birdPlayToken = 0;

  function loadBirdSheet(action) {
    if (birdSheets.has(action.id)) return birdSheets.get(action.id);
    const p = new Promise(resolve => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (img.decode) {
          img.decode().catch(() => {}).finally(() => resolve(img));
        } else {
          resolve(img);
        }
      };
      img.onerror = () => resolve(null);
      img.src = action.src;
    });
    birdSheets.set(action.id, p);
    return p;
  }

  function preloadBirdSheets() {
    BIRD_ACTIONS.forEach(a => loadBirdSheet(a));
  }

  function drawBirdFrame(canvas, sheet, frameIndex) {
    const ctx = canvas.getContext('2d');
    if (!ctx || !sheet) return;
    const clamped = Math.max(0, Math.min(BIRD_FRAMES - 1, frameIndex));
    ctx.clearRect(0, 0, BIRD_FW, BIRD_FH);
    const [topFrac, botFrac] = doorPose(clamped);
    if (topFrac >= 1 && botFrac >= 1) return;
    if (clamped < BIRD_FIRST_FRAME || clamped > BIRD_LAST_FRAME) return;
    const slot = clamped - BIRD_FIRST_FRAME;
    const row = Math.floor(slot / BIRD_COLS);
    const col = slot % BIRD_COLS;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      sheet,
      col * BIRD_FW,
      row * BIRD_FH,
      BIRD_FW,
      BIRD_FH,
      0,
      0,
      BIRD_FW,
      BIRD_FH
    );
    if (topFrac > 0) {
      ctx.clearRect(0, 0, BIRD_FW, Math.round((BIRD_FH * topFrac) / 2));
    }
    if (botFrac > 0) {
      const bh = Math.round((BIRD_FH * botFrac) / 2);
      ctx.clearRect(0, BIRD_FH - bh, BIRD_FW, bh);
    }
  }

  function stopBird() {
    birdPlayToken++;
    if (birdRaf) {
      cancelAnimationFrame(birdRaf);
      birdRaf = 0;
    }
    if (birdReducedTimer) {
      clearTimeout(birdReducedTimer);
      birdReducedTimer = 0;
    }
    const ctxM = birdCanvasMinutes.getContext('2d');
    const ctxS = birdCanvasSeconds.getContext('2d');
    if (ctxM) ctxM.clearRect(0, 0, BIRD_FW, BIRD_FH);
    if (ctxS) ctxS.clearRect(0, 0, BIRD_FW, BIRD_FH);
    pairMinutesEl.classList.remove('is-bird-active');
    pairSecondsEl.classList.remove('is-bird-active');
    birdPillEl.classList.remove('is-active');
    state.birdPlaying = false;
    state.birdAction = null;
    state.birdTarget = null;
  }

  async function playBird(opts = {}) {
    const reason = opts.reason || 'manual';
    if (document.hidden) return false;
    if (reason === 'minute' && (!state.birdAuto || reducedMotion.matches)) return false;

    const chosenIndex = Number.isInteger(opts.index)
      ? ((opts.index % BIRD_ACTIONS.length) + BIRD_ACTIONS.length) % BIRD_ACTIONS.length
      : state.birdNextIndex;
    const action = BIRD_ACTIONS[chosenIndex];
    state.birdNextIndex = (chosenIndex + 1) % BIRD_ACTIONS.length;

    stopBird();
    const myToken = ++birdPlayToken;

    const useSecondsChamber = state.mode === 'focus' || state.showSeconds;
    const targetPair = useSecondsChamber ? pairSecondsEl : pairMinutesEl;
    const targetCanvas = useSecondsChamber ? birdCanvasSeconds : birdCanvasMinutes;

    const sheet = await loadBirdSheet(action);
    if (myToken !== birdPlayToken || !sheet || document.hidden) return false;

    state.birdPlaying = true;
    state.birdAction = action.id;
    state.birdTarget = useSecondsChamber ? 'seconds' : 'minutes';
    state.birdPlayCount++;

    const labelText = isZh ? action.zh : action.en.toUpperCase();
    birdPillEl.textContent = `${labelText} · ${chosenIndex + 1}/3`;
    birdPillEl.classList.add('is-active');
    targetPair.classList.add('is-bird-active');

    playBirdSound(action.id);

    if (reducedMotion.matches) {
      drawBirdFrame(targetCanvas, sheet, 24);
      birdReducedTimer = window.setTimeout(() => {
        if (myToken === birdPlayToken) stopBird();
      }, 1500);
      return true;
    }

    const startTime = performance.now();
    const step = now => {
      if (myToken !== birdPlayToken || document.hidden) return;
      const elapsed = now - startTime;
      if (elapsed >= BIRD_DURATION_MS) {
        stopBird();
        return;
      }
      const frame = Math.min(BIRD_FRAMES - 1, Math.floor((elapsed / BIRD_DURATION_MS) * BIRD_FRAMES));
      drawBirdFrame(targetCanvas, sheet, frame);
      birdRaf = requestAnimationFrame(step);
    };
    drawBirdFrame(targetCanvas, sheet, 0);
    birdRaf = requestAnimationFrame(step);
    return true;
  }

  // Animate a single split-flap tile
  function updateTile(tile, nextDigit, animate, soundStaggerIndex) {
    const prev = tile.value;
    if (prev === nextDigit) return false;

    if (tile.timer) {
      clearTimeout(tile.timer);
      tile.timer = 0;
    }

    if (!animate || prev === null || reducedMotion.matches) {
      tile.el.classList.remove('is-flipping');
      setGlyph(tile.topStatic, nextDigit);
      setGlyph(tile.bottomStatic, nextDigit);
      setGlyph(tile.topFlap, nextDigit);
      setGlyph(tile.bottomFlap, nextDigit);
      tile.value = nextDigit;
      return false;
    }

    // Prepare 4-layer 3D flip
    tile.el.classList.remove('is-flipping');
    setGlyph(tile.topStatic, nextDigit);
    setGlyph(tile.bottomStatic, prev);
    setGlyph(tile.topFlap, prev);
    setGlyph(tile.bottomFlap, nextDigit);

    // Force reflow cleanly for back-to-back flips
    void tile.el.offsetWidth;
    tile.el.classList.add('is-flipping');
    tile.value = nextDigit;

    playMechanicalClick(Math.min(soundStaggerIndex, 4) * 0.022);

    tile.timer = window.setTimeout(() => {
      setGlyph(tile.bottomStatic, nextDigit);
      tile.el.classList.remove('is-flipping');
      tile.timer = 0;
    }, 490);

    return true;
  }

  // Icons for Day / Night / Focus
  const SUN_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="8" r="3" fill="currentColor" stroke="none"/><path d="M8 1.5v1.8M8 12.7v1.8M1.5 8h1.8M12.7 8h1.8M3.4 3.4l1.3 1.3M11.3 11.3l1.3 1.3M12.6 3.4l-1.3 1.3M4.7 11.3l-1.3 1.3"/></svg>';
  const MOON_SVG = '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M12.6 10.2A5.3 5.3 0 0 1 5.8 3.4a5.4 5.4 0 1 0 6.8 6.8Z"/></svg>';
  const TIMER_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="9" r="5.2"/><path d="M8 6.2V9l2 1.2M6 2h4"/></svg>';

  function resolveEffectiveTz() {
    if (state.tz !== 'local') return state.tz;
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    } catch (_) {
      return 'UTC';
    }
  }

  function formatUtcOffset(date, timeZone) {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone,
        timeZoneName: 'shortOffset',
      }).formatToParts(date);
      const tzPart = parts.find(p => p.type === 'timeZoneName');
      const raw = (tzPart && tzPart.value) || 'GMT';
      if (raw === 'GMT' || raw === 'UTC') return 'UTC+00:00';
      const m = raw.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
      if (!m) return raw.replace('GMT', 'UTC');
      return `UTC${m[1]}${m[2].padStart(2, '0')}:${m[3] || '00'}`;
    } catch (_) {
      return 'UTC';
    }
  }

  function formatDateLine(date, timeZone) {
    try {
      if (isZh) {
        return new Intl.DateTimeFormat('zh-CN', {
          timeZone,
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          weekday: 'short',
        }).format(date);
      }
      return new Intl.DateTimeFormat('en-US', {
        timeZone,
        weekday: 'short',
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      }).format(date).toUpperCase();
    } catch (_) {
      return '';
    }
  }

  function getClockSnapshot(date) {
    const tz = resolveEffectiveTz();
    const parts24 = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour12: false,
      hourCycle: 'h23',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).formatToParts(date);
    const get24 = type => {
      const part = parts24.find(p => p.type === type);
      return (part && part.value) || '00';
    };
    const h24 = Number(get24('hour')) % 24;
    const min = get24('minute').padStart(2, '0');
    const sec = get24('second').padStart(2, '0');

    let hh = String(h24).padStart(2, '0');
    let ampm = '';
    if (state.hour12) {
      ampm = h24 >= 12 ? 'PM' : 'AM';
      const h12 = h24 % 12 || 12;
      hh = String(h12).padStart(2, '0');
    }

    const isDay = h24 >= 6 && h24 < 19;
    const tzEntry = TIMEZONES.find(z => z.id === state.tz);
    let cityText = tzEntry ? (isZh ? tzEntry.codeZh : tzEntry.codeEn) : tz;
    if (state.tz === 'local') {
      const shortZone = tz.includes('/') ? tz.split('/').pop().replace(/_/g, ' ') : tz;
      cityText = isZh ? `${I18N.localCity} · ${shortZone}` : `${I18N.localCity} · ${shortZone.toUpperCase()}`;
    }

    return {
      cards: [hh, min, sec],
      digits: [hh[0], hh[1], min[0], min[1], sec[0], sec[1]],
      ampm,
      isDay,
      cityText,
      utcText: formatUtcOffset(date, tz),
      dateText: formatDateLine(date, tz),
      readable: state.showSeconds
        ? `${hh}:${min}:${sec}${ampm ? ' ' + ampm : ''}`
        : `${hh}:${min}${ampm ? ' ' + ampm : ''}`,
    };
  }

  function getFocusSnapshot() {
    const rem = Math.max(0, state.focusRemainingSec);
    const h = Math.floor(rem / 3600);
    const m = Math.floor((rem % 3600) / 60);
    const s = rem % 60;
    const hh = String(h).padStart(2, '0');
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    const showHours = rem >= 3600 || state.focusTotalSec >= 3600;
    return {
      cards: [hh, mm, ss],
      digits: [hh[0], hh[1], mm[0], mm[1], ss[0], ss[1]],
      showHours,
      ratio: state.focusTotalSec > 0 ? rem / state.focusTotalSec : 0,
      readable: showHours ? `${hh}:${mm}:${ss}` : `${mm}:${ss}`,
    };
  }

  function render(animate = true) {
    if (state.mode === 'clock') {
      const nowDate = new Date();
      const nowSec = Math.floor(nowDate.getTime() / 1000);
      const nowMinute = Math.floor(nowDate.getTime() / 60000);
      const secOfMin = ((nowSec % 60) + 60) % 60;
      const consecutiveSec = state.lastClockSec !== null && nowSec === state.lastClockSec + 1;
      const crossedMinute = animate && state.lastClockMinute !== null && nowMinute === state.lastClockMinute + 1;
      state.lastClockSec = nowSec;
      state.lastClockMinute = nowMinute;

      // Cross-minute bird choreography matching App CuckooClock:
      // - With seconds shown: starts at :59 so doors open on 59, bird peaks across :00 (while Minutes flips), closes onto 00
      // - With seconds hidden (compact HH:MM): triggers on minute rollover in Minutes chamber
      const cueAt59 = animate && state.showSeconds && consecutiveSec && secOfMin === 59 && state.birdAuto && !state.birdPlaying && !reducedMotion.matches;
      const cueCompact = !state.showSeconds && crossedMinute && state.birdAuto && !state.birdPlaying && !reducedMotion.matches;
      const willPlayBirdNow = cueAt59 || cueCompact;

      const snap = getClockSnapshot(nowDate);
      groupHoursEl.hidden = false;
      colonHmEl.hidden = false;
      groupMinutesEl.hidden = false;
      colonMsEl.hidden = !state.showSeconds;
      groupSecondsEl.hidden = !state.showSeconds;
      boardEl.classList.toggle('is-compact', !state.showSeconds);
      boardEl.classList.remove('is-done');
      pairSecondsEl.classList.add('fc-pair--interactive');
      pairSecondsEl.title = I18N.birdPreviewTitle;
      pairMinutesEl.classList.toggle('fc-pair--interactive', !state.showSeconds);
      pairMinutesEl.title = state.showSeconds ? '' : I18N.birdPreviewTitle;

      labelHoursEl.textContent = I18N.hours;
      labelMinutesEl.textContent = I18N.minutes;
      labelSecondsEl.textContent = I18N.seconds;

      if (state.hour12) {
        ampmEl.hidden = false;
        ampmEl.textContent = snap.ampm;
      } else {
        ampmEl.hidden = true;
      }

      dnIconEl.innerHTML = snap.isDay ? SUN_SVG : MOON_SVG;
      dnIconEl.setAttribute('aria-label', snap.isDay ? I18N.dayLabel : I18N.nightLabel);
      cityLabelEl.textContent = snap.cityText;
      utcBadgeEl.textContent = snap.utcText;
      dateReadoutEl.textContent = snap.dateText;

      progressWrapEl.classList.remove('is-visible');
      focusBannerEl.classList.remove('is-visible');
      focusBannerEl.textContent = '';

      let flipIndex = 0;
      for (let i = 0; i < 3; i++) {
        const coveredByBird =
          (state.birdPlaying && ((i === 2 && state.birdTarget === 'seconds') || (i === 1 && state.birdTarget === 'minutes'))) ||
          (cueAt59 && i === 2) ||
          (cueCompact && i === 1);
        const visibleCard = i < 2 || state.showSeconds;
        const shouldAnimate = animate && visibleCard && !coveredByBird;
        if (updateTile(tiles[i], snap.cards[i], shouldAnimate, flipIndex)) {
          flipIndex++;
        }
      }
      state.lastDigits = snap.digits;
      state.lastAmPm = snap.ampm;
      srTimeEl.textContent = snap.readable;

      if (willPlayBirdNow) {
        const targetMinute = cueAt59 ? nowMinute + 1 : nowMinute;
        playBird({ reason: 'minute', index: ((targetMinute % BIRD_ACTIONS.length) + BIRD_ACTIONS.length) % BIRD_ACTIONS.length });
      }
    } else {
      const snap = getFocusSnapshot();
      groupHoursEl.hidden = !snap.showHours;
      colonHmEl.hidden = !snap.showHours;
      groupMinutesEl.hidden = false;
      colonMsEl.hidden = false;
      groupSecondsEl.hidden = false;
      boardEl.classList.toggle('is-compact', !snap.showHours);
      boardEl.classList.toggle('is-done', state.focusDone);
      pairSecondsEl.classList.remove('fc-pair--interactive');
      pairSecondsEl.title = '';
      pairMinutesEl.classList.remove('fc-pair--interactive');
      pairMinutesEl.title = '';
      ampmEl.hidden = true;

      labelHoursEl.textContent = I18N.hours;
      labelMinutesEl.textContent = I18N.minutes;
      labelSecondsEl.textContent = I18N.seconds;

      dnIconEl.innerHTML = TIMER_SVG;
      dnIconEl.setAttribute('aria-label', I18N.focusHeading);
      cityLabelEl.textContent = I18N.focusHeading;
      const totalMin = Math.round(state.focusTotalSec / 60);
      utcBadgeEl.textContent = state.focusRunning
        ? I18N.focusRunning
        : (state.focusDone ? '00:00' : `${totalMin} MIN · ${I18N.focusPaused}`);
      dateReadoutEl.textContent = formatDateLine(new Date(), resolveEffectiveTz());

      progressWrapEl.classList.add('is-visible');
      progressFillEl.style.transform = `scaleX(${Math.max(0, Math.min(1, snap.ratio))})`;
      focusBannerEl.textContent = state.focusDone ? I18N.focusDone : '';
      focusBannerEl.classList.toggle('is-visible', state.focusDone);

      let flipIndex = 0;
      const startIdx = snap.showHours ? 0 : 1;
      for (let i = 0; i < 3; i++) {
        const shouldAnimate = animate && i >= startIdx;
        if (updateTile(tiles[i], snap.cards[i], shouldAnimate, flipIndex)) {
          flipIndex++;
        }
      }
      state.lastDigits = snap.digits;
      state.lastAmPm = '';
      srTimeEl.textContent = snap.readable;
    }
  }

  function syncControlUI() {
    const isFocus = state.mode === 'focus';
    btnModeClock.setAttribute('aria-pressed', String(!isFocus));
    btnModeFocus.setAttribute('aria-pressed', String(isFocus));
    focusControlsEl.hidden = !isFocus;
    tzWrapEl.hidden = isFocus;
    btnFormat.hidden = isFocus;
    btnSeconds.hidden = isFocus;
    birdGroupEl.hidden = isFocus;

    btnFormat.setAttribute('aria-pressed', String(state.hour12));
    btnFormat.querySelector('[data-label]').textContent = state.hour12 ? '12H' : '24H';

    btnSeconds.setAttribute('aria-pressed', String(state.showSeconds));
    btnSeconds.querySelector('[data-label]').textContent = state.showSeconds ? I18N.secOn : I18N.secOff;

    btnBirdAuto.setAttribute('aria-pressed', String(state.birdAuto));
    btnBirdAuto.querySelector('[data-label]').textContent = I18N.birdLabel;

    btnSound.setAttribute('aria-pressed', String(state.sound));
    btnSound.querySelector('[data-label]').textContent = state.sound ? I18N.soundOn : I18N.soundOff;

    const fs = isFullscreenActive();
    root.classList.toggle('is-fullscreen', fs);
    btnFullscreen.setAttribute('aria-pressed', String(fs));
    btnFullscreen.querySelector('[data-label]').textContent = fs ? I18N.fullscreenExit : I18N.fullscreenEnter;

    // Focus presets active state
    const currentMin = Math.round(state.focusTotalSec / 60);
    presetBtns.forEach(btn => {
      const presetMin = Number(btn.dataset.focusPreset);
      btn.setAttribute('aria-pressed', String(presetMin === currentMin));
    });

    const toggleLabel = btnFocusToggle.querySelector('[data-label]');
    if (state.focusRunning) {
      toggleLabel.textContent = I18N.pause;
      btnFocusToggle.setAttribute('aria-pressed', 'true');
    } else if (state.focusRemainingSec < state.focusTotalSec && state.focusRemainingSec > 0) {
      toggleLabel.textContent = I18N.resume;
      btnFocusToggle.setAttribute('aria-pressed', 'false');
    } else {
      toggleLabel.textContent = I18N.start;
      btnFocusToggle.setAttribute('aria-pressed', 'false');
    }

    wakeLockPillEl.classList.toggle('is-active', state.wakeLockActive);
  }

  // Drift-free wall-clock scheduling loop
  let tickTimer = 0;

  function scheduleNextTick() {
    if (tickTimer) clearTimeout(tickTimer);
    if (state.mode === 'clock') {
      const delay = 1000 - (Date.now() % 1000) + 16;
      tickTimer = window.setTimeout(() => {
        if (!document.hidden) render(true);
        scheduleNextTick();
      }, delay);
    } else if (state.focusRunning) {
      const remainingMs = Math.max(0, state.focusEndAt - Date.now());
      const nextSec = Math.ceil(remainingMs / 1000);
      if (nextSec !== state.focusRemainingSec) {
        state.focusRemainingSec = nextSec;
        if (nextSec <= 0) {
          state.focusRemainingSec = 0;
          state.focusRunning = false;
          state.focusDone = true;
          render(true);
          syncControlUI();
          playCompletionCadence();
          if (state.birdAuto && !reducedMotion.matches) {
            playBird({ reason: 'focus-done' });
          }
          syncWakeLock();
          return;
        }
        render(true);
      }
      const nextDelay = Math.max(80, Math.min(250, remainingMs % 1000 || 200));
      tickTimer = window.setTimeout(scheduleNextTick, nextDelay);
    }
  }

  // Screen Wake Lock API (graceful degradation when unsupported)
  let wakeLockSentinel = null;

  async function syncWakeLock() {
    const shouldHold = isFullscreenActive() || (state.mode === 'focus' && state.focusRunning);
    if (!('wakeLock' in navigator) || !navigator.wakeLock) {
      state.wakeLockActive = false;
      wakeLockPillEl.classList.remove('is-active');
      return;
    }
    if (shouldHold && document.visibilityState === 'visible') {
      if (wakeLockSentinel) return;
      try {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
        state.wakeLockActive = true;
        wakeLockPillEl.classList.add('is-active');
        wakeLockSentinel.addEventListener('release', () => {
          wakeLockSentinel = null;
          state.wakeLockActive = false;
          wakeLockPillEl.classList.remove('is-active');
        });
      } catch (_) {
        state.wakeLockActive = false;
        wakeLockPillEl.classList.remove('is-active');
      }
    } else if (wakeLockSentinel) {
      try {
        await wakeLockSentinel.release();
      } catch (_) {
        // ignore
      }
      wakeLockSentinel = null;
      state.wakeLockActive = false;
      wakeLockPillEl.classList.remove('is-active');
    }
  }

  // Fullscreen management (native + CSS pseudo-fullscreen fallback)
  let idleTimer = 0;

  function isFullscreenActive() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement || state.pseudoFullscreen);
  }

  function bumpActivity() {
    root.classList.remove('is-idle');
    if (idleTimer) clearTimeout(idleTimer);
    if (isFullscreenActive()) {
      idleTimer = window.setTimeout(() => {
        const activeEl = document.activeElement;
        const tag = ((activeEl && activeEl.tagName) || '').toLowerCase();
        if (isFullscreenActive() && tag !== 'input' && tag !== 'select') {
          root.classList.add('is-idle');
        }
      }, 3500);
    }
  }

  async function toggleFullscreen() {
    if (isFullscreenActive()) {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen().catch(() => {});
      } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
      if (state.pseudoFullscreen) {
        state.pseudoFullscreen = false;
        root.classList.remove('is-pseudo-fullscreen');
        document.body.style.overflow = '';
      }
      root.classList.remove('is-idle');
      syncControlUI();
      syncWakeLock();
      return;
    }

    const req = root.requestFullscreen || root.webkitRequestFullscreen;
    if (req) {
      try {
        await req.call(root);
        syncControlUI();
        bumpActivity();
        syncWakeLock();
        return;
      } catch (_) {
        // Fall back to CSS pseudo-fullscreen below
      }
    }
    state.pseudoFullscreen = true;
    root.classList.add('is-pseudo-fullscreen');
    document.body.style.overflow = 'hidden';
    syncControlUI();
    bumpActivity();
    syncWakeLock();
  }

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && !state.pseudoFullscreen) {
      root.classList.remove('is-idle');
    }
    syncControlUI();
    bumpActivity();
    syncWakeLock();
  });

  document.addEventListener('webkitfullscreenchange', () => {
    syncControlUI();
    bumpActivity();
    syncWakeLock();
  });

  // Actions
  function setMode(nextMode) {
    if (state.mode === nextMode) return;
    stopBird();
    if (state.mode === 'focus' && state.focusRunning) {
      // Pause focus cleanly when returning to live clock
      state.focusRemainingSec = Math.max(0, Math.ceil((state.focusEndAt - Date.now()) / 1000));
      state.focusRunning = false;
    }
    state.mode = nextMode;
    syncControlUI();
    render(true);
    scheduleNextTick();
    syncWakeLock();
  }

  function toggleFormat() {
    state.hour12 = !state.hour12;
    savePrefs();
    syncControlUI();
    render(true);
  }

  function toggleSeconds() {
    stopBird();
    state.showSeconds = !state.showSeconds;
    savePrefs();
    syncControlUI();
    render(false);
  }

  function toggleBirdAuto() {
    state.birdAuto = !state.birdAuto;
    savePrefs();
    syncControlUI();
    if (!state.birdAuto) {
      stopBird();
    }
  }

  function toggleSound() {
    state.sound = !state.sound;
    if (state.sound) {
      ensureAudio();
      playMechanicalClick(0);
    }
    syncControlUI();
  }

  function setFocusMinutes(minutes) {
    const clamped = Math.max(1, Math.min(180, Math.round(minutes)));
    state.focusRunning = false;
    state.focusDone = false;
    state.focusTotalSec = clamped * 60;
    state.focusRemainingSec = clamped * 60;
    customInputEl.value = String(clamped);
    syncControlUI();
    render(true);
    scheduleNextTick();
    syncWakeLock();
  }

  function toggleFocusRun() {
    if (state.mode !== 'focus') return;
    if (state.focusRunning) {
      state.focusRemainingSec = Math.max(0, Math.ceil((state.focusEndAt - Date.now()) / 1000));
      state.focusRunning = false;
    } else {
      if (state.focusRemainingSec <= 0) {
        state.focusRemainingSec = state.focusTotalSec;
      }
      state.focusDone = false;
      state.focusRunning = true;
      state.focusEndAt = Date.now() + state.focusRemainingSec * 1000;
    }
    syncControlUI();
    render(false);
    scheduleNextTick();
    syncWakeLock();
  }

  function resetFocus() {
    state.focusRunning = false;
    state.focusDone = false;
    state.focusRemainingSec = state.focusTotalSec;
    syncControlUI();
    render(true);
    scheduleNextTick();
    syncWakeLock();
  }

  // Wire Event Listeners
  btnModeClock.addEventListener('click', () => setMode('clock'));
  btnModeFocus.addEventListener('click', () => setMode('focus'));

  tzSelectEl.addEventListener('change', () => {
    state.tz = tzSelectEl.value;
    savePrefs();
    render(true);
  });

  btnFormat.addEventListener('click', toggleFormat);
  btnSeconds.addEventListener('click', toggleSeconds);
  btnBirdAuto.addEventListener('click', toggleBirdAuto);
  btnBirdPreview.addEventListener('click', () => {
    if (state.mode === 'clock') playBird({ reason: 'manual' });
  });
  pairSecondsEl.addEventListener('click', () => {
    if (state.mode === 'clock' && state.showSeconds) playBird({ reason: 'manual' });
  });
  pairMinutesEl.addEventListener('click', () => {
    if (state.mode === 'clock' && !state.showSeconds) playBird({ reason: 'manual' });
  });
  btnSound.addEventListener('click', toggleSound);
  btnFullscreen.addEventListener('click', toggleFullscreen);

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => setFocusMinutes(Number(btn.dataset.focusPreset)));
  });

  customFormEl.addEventListener('submit', e => {
    e.preventDefault();
    const val = Number(customInputEl.value);
    if (Number.isFinite(val) && val >= 1) {
      setFocusMinutes(val);
    }
  });

  btnFocusToggle.addEventListener('click', toggleFocusRun);
  btnFocusReset.addEventListener('click', resetFocus);

  // Activity tracking for fullscreen idle auto-fade
  ['mousemove', 'mousedown', 'touchstart', 'keydown'].forEach(ev => {
    document.addEventListener(ev, bumpActivity, { passive: true });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target;
    const tag = ((target && target.tagName) || '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || Boolean(target && target.isContentEditable);

    if (e.key === 'Escape' && state.pseudoFullscreen) {
      e.preventDefault();
      toggleFullscreen();
      return;
    }

    if (isTyping) return;

    const k = e.key.toLowerCase();
    if (k === 'f') {
      e.preventDefault();
      toggleFullscreen();
    } else if (k === 't' && state.mode === 'clock') {
      e.preventDefault();
      toggleFormat();
    } else if (k === 's' && state.mode === 'clock') {
      e.preventDefault();
      toggleSeconds();
    } else if (k === 'b' && state.mode === 'clock') {
      e.preventDefault();
      playBird({ reason: 'manual' });
    } else if (k === 'm') {
      e.preventDefault();
      toggleSound();
    } else if (k === 'r' && state.mode === 'focus') {
      e.preventDefault();
      resetFocus();
    } else if (e.code === 'Space' && state.mode === 'focus') {
      if (tag === 'button' || tag === 'a') return;
      e.preventDefault();
      toggleFocusRun();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopBird();
      return;
    }
    if (document.visibilityState === 'visible') {
      if (state.mode === 'focus' && state.focusRunning) {
        const rem = Math.max(0, Math.ceil((state.focusEndAt - Date.now()) / 1000));
        state.focusRemainingSec = rem;
        if (rem <= 0) {
          state.focusRunning = false;
          state.focusDone = true;
          syncControlUI();
        }
      }
      state.lastClockSec = Math.floor(Date.now() / 1000);
      state.lastClockMinute = Math.floor(Date.now() / 60000);
      render(false);
      scheduleNextTick();
      syncWakeLock();
    }
  });

  // Initial Paint (instant, zero flip flash)
  syncControlUI();
  render(false);
  scheduleNextTick();
  window.setTimeout(preloadBirdSheets, 350);

  // Read-only diagnostic & preview hook for QA verification
  window.tockettFlipClock = {
    previewBird: (index) => playBird({ reason: 'manual', index }),
    triggerMinuteRollover: (minuteNum) => playBird({ reason: 'minute', index: ((minuteNum % BIRD_ACTIONS.length) + BIRD_ACTIONS.length) % BIRD_ACTIONS.length }),
    getState: () => ({
      mode: state.mode,
      hour12: state.hour12,
      showSeconds: state.showSeconds,
      tz: state.tz,
      effectiveTz: resolveEffectiveTz(),
      birdAuto: state.birdAuto,
      birdPlaying: state.birdPlaying,
      birdAction: state.birdAction,
      birdTarget: state.birdTarget,
      birdNextIndex: state.birdNextIndex,
      birdPlayCount: state.birdPlayCount,
      sound: state.sound,
      fullscreen: isFullscreenActive(),
      pseudoFullscreen: state.pseudoFullscreen,
      focusTotalSec: state.focusTotalSec,
      focusRemainingSec: state.focusRemainingSec,
      focusRunning: state.focusRunning,
      focusDone: state.focusDone,
      digits: state.lastDigits.join(''),
      ampm: state.lastAmPm,
      wakeLockSupported: Boolean('wakeLock' in navigator && navigator.wakeLock),
      wakeLockActive: state.wakeLockActive,
    }),
  };
})();
