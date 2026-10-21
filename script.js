/* ═══════════════════════════════════════════════
   رحلة التاريخ الزمنية — Interactive Script
═══════════════════════════════════════════════ */

/* ────── Theme Toggle ────── */
const themeBtn = document.getElementById('themeToggle');
let isDark = true;

function applyTheme(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  themeBtn.textContent = dark ? '☀️' : '🌙';
  isDark = dark;
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

(function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved ? saved === 'dark' : prefersDark);
})();

themeBtn?.addEventListener('click', () => applyTheme(!isDark));

/* ────── Scroll-reveal ────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ────── Active nav link on scroll ────── */
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const sections = document.querySelectorAll('section[id]');

function updateNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ═══════════════════════════════════════════
   INTERACTIVE HISTORY GAME
═══════════════════════════════════════════ */

const ERAS = {
  islamic: {
    label: '🌙 إسلامية',
    questions: [
      {
        text: 'في أي عام فُتحت مكة المكرمة؟',
        choices: ['٦٢٨ هـ', '٦٣٠ م (السنة ٨ هـ)', '٦٤٠ م', '٦٢٥ م'],
        answer: 1,
        info: '🏆 صحيح! فتح مكة في رمضان السنة الثامنة للهجرة (٦٣٠ م) وهو من أعظم أحداث التاريخ الإسلامي.'
      },
      {
        text: 'من هو أول خليفة في الإسلام؟',
        choices: ['عمر بن الخطاب', 'عثمان بن عفان', 'أبو بكر الصديق', 'علي بن أبي طالب'],
        answer: 2,
        info: '🌟 صحيح! أبو بكر الصديق هو أول الخلفاء الراشدين وخليفة رسول الله ﷺ.'
      },
      {
        text: 'ما اسم المعركة التي انتصر فيها المسلمون على الفرس؟',
        choices: ['معركة اليرموك', 'معركة القادسية', 'معركة بدر', 'معركة حطين'],
        answer: 1,
        info: '⚔️ صحيح! معركة القادسية (٦٣٦ م) فتحت الباب أمام الفتح الإسلامي للعراق وفارس.'
      }
    ]
  },
  ancient: {
    label: '🏺 قديمة',
    questions: [
      {
        text: 'من بنى مدينة الإسكندرية في مصر؟',
        choices: ['رمسيس الثاني', 'الإسكندر الأكبر', 'يوليوس قيصر', 'كليوباترا'],
        answer: 1,
        info: '🏛️ صحيح! أسّس الإسكندر الأكبر مدينة الإسكندرية عام ٣٣١ ق.م لتصبح مركزاً للعلم والثقافة.'
      },
      {
        text: 'من أي مادة كان يُصنع ورق البردي في مصر القديمة؟',
        choices: ['نبات البردي', 'جلد الغزال', 'خشب النخيل', 'الطين المجفف'],
        answer: 0,
        info: '📜 صحيح! كان المصريون القدماء يصنعون ورق الكتابة من نبات البردي المنتشر في نهر النيل.'
      },
      {
        text: 'ما اسم الحضارة التي بنت ناطحات السحاب الأولى (الزقورات) في العراق؟',
        choices: ['الفينيقية', 'السومرية', 'الآشورية', 'البابلية'],
        answer: 1,
        info: '🏗️ صحيح! بنى السومريون الزقورات الضخمة في بلاد الرافدين منذ أكثر من ٥٠٠٠ سنة.'
      }
    ]
  },
  modern: {
    label: '🚀 حديثة',
    questions: [
      {
        text: 'في أي عام تأسست المملكة العربية السعودية؟',
        choices: ['١٩٢١ م', '١٩٣٢ م', '١٩٢٥ م', '١٩٤٥ م'],
        answer: 1,
        info: '🇸🇦 صحيح! أعلن الملك عبد العزيز آل سعود توحيد المملكة العربية السعودية في ٢٣ سبتمبر ١٩٣٢ م.'
      },
      {
        text: 'في أي سنة وصل الإنسان إلى القمر لأول مرة؟',
        choices: ['١٩٦٥ م', '١٩٧٢ م', '١٩٦٩ م', '١٩٧١ م'],
        answer: 2,
        info: '🌕 صحيح! هبط نيل أرمسترونغ على القمر في ٢٠ يوليو ١٩٦٩ م في مهمة أبولو ١١.'
      },
      {
        text: 'ما اسم رائد الفضاء السعودي الذي سافر إلى الفضاء عام ١٩٨٥؟',
        choices: ['هزاع المنصوري', 'سلطان بن سلمان', 'علي القرني', 'ريانة بارناوي'],
        answer: 1,
        info: '🚀 صحيح! الأمير سلطان بن سلمان أول رائد فضاء عربي ومسلم إذ شارك في مهمة ديسكفري عام ١٩٨٥.'
      }
    ]
  },
  arabic: {
    label: '📚 عربية',
    questions: [
      {
        text: 'من هو مؤسس بيت الحكمة في بغداد؟',
        choices: ['هارون الرشيد', 'المأمون', 'المنصور', 'الواثق'],
        answer: 1,
        info: '📖 صحيح! أسس الخليفة المأمون بيت الحكمة في بغداد ليكون مركزاً للترجمة والعلوم في القرن التاسع.'
      },
      {
        text: 'ما الاسم الذي يُعرف به ابن سينا في الغرب؟',
        choices: ['Averroes', 'Avicenna', 'Albumasar', 'Alhazen'],
        answer: 1,
        info: '🔬 صحيح! عُرف ابن سينا في أوروبا باسم Avicenna وكان كتابه "القانون في الطب" مرجعاً للجامعات الغربية قروناً.'
      },
      {
        text: 'من اخترع المنظار الضوئي (علم البصريات) في العالم الإسلامي؟',
        choices: ['ابن البيطار', 'ابن رشد', 'الحسن بن الهيثم', 'الخوارزمي'],
        answer: 2,
        info: '🔭 صحيح! الحسن بن الهيثم وضع أسس علم البصريات الحديثة في كتابه "المناظر" قبل نيوتن بـ٦٠٠ سنة!'
      }
    ]
  }
};

