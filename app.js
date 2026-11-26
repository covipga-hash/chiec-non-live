/* Chiếc Nón Kỳ Diệu — TikTok Live Interactive Overlay Game (1080x1920)
 * Static vanilla JS — works via http://localhost:3000 and direct file:// open.
 * Virtual points only (entertainment only, not real money).
 */
(function (global) {
  'use strict';

  /* EMBEDDED_PHRASES_START */
  const EMBEDDED_PHRASES = [
    {
      "id": 1,
      "phrase": "UỐNG NƯỚC NHỚ NGUỒN",
      "topic": "Thành ngữ",
      "hint": "Lòng biết ơn những người đã tạo dựng thành quả cho mình"
    },
    {
      "id": 2,
      "phrase": "ĂN QUẢ NHỚ KẺ TRỒNG CÂY",
      "topic": "Thành ngữ",
      "hint": "Nhắc nhở biết ơn công lao của người đi trước"
    },
    {
      "id": 3,
      "phrase": "CÓ CÔNG MÀI SẮT CÓ NGÀY NÊN KIM",
      "topic": "Thành ngữ",
      "hint": "Kiên trì bền bỉ rèn luyện ắt sẽ đạt thành công"
    },
    {
      "id": 4,
      "phrase": "GẦN MỰC THÌ ĐEN GẦN ĐÈN THÌ RẠNG",
      "topic": "Thành ngữ",
      "hint": "Môi trường sống ảnh hưởng rất lớn tới con người"
    },
    {
      "id": 5,
      "phrase": "LÁ LÀNH ĐÙM LÁ RÁCH",
      "topic": "Thành ngữ",
      "hint": "Tinh thần tương thân tương ái giúp đỡ lúc khó khăn"
    },
    {
      "id": 6,
      "phrase": "ĐI MỘT NGÀY ĐÀNG HỌC MỘT SÀNG KHÔN",
      "topic": "Thành ngữ",
      "hint": "Đi nhiều nơi tiếp xúc nhiều giúp mở mang kiến thức"
    },
    {
      "id": 7,
      "phrase": "VỊNH HẠ LONG",
      "topic": "Địa danh Việt Nam",
      "hint": "Di sản thiên nhiên thế giới nổi tiếng ở Quảng Ninh"
    },
    {
      "id": 8,
      "phrase": "PHỐ CỔ HỘI AN",
      "topic": "Địa danh Việt Nam",
      "hint": "Đô thị cổ lung linh đèn lồng tại tỉnh Quảng Nam"
    },
    {
      "id": 9,
      "phrase": "HỒ HOÀN KIẾM",
      "topic": "Địa danh Việt Nam",
      "hint": "Biểu tượng lịch sử gắn với Tháp Rùa giữa lòng Hà Nội"
    },
    {
      "id": 10,
      "phrase": "CỐ ĐÔ HUẾ",
      "topic": "Địa danh Việt Nam",
      "hint": "Kinh thành triều Nguyễn bên dòng sông Hương thơ mộng"
    },
    {
      "id": 11,
      "phrase": "ĐỘNG PHONG NHA",
      "topic": "Địa danh Việt Nam",
      "hint": "Kỳ quan hang động sông ngầm nổi tiếng ở Quảng Bình"
    },
    {
      "id": 12,
      "phrase": "ĐẢO PHÚ QUỐC",
      "topic": "Địa danh Việt Nam",
      "hint": "Hòn đảo ngọc lớn nhất Việt Nam thuộc tỉnh Kiên Giang"
    },
    {
      "id": 13,
      "phrase": "TIẾN QUÂN CA",
      "topic": "Bài hát",
      "hint": "Quốc ca hào hùng của Việt Nam do nhạc sĩ Văn Cao sáng tác"
    },
    {
      "id": 14,
      "phrase": "CHIẾC KHĂN PIÊU",
      "topic": "Bài hát",
      "hint": "Ca khúc mang âm hưởng núi rừng Tây Bắc của Doãn Nho"
    },
    {
      "id": 15,
      "phrase": "NHẬT KÝ CỦA MẸ",
      "topic": "Bài hát",
      "hint": "Bản ballad xúc động về tình mẫu tử của Nguyễn Văn Chung"
    },
    {
      "id": 16,
      "phrase": "BỐN CHỮ LẮM",
      "topic": "Bài hát",
      "hint": "Bản hit rộn ràng giai điệu dân gian đương đại của Trúc Nhân"
    },
    {
      "id": 17,
      "phrase": "EM GÁI MƯA",
      "topic": "Bài hát",
      "hint": "Bản ballad đình đám gắn liền với giọng hát Hương Tràm"
    },
    {
      "id": 18,
      "phrase": "ĐỂ MỊ NÓI CHO MÀ NGHE",
      "topic": "Bài hát",
      "hint": "Ca khúc sôi động lấy cảm hứng từ tác phẩm Vợ Chồng A Phủ"
    },
    {
      "id": 19,
      "phrase": "MẮT BIẾC",
      "topic": "Phim",
      "hint": "Phim tình cảm chuyển thể từ truyện dài của Nguyễn Nhật Ánh"
    },
    {
      "id": 20,
      "phrase": "ĐẤT RỪNG PHƯƠNG NAM",
      "topic": "Phim",
      "hint": "Hành trình tìm cha của cậu bé An ở miền Tây Nam Bộ"
    },
    {
      "id": 21,
      "phrase": "BỐ GIÀ",
      "topic": "Phim",
      "hint": "Phim gia đình cảm động về tình cha con nơi xóm lao động"
    },
    {
      "id": 22,
      "phrase": "NHÀ BÀ NỮ",
      "topic": "Phim",
      "hint": "Phim tâm lý gia đình từng lập kỷ lục phòng vé dịp Tết"
    },
    {
      "id": 23,
      "phrase": "TÔI THẤY HOA VÀNG TRÊN CỎ XANH",
      "topic": "Phim",
      "hint": "Phim tuổi thơ êm đềm lấy bối cảnh vùng quê Phú Yên"
    },
    {
      "id": 24,
      "phrase": "HAI PHƯỢNG",
      "topic": "Phim",
      "hint": "Phim hành động võ thuật kể về hành trình giải cứu con gái"
    },
    {
      "id": 25,
      "phrase": "PHỞ BÒ HÀ NỘI",
      "topic": "Ẩm thực",
      "hint": "Món nước truyền thống nổi tiếng với nước dùng thanh ngọt"
    },
    {
      "id": 26,
      "phrase": "BÚN CHẢ",
      "topic": "Ẩm thực",
      "hint": "Đặc sản thủ đô gồm thịt nướng thơm lừng ăn kèm bún tươi"
    },
    {
      "id": 27,
      "phrase": "BÁNH MÌ SÀI GÒN",
      "topic": "Ẩm thực",
      "hint": "Món ăn đường phố giòn rụm nổi tiếng khắp thế giới"
    },
    {
      "id": 28,
      "phrase": "CƠM TẤM SƯỜN BÌ CHẢ",
      "topic": "Ẩm thực",
      "hint": "Món ăn sáng quen thuộc đậm đà của người miền Nam"
    },
    {
      "id": 29,
      "phrase": "BÚN BÒ HUẾ",
      "topic": "Ẩm thực",
      "hint": "Món bún cay nồng đậm đà hương vị sả ruốc vùng cố đô"
    },
    {
      "id": 30,
      "phrase": "CHẢ CÁ LÃ VỌNG",
      "topic": "Ẩm thực",
      "hint": "Món cá tẩm nghệ rán thơm ăn cùng thì là và mắm tôm"
    },
    {
      "id": 31,
      "phrase": "HỒ CHÍ MINH",
      "topic": "Danh nhân",
      "hint": "Vị lãnh tụ kính yêu khai sinh nước Việt Nam hiện đại"
    },
    {
      "id": 32,
      "phrase": "TRẦN HƯNG ĐẠO",
      "topic": "Danh nhân",
      "hint": "Vị Quốc công Tiết chế ba lần đánh tan quân Nguyên Mông"
    },
    {
      "id": 33,
      "phrase": "NGUYỄN DU",
      "topic": "Danh nhân",
      "hint": "Đại thi hào dân tộc tác giả kiệt tác Truyện Kiều"
    },
    {
      "id": 34,
      "phrase": "HAI BÀ TRƯNG",
      "topic": "Danh nhân",
      "hint": "Hai nữ anh hùng phất cờ khởi nghĩa chống quân Đông Hán"
    },
    {
      "id": 35,
      "phrase": "VÕ NGUYÊN GIÁP",
      "topic": "Danh nhân",
      "hint": "Vị Đại tướng huyền thoại gắn với chiến thắng Điện Biên Phủ"
    },
    {
      "id": 36,
      "phrase": "NGUYỄN TRÃI",
      "topic": "Danh nhân",
      "hint": "Anh hùng dân tộc danh nhân văn hóa tác giả Bình Ngô Đại Cáo"
    }
  ];
  /* EMBEDDED_PHRASES_END */

  const TWO_PI = Math.PI * 2;
  const POINTER_ANGLE = -Math.PI / 2; // Top of the wheel (12 o'clock)
  const SPIN_DURATION_MS = 4500;
  const VOTE_DURATION_SEC = 10;
  // VÒNG QUAY TỰ ĐỘNG (Cơ 27/11): không cần Host bấm Quay — vòng tự quay
  // khi tới lượt quay (sau khi chốt vote, hết lượt, sang vòng mới, lúc mở game).
  const AUTO_SPIN_DELAY_MS = 2800;
  const VOWEL_COST = 100;
  const PHRASE_BONUS = 500;
  const GUESS_CONSONANT_VALUE = 100;
  const MAX_COMMENTS = 28;

  const VOWELS = ['A', 'E', 'I', 'O', 'U', 'Y'];
  const VN_CONSONANTS = ['B', 'C', 'D', 'G', 'H', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'V', 'X'];
  const EXTRA_CONSONANTS = ['F', 'J', 'W', 'Z'];
  const OPTION_KEYS = ['A', 'B', 'C', 'D'];

  const WHEEL_SEGMENTS = [
    { label: '100',      type: 'points',    value: 100,  color: '#e11d48', textColor: '#ffffff' },
    { label: '200',      type: 'points',    value: 200,  color: '#2563eb', textColor: '#ffffff' },
    { label: '300',      type: 'points',    value: 300,  color: '#16a34a', textColor: '#ffffff' },
    { label: 'Mất lượt', type: 'lose_turn', value: 0,    color: '#475569', textColor: '#f8fafc' },
    { label: '400',      type: 'points',    value: 400,  color: '#9333ea', textColor: '#ffffff' },
    { label: '500',      type: 'points',    value: 500,  color: '#ea580c', textColor: '#ffffff' },
    { label: 'Phá sản',  type: 'bankrupt',  value: 0,    color: '#111827', textColor: '#fca5a5' },
    { label: '800',      type: 'points',    value: 800,  color: '#0891b2', textColor: '#ffffff' },
    { label: 'May mắn',  type: 'lucky',     value: 0,    color: '#eab308', textColor: '#1b1035' },
    { label: '1000',     type: 'points',    value: 1000, color: '#db2777', textColor: '#ffffff' },
    { label: 'Nhân 2',   type: 'double',    value: 0,    color: '#10b981', textColor: '#052e16' }
  ];

  const SLICE_ANGLE = TWO_PI / WHEEL_SEGMENTS.length;

  const DEMO_BOT_NAMES = [
    'Minh Anh', 'Tuấn Kiệt', 'Ngọc Hân', 'Hoàng Nam',
    'Thu Thảo', 'Đức Huy', 'Khánh Linh', 'Bảo Châu',
    'Gia Bảo', 'Phương Nhi', 'Quốc Bảo', 'Thanh Trúc',
    'Hải Đăng', 'Lan Anh', 'Tấn Phát', 'Thùy Dương',
    'Nhật Minh', 'Kiều Trang'
  ];

  const DEMO_CHATTER = [
    'Quay trúng 1000 đi host ơi!',
    'Cụm này quen quá nè!',
    'Cố lên cả nhà ơi 🔥',
    'Đừng vào ô Phá sản nha!',
    'Hồi hộp quá đi mất!',
    'Xin vía ô May mắn ✨',
    'Ai dẫn đầu bảng xếp hạng thế?',
    'Nhân 2 điểm vòng đi nào!',
    'Game hay quá host ơi 👏',
    'Bình chọn nhanh kẻo hết 10 giây!'
  ];

  // ─── Pure Utility Functions ───

  function normalizeText(str) {
    return String(str || '')
      .replace(/[đĐ]/g, 'D')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isBaseLetter(ch) {
    const norm = normalizeText(ch);
    return norm.length === 1 && /^[A-Z]$/.test(norm);
  }

  function isVowel(letter) {
    return VOWELS.includes(normalizeText(letter));
  }

  function formatNumber(num) {
    return Number(num || 0).toLocaleString('vi-VN');
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function easeOutCubic(t) {
    const clamped = Math.max(0, Math.min(1, t));
    return 1 - Math.pow(1 - clamped, 3);
  }

  function getSegmentIndexAtRotation(rotation) {
    const rel = ((POINTER_ANGLE - rotation) % TWO_PI + TWO_PI) % TWO_PI;
    return Math.floor(rel / SLICE_ANGLE) % WHEEL_SEGMENTS.length;
  }

  function computeSpinTargetRotation(currentRotation, targetIndex, minTurns) {
    const turns = typeof minTurns === 'number' ? Math.max(5, minTurns) : 5;
    const desiredMod = ((POINTER_ANGLE - (targetIndex + 0.5) * SLICE_ANGLE) % TWO_PI + TWO_PI) % TWO_PI;
    const currentMod = ((currentRotation % TWO_PI) + TWO_PI) % TWO_PI;
    const deltaMod = ((desiredMod - currentMod) + TWO_PI) % TWO_PI;
    return currentRotation + turns * TWO_PI + deltaMod;
  }

  function getPhraseLetterStats(phraseStr, revealedSet) {
    const allLetters = new Set();
    const hiddenLetters = new Set();
    const hiddenConsonants = new Set();
    const hiddenVowels = new Set();

    for (const ch of String(phraseStr || '')) {
      const base = normalizeText(ch);
      if (base.length === 1 && /^[A-Z]$/.test(base)) {
        allLetters.add(base);
        if (!revealedSet.has(base)) {
          hiddenLetters.add(base);
          if (VOWELS.includes(base)) {
            hiddenVowels.add(base);
          } else {
            hiddenConsonants.add(base);
          }
        }
      }
    }

    return {
      allLetters: Array.from(allLetters),
      hiddenLetters: Array.from(hiddenLetters),
      hiddenConsonants: Array.from(hiddenConsonants),
      hiddenVowels: Array.from(hiddenVowels)
    };
  }

  function countHiddenOccurrences(phraseStr, baseLetter, revealedSet) {
    const target = normalizeText(baseLetter);
    if (!target || revealedSet.has(target)) return 0;
    let count = 0;
    for (const ch of String(phraseStr || '')) {
      if (normalizeText(ch) === target) count++;
    }
    return count;
  }

  function parseCommentToVoteKey(text, activeVote, currentPhraseStr) {
    if (!activeVote || activeVote.resolved) return null;
    const raw = String(text || '').trim();
    if (!raw) return null;

    // 1. Exact single letter A/B/C/D maps directly to option A/B/C/D
    const cleanSingle = raw.replace(/[.!?:,]+$/, '').trim();
    if (/^[a-d]$/i.test(cleanSingle)) {
      return cleanSingle.toUpperCase();
    }

    // 2. Single letter matching a displayed option's letter value (for consonant/vowel votes)
    if (activeVote.type === 'consonant' || activeVote.type === 'vowel') {
      const normSingle = normalizeText(cleanSingle);
      if (normSingle.length === 1 && /^[A-Z]$/.test(normSingle)) {
        const matched = activeVote.options.find((o) => normalizeText(o.value) === normSingle);
        if (matched) return matched.key;
      }
    }

    // 3. Full phrase contained in comment during a whole-phrase vote -> correct option
    if (activeVote.type === 'phrase' && currentPhraseStr) {
      const normComment = normalizeText(raw);
      const normTarget = normalizeText(currentPhraseStr);
      if (normTarget && normComment.includes(normTarget)) {
        const correctOpt = activeVote.options.find((o) => o.isCorrect);
        if (correctOpt) return correctOpt.key;
      }
    }

    return null;
  }

  // ─── Application State ───

  const state = {
    phrases: [],
    roundIndex: 0,
    roundPoints: 0,
    revealedLetters: new Set(),
    wheelRotation: computeSpinTargetRotation(0, 0, 5) % TWO_PI,
    isSpinning: false,
    isPaused: false,
    gameEnded: false,
    started: false,
    mode: 'demo', // 'demo' | 'live'
    ttsEnabled: true,
    lastSpokenText: '',
    turnDurationSec: 45,
    turnRemainingSec: 45,
    activeVote: null,
    scores: new Map(), // normalizedKey -> { name, score }
    prevTop3: new Set(),
    likes: 0,
    voteSeq: 0,
    voteCounter: 0,
    ws: null,
    liveConnected: false,
    ably: null,
    ablyConnected: false,
    ablyChannel: null,
    ablyAttachedOnce: false,
    seenMsgIds: new Set(),
    pageLoadTs: Date.now(),
    tiktokConnected: false,
    tiktokUsername: '',
    viewerCount: 0,
    confettiParticles: []
  };

  // Timer handles
  const timers = {
    turnInterval: null,
    voteInterval: null,
    spinRaf: null,
    confettiRaf: null,
    nextRoundTimeout: null,
    demoIdleTimeout: null,
    demoBotVoteInterval: null,
    demoChatterInterval: null,
    voteCloseTimeout: null,
    autoSpinTimeout: null
  };

  // DOM refs (initialized in cacheDom)
  const dom = {};

  function cacheDom() {
    dom.stageViewport = document.getElementById('stage-viewport');
    dom.stage = document.getElementById('stage');
    dom.confettiCanvas = document.getElementById('confetti-canvas');
    dom.modeBadge = document.getElementById('mode-badge');
    dom.roundCounter = document.getElementById('round-counter');
    dom.likesCount = document.getElementById('likes-count');
    dom.roundPoints = document.getElementById('round-points');
    dom.turnTimerCard = document.getElementById('turn-timer-card');
    dom.turnTimer = document.getElementById('turn-timer');
    dom.statusBanner = document.getElementById('status-banner');
    dom.statusText = document.getElementById('status-text');
    dom.topicChip = document.getElementById('topic-chip');
    dom.phraseHint = document.getElementById('phrase-hint');
    dom.phraseBoard = document.getElementById('phrase-board');
    dom.wheelCanvas = document.getElementById('wheel-canvas');
    dom.wheelCenterBtn = document.getElementById('wheel-center-btn');
    dom.wheelCenterLabel = document.getElementById('wheel-center-label');
    dom.wheelResultBadge = document.getElementById('wheel-result-badge');
    dom.votePanel = document.getElementById('vote-panel');
    dom.voteTitle = document.getElementById('vote-title');
    dom.voteSubtitle = document.getElementById('vote-subtitle');
    dom.voteTimerBadge = document.getElementById('vote-timer-badge');
    dom.voteCountdown = document.getElementById('vote-countdown');
    dom.voteProgressFill = document.getElementById('vote-progress-fill');
    dom.voteOptions = document.getElementById('vote-options');
    dom.voteTotalCount = document.getElementById('vote-total-count');
    dom.voteRewardTag = document.getElementById('vote-reward-tag');
    dom.playerCountBadge = document.getElementById('player-count-badge');
    dom.top3Podium = document.getElementById('top3-podium');
    dom.top5List = document.getElementById('top5-list');
    dom.commentFeed = document.getElementById('comment-feed');
    dom.pauseOverlay = document.getElementById('pause-overlay');
    dom.endScreen = document.getElementById('end-screen');
    dom.endTop3 = document.getElementById('end-top3');
    dom.btnPlayAgain = document.getElementById('btn-play-again');

    // Host controls
    dom.hostControls = document.getElementById('host-controls');
    dom.btnSpin = document.getElementById('btn-spin');
    dom.btnGuess = document.getElementById('btn-guess');
    dom.btnVowel = document.getElementById('btn-vowel');
    dom.btnPhrase = document.getElementById('btn-phrase');
    dom.btnNext = document.getElementById('btn-next');
    dom.btnPause = document.getElementById('btn-pause');
    dom.btnReset = document.getElementById('btn-reset');
    dom.turnSeconds = document.getElementById('turn-seconds');
    dom.modeSelect = document.getElementById('mode-select');
    dom.tiktokUsername = document.getElementById('tiktok-username');
    dom.btnConnectLive = document.getElementById('btn-connect-live');
    dom.liveStatus = document.getElementById('live-status');
    dom.btnTtsToggle = document.getElementById('btn-tts-toggle');
    dom.btnTtsRepeat = document.getElementById('btn-tts-repeat');
    dom.testUser = document.getElementById('test-user');
    dom.testText = document.getElementById('test-text');
    dom.btnTestSend = document.getElementById('btn-test-send');
  }

  // ─── TTS (Web Speech API, vi-VN) ───

  function stopSpeech() {
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis && typeof window.speechSynthesis.cancel === 'function') {
        window.speechSynthesis.cancel();
      }
    } catch (_) {
      // Safe no-op in headless/jsdom environments
    }
  }

  function speak(text, opts) {
    const clean = String(text || '').trim();
    if (!clean) return;
    state.lastSpokenText = clean;

    if (!state.ttsEnabled || state.isPaused) return;

    try {
      if (typeof window === 'undefined' || !window.speechSynthesis || typeof window.speechSynthesis.speak !== 'function') {
        return;
      }
      const UtteranceCtor = window.SpeechSynthesisUtterance || global.SpeechSynthesisUtterance;
      if (typeof UtteranceCtor !== 'function') return;

      const queue = opts && opts.queue === true;
      if (!queue && typeof window.speechSynthesis.cancel === 'function') {
        window.speechSynthesis.cancel();
      }

      const utter = new UtteranceCtor(clean);
      utter.lang = 'vi-VN';
      utter.rate = 1.04;
      utter.pitch = 1.0;

      if (typeof window.speechSynthesis.getVoices === 'function') {
        const voices = window.speechSynthesis.getVoices() || [];
        const viVoice = voices.find((v) => v && v.lang && v.lang.toLowerCase().startsWith('vi'));
        if (viVoice) utter.voice = viVoice;
      }

      setAudioSessionPlayback(); // Giữ kênh 'playback' mỗi lần đọc (iOS 17+).
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Never crash when speechSynthesis is unavailable or throws
    }
  }

  // ─── Mở khóa âm thanh iOS (Cơ 27/11 ~02:06: iPhone live không nghe tiếng) ───
  // iOS: (1) giọng MC (speechSynthesis) đi qua kênh chuông nên công tắc im lặng
  // bật là mất tiếng ngay tại nguồn; (2) iOS đòi chạm vào trang 1 lần mới cho
  // phát tiếng (game giờ tự quay nên có thể chưa ai chạm vào trang).
  function setAudioSessionPlayback() {
    try {
      const nav = typeof navigator !== 'undefined' ? navigator : null;
      if (nav && nav.audioSession && nav.audioSession.type !== 'playback') {
        nav.audioSession.type = 'playback';
      }
    } catch (_) { /* iOS cũ / trình duyệt không hỗ trợ audioSession: bỏ qua */ }
  }

  function primeSpeechSynthesis() {
    try {
      const ss = typeof window !== 'undefined' ? window.speechSynthesis : null;
      if (!ss || typeof ss.speak !== 'function') return;
      const UtteranceCtor = window.SpeechSynthesisUtterance || global.SpeechSynthesisUtterance;
      if (typeof UtteranceCtor !== 'function') return;
      const u = new UtteranceCtor('.');
      u.lang = 'vi-VN';
      u.volume = 0; // Mồi im lặng: chỉ để iOS mở khóa TTS, không phát ra tiếng.
      ss.speak(u);
    } catch (_) { /* bỏ qua */ }
  }

  function setupIosAudioUnlock() {
    setAudioSessionPlayback(); // Đặt sớm: đổi kênh âm thanh ngay khi tải trang.
    try {
      if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
      let unlocked = false;
      const onFirstGesture = () => {
        if (unlocked) return;
        unlocked = true;
        state.iosAudioUnlocked = true;
        setAudioSessionPlayback();
        primeSpeechSynthesis();
      };
      // Chạm/click đầu tiên vào bất cứ đâu trên trang (chỉ 1 lần).
      window.addEventListener('pointerdown', onFirstGesture, { once: true, capture: true });
      window.addEventListener('touchstart', onFirstGesture, { once: true, capture: true });
      window.addEventListener('click', onFirstGesture, { once: true, capture: true });
    } catch (_) { /* bỏ qua */ }
  }

  function toggleTts(forceValue) {
    state.ttsEnabled = typeof forceValue === 'boolean' ? forceValue : !state.ttsEnabled;
    if (!state.ttsEnabled) {
      stopSpeech();
    }
    if (dom.btnTtsToggle) {
      dom.btnTtsToggle.textContent = state.ttsEnabled ? '🔊 Đọc: BẬT' : '🔇 Đọc: TẮT';
      dom.btnTtsToggle.classList.toggle('active', state.ttsEnabled);
      dom.btnTtsToggle.setAttribute('aria-pressed', String(state.ttsEnabled));
    }
  }

  function repeatTts() {
    if (state.lastSpokenText) {
      speak(state.lastSpokenText);
    } else {
      const p = getCurrentPhrase();
      if (p) {
        speak(`Vòng ${state.roundIndex + 1}. Chủ đề: ${p.topic}. Gợi ý: ${p.hint}`);
      }
    }
  }

  // URL params (?live=, ?ablyKey=, ?ablyChannel=) — đọc 1 lần ở top-level.
  const urlParams = (() => {
    try { return new URLSearchParams(window.location.search || ''); } catch (_) { return new URLSearchParams(''); }
  })();

  // ─── Viewport Scaling & Clean Mode ───

  function applyCleanMode() {
    try {
      const params = new URLSearchParams(window.location.search || '');
      const isClean = params.get('clean') === '1';
      document.body.classList.toggle('clean-mode', isClean);
    } catch (_) {
      // Ignore in non-standard URL contexts
    }
  }

  function fitStageToViewport() {
    if (!dom.stageViewport || !dom.stage) return;
    const isClean = document.body.classList.contains('clean-mode');
    const vw = window.innerWidth || 1080;
    const vh = window.innerHeight || 1920;
    const controlsReserve = isClean ? 0 : 185;
    const availW = Math.max(240, vw - (isClean ? 0 : 24));
    const availH = Math.max(360, vh - controlsReserve);
    const scale = Math.min(availW / 1080, availH / 1920);
    dom.stageViewport.style.width = `${Math.round(1080 * scale)}px`;
    dom.stageViewport.style.height = `${Math.round(1920 * scale)}px`;
    dom.stage.style.transform = `scale(${scale})`;
  }

  // ─── Banner & HUD Helpers ───

  function setBanner(text, variant) {
    if (dom.statusText) dom.statusText.textContent = text;
    if (dom.statusBanner) {
      dom.statusBanner.classList.remove('banner-success', 'banner-danger');
      if (variant === 'success') dom.statusBanner.classList.add('banner-success');
      if (variant === 'danger') dom.statusBanner.classList.add('banner-danger');
    }
  }

  function updateHud() {
    const total = state.phrases.length || 36;
    if (dom.roundCounter) {
      dom.roundCounter.textContent = `VÒNG ${Math.min(state.roundIndex + 1, total)} / ${total}`;
    }
    if (dom.roundPoints) {
      dom.roundPoints.textContent = formatNumber(state.roundPoints);
    }
    if (dom.turnTimer) {
      dom.turnTimer.textContent = `${state.turnRemainingSec}s`;
    }
    if (dom.turnTimerCard) {
      dom.turnTimerCard.classList.toggle('timer-urgent', state.turnRemainingSec <= 10 && !state.gameEnded);
    }
    if (dom.likesCount) {
      dom.likesCount.textContent = formatNumber(state.likes);
    }
    if (dom.modeBadge) {
      if (state.mode === 'live') {
        dom.modeBadge.textContent = state.liveConnected ? 'LIVE ●' : 'LIVE';
        dom.modeBadge.className = 'pill pill-live';
      } else {
        dom.modeBadge.textContent = 'DEMO';
        dom.modeBadge.className = 'pill pill-demo';
      }
    }
    updateControlButtons();
  }

  function updateControlButtons() {
    const busy = state.isSpinning || Boolean(state.activeVote && !state.activeVote.resolved) || state.isPaused || state.gameEnded;
    const phrase = getCurrentPhrase();
    const stats = phrase ? getPhraseLetterStats(phrase.phrase, state.revealedLetters) : { hiddenConsonants: [], hiddenVowels: [] };

    if (dom.btnSpin) {
      dom.btnSpin.disabled = busy;
      dom.btnSpin.textContent = (!state.started && state.roundIndex === 0) ? '▶ Bắt đầu / Quay (Q)' : '🎡 Quay (Q)';
    }
    if (dom.wheelCenterBtn) {
      dom.wheelCenterBtn.disabled = busy;
    }
    if (dom.wheelCenterLabel) {
      dom.wheelCenterLabel.textContent = state.isSpinning ? '...' : ((!state.started && state.roundIndex === 0) ? 'BẮT ĐẦU' : 'QUAY');
    }
    if (dom.btnGuess) {
      dom.btnGuess.disabled = busy || stats.hiddenConsonants.length === 0;
    }
    if (dom.btnVowel) {
      dom.btnVowel.disabled = busy || state.roundPoints < VOWEL_COST || stats.hiddenVowels.length === 0;
    }
    if (dom.btnPhrase) {
      dom.btnPhrase.disabled = busy;
    }
    if (dom.btnNext) {
      dom.btnNext.disabled = state.gameEnded;
    }
    if (dom.btnPause) {
      dom.btnPause.textContent = state.isPaused ? '▶ Tiếp tục' : '⏸ Tạm dừng';
      dom.btnPause.disabled = state.gameEnded;
    }
  }

  // ─── Phrase Board Rendering ───

  function getCurrentPhrase() {
    return state.phrases[state.roundIndex] || null;
  }

  function isPhraseComplete() {
    const phrase = getCurrentPhrase();
    if (!phrase) return false;
    const stats = getPhraseLetterStats(phrase.phrase, state.revealedLetters);
    return stats.hiddenLetters.length === 0;
  }

  function renderPhraseBoard(newlyRevealedLetter) {
    const phraseObj = getCurrentPhrase();
    if (!phraseObj || !dom.phraseBoard) return;

    if (dom.topicChip) dom.topicChip.textContent = phraseObj.topic;
    if (dom.phraseHint) dom.phraseHint.textContent = `💡 ${phraseObj.hint}`;

    const phraseStr = phraseObj.phrase;
    const compact = phraseStr.length >= 24;
    dom.phraseBoard.classList.toggle('compact', compact);
    dom.phraseBoard.innerHTML = '';

    const words = phraseStr.split(' ');
    const targetHighlight = newlyRevealedLetter ? normalizeText(newlyRevealedLetter) : null;

    words.forEach((word) => {
      if (!word) return;
      const wordEl = document.createElement('div');
      wordEl.className = 'phrase-word';

      for (const ch of word) {
        const box = document.createElement('span');
        const base = normalizeText(ch);
        if (base.length === 1 && /^[A-Z]$/.test(base)) {
          box.className = 'letter-box';
          box.dataset.letter = base;
          if (state.revealedLetters.has(base)) {
            box.classList.add('revealed');
            box.textContent = ch.toUpperCase();
            if (targetHighlight && base === targetHighlight) {
              box.classList.add('just-revealed');
            }
          } else {
            box.textContent = '';
          }
        } else {
          // Punctuation / digits always visible
          box.className = 'letter-box punct';
          box.textContent = ch;
        }
        wordEl.appendChild(box);
      }

      dom.phraseBoard.appendChild(wordEl);
    });
  }

  // ─── Wheel Canvas Rendering & Spin Physics ───

  function drawWheel(rotation) {
    if (!dom.wheelCanvas) return;
    const ctx = dom.wheelCanvas.getContext && dom.wheelCanvas.getContext('2d');
    if (!ctx) return;

    const w = dom.wheelCanvas.width || 460;
    const h = dom.wheelCanvas.height || 460;
    const cx = w / 2;
    const cy = h / 2;
    const outerRadius = Math.min(cx, cy) - 10;

    ctx.clearRect(0, 0, w, h);

    // Outer gold rim
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, outerRadius + 7, 0, TWO_PI);
    ctx.fillStyle = '#ffd23f';
    ctx.fill();
    ctx.restore();

    // Draw all 11 slices
    WHEEL_SEGMENTS.forEach((seg, i) => {
      const startAngle = rotation + i * SLICE_ANGLE;
      const endAngle = startAngle + SLICE_ANGLE;
      const midAngle = startAngle + SLICE_ANGLE / 2;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, outerRadius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.stroke();

      // Label text along the slice radius
      ctx.translate(cx, cy);
      ctx.rotate(midAngle);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = seg.textColor;
      ctx.font = seg.type === 'points' ? '900 24px "Segoe UI", sans-serif' : '900 18px "Segoe UI", sans-serif';
      ctx.fillText(seg.label.toUpperCase(), outerRadius - 22, 0);
      ctx.restore();
    });

    // Rim pegs
    for (let i = 0; i < WHEEL_SEGMENTS.length; i++) {
      const pegAngle = rotation + i * SLICE_ANGLE;
      const px = cx + Math.cos(pegAngle) * (outerRadius + 2);
      const py = cy + Math.sin(pegAngle) * (outerRadius + 2);
      ctx.save();
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, TWO_PI);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();
    }
  }

  function spinWheel(forcedIndex, options) {
    if (state.isSpinning || state.isPaused || state.gameEnded) return false;
    if (state.activeVote && !state.activeVote.resolved) return false;

    clearDemoIdleTimer();
    clearAutoSpinTimer();
    clearTimeout(timers.voteCloseTimeout);

    state.started = true;
    state.isSpinning = true;
    ensureTurnTimerRunning();

    const targetIndex = (typeof forcedIndex === 'number' && forcedIndex >= 0 && forcedIndex < WHEEL_SEGMENTS.length)
      ? forcedIndex
      : Math.floor(Math.random() * WHEEL_SEGMENTS.length);

    const startRotation = state.wheelRotation;
    const minTurns = (options && typeof options.minTurns === 'number') ? options.minTurns : (5 + Math.floor(Math.random() * 2));
    const targetRotation = computeSpinTargetRotation(startRotation, targetIndex, minTurns);

    setBanner('🎡 Đang quay Chiếc Nón Kỳ Diệu...', null);
    if (dom.wheelResultBadge) dom.wheelResultBadge.textContent = 'ĐANG QUAY...';
    updateControlButtons();

    if (options && options.instant) {
      state.wheelRotation = targetRotation;
      drawWheel(state.wheelRotation);
      state.isSpinning = false;
      handleSpinResult(WHEEL_SEGMENTS[getSegmentIndexAtRotation(state.wheelRotation)]);
      return true;
    }

    const startTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    const raf = (typeof requestAnimationFrame === 'function')
      ? requestAnimationFrame
      : (cb) => setTimeout(() => cb(Date.now()), 16);

    function step(now) {
      if (!state.isSpinning) return;
      const elapsed = Math.max(0, now - startTime);
      const t = Math.min(1, elapsed / SPIN_DURATION_MS);
      const eased = easeOutCubic(t);
      state.wheelRotation = startRotation + (targetRotation - startRotation) * eased;
      drawWheel(state.wheelRotation);

      if (t < 1) {
        timers.spinRaf = raf(step);
      } else {
        state.wheelRotation = targetRotation;
        drawWheel(state.wheelRotation);
        state.isSpinning = false;
        const landedIdx = getSegmentIndexAtRotation(state.wheelRotation);
        handleSpinResult(WHEEL_SEGMENTS[landedIdx]);
      }
    }

    timers.spinRaf = raf(step);
    return true;
  }

  function handleSpinResult(segment) {
    if (!segment) return;

    if (dom.wheelResultBadge) {
      dom.wheelResultBadge.textContent = segment.type === 'points'
        ? `+${segment.value} ĐIỂM`
        : segment.label.toUpperCase();
    }

    if (segment.type === 'points') {
      const phrase = getCurrentPhrase();
      const stats = phrase ? getPhraseLetterStats(phrase.phrase, state.revealedLetters) : { hiddenConsonants: [] };
      const spinMsg = `Quay trúng ${segment.value} điểm!`;

      if (stats.hiddenConsonants.length === 0) {
        setBanner(`Quay trúng ${segment.value} điểm! Đã mở hết phụ âm — Mời đoán cả cụm từ!`, null);
        openPhraseVote(spinMsg);
      } else {
        openConsonantVote(segment.value, spinMsg);
      }
      return;
    }

    if (segment.type === 'lose_turn') {
      setBanner('Rất tiếc! Ô MẤT LƯỢT — Lượt chơi kết thúc!', 'danger');
      speak('Rất tiếc! Mất lượt!');
      endTurnAndContinue();
      return;
    }

    if (segment.type === 'bankrupt') {
      state.roundPoints = 0;
      setBanner('Ôi không! PHÁ SẢN — Điểm vòng về 0 và mất lượt!', 'danger');
      speak('Ôi không! Phá sản! Điểm vòng này về 0, mất lượt!');
      endTurnAndContinue();
      return;
    }

    if (segment.type === 'lucky') {
      const phrase = getCurrentPhrase();
      const stats = phrase ? getPhraseLetterStats(phrase.phrase, state.revealedLetters) : { hiddenLetters: [] };
      if (stats.hiddenLetters.length > 0) {
        const picked = stats.hiddenLetters[Math.floor(Math.random() * stats.hiddenLetters.length)];
        state.revealedLetters.add(picked);
        renderPhraseBoard(picked);
        setBanner(`✨ Ô MAY MẮN! Mở miễn phí chữ "${picked}"!`, 'success');

        if (isPhraseComplete()) {
          speak(`Ô May mắn! Mở miễn phí chữ ${picked}, hoàn thành cụm từ: ${phrase.phrase}!`);
          launchConfetti();
          updateHud();
          scheduleNextRound(2600);
          return;
        }
        speak(`Ô May mắn! Mở miễn phí chữ ${picked}!`);
      } else {
        setBanner('✨ Ô MAY MẮN!', 'success');
        speak('Ô May mắn!');
      }
      resetTurnTimer();
      updateHud();
      scheduleDemoIdleAction();
      return;
    }

    if (segment.type === 'double') {
      state.roundPoints = state.roundPoints * 2;
      setBanner(`🔥 NHÂN 2! Điểm vòng hiện tại: ${formatNumber(state.roundPoints)} điểm!`, 'success');
      speak(`Nhân đôi điểm vòng! Điểm vòng hiện tại là ${state.roundPoints} điểm!`);
      resetTurnTimer();
      updateHud();
      scheduleDemoIdleAction();
    }
  }

  // ─── Option Generators for ABCD Voting ───

  function buildConsonantOptions(phraseStr, revealedSet) {
    const stats = getPhraseLetterStats(phraseStr, revealedSet);
    if (stats.hiddenConsonants.length === 0) return null;

    const correct = stats.hiddenConsonants[Math.floor(Math.random() * stats.hiddenConsonants.length)];
    const allInPhrase = new Set(stats.allLetters);

    let decoyPool = VN_CONSONANTS.filter((c) => !allInPhrase.has(c));
    if (decoyPool.length < 3) {
      decoyPool = decoyPool.concat(EXTRA_CONSONANTS.filter((c) => !allInPhrase.has(c)));
    }
    const decoys = shuffle(decoyPool).slice(0, 3);
    const combined = shuffle([correct, ...decoys]);

    return combined.map((letter, idx) => ({
      key: OPTION_KEYS[idx],
      value: letter,
      display: `Chữ ${letter}`,
      isCorrect: stats.hiddenConsonants.includes(letter),
      count: 0,
      voters: [],
      firstVoteSeq: Infinity
    }));
  }

  function buildVowelOptions(phraseStr, revealedSet) {
    const stats = getPhraseLetterStats(phraseStr, revealedSet);
    if (stats.hiddenVowels.length === 0) return null;

    const correct = stats.hiddenVowels[Math.floor(Math.random() * stats.hiddenVowels.length)];
    const allInPhrase = new Set(stats.allLetters);

    // Prefer vowels not in phrase; if fewer than 3 exist, fill from revealed vowels then remaining hidden vowels
    const notInPhrase = shuffle(VOWELS.filter((v) => !allInPhrase.has(v)));
    const revealedVowels = shuffle(VOWELS.filter((v) => allInPhrase.has(v) && revealedSet.has(v) && v !== correct));
    const otherHiddenVowels = shuffle(stats.hiddenVowels.filter((v) => v !== correct));

    const decoys = [...notInPhrase, ...revealedVowels, ...otherHiddenVowels].slice(0, 3);
    const combined = shuffle([correct, ...decoys]);

    return combined.map((letter, idx) => ({
      key: OPTION_KEYS[idx],
      value: letter,
      display: `Nguyên âm ${letter}`,
      isCorrect: stats.hiddenVowels.includes(letter),
      count: 0,
      voters: [],
      firstVoteSeq: Infinity
    }));
  }

  function buildPhraseOptions(phraseObj) {
    if (!phraseObj) return null;
    const sameTopicOthers = state.phrases.filter((p) => p.topic === phraseObj.topic && p.id !== phraseObj.id);
    let decoys = shuffle(sameTopicOthers).slice(0, 3);
    if (decoys.length < 3) {
      const fallback = shuffle(state.phrases.filter((p) => p.id !== phraseObj.id && !decoys.some((d) => d.id === p.id)));
      decoys = decoys.concat(fallback.slice(0, 3 - decoys.length));
    }

    const combined = shuffle([phraseObj, ...decoys]);
    return combined.map((item, idx) => ({
      key: OPTION_KEYS[idx],
      value: item.phrase,
      display: item.phrase,
      isCorrect: item.id === phraseObj.id,
      count: 0,
      voters: [],
      firstVoteSeq: Infinity
    }));
  }

  // ─── Open Votes ───

  function openConsonantVote(wheelValue, speechPrefix) {
    if (state.isSpinning || state.isPaused || state.gameEnded) return false;
    if (state.activeVote && !state.activeVote.resolved) return false;

    const phrase = getCurrentPhrase();
    if (!phrase) return false;

    const options = buildConsonantOptions(phrase.phrase, state.revealedLetters);
    if (!options) {
      setBanner('Đã mở hết tất cả phụ âm! Hãy mua nguyên âm hoặc đoán cả cụm từ.', null);
      return false;
    }

    state.started = true;
    ensureTurnTimerRunning();
    const pts = typeof wheelValue === 'number' ? wheelValue : GUESS_CONSONANT_VALUE;
    startVoteSession({
      type: 'consonant',
      wheelValue: pts,
      title: `ĐOÁN PHỤ ÂM (+${formatNumber(pts)} đ / chữ)`,
      subtitle: 'Comment A, B, C hoặc D trong 10 giây!',
      rewardTag: `${formatNumber(pts)} điểm × số chữ mở`,
      options,
      bannerText: `🔤 Bình chọn phụ âm (+${formatNumber(pts)} đ/chữ) — Comment A, B, C hoặc D!`,
      speechText: `${speechPrefix ? speechPrefix + ' ' : ''}Chọn phụ âm đúng! ${options.map((o) => `${o.key}: chữ ${o.value}`).join(', ')}. Bình chọn trong 10 giây!`
    });
    return true;
  }

  function openVowelVote() {
    if (state.isSpinning || state.isPaused || state.gameEnded) return false;
    if (state.activeVote && !state.activeVote.resolved) return false;

    if (state.roundPoints < VOWEL_COST) {
      setBanner(`Cần ít nhất ${VOWEL_COST} điểm vòng để mua nguyên âm!`, 'danger');
      speak(`Cần ít nhất ${VOWEL_COST} điểm vòng để mua nguyên âm!`);
      return false;
    }

    const phrase = getCurrentPhrase();
    if (!phrase) return false;

    const options = buildVowelOptions(phrase.phrase, state.revealedLetters);
    if (!options) {
      setBanner('Không còn nguyên âm ẩn nào trong cụm từ!', null);
      return false;
    }

    // Charge 100 round points immediately when the vote opens
    state.roundPoints -= VOWEL_COST;
    state.started = true;
    ensureTurnTimerRunning();
    updateHud();

    startVoteSession({
      type: 'vowel',
      wheelValue: 0,
      title: `MUA NGUYÊN ÂM (-${VOWEL_COST} điểm vòng)`,
      subtitle: 'Comment A, B, C hoặc D trong 10 giây!',
      rewardTag: `Đã trừ ${VOWEL_COST} điểm vòng`,
      options,
      bannerText: `💎 Mua nguyên âm (-${VOWEL_COST} điểm vòng) — Comment A, B, C hoặc D!`,
      speechText: `Mua nguyên âm với giá ${VOWEL_COST} điểm vòng! ${options.map((o) => `${o.key}: chữ ${o.value}`).join(', ')}. Bình chọn trong 10 giây!`
    });
    return true;
  }

  function openPhraseVote(speechPrefix) {
    if (state.isSpinning || state.isPaused || state.gameEnded) return false;
    if (state.activeVote && !state.activeVote.resolved) return false;

    const phrase = getCurrentPhrase();
    if (!phrase) return false;

    const options = buildPhraseOptions(phrase);
    if (!options) return false;

    state.started = true;
    ensureTurnTimerRunning();

    startVoteSession({
      type: 'phrase',
      wheelValue: PHRASE_BONUS,
      title: `ĐOÁN CẢ CỤM TỪ (+${PHRASE_BONUS} điểm)`,
      subtitle: 'Comment A, B, C, D hoặc gõ cả cụm từ đúng!',
      rewardTag: `+${PHRASE_BONUS} điểm cho tất cả người đúng`,
      options,
      bannerText: `✨ Đoán cả cụm từ (+${PHRASE_BONUS} điểm) — Comment A, B, C hoặc D!`,
      speechText: `${speechPrefix ? speechPrefix + ' ' : ''}Đoán cả cụm từ! ${options.map((o) => `${o.key}: ${o.value}`).join('. ')}. Bình chọn trong 10 giây!`
    });
    return true;
  }

  function startVoteSession(config) {
    clearDemoIdleTimer();
    clearTimeout(timers.voteCloseTimeout);
    clearInterval(timers.voteInterval);
    clearInterval(timers.demoBotVoteInterval);

    state.voteCounter += 1;
    state.activeVote = {
      id: state.voteCounter,
      type: config.type,
      wheelValue: config.wheelValue,
      options: config.options,
      votersMap: new Map(),
      commentEntries: [],
      totalVotes: 0,
      remainingSec: VOTE_DURATION_SEC,
      resolved: false
    };

    setBanner(config.bannerText, null);
    renderVotePanel(config.title, config.subtitle, config.rewardTag);
    updateHud();
    speak(config.speechText);

    timers.voteInterval = setInterval(() => {
      if (state.isPaused || !state.activeVote || state.activeVote.resolved) return;
      state.activeVote.remainingSec = Math.max(0, state.activeVote.remainingSec - 1);
      updateVoteTimerUI();
      if (state.activeVote.remainingSec <= 0) {
        resolveVote(null);
      }
    }, 1000);

    if (state.mode === 'demo') {
      startDemoBotVoting();
    }
  }

  function renderVotePanel(title, subtitle, rewardTag) {
    if (!dom.voteOptions || !state.activeVote) return;

    if (dom.votePanel) dom.votePanel.classList.add('voting-active');
    if (dom.voteTitle) dom.voteTitle.textContent = title;
    if (dom.voteSubtitle) dom.voteSubtitle.textContent = subtitle;
    if (dom.voteRewardTag) dom.voteRewardTag.textContent = rewardTag || '';
    if (dom.voteTimerBadge) dom.voteTimerBadge.classList.remove('hidden');

    dom.voteOptions.innerHTML = '';
    const isPhrase = state.activeVote.type === 'phrase';

    state.activeVote.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `vote-option-btn opt-${opt.key}`;
      btn.dataset.optionKey = opt.key;
      btn.setAttribute('aria-label', `Chọn đáp án ${opt.key}: ${opt.display}`);

      btn.innerHTML = `
        <span class="vote-bar-fill" style="width: 0%;"></span>
        <span class="vote-key-badge key-${opt.key}">${opt.key}</span>
        <span class="vote-option-label ${isPhrase ? 'phrase-mode' : ''}">${escapeHtml(opt.display)}</span>
        <span class="vote-option-stats">
          <span class="vote-pct">0%</span>
          <span class="vote-cnt">0 phiếu</span>
        </span>
      `;

      btn.addEventListener('click', () => {
        if (state.activeVote && !state.activeVote.resolved && !state.isPaused) {
          resolveVote(opt.key);
        }
      });

      dom.voteOptions.appendChild(btn);
    });

    updateVoteTimerUI();
    updateVoteBarsUI();
  }

  function updateVoteTimerUI() {
    if (!state.activeVote) return;
    const sec = state.activeVote.remainingSec;
    if (dom.voteCountdown) dom.voteCountdown.textContent = String(sec);
    if (dom.voteProgressFill) {
      dom.voteProgressFill.style.width = `${Math.round((sec / VOTE_DURATION_SEC) * 100)}%`;
    }
  }

  function updateVoteBarsUI() {
    if (!state.activeVote || !dom.voteOptions) return;
    const total = state.activeVote.totalVotes;
    if (dom.voteTotalCount) {
      dom.voteTotalCount.textContent = `${total} lượt chọn`;
    }

    const leadingOpt = getLeadingOption(state.activeVote);

    state.activeVote.options.forEach((opt) => {
      const btn = dom.voteOptions.querySelector(`[data-option-key="${opt.key}"]`);
      if (!btn) return;
      const pct = total > 0 ? Math.round((opt.count / total) * 100) : 0;
      const fill = btn.querySelector('.vote-bar-fill');
      const pctEl = btn.querySelector('.vote-pct');
      const cntEl = btn.querySelector('.vote-cnt');
      if (fill) fill.style.width = `${pct}%`;
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (cntEl) cntEl.textContent = `${opt.count} phiếu`;
      btn.classList.toggle('is-leading', Boolean(leadingOpt && leadingOpt.key === opt.key && total > 0));
    });
  }

  function getLeadingOption(vote) {
    if (!vote || vote.totalVotes === 0) return null;
    const voted = vote.options.filter((o) => o.count > 0);
    if (voted.length === 0) return null;
    voted.sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.firstVoteSeq - b.firstVoteSeq; // Earliest vote wins tie
    });
    return voted[0];
  }

  function resetVotePanelToIdle() {
    if (dom.votePanel) dom.votePanel.classList.remove('voting-active');
    if (dom.voteTitle) dom.voteTitle.textContent = 'BÌNH CHỌN A / B / C / D';
    if (dom.voteSubtitle) dom.voteSubtitle.textContent = 'Quay nón để mở câu hỏi bình chọn';
    if (dom.voteTimerBadge) dom.voteTimerBadge.classList.add('hidden');
    if (dom.voteProgressFill) dom.voteProgressFill.style.width = '0%';
    if (dom.voteTotalCount) dom.voteTotalCount.textContent = '0 lượt chọn';
    if (dom.voteRewardTag) dom.voteRewardTag.textContent = 'Điểm ảo giải trí';
    if (dom.voteOptions) {
      dom.voteOptions.innerHTML = `
        <div class="vote-idle-card">
          <div class="vote-idle-title">CÁCH THAM GIA</div>
          <ul class="vote-idle-list">
            <li><span class="mini-badge badge-A">A</span> <span class="mini-badge badge-B">B</span> <span class="mini-badge badge-C">C</span> <span class="mini-badge badge-D">D</span> Bình luận chữ cái đáp án để bình chọn</li>
            <li>Mỗi lượt bình chọn kéo dài <strong>10 giây</strong></li>
            <li>Đoán đúng chữ cái: <strong>Ô điểm × số chữ mở</strong></li>
            <li>Đoán đúng cả cụm từ: <strong>+500 điểm ảo</strong></li>
          </ul>
        </div>
      `;
    }
  }

  // ─── Resolving Votes ───

  function resolveVote(forcedKey) {
    const vote = state.activeVote;
    if (!vote || vote.resolved) return null;

    vote.resolved = true;
    clearInterval(timers.voteInterval);
    clearInterval(timers.demoBotVoteInterval);

    let chosenOpt = null;
    if (forcedKey) {
      chosenOpt = vote.options.find((o) => o.key === String(forcedKey).toUpperCase()) || null;
    } else {
      chosenOpt = getLeadingOption(vote);
    }

    if (!chosenOpt) {
      setBanner('Hết giờ bình chọn — Chưa có ai chọn, mất lượt!', 'danger');
      speak('Hết thời gian bình chọn. Không có lượt chọn nào, mất lượt!');
      finalizeVoteUi(null, false);
      state.activeVote = null;
      endTurnAndContinue();
      return { chosenOption: null, correct: false, pointsAwarded: 0 };
    }

    const phraseObj = getCurrentPhrase();
    let isCorrect = false;
    let pointsPerVoter = 0;
    let roundCompleted = false;

    if (vote.type === 'consonant') {
      const occurrences = countHiddenOccurrences(phraseObj.phrase, chosenOpt.value, state.revealedLetters);
      if (occurrences > 0) {
        isCorrect = true;
        state.revealedLetters.add(chosenOpt.value);
        renderPhraseBoard(chosenOpt.value);

        const baseEarned = vote.wheelValue * occurrences;
        state.roundPoints += baseEarned;
        pointsPerVoter = baseEarned;

        if (isPhraseComplete()) {
          roundCompleted = true;
          pointsPerVoter += PHRASE_BONUS;
          state.roundPoints += PHRASE_BONUS;
        }

        chosenOpt.voters.forEach((voterName) => awardPoints(voterName, pointsPerVoter));

        if (roundCompleted) {
          setBanner(
            `🎉 CHÍNH XÁC! Chữ "${chosenOpt.value}" hoàn thành cụm từ! +${formatNumber(pointsPerVoter)} đ cho đội ${chosenOpt.key}!`,
            'success'
          );
          speak(`Chính xác! Có ${occurrences} chữ ${chosenOpt.value}, hoàn thành cụm từ: ${phraseObj.phrase}! Cộng thêm ${PHRASE_BONUS} điểm thưởng!`);
          launchConfetti();
        } else {
          setBanner(
            `✅ CHÍNH XÁC! Có ${occurrences} chữ "${chosenOpt.value}" (+${formatNumber(baseEarned)} đ cho đội ${chosenOpt.key})!`,
            'success'
          );
          speak(`Chính xác! Có ${occurrences} chữ ${chosenOpt.value}! Cộng ${baseEarned} điểm cho người chọn đáp án ${chosenOpt.key}!`);
        }
      } else {
        setBanner(`❌ Rất tiếc! Không có chữ "${chosenOpt.value}" — Mất lượt!`, 'danger');
        speak(`Rất tiếc! Chữ ${chosenOpt.value} không có trong cụm từ. Mất lượt!`);
      }
    } else if (vote.type === 'vowel') {
      const occurrences = countHiddenOccurrences(phraseObj.phrase, chosenOpt.value, state.revealedLetters);
      if (occurrences > 0) {
        isCorrect = true;
        state.revealedLetters.add(chosenOpt.value);
        renderPhraseBoard(chosenOpt.value);

        if (isPhraseComplete()) {
          roundCompleted = true;
          pointsPerVoter = PHRASE_BONUS;
          state.roundPoints += PHRASE_BONUS;
          chosenOpt.voters.forEach((voterName) => awardPoints(voterName, PHRASE_BONUS));
          setBanner(
            `🎉 CHÍNH XÁC! Nguyên âm "${chosenOpt.value}" hoàn thành cụm từ! +${PHRASE_BONUS} đ cho đội ${chosenOpt.key}!`,
            'success'
          );
          speak(`Chính xác! Mở được ${occurrences} chữ ${chosenOpt.value}, hoàn thành cụm từ: ${phraseObj.phrase}! Cộng ${PHRASE_BONUS} điểm thưởng!`);
          launchConfetti();
        } else {
          setBanner(`✅ CHÍNH XÁC! Mở được ${occurrences} nguyên âm "${chosenOpt.value}"!`, 'success');
          speak(`Chính xác! Mở được ${occurrences} chữ ${chosenOpt.value}!`);
        }
      } else {
        setBanner(`❌ Rất tiếc! Không có nguyên âm "${chosenOpt.value}" — Mất lượt!`, 'danger');
        speak(`Rất tiếc! Không có nguyên âm ${chosenOpt.value}. Mất lượt!`);
      }
    } else if (vote.type === 'phrase') {
      if (chosenOpt.isCorrect) {
        isCorrect = true;
        roundCompleted = true;
        pointsPerVoter = PHRASE_BONUS;
        revealAllLetters();
        state.roundPoints += PHRASE_BONUS;
        chosenOpt.voters.forEach((voterName) => awardPoints(voterName, PHRASE_BONUS));
        setBanner(`🏆 CHÍNH XÁC! "${phraseObj.phrase}" — +${PHRASE_BONUS} đ cho đội ${chosenOpt.key}!`, 'success');
        speak(`Tuyệt vời! Đáp án chính xác là: ${phraseObj.phrase}! Cộng ${PHRASE_BONUS} điểm cho tất cả người chọn đáp án ${chosenOpt.key}!`);
        launchConfetti();
      } else {
        setBanner(`❌ Rất tiếc! Đáp án ${chosenOpt.key} chưa chính xác — Mất lượt!`, 'danger');
        speak(`Rất tiếc! Đáp án ${chosenOpt.key} chưa chính xác. Mất lượt!`);
      }
    }

    markVoteComments(vote, chosenOpt.key, isCorrect);
    finalizeVoteUi(chosenOpt.key, isCorrect);
    renderLeaderboard();
    state.activeVote = null;
    updateHud();

    if (roundCompleted) {
      scheduleNextRound(2600);
    } else if (isCorrect) {
      resetTurnTimer();
      timers.voteCloseTimeout = setTimeout(() => {
        if (!state.activeVote) resetVotePanelToIdle();
      }, 1800);
      scheduleDemoIdleAction();
    } else {
      timers.voteCloseTimeout = setTimeout(() => {
        if (!state.activeVote) resetVotePanelToIdle();
      }, 1800);
      endTurnAndContinue();
    }

    return {
      chosenOption: chosenOpt,
      correct: isCorrect,
      pointsAwarded: pointsPerVoter,
      votersRewarded: isCorrect ? chosenOpt.voters.slice() : [],
      roundCompleted
    };
  }

  function finalizeVoteUi(chosenKey, isCorrect) {
    if (!dom.voteOptions) return;
    if (dom.votePanel) dom.votePanel.classList.remove('voting-active');
    const buttons = dom.voteOptions.querySelectorAll('.vote-option-btn');
    buttons.forEach((btn) => {
      btn.disabled = true;
      const k = btn.dataset.optionKey;
      if (chosenKey && k === chosenKey) {
        btn.classList.add(isCorrect ? 'is-winner-correct' : 'is-winner-wrong');
      } else {
        btn.classList.add('is-dimmed');
      }
    });
  }

  function markVoteComments(vote, chosenKey, isCorrect) {
    vote.commentEntries.forEach((entry) => {
      if (!entry.el) return;
      if (isCorrect && entry.key === chosenKey) {
        entry.el.classList.add('vote-correct');
        const mark = document.createElement('span');
        mark.className = 'comment-result-mark';
        mark.textContent = '✓ ĐÚNG';
        entry.el.appendChild(mark);
      } else {
        entry.el.classList.add('vote-wrong');
      }
    });
  }

  function revealAllLetters() {
    const phraseObj = getCurrentPhrase();
    if (!phraseObj) return;
    const stats = getPhraseLetterStats(phraseObj.phrase, new Set());
    stats.allLetters.forEach((l) => state.revealedLetters.add(l));
    renderPhraseBoard();
  }

  // ─── Comments & Voting Input ───

  function handleIncomingComment(user, text) {
    const cleanUser = String(user || 'Khán giả').trim() || 'Khán giả';
    const cleanText = String(text || '').trim();
    if (!cleanText) return { acceptedVote: false, voteKey: null };

    const vote = state.activeVote;
    const phraseObj = getCurrentPhrase();
    const voteKey = parseCommentToVoteKey(cleanText, vote, phraseObj ? phraseObj.phrase : '');

    let acceptedVote = false;
    let badgeKey = null;

    if (voteKey && vote && !vote.resolved) {
      const userKey = cleanUser.toLowerCase();
      if (!vote.votersMap.has(userKey)) {
        const opt = vote.options.find((o) => o.key === voteKey);
        if (opt) {
          state.voteSeq += 1;
          opt.count += 1;
          opt.voters.push(cleanUser);
          if (opt.firstVoteSeq === Infinity) {
            opt.firstVoteSeq = state.voteSeq;
          }
          vote.totalVotes += 1;
          vote.votersMap.set(userKey, { user: cleanUser, key: voteKey });
          acceptedVote = true;
          badgeKey = voteKey;
          updateVoteBarsUI();
        }
      }
    }

    const commentEl = appendCommentToFeed(cleanUser, cleanText, badgeKey);
    if (acceptedVote && vote && commentEl) {
      vote.commentEntries.push({ el: commentEl, key: badgeKey, user: cleanUser });
    }

    return { acceptedVote, voteKey: badgeKey };
  }

  function appendCommentToFeed(user, text, voteKey) {
    if (!dom.commentFeed) return null;

    const item = document.createElement('div');
    item.className = 'comment-item';
    if (voteKey) {
      item.dataset.voteKey = voteKey;
      const badge = document.createElement('span');
      badge.className = `comment-badge badge-${voteKey}`;
      badge.textContent = voteKey;
      item.appendChild(badge);
    }

    const userEl = document.createElement('span');
    userEl.className = 'comment-user';
    userEl.textContent = `${user}:`;

    const textEl = document.createElement('span');
    textEl.className = 'comment-text';
    textEl.textContent = text;

    item.appendChild(userEl);
    item.appendChild(textEl);

    // Prepend newest comments at top so live voters are immediately visible without scroll lag
    dom.commentFeed.insertBefore(item, dom.commentFeed.firstChild);

    while (dom.commentFeed.children.length > MAX_COMMENTS) {
      dom.commentFeed.removeChild(dom.commentFeed.lastChild);
    }

    return item;
  }

  // ─── Scoring & Leaderboard ───

  function awardPoints(userName, delta) {
    if (!userName || !delta) return;
    const key = String(userName).trim().toLowerCase();
    if (!key) return;
    const existing = state.scores.get(key);
    if (existing) {
      existing.score += delta;
    } else {
      state.scores.set(key, { name: String(userName).trim(), score: delta });
    }
  }

  function getLeaderboard() {
    return Array.from(state.scores.values()).sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.name.localeCompare(b.name, 'vi');
    });
  }

  function renderLeaderboard() {
    const ranked = getLeaderboard();
    const top3 = ranked.slice(0, 3);
    const top5 = ranked.slice(0, 5);
    const currentTop3Names = new Set(top3.map((p) => p.name));

    if (dom.playerCountBadge) {
      dom.playerCountBadge.textContent = `${ranked.length} người chơi`;
    }

    if (dom.top3Podium) {
      [1, 2, 3].forEach((rank) => {
        const card = dom.top3Podium.querySelector(`[data-rank="${rank}"]`);
        if (!card) return;
        const player = top3[rank - 1];
        const nameEl = card.querySelector('.podium-name');
        const scoreEl = card.querySelector('.podium-score');
        if (player) {
          if (nameEl) nameEl.textContent = player.name;
          if (scoreEl) scoreEl.textContent = `${formatNumber(player.score)} đ`;
          if (!state.prevTop3.has(player.name)) {
            card.classList.remove('flash-enter');
            // Trigger reflow safely for animation restart
            void card.offsetWidth;
            card.classList.add('flash-enter');
          }
        } else {
          if (nameEl) nameEl.textContent = '—';
          if (scoreEl) scoreEl.textContent = '0 đ';
          card.classList.remove('flash-enter');
        }
      });
    }

    state.prevTop3 = currentTop3Names;

    if (dom.top5List) {
      dom.top5List.innerHTML = '';
      if (top5.length === 0) {
        const li = document.createElement('li');
        li.className = 'top5-empty';
        li.textContent = 'Chưa có người ghi điểm — Bình chọn A, B, C, D để lên bảng vàng!';
        dom.top5List.appendChild(li);
      } else {
        top5.forEach((player, idx) => {
          const li = document.createElement('li');
          li.className = `top5-item ${idx < 3 ? 'is-top3' : ''}`;
          li.innerHTML = `
            <span class="top5-left">
              <span class="top5-rank">#${idx + 1}</span>
              <span class="top5-name">${escapeHtml(player.name)}</span>
            </span>
            <span class="top5-score">${formatNumber(player.score)} đ</span>
          `;
          dom.top5List.appendChild(li);
        });
      }
    }
  }

  // ─── Turn Timer & Round Flow ───

  function ensureTurnTimerRunning() {
    if (timers.turnInterval) return;
    timers.turnInterval = setInterval(() => {
      if (state.isPaused || state.isSpinning || state.gameEnded) return;
      state.turnRemainingSec = Math.max(0, state.turnRemainingSec - 1);
      updateHud();
      if (state.turnRemainingSec <= 0) {
        handleTurnTimerExpired();
      }
    }, 1000);
  }

  function resetTurnTimer() {
    state.turnRemainingSec = state.turnDurationSec;
    updateHud();
  }

  function handleTurnTimerExpired() {
    if (state.activeVote && !state.activeVote.resolved) {
      resolveVote(null);
    } else {
      setBanner('⏰ Hết giờ — mất lượt! Bắt đầu lượt mới.', 'danger');
      speak('Hết giờ, mất lượt!');
      resetTurnTimer();
      scheduleDemoIdleAction();
    }
  }

  function endTurnAndContinue() {
    resetTurnTimer();
    updateHud();
    scheduleDemoIdleAction();
  }

  function scheduleNextRound(delayMs) {
    clearTimeout(timers.nextRoundTimeout);
    clearDemoIdleTimer();
    timers.nextRoundTimeout = setTimeout(() => {
      advanceRound();
    }, typeof delayMs === 'number' ? delayMs : 2500);
  }

  function advanceRound() {
    clearTimeout(timers.nextRoundTimeout);
    clearTimeout(timers.voteCloseTimeout);
    clearInterval(timers.voteInterval);
    clearInterval(timers.demoBotVoteInterval);
    clearDemoIdleTimer();

    state.activeVote = null;
    state.isSpinning = false;

    if (state.roundIndex + 1 >= state.phrases.length) {
      showEndScreen();
      return false;
    }

    state.roundIndex += 1;
    state.roundPoints = 0;
    state.revealedLetters = new Set();
    state.turnRemainingSec = state.turnDurationSec;

    resetVotePanelToIdle();
    renderPhraseBoard();
    if (dom.wheelResultBadge) dom.wheelResultBadge.textContent = 'SẴN SÀNG';

    const p = getCurrentPhrase();
    setBanner(`🎯 Vòng ${state.roundIndex + 1} — Chủ đề: ${p.topic}! Vòng quay sẽ tự quay!`, null);
    speak(`Vòng ${state.roundIndex + 1}. Chủ đề: ${p.topic}. Gợi ý: ${p.hint}`);

    updateHud();
    scheduleDemoIdleAction();
    return true;
  }

  function showEndScreen() {
    state.gameEnded = true;
    clearAllGameplayTimers();
    updateHud();

    const top3 = getLeaderboard().slice(0, 3);
    if (dom.endTop3) {
      dom.endTop3.innerHTML = '';
      if (top3.length === 0) {
        dom.endTop3.innerHTML = '<div class="end-podium-row">Cảm ơn mọi người đã tham gia Chiếc Nón Kỳ Diệu!</div>';
      } else {
        const medals = ['👑 #1', '🥈 #2', '🥉 #3'];
        top3.forEach((p, idx) => {
          const row = document.createElement('div');
          row.className = `end-podium-row rank-${idx + 1}`;
          row.innerHTML = `<span>${medals[idx]} ${escapeHtml(p.name)}</span><span>${formatNumber(p.score)} đ</span>`;
          dom.endTop3.appendChild(row);
        });
      }
    }

    if (dom.endScreen) dom.endScreen.classList.remove('hidden');
    launchConfetti();

    if (top3.length > 0) {
      speak(`Kết thúc 36 vòng chơi! Chúc mừng quán quân ${top3[0].name} với ${top3[0].score} điểm ảo!`);
    } else {
      speak('Kết thúc 36 vòng chơi! Cảm ơn các bạn đã tham gia Chiếc Nón Kỳ Diệu!');
    }
  }

  function togglePause(forcePaused) {
    if (state.gameEnded) return;
    state.isPaused = typeof forcePaused === 'boolean' ? forcePaused : !state.isPaused;
    if (state.isPaused) {
      stopSpeech();
      clearDemoIdleTimer();
    } else {
      scheduleDemoIdleAction();
    }
    if (dom.pauseOverlay) dom.pauseOverlay.classList.toggle('hidden', !state.isPaused);
    updateControlButtons();
  }

  function resetGame() {
    clearAllGameplayTimers();
    stopSpeech();

    state.roundIndex = 0;
    state.roundPoints = 0;
    state.revealedLetters = new Set();
    state.isSpinning = false;
    state.isPaused = false;
    state.gameEnded = false;
    state.started = false;
    state.activeVote = null;
    state.scores = new Map();
    state.prevTop3 = new Set();
    state.voteSeq = 0;
    state.turnRemainingSec = state.turnDurationSec;

    if (dom.pauseOverlay) dom.pauseOverlay.classList.add('hidden');
    if (dom.endScreen) dom.endScreen.classList.add('hidden');
    if (dom.commentFeed) dom.commentFeed.innerHTML = '';
    if (dom.wheelResultBadge) dom.wheelResultBadge.textContent = 'SẴN SÀNG';

    resetVotePanelToIdle();
    renderPhraseBoard();
    renderLeaderboard();
    drawWheel(state.wheelRotation);

    const p = getCurrentPhrase();
    if (p) {
      setBanner(`Vòng 1 — Chủ đề: ${p.topic}! Vòng quay sẽ tự quay, không cần bấm!`, null);
      speak(`Vòng 1. Chủ đề: ${p.topic}. Gợi ý: ${p.hint}`);
    }
    updateHud();

    if (state.mode === 'demo') {
      startDemoChatter();
      scheduleDemoIdleAction(2800);
    } else if (state.mode === 'live') {
      // Đặt lại xong: vòng đầu tự quay (Cơ 27/11).
      scheduleAutoSpin(3000);
    }
  }

  function clearAllGameplayTimers() {
    clearInterval(timers.turnInterval);
    timers.turnInterval = null;
    clearInterval(timers.voteInterval);
    timers.voteInterval = null;
    clearInterval(timers.demoBotVoteInterval);
    timers.demoBotVoteInterval = null;
    clearInterval(timers.demoChatterInterval);
    timers.demoChatterInterval = null;
    clearTimeout(timers.nextRoundTimeout);
    timers.nextRoundTimeout = null;
    clearTimeout(timers.demoIdleTimeout);
    timers.demoIdleTimeout = null;
    clearTimeout(timers.voteCloseTimeout);
    timers.voteCloseTimeout = null;
    clearTimeout(timers.autoSpinTimeout);
    timers.autoSpinTimeout = null;
  }

  // ─── Demo Mode (Bots & Auto-Play) ───

  function clearDemoIdleTimer() {
    clearTimeout(timers.demoIdleTimeout);
    timers.demoIdleTimeout = null;
  }

  function clearAutoSpinTimer() {
    clearTimeout(timers.autoSpinTimeout);
    timers.autoSpinTimeout = null;
  }

  // Vòng quay TỰ ĐỘNG ở chế độ Live (Cơ 27/11): hẹn giờ rồi gọi spinWheel(),
  // game tự chạy, Host không cần bấm Quay. (Demo đã tự quay qua scheduleDemoIdleAction.)
  function scheduleAutoSpin(delayMs) {
    clearAutoSpinTimer();
    if (state.mode !== 'live' || state.isPaused || state.gameEnded) return;
    timers.autoSpinTimeout = setTimeout(() => {
      if (state.mode !== 'live' || state.isPaused || state.gameEnded) return;
      if (state.isSpinning || (state.activeVote && !state.activeVote.resolved)) return;
      // Tự quay KỂ CẢ khi chưa nối live (Cơ 27/11 ~01:38: mở link lúc chưa
      // live vẫn phải tự quay, không bấm tay). Nối live xong vote thật tiếp quản.
      spinWheel();
    }, typeof delayMs === 'number' ? delayMs : AUTO_SPIN_DELAY_MS);
  }

  function setMode(newMode) {
    state.mode = newMode === 'live' ? 'live' : 'demo';
    if (dom.modeSelect) dom.modeSelect.value = state.mode;
    clearDemoIdleTimer();
    clearInterval(timers.demoBotVoteInterval);
    clearInterval(timers.demoChatterInterval);

    if (state.mode === 'demo') {
      startDemoChatter();
      if (state.activeVote && !state.activeVote.resolved) {
        startDemoBotVoting();
      } else {
        scheduleDemoIdleAction(2400);
      }
    }
    // Chuyển sang Live giữa game: tự quay tiếp nếu đã có cụm từ (Cơ 27/11).
    if (state.mode === 'live' && state.phrases.length > 0) scheduleAutoSpin(2400);
    updateHud();
  }

  function triggerDemoBotVote(randomFn) {
    const vote = state.activeVote;
    if (!vote || vote.resolved || state.isPaused) return null;

    const rnd = typeof randomFn === 'function' ? randomFn : Math.random;
    const availableBots = DEMO_BOT_NAMES.filter((name) => !vote.votersMap.has(name.toLowerCase()));
    if (availableBots.length === 0) return null;

    const botName = availableBots[Math.floor(rnd() * availableBots.length)];
    const correctOpts = vote.options.filter((o) => o.isCorrect);
    const wrongOpts = vote.options.filter((o) => !o.isCorrect);

    let pick;
    // ~55% vote correctly
    if (correctOpts.length > 0 && (rnd() < 0.55 || wrongOpts.length === 0)) {
      pick = correctOpts[Math.floor(rnd() * correctOpts.length)];
    } else if (wrongOpts.length > 0) {
      pick = wrongOpts[Math.floor(rnd() * wrongOpts.length)];
    } else {
      pick = vote.options[Math.floor(rnd() * vote.options.length)];
    }

    return handleIncomingComment(botName, pick.key);
  }

  function startDemoBotVoting() {
    clearInterval(timers.demoBotVoteInterval);
    timers.demoBotVoteInterval = setInterval(() => {
      if (state.mode !== 'demo' || state.isPaused || !state.activeVote || state.activeVote.resolved) {
        clearInterval(timers.demoBotVoteInterval);
        return;
      }
      triggerDemoBotVote();
    }, 650);
  }

  function startDemoChatter() {
    clearInterval(timers.demoChatterInterval);
    timers.demoChatterInterval = setInterval(() => {
      if (state.mode !== 'demo' || state.isPaused || state.gameEnded) return;
      if (Math.random() < 0.55) {
        const botName = DEMO_BOT_NAMES[Math.floor(Math.random() * DEMO_BOT_NAMES.length)];
        const msg = DEMO_CHATTER[Math.floor(Math.random() * DEMO_CHATTER.length)];
        handleIncomingComment(botName, msg);
      }
    }, 4500);
  }

  function scheduleDemoIdleAction(delayMs) {
    clearDemoIdleTimer();
    // Live mode: các điểm chờ này (sau vote, hết lượt, sang vòng...) tự quay
    // vòng thay vì chờ Host bấm Quay (Cơ 27/11). Demo giữ nguyên hành vi cũ.
    if (state.mode !== 'demo') {
      scheduleAutoSpin(delayMs);
      return;
    }
    if (state.isPaused || state.gameEnded) return;

    timers.demoIdleTimeout = setTimeout(() => {
      if (state.mode !== 'demo' || state.isPaused || state.gameEnded) return;
      if (state.isSpinning || (state.activeVote && !state.activeVote.resolved)) return;

      // About 20% of the time open a whole-phrase vote instead of spinning
      if (Math.random() < 0.20) {
        openPhraseVote();
      } else {
        spinWheel();
      }
    }, typeof delayMs === 'number' ? delayMs : 2600);
  }

  // ─── Live Mode: Ably (GitHub Pages) ───
  // Trang tĩnh trên Pages không nối được WebSocket nội bộ của server —
  // server publish bình luận/quà/status lên Ably, trang subscribe ở đây.
  // SDK: @ably/pubsub-device 3.x (global AblyPubSub, API createClient).
  // SDK cổ điển `ably` v2 bị tài khoản MAU pricing từ chối (lỗi 40168).

  function setLiveStatus(text, cssClass) {
    if (!dom.liveStatus) return;
    dom.liveStatus.textContent = text;
    dom.liveStatus.className = `live-status ${cssClass || ''}`.trim();
  }

  // Chạy local (node server.js) thì trang gọi được /api/connect;
  // trên GitHub Pages thì server tự nối TikTok từ .env.
  const IS_LOCAL_API =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

  function getAblyConfig() {
    const fromFile = window.ABLY_CONFIG || {};
    return {
      key: urlParams.get('ablyKey') || fromFile.key || '',
      channel: urlParams.get('ablyChannel') || fromFile.channel || 'chiec-non-ky-dieu'
    };
  }

  function connectAbly() {
    if (typeof AblyPubSub === 'undefined' || typeof AblyPubSub.createClient !== 'function') {
      setLiveStatus('Không tải được Ably SDK', 'error');
      return;
    }
    const cfg = getAblyConfig();
    if (!cfg.key) {
      setLiveStatus('Chưa cấu hình Ably key', 'error');
      return;
    }

    // Tài khoản MAU bắt buộc clientId trên device (không có thì 401).
    const realtime = AblyPubSub.createClient({
      key: cfg.key,
      clientId: 'obs-' + Math.random().toString(36).slice(2, 8)
    });
    state.ably = realtime;

    realtime.connection.on('connected', () => {
      state.ablyConnected = true;
      setLiveStatus('Ably: Đã nối', 'connected');
    });
    realtime.connection.on('disconnected', () => {
      state.ablyConnected = false;
      setLiveStatus('Ably: Đang nối lại…', '');
    });
    realtime.connection.on('suspended', () => {
      state.ablyConnected = false;
      setLiveStatus('Ably: Tạm mất nối', 'error');
    });
    realtime.connection.on('failed', (err) => {
      state.ablyConnected = false;
      setLiveStatus('Ably: Lỗi kết nối', 'error');
      console.error('[Ably] connection failed:', err && err.message ? err.message : err);
    });

    const channel = realtime.channels.get(cfg.channel);
    state.ablyChannel = channel;

    channel.on('attached', (change) => {
      // Lần attach đầu resumed=false là bình thường. Attach lại sau mà
      // resumed=false nghĩa là Ably không resume được — có thể đã miss
      // vài bình luận trong lúc rớt (hơn ~2 phút); game vẫn chạy tiếp
      // với bình luận mới.
      if (state.ablyAttachedOnce && change && change.resumed === false) {
        console.warn('[Ably] channel re-attached without resume — có thể thiếu vài bình luận');
        setLiveStatus('Ably: Đã nối lại (có thể thiếu vài bình luận)', '');
      }
      state.ablyAttachedOnce = true;
    });
    channel.on('failed', (err) => {
      setLiveStatus('Ably: Không attach được channel', 'error');
      console.error('[Ably] channel failed:', err && err.message ? err.message : err);
    });

    channel.subscribe('comment', onAblyComment);
    channel.subscribe('status', onAblyStatus);
    channel.subscribe('gift', onAblyGift);
    channel.subscribe('like', onAblyLike);
  }

  function parseAblyData(raw) {
    if (raw && typeof raw === 'object') return raw;
    if (typeof raw === 'string') {
      try { return JSON.parse(raw); } catch { return null; }
    }
    return null;
  }

  // Chống trùng khi Ably replay sau reconnect (mỗi message có id duy nhất).
  function seenAblyMsg(msg) {
    if (!msg.id) return false;
    if (state.seenMsgIds.has(msg.id)) return true;
    state.seenMsgIds.add(msg.id);
    if (state.seenMsgIds.size > 500) {
      const first = state.seenMsgIds.values().next().value;
      state.seenMsgIds.delete(first);
    }
    return false;
  }

  function onAblyComment(msg) {
    if (seenAblyMsg(msg)) return;
    const data = parseAblyData(msg.data);
    if (!data || typeof data.text !== 'string') return;
    // Chỉ nhận bình luận từ sau lúc trang tải (trừ 10s sai lệch đồng hồ):
    // Ably có thể replay message trong ~2 phút khi resume sau rớt mạng.
    const ts = Number(data.timestamp || msg.timestamp || 0);
    if (ts && ts < state.pageLoadTs - 10000) return;
    handleIncomingComment(data.user || data.username || 'Khán giả', data.text);
  }

  function onAblyGift(msg) {
    if (seenAblyMsg(msg)) return;
    const data = parseAblyData(msg.data);
    if (!data || typeof data.giftName !== 'string') return;
    const ts = Number(data.timestamp || msg.timestamp || 0);
    if (ts && ts < state.pageLoadTs - 10000) return;
    handleIncomingGift(data);
  }

  function onAblyLike(msg) {
    if (seenAblyMsg(msg)) return;
    const data = parseAblyData(msg.data);
    if (!data) return;
    const ts = Number(data.timestamp || msg.timestamp || 0);
    if (ts && ts < state.pageLoadTs - 10000) return;
    state.likes += Number(data.likeCount || 1);
    updateHud();
  }

  function onAblyStatus(msg) {
    const data = parseAblyData(msg.data);
    if (!data) return;
    state.tiktokConnected = Boolean(data.connected);
    state.tiktokUsername = data.username || '';
    state.viewerCount = Number(data.viewerCount || 0);

    if (state.tiktokConnected) {
      state.liveConnected = true;
      setLiveStatus(`Đã kết nối @${state.tiktokUsername}`, 'connected');
      setBanner(`📡 Đã kết nối TikTok Live @${state.tiktokUsername}!`, 'success');
      if (state.mode !== 'live') setMode('live');
    } else {
      state.liveConnected = false;
      setLiveStatus(data.message ? data.message : 'Chưa có live', state.ablyConnected ? 'connected' : '');
    }
    updateHud();
  }

  // Quà tặng: game gốc không có perk quà — chỉ hiện lời cảm ơn (không đổi
  // luật chơi, không cộng điểm). Dùng queue để không cắt ngang giọng đọc.
  function handleIncomingGift(data) {
    if (!data) return;
    const user = String(data.user || data.username || 'Khán giả').trim() || 'Khán giả';
    const giftName = String(data.giftName || data.gift || 'Quà');
    const coins = Number(data.coins ?? data.diamondCount ?? 0) || 0;
    setBanner(`🎁 Cảm ơn ${user} đã tặng ${giftName}${coins ? ` (${coins} xu)` : ''}!`, 'success');
    speak(`Cảm ơn ${user} đã tặng ${giftName}!`, { queue: true });
  }

  function connectLive(usernameInput) {
    const rawUser = String(usernameInput !== undefined ? usernameInput : (dom.tiktokUsername ? dom.tiktokUsername.value : '')).trim();
    const username = rawUser.replace(/^@+/, '');
    if (!username) {
      setLiveStatus('Nhập @username trước', 'error');
      return;
    }
    if (dom.tiktokUsername) dom.tiktokUsername.value = username;

    setMode('live');
    setLiveStatus(`Đang kết nối @${username}...`, '');

    // Chạy local thì báo server nối TikTok tới username này; trên Pages
    // server tự nối từ .env nên lệnh này không có tác dụng (bỏ qua lỗi).
    if (IS_LOCAL_API) {
      try {
        fetch('/api/connect', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username })
        }).catch(() => {});
      } catch (_) {}
    }

    connectAbly();
  }

  // ─── Confetti Canvas ───

  function launchConfetti() {
    if (!dom.confettiCanvas) return;
    const ctx = dom.confettiCanvas.getContext && dom.confettiCanvas.getContext('2d');
    if (!ctx) return;

    const colors = ['#ffd23f', '#22c55e', '#ef4444', '#3b82f6', '#f97316', '#ec4899', '#a855f7'];
    state.confettiParticles = [];
    for (let i = 0; i < 120; i++) {
      state.confettiParticles.push({
        x: Math.random() * 1080,
        y: -20 - Math.random() * 300,
        vx: (Math.random() - 0.5) * 7,
        vy: 5 + Math.random() * 8,
        size: 8 + Math.random() * 10,
        color: colors[i % colors.length],
        rot: Math.random() * TWO_PI,
        vrot: (Math.random() - 0.5) * 0.25
      });
    }

    const raf = (typeof requestAnimationFrame === 'function') ? requestAnimationFrame : null;
    if (!raf) {
      ctx.clearRect(0, 0, 1080, 1920);
      return;
    }

    function tick() {
      ctx.clearRect(0, 0, 1080, 1920);
      let alive = 0;
      state.confettiParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y < 1960) {
          alive++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
        }
      });
      if (alive > 0) {
        timers.confettiRaf = raf(tick);
      } else {
        ctx.clearRect(0, 0, 1080, 1920);
      }
    }

    timers.confettiRaf = raf(tick);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ─── Data Loading ───

  async function loadPhrases() {
    const canFetch = typeof fetch === 'function' && window.location && /^https?:$/i.test(window.location.protocol);
    if (canFetch) {
      try {
        const res = await fetch('./phrases.json');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            return data;
          }
        }
      } catch (_) {
        // Fall through to embedded phrases
      }
    }
    return Array.isArray(EMBEDDED_PHRASES) ? EMBEDDED_PHRASES.slice() : [];
  }

  // ─── Event Wiring ───

  function bindEvents() {
    if (dom.btnSpin) dom.btnSpin.addEventListener('click', () => spinWheel());
    if (dom.wheelCenterBtn) dom.wheelCenterBtn.addEventListener('click', () => spinWheel());
    if (dom.btnGuess) dom.btnGuess.addEventListener('click', () => openConsonantVote(GUESS_CONSONANT_VALUE));
    if (dom.btnVowel) dom.btnVowel.addEventListener('click', () => openVowelVote());
    if (dom.btnPhrase) dom.btnPhrase.addEventListener('click', () => openPhraseVote());
    if (dom.btnNext) dom.btnNext.addEventListener('click', () => advanceRound());
    if (dom.btnPause) dom.btnPause.addEventListener('click', () => togglePause());
    if (dom.btnReset) dom.btnReset.addEventListener('click', () => resetGame());
    if (dom.btnPlayAgain) dom.btnPlayAgain.addEventListener('click', () => resetGame());

    if (dom.turnSeconds) {
      dom.turnSeconds.addEventListener('change', () => {
        const parsed = parseInt(dom.turnSeconds.value, 10);
        const clamped = Math.max(5, Math.min(120, Number.isFinite(parsed) ? parsed : 45));
        dom.turnSeconds.value = String(clamped);
        state.turnDurationSec = clamped;
        if (!state.activeVote) {
          state.turnRemainingSec = clamped;
        }
        updateHud();
      });
    }

    if (dom.modeSelect) {
      dom.modeSelect.addEventListener('change', () => setMode(dom.modeSelect.value));
    }

    if (dom.btnConnectLive) {
      dom.btnConnectLive.addEventListener('click', () => connectLive());
    }

    if (dom.btnTtsToggle) {
      dom.btnTtsToggle.addEventListener('click', () => toggleTts());
    }

    if (dom.btnTtsRepeat) {
      dom.btnTtsRepeat.addEventListener('click', () => repeatTts());
    }

    const sendTestComment = () => {
      if (!dom.testText) return;
      const user = dom.testUser ? dom.testUser.value : 'Khán giả';
      const text = dom.testText.value;
      if (!text.trim()) return;
      handleIncomingComment(user, text);
      dom.testText.value = '';
    };

    if (dom.btnTestSend) dom.btnTestSend.addEventListener('click', sendTestComment);
    if (dom.testText) {
      dom.testText.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          sendTestComment();
        }
      });
    }

    // Keyboard shortcuts: Q, G, V, P, N, S
    document.addEventListener('keydown', (e) => {
      const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = String(e.key || '').toUpperCase();
      if (key === 'Q') {
        e.preventDefault();
        spinWheel();
      } else if (key === 'G') {
        e.preventDefault();
        openConsonantVote(GUESS_CONSONANT_VALUE);
      } else if (key === 'V') {
        e.preventDefault();
        openVowelVote();
      } else if (key === 'P') {
        e.preventDefault();
        openPhraseVote();
      } else if (key === 'N') {
        e.preventDefault();
        advanceRound();
      } else if (key === 'S') {
        e.preventDefault();
        repeatTts();
      }
    });

    window.addEventListener('resize', fitStageToViewport);
  }

  // ─── Init ───

  async function init(customPhrases) {
    cacheDom();
    applyCleanMode();
    fitStageToViewport();
    bindEvents();
    setupIosAudioUnlock(); // Mở khóa âm thanh iOS (Cơ 27/11 ~02:06).

    // ?live=<username>: tự chuyển sang Live + nối Ably (link OBS dùng param này).
    const liveParam = urlParams.get('live');
    if (liveParam) {
      if (dom.tiktokUsername) dom.tiktokUsername.value = liveParam;
      setMode('live');
      connectAbly();
    }

    state.phrases = Array.isArray(customPhrases) && customPhrases.length > 0
      ? customPhrases.slice()
      : await loadPhrases();

    drawWheel(state.wheelRotation);
    renderPhraseBoard();
    renderLeaderboard();
    updateHud();

    const first = getCurrentPhrase();
    if (first) {
      setBanner(`Vòng 1 — Chủ đề: ${first.topic}! Vòng quay sẽ tự quay, không cần bấm!`, null);
      speak(`Vòng 1. Chủ đề: ${first.topic}. Gợi ý: ${first.hint}`);
    }

    if (state.mode === 'demo' && !global.__CNKD_DISABLE_AUTO_DEMO__) {
      ensureTurnTimerRunning();
      startDemoChatter();
      scheduleDemoIdleAction(2600);
    }
    // Live mode: vòng đầu tiên tự quay sau khi mở game (Cơ 27/11).
    if (state.mode === 'live') scheduleAutoSpin(3000);
  }

  // Expose public API for testing & debugging
  const api = {
    WHEEL_SEGMENTS,
    VOWELS,
    VOWEL_COST,
    PHRASE_BONUS,
    GUESS_CONSONANT_VALUE,
    EMBEDDED_PHRASES,
    getState: () => state,
    normalizeText,
    isBaseLetter,
    isVowel,
    easeOutCubic,
    getSegmentIndexAtRotation,
    computeSpinTargetRotation,
    getPhraseLetterStats,
    countHiddenOccurrences,
    parseCommentToVoteKey,
    buildConsonantOptions,
    buildVowelOptions,
    buildPhraseOptions,
    getLeadingOption,
    getLeaderboard,
    getCurrentPhrase,
    isPhraseComplete,
    spinWheel,
    handleSpinResult,
    openConsonantVote,
    openVowelVote,
    openPhraseVote,
    handleIncomingComment,
    handleIncomingGift,
    resolveVote,
    advanceRound,
    showEndScreen,
    handleTurnTimerExpired,
    toggleTts,
    repeatTts,
    speak,
    stopSpeech,
    togglePause,
    resetGame,
    setMode,
    triggerDemoBotVote,
    connectLive,
    clearAllGameplayTimers,
    init
  };

  global.CNKD = api;

  if (typeof document !== 'undefined' && !global.__CNKD_MANUAL_INIT__) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => init());
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
