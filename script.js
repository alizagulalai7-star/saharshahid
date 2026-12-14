/* Sahar Shahid Professional Hub - script.js
 * Vanilla JavaScript, no dependencies.
 *
 * STEP 1: Fill in the CONFIG block below with your real details.
 * Anything left as a placeholder is shown on the page as "[Add ... in script.js]"
 * and its button shows a clear message instead of opening a broken link.
 */
(function () {
  'use strict';

  /* ================= CONFIG: EDIT THESE VALUES ================= */
  const CONFIG = {
    // Your real email address, e.g. 'name@gmail.com'
    email: 'saharshahid728@gmail.com',

    // WhatsApp number: digits only, with country code, no + or spaces.
    // Pakistan example format: 92 + number without the leading 0.
    whatsapp: '923329209324',
    whatsappMessage: 'Hello Sahar, I found your website and would like to know more.',

    // Full link to your LinkedIn profile, e.g. 'https://www.linkedin.com/in/your-name'
    linkedin: 'https://www.linkedin.com/in/sahar-shahid-7183a4151',

    // Name of your CV file. Upload it to the same folder as index.html.
    cvFile: 'Sahar-Shahid-CV.pdf',

    // Contact form: create a free form at https://formspree.io and paste its URL here.
    formEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',

    // Your two domains (no https://, no www), e.g. 'sahar-psychology.com'.
    // Leave the placeholder text until you have them.
    psychologyDomain: '[PSYCHOLOGY DOMAIN]',
    englishDomain: '[ENGLISH DOMAIN]'
  };
  /* ============================================================= */

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const isFilled = (v) => typeof v === 'string' && v.trim() !== '' && !/YOUR|[\[\]]/.test(v);

  const ready = {
    email: isFilled(CONFIG.email) && EMAIL_RE.test(CONFIG.email),
    whatsapp: /^\d{8,15}$/.test(CONFIG.whatsapp),
    linkedin: isFilled(CONFIG.linkedin) && /^https:\/\/([a-z0-9-]+\.)?linkedin\.com\/.+/i.test(CONFIG.linkedin),
    form: isFilled(CONFIG.formEndpoint) && /^https:\/\/.+/i.test(CONFIG.formEndpoint)
  };

  /* ---------------- Toast message ---------------- */
  let toastTimer;
  function toast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 5500);
  }

  /* ---------------- Navigation ---------------- */
  function initNav() {
    const toggle = $('#navToggle');
    const nav = $('#siteNav');
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    $$('a', nav).forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 860) setOpen(false); });

    // Highlight the current section in the menu
    if ('IntersectionObserver' in window) {
      const links = $$('a[href^="#"]', nav);
      const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove('active'));
            const link = map.get(entry.target.id);
            if (link && !link.classList.contains('nav-cta')) link.classList.add('active');
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      map.forEach((_, id) => { const s = document.getElementById(id); if (s) observer.observe(s); });
    }
  }

  /* ---------------- Contact buttons (email, WhatsApp, LinkedIn) ---------------- */
  function initContactLinks() {
    const urls = {
      email: ready.email ? 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('Enquiry from your website') : '',
      whatsapp: ready.whatsapp ? 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(CONFIG.whatsappMessage) : '',
      linkedin: ready.linkedin ? CONFIG.linkedin : ''
    };
    const labels = {
      email: ready.email ? CONFIG.email : '[Add your email in script.js]',
      whatsapp: ready.whatsapp ? '+' + CONFIG.whatsapp : '[Add your WhatsApp number in script.js]',
      linkedin: ready.linkedin ? CONFIG.linkedin.replace(/^https:\/\/(www\.)?/i, '') : '[Add your LinkedIn URL in script.js]'
    };
    const missingMsg = {
      email: 'Email address not added yet. Open script.js and set CONFIG.email.',
      whatsapp: 'WhatsApp number not added yet. Open script.js and set CONFIG.whatsapp.',
      linkedin: 'LinkedIn link not added yet. Open script.js and set CONFIG.linkedin.'
    };

    $$('[data-contact]').forEach((el) => {
      const key = el.dataset.contact;
      if (urls[key]) {
        el.setAttribute('href', urls[key]);
        if (key !== 'email') {
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener noreferrer');
        }
      } else {
        el.addEventListener('click', (e) => { e.preventDefault(); toast(missingMsg[key]); });
      }
    });
    $$('[data-contact-text]').forEach((el) => {
      const key = el.dataset.contactText;
      el.textContent = labels[key];
      if (!ready[key]) el.classList.add('placeholder');
    });
  }

  /* ---------------- CV download ---------------- */
  function initCv() {
    const btn = $('#cvBtn');
    if (!btn) return;
    btn.setAttribute('href', CONFIG.cvFile);
    btn.setAttribute('download', CONFIG.cvFile);
    let missing = false;

    // On a real web server, check once that the CV file has been uploaded.
    if (/^https?:$/.test(location.protocol) && typeof fetch === 'function') {
      fetch(CONFIG.cvFile, { method: 'HEAD' })
        .then((r) => { missing = !r.ok; })
        .catch(() => { /* network hiccup: allow the normal download attempt */ });
    }
    btn.addEventListener('click', (e) => {
      if (missing) {
        e.preventDefault();
        toast('CV file not found. Upload ' + CONFIG.cvFile + ' to the same folder as index.html.');
      }
    });
  }

  /* ---------------- Quiz ---------------- */
  const QUIZ = [
    {
      theme: 'Self-awareness',
      q: 'When a strong emotion appears, what do you usually do?',
      options: [
        'Push it away and carry on',
        'Notice it, but I am not sure what it means',
        'Name it and think about what triggered it',
        'Name it, understand the trigger and choose a helpful response'
      ]
    },
    {
      theme: 'Stress coping',
      q: 'A stressful week arrives. How do you respond?',
      options: [
        'I feel overwhelmed and stop planning',
        'I cope, but it drains me',
        'I prioritise tasks and take short breaks',
        'I prioritise, pause to reset and ask for support when needed'
      ]
    },
    {
      theme: 'Thinking style',
      q: 'When something goes wrong, what is your first thought?',
      options: [
        '"This always happens to me."',
        '"I must have failed."',
        '"Let me check what is actually true here."',
        '"What can I learn, and what is my next step?"'
      ]
    },
    {
      theme: 'Communication',
      q: 'In a disagreement, you usually...',
      options: [
        'Stay silent or avoid the conversation',
        'Say what I think without really listening',
        'Listen first, then share my view',
        'Listen, state my needs clearly and look for common ground'
      ]
    },
    {
      theme: 'Growth mindset',
      q: 'When you make mistakes while learning something new, you...',
      options: [
        'Avoid trying again',
        'Try again but feel embarrassed',
        'Accept mistakes as part of learning',
        'Welcome mistakes and practise regularly'
      ]
    }
  ];

  const BANDS = [
    {
      min: 5, max: 9, title: 'Starting Point',
      text: 'Your answers suggest you are at the beginning of building self-awareness and coping habits. That is a valuable place to start: small, regular steps such as short daily reflection can make a real difference.'
    },
    {
      min: 10, max: 14, title: 'Developing Awareness',
      text: 'You already use some helpful strategies and notice your reactions at times. With a little more structure and practice, you can make these habits more consistent.'
    },
    {
      min: 15, max: 20, title: 'Strong Foundation',
      text: 'Your answers show a thoughtful, reflective approach to your emotions, stress and communication. Keep practising, and keep challenging yourself to grow further.'
    }
  ];

  const TIPS = {
    'Self-awareness': 'Try a two-minute daily check-in: name what you feel and what triggered it.',
    'Stress coping': 'Build a small reset routine, such as a short walk, slow breathing or a written to-do list.',
    'Thinking style': 'When a harsh thought appears, ask: "What is the evidence for and against it?"',
    'Communication': 'Practise "I" statements and listen fully before replying. This also grows through English speaking practice.',
    'Growth mindset': 'Treat mistakes as information. Aim for small, regular practice rather than perfection.'
  };

  // Each answer is worth 1 to 4 points (its position in the list + 1). Total range: 5 to 20.
  function scoreQuiz(answers) {
    const byTheme = QUIZ.map((item, i) => ({ theme: item.theme, score: answers[i] + 1 }));
    const total = byTheme.reduce((sum, t) => sum + t.score, 0);
    const band = BANDS.find((b) => total >= b.min && total <= b.max);
    const high = Math.max.apply(null, byTheme.map((t) => t.score));
    const low = Math.min.apply(null, byTheme.map((t) => t.score));
    const balanced = high === low;
    return {
      total: total,
      band: band,
      byTheme: byTheme,
      balanced: balanced,
      strongest: balanced ? [] : byTheme.filter((t) => t.score === high).map((t) => t.theme),
      focus: balanced ? [] : byTheme.filter((t) => t.score === low).map((t) => t.theme)
    };
  }

  function initQuiz() {
    const stage = $('#quizStage');
    if (!stage) return;
    const els = {
      step: $('#quizStep'), bar: $('#quizBar'), progress: $('#quizProgress'),
      question: $('#quizQuestion'), options: $('#quizOptions'), hint: $('#quizHint'),
      back: $('#quizBack'), next: $('#quizNext'), result: $('#quizResult')
    };
    const state = { i: 0, answers: new Array(QUIZ.length).fill(null) };

    function showHint(msg) {
      els.hint.textContent = msg || '';
      els.hint.hidden = !msg;
    }

    function render() {
      const item = QUIZ[state.i];
      const n = state.i + 1;
      els.step.textContent = 'Question ' + n + ' of ' + QUIZ.length;
      els.bar.style.width = Math.round((n / QUIZ.length) * 100) + '%';
      els.progress.setAttribute('aria-valuenow', String(n));
      els.question.textContent = item.q;
      els.options.textContent = '';
      item.options.forEach((text, idx) => {
        const label = document.createElement('label');
        label.className = 'option';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'quiz-q' + state.i;
        input.value = String(idx);
        input.checked = state.answers[state.i] === idx;
        const span = document.createElement('span');
        span.textContent = text;
        label.appendChild(input);
        label.appendChild(span);
        els.options.appendChild(label);
      });
      els.back.disabled = state.i === 0;
      els.next.textContent = state.i === QUIZ.length - 1 ? 'See My Result' : 'Next';
      showHint('');
    }

    els.options.addEventListener('change', (e) => {
      if (e.target && e.target.type === 'radio') {
        state.answers[state.i] = parseInt(e.target.value, 10);
        showHint('');
      }
    });

    els.back.addEventListener('click', () => {
      if (state.i > 0) { state.i -= 1; render(); }
    });

    els.next.addEventListener('click', () => {
      if (state.answers[state.i] === null) {
        showHint('Please choose an answer to continue.');
        return;
      }
      if (state.i < QUIZ.length - 1) {
        state.i += 1;
        render();
      } else {
        showResult(scoreQuiz(state.answers));
      }
    });

    function showResult(r) {
      const list = (arr) => arr.join(' and ');
      let detail;
      if (r.balanced) {
        detail = '<div class="result-box"><p><strong>Balanced profile:</strong> your answers were similar across all five areas, so there is no single standout strength or gap.</p></div>' +
          '<div class="result-box"><p><strong>Suggestion:</strong> pick the area that matters most to you right now and practise it for two weeks.</p></div>';
      } else {
        detail = '<div class="result-box"><p><strong>Strongest area:</strong> ' + list(r.strongest) + '</p></div>' +
          '<div class="result-box"><p><strong>Area to grow:</strong> ' + list(r.focus) + '. ' + TIPS[r.focus[0]] + '</p></div>';
      }
      const rows = r.byTheme.map((t) =>
        '<div class="theme-row"><span>' + t.theme + '</span><div class="theme-track"><div class="theme-fill" style="width:' + (t.score / 4) * 100 + '%"></div></div></div>'
      ).join('');

      els.result.innerHTML =
        '<h3>Your Result</h3>' +
        '<div class="result-score"><strong>' + r.total + '</strong><span>out of 20</span></div>' +
        '<h3 class="result-band">' + r.band.title + '</h3>' +
        '<p>' + r.band.text + '</p>' +
        '<div class="theme-list" aria-label="Score by area">' + rows + '</div>' +
        detail +
        '<div class="btn-row">' +
          '<a class="btn btn-navy" href="#contact">Talk to Sahar</a>' +
          '<button class="btn btn-outline" type="button" id="quizRetake">Retake Quiz</button>' +
        '</div>' +
        '<p class="result-small">This quiz is for general reflection only. It is not a psychological diagnostic assessment and is not a substitute for professional advice.</p>';

      stage.hidden = true;
      els.result.hidden = false;
      els.progress.setAttribute('aria-valuenow', String(QUIZ.length));
      els.result.focus();

      $('#quizRetake').addEventListener('click', () => {
        state.i = 0;
        state.answers = new Array(QUIZ.length).fill(null);
        els.result.hidden = true;
        els.result.textContent = '';
        stage.hidden = false;
        render();
      });
    }

    render();
  }

  /* ---------------- Contact form ---------------- */
  function validateForm(values) {
    const errors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    if (name.length < 2) errors.name = 'Please enter your name (at least 2 characters).';
    if (!email) errors.email = 'Please enter your email address.';
    else if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address, e.g. name@example.com.';
    if (message.length < 10) errors.message = 'Please write a message of at least 10 characters.';
    else if (message.length > 3000) errors.message = 'Please keep your message under 3000 characters.';
    return errors;
  }

  function initForm() {
    const form = $('#contactForm');
    if (!form) return;
    const status = $('#formStatus');
    const submit = $('#cfSubmit');
    const fields = ['name', 'email', 'message'];

    function setStatus(type, msg) {
      status.hidden = false;
      status.className = 'form-status ' + type;
      status.textContent = msg;
    }
    function clearErrors() {
      fields.forEach((f) => {
        const input = $('#cf-' + f);
        const err = $('#cf-' + f + '-error');
        input.removeAttribute('aria-invalid');
        err.hidden = true;
        err.textContent = '';
      });
      status.hidden = true;
      status.textContent = '';
    }

    // Clear a field's error as soon as the person fixes it
    fields.forEach((f) => {
      $('#cf-' + f).addEventListener('input', () => {
        $('#cf-' + f).removeAttribute('aria-invalid');
        $('#cf-' + f + '-error').hidden = true;
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();

      const values = {
        name: $('#cf-name').value,
        email: $('#cf-email').value,
        message: $('#cf-message').value
      };
      const errors = validateForm(values);
      const firstBad = fields.find((f) => errors[f]);
      if (firstBad) {
        fields.forEach((f) => {
          if (errors[f]) {
            $('#cf-' + f).setAttribute('aria-invalid', 'true');
            const err = $('#cf-' + f + '-error');
            err.textContent = errors[f];
            err.hidden = false;
          }
        });
        setStatus('error', 'Please fix the highlighted fields and try again.');
        $('#cf-' + firstBad).focus();
        return;
      }

      // Spam trap: real people never fill this hidden field
      if ($('#cf-gotcha').value) {
        setStatus('success', 'Thank you! Your message has been sent.');
        form.reset();
        return;
      }

      if (!ready.form) {
        setStatus('error', 'The contact form is not connected yet. Please use the email or WhatsApp buttons instead.');
        return;
      }

      submit.disabled = true;
      submit.textContent = 'Sending...';
      try {
        const res = await fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });
        if (res.ok) {
          setStatus('success', 'Thank you, ' + values.name.trim() + '! Your message has been sent. I will reply as soon as I can.');
          form.reset();
        } else {
          let msg = 'Sorry, your message could not be sent. Please try again or use the email or WhatsApp buttons.';
          try {
            const data = await res.json();
            if (data && Array.isArray(data.errors) && data.errors.length) {
              msg = data.errors.map((x) => x.message).join(' ');
            }
          } catch (_) { /* keep default message */ }
          setStatus('error', msg);
        }
      } catch (_) {
        setStatus('error', 'Network problem: your message was not sent. Please check your connection and try again.');
      } finally {
        submit.disabled = false;
        submit.textContent = 'Send Message';
      }
    });
  }

  /* ---------------- Two-domain support ----------------
   * If the SAME site is served on both domains, or a domain forwards to
   * https://main-site/?view=psychology (or ?view=english), the page opens
   * directly at the matching section. */
  function initDomainRouting() {
    const host = location.hostname.replace(/^www\./, '').toLowerCase();
    const params = new URLSearchParams(location.search);
    let view = params.get('view');
    if (!view && !location.hash) {
      if (isFilled(CONFIG.psychologyDomain) && host === CONFIG.psychologyDomain.toLowerCase()) view = 'psychology';
      else if (isFilled(CONFIG.englishDomain) && host === CONFIG.englishDomain.toLowerCase()) view = 'english';
    }
    if (view === 'psychology' || view === 'english') {
      const target = document.getElementById(view);
      if (target) {
        setTimeout(() => {
          if (target.scrollIntoView) target.scrollIntoView();
          if (history.replaceState) history.replaceState(null, '', location.pathname + '#' + view);
        }, 60);
      }
    }
  }

  /* ---------------- Pre-select the form topic from service links ---------------- */
  function initTopicLinks() {
    const select = $('#cf-topic');
    if (!select) return;
    document.addEventListener('click', (e) => {
      const link = e.target.closest && e.target.closest('[data-topic]');
      if (link) select.value = link.dataset.topic;
    });
  }

  /* ---------------- Init ---------------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  initNav();
  initContactLinks();
  initCv();
  initQuiz();
  initForm();
  initTopicLinks();
  initDomainRouting();
})();