let currentEra    = 'islamic';
let qIndex        = 0;
let score         = 0;
let totalAnswered  = 0;
let answered       = false;
let earnedBadges   = new Set();

const BADGE_RULES = [
  { id: 'first', icon: '⭐', label: 'أول خطوة', condition: () => totalAnswered >= 1 },
  { id: 'trio',  icon: '🏆', label: 'ثلاثي الذهب', condition: () => score >= 3 },
  { id: 'era',   icon: '🌍', label: 'مستكشف الحقب', condition: () => Object.keys(ERAS).length > 1 && earnedBadges.size >= 2 },
  { id: 'perfect', icon: '💎', label: 'الكمال', condition: () => score === totalAnswered && score >= 5 },
];

function getQ() { return ERAS[currentEra].questions[qIndex]; }

function renderEras() {
  const container = document.getElementById('eraTabs');
  if (!container) return;
  container.innerHTML = '';
  Object.entries(ERAS).forEach(([key, era]) => {
    const btn = document.createElement('button');
    btn.className = 'era-tab' + (key === currentEra ? ' active' : '');
    btn.textContent = era.label;
    btn.setAttribute('aria-pressed', key === currentEra);
    btn.addEventListener('click', () => {
      currentEra = key;
      qIndex = 0;
      answered = false;
      renderEras();
      renderQuestion();
    });
    container.appendChild(btn);
  });
}

function renderDots() {
  const container = document.getElementById('progressDots');
  if (!container) return;
  const questions = ERAS[currentEra].questions;
  container.innerHTML = '';
  questions.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i < qIndex ? ' done' : '');
    container.appendChild(d);
  });
}

function renderQuestion() {
  const gameBody    = document.getElementById('gameBody');
  const resultScreen = document.getElementById('resultScreen');
  if (!gameBody || !resultScreen) return;

  const questions = ERAS[currentEra].questions;

  if (qIndex >= questions.length) {
    gameBody.style.display = 'none';
    resultScreen.classList.add('show');
    const pct = Math.round((score / totalAnswered) * 100) || 0;
    document.getElementById('resultTitle').textContent =
      pct >= 80 ? '🏆 ممتاز جداً!' : pct >= 50 ? '👏 أداء جيد!' : '💪 حاول مرة أخرى!';
    document.getElementById('resultScore').textContent =
      `نتيجتك: ${score} من ${questions.length} في حقبة "${ERAS[currentEra].label}"`;
    document.getElementById('resultMsg').textContent =
      pct >= 80
        ? 'أنت خبير تاريخي! جرّب حقبة جديدة لتوسيع معلوماتك.'
        : pct >= 50
        ? 'معلوماتك جيدة، راجع الأسئلة التي أخطأت فيها وحاول مجدداً!'
        : 'لا تستسلم! التاريخ يحتاج تكراراً. جرّب مرة أخرى.';
    checkBadges();
    return;
  }

  gameBody.style.display = 'block';
  resultScreen.classList.remove('show');
  renderDots();

  const q = getQ();
  document.getElementById('qText').textContent = q.text;
  document.getElementById('feedbackBox').className = 'feedback';
  document.getElementById('feedbackBox').textContent = '';

  const nextBtn = document.getElementById('nextBtn');
  nextBtn.className = 'btn-primary btn';
  nextBtn.style.display = 'none';

  answered = false;

  const choiceContainer = document.getElementById('choices');
  choiceContainer.innerHTML = '';
  const letters = ['أ', 'ب', 'ج', 'د'];
  q.choices.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice';
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-label', text);
    btn.innerHTML = `<span class="choice-letter">${letters[i]}</span><span>${text}</span><span class="choice-badge"></span>`;
    btn.addEventListener('click', () => handleAnswer(i));
    choiceContainer.appendChild(btn);
  });
}

function handleAnswer(idx) {
  if (answered) return;
  answered = true;
  totalAnswered++;

  const q = getQ();
  const choiceBtns = document.querySelectorAll('.choice');
  const fb = document.getElementById('feedbackBox');
  const nextBtn = document.getElementById('nextBtn');

  choiceBtns.forEach((btn, i) => {
    btn.disabled = true;
    const badge = btn.querySelector('.choice-badge');
    if (i === q.answer) {
      btn.classList.add('correct');
      if (badge) badge.textContent = '✓ صحيح';
    } else if (i === idx && idx !== q.answer) {
      btn.classList.add('wrong');
      if (badge) badge.textContent = '✗ خطأ';
    }
  });

  if (idx === q.answer) {
    score++;
    fb.className = 'feedback ok show';
    fb.textContent = q.info;
    document.getElementById('gameScore').textContent = `النقاط: ${score}`;
  } else {
    fb.className = 'feedback no show';
    fb.textContent = `❌ الجواب الصحيح: "${q.choices[q.answer]}" — ${q.info}`;
  }

  checkBadges();

  const questions = ERAS[currentEra].questions;
  nextBtn.textContent = qIndex + 1 < questions.length ? 'السؤال التالي ←' : 'عرض النتيجة 🏅';
  nextBtn.style.display = 'flex';

  nextBtn.onclick = () => {
    qIndex++;
    answered = false;
    renderQuestion();
  };
}

function checkBadges() {
  const shelf = document.getElementById('badgesShelf');
  if (!shelf) return;
  BADGE_RULES.forEach(rule => {
    if (!earnedBadges.has(rule.id) && rule.condition()) {
      earnedBadges.add(rule.id);
    }
  });
  shelf.innerHTML = '';
  BADGE_RULES.forEach(rule => {
    const chip = document.createElement('div');
    chip.className = 'badge-chip' + (earnedBadges.has(rule.id) ? ' earned' : '');
    chip.innerHTML = `<span class="b-icon">${rule.icon}</span><span>${rule.label}</span>`;
    shelf.appendChild(chip);
  });
}

document.getElementById('restartBtn')?.addEventListener('click', () => {
  qIndex = 0;
  score = 0;
  answered = false;
  document.getElementById('gameScore').textContent = 'النقاط: 0';
  document.getElementById('resultScreen').classList.remove('show');
  renderQuestion();
});

/* ── Boot the game ── */
renderEras();
renderQuestion();
checkBadges();
