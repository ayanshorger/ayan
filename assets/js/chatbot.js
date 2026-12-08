/* =========================================================
   "Ask about Ayan" — portfolio assistant
   Runs fully in the browser: no API key, no server, free on GitHub Pages.
   Understands typos ("contanct"), plurals, Hinglish and multi-topic questions.
   To change an answer, edit the INTENTS list below.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Facts (single source of truth) ---------- */
  const EMAIL = 'ayanshorger@gmail.com';
  const PHONE = '+91 80005 04443';
  const WA = 'https://wa.me/918000504443';
  const GITHUB = 'https://github.com/ayanshorger';
  const LINKEDIN = 'https://www.linkedin.com/in/ayan-shorger/';
  const RESUME = 'assets/Ayan Shorger Resume.pdf';

  /* ---------- Small HTML helpers for structured answers ---------- */
  const title = (icon, text) => `<div class="cb-title"><i class="fas fa-${icon}"></i> ${text}</div>`;
  const list = (items) => '<ul class="cb-list">' + items.map(([icon, html, small]) =>
    `<li><i class="${icon.includes(' ') ? icon : 'fas fa-' + icon}"></i><span>${html}${small ? `<small>${small}</small>` : ''}</span></li>`).join('') + '</ul>';
  const btn = (href, label, icon, ghost) => {
    const ext = /^https?:|\.pdf$/.test(href) ? ' target="_blank" rel="noopener"' : '';
    return `<a class="cb-btn${ghost ? ' ghost' : ''}" href="${href}"${ext}><i class="${icon}"></i> ${label}</a>`;
  };
  const actions = (...b) => `<div class="cb-actions">${b.join('')}</div>`;
  const p = (t) => `<p>${t}</p>`;
  const note = (t) => `<p class="cb-note">${t}</p>`;

  const CONTACT_ACTIONS = actions(
    btn('mailto:' + EMAIL, 'Email', 'fas fa-envelope'),
    btn(WA, 'WhatsApp', 'fab fa-whatsapp', true),
    btn('#contact', 'Contact form', 'fas fa-pen', true)
  );

  /* ---------- Knowledge base ----------
     keys:   words/phrases that trigger the intent (typos handled automatically)
     weight: < 1 for generic intents so specific ones win
     answer: HTML shown to the visitor
     more:   optional deeper answer for "tell me more"                         */
  const INTENTS = [
    {
      id: 'contact',
      keys: ['contact', 'reach', 'email', 'mail', 'gmail', 'phone', 'number', 'mobile', 'call', 'whatsapp', 'message', 'connect', 'sampark', 'baat', 'talk', 'get in touch', 'touch'],
      answer:
        title('address-card', 'Contact Ayan') +
        list([
          ['envelope', `<a href="mailto:${EMAIL}">${EMAIL}</a>`, 'Best for job offers and detailed queries'],
          ['fab fa-whatsapp', `<a href="${WA}" target="_blank" rel="noopener">${PHONE}</a>`, 'Phone & WhatsApp'],
          ['fab fa-linkedin-in', `<a href="${LINKEDIN}" target="_blank" rel="noopener">linkedin.com/in/ayan-shorger</a>`]
        ]) +
        CONTACT_ACTIONS + note('He usually replies within 24 hours.'),
      chips: ['Is he available?', 'Download résumé', 'Projects']
    },
    {
      id: 'hire',
      keys: ['hire', 'hiring', 'available', 'availability', 'open to work', 'open to', 'opportunity', 'opportunities', 'job', 'vacancy', 'opening', 'internship', 'freelance', 'freelancer', 'recruit', 'join', 'naukri', 'full time'],
      answer:
        title('circle-check', 'Yes — Ayan is open to work') +
        list([
          ['briefcase', '<strong>Full-time</strong> developer roles'],
          ['laptop-code', '<strong>Freelance</strong> projects'],
          ['graduation-cap', '<strong>Internships</strong>']
        ]) +
        p('Best fit: <strong>Python / Django backend</strong>, internal tools &amp; automation, and AI-powered web apps.') +
        actions(btn('mailto:' + EMAIL + '?subject=Opportunity%20for%20Ayan', 'Email Ayan', 'fas fa-envelope'), btn(RESUME, 'Résumé', 'fas fa-file-arrow-down', true)),
      chips: ['Why hire him?', 'Skills', 'Contact']
    },
    {
      id: 'why',
      keys: ['why hire', 'why should', 'why him', 'strength', 'strengths', 'good at', 'best at', 'unique', 'stand out', 'special', 'value', 'benefit'],
      answer:
        title('star', 'Why Ayan?') +
        list([
          ['industry', '<strong>Real industry work</strong>', 'Full-time Internal Tools & Automation Developer at Golden Birds Mining'],
          ['layer-group', '<strong>End-to-end builder</strong>', 'Database → backend → UI, shipped as complete products (ERP, e-commerce)'],
          ['wand-magic-sparkles', '<strong>Practical AI</strong>', 'Integrated Gemini API in CanFighter; computer vision in JARVIS'],
          ['medal', '<strong>Strong fundamentals</strong>', 'BCA college topper (8.67 CGPA), MCA in progress']
        ]) +
        actions(btn('#work', 'See case studies', 'fas fa-folder-open'), btn(RESUME, 'Résumé', 'fas fa-file-arrow-down', true)),
      chips: ['Projects', 'Experience', 'Contact']
    },
    {
      id: 'resume',
      keys: ['resume', 'résumé', 'cv', 'biodata', 'pdf'],
      answer:
        title('file-lines', 'Résumé') +
        p("Here's Ayan's latest résumé (PDF).") +
        actions(btn(RESUME, 'Open résumé', 'fas fa-file-arrow-down'), btn('mailto:' + EMAIL, 'Email Ayan', 'fas fa-envelope', true)),
      chips: ['Projects', 'Skills', 'Contact']
    },
    {
      id: 'canfighter',
      keys: ['canfighter', 'can fighter', 'cancer', 'healthcare', 'health', 'gemini', 'medical', 'patient'],
      answer:
        title('heart-pulse', 'CanFighter — AI cancer care') +
        p('A Django web app where users describe their condition and the <strong>Google Gemini API</strong> generates a personalised nutrition, lifestyle and daily-routine plan.') +
        list([
          ['code', 'Python, Django, REST APIs, PostgreSQL'],
          ['laptop-code', 'Built during the <strong>Google Lakhcity Hackathon 2026</strong> (participant)']
        ]) +
        actions(btn(GITHUB + '/CanFighter', 'Source code', 'fab fa-github'), btn('#work', 'Case study', 'fas fa-arrow-down', true)),
      chips: ['RNT College ERP', 'BuyZone', 'JARVIS']
    },
    {
      id: 'erp',
      keys: ['erp', 'management system', 'college management', 'college erp', 'rnt college', 'administration', 'admin system'],
      answer:
        title('building-columns', 'RNT College ERP') +
        p('A complete <strong>college management system</strong> built in Django for RNT PG College, Kapasan — one central platform for day-to-day administration.') +
        list([
          ['user-shield', 'Clean <strong>role-based architecture</strong> — each type of user gets their own access'],
          ['database', 'Relational database with secure authentication'],
          ['code-branch', 'Source code coming soon on GitHub — demo available on request']
        ]) +
        actions(btn('mailto:' + EMAIL + '?subject=ERP%20demo%20request', 'Request a demo', 'fas fa-envelope')),
      chips: ['CanFighter', 'BuyZone', 'JARVIS']
    },
    {
      id: 'buyzone',
      keys: ['buyzone', 'buy zone', 'ecommerce', 'e-commerce', 'commerce', 'shopping', 'shop', 'store', 'cart', 'checkout'],
      answer:
        title('cart-shopping', 'BuyZone — e-commerce') +
        p('An end-to-end online store in <strong>Django</strong>.') +
        list([
          ['filter', 'Multi-filter search, wishlist and promo coupons'],
          ['credit-card', '3-step checkout with simulated UPI / card / COD payments'],
          ['truck', 'Stock management, 5-stage order tracking and GST invoices'],
          ['vial-circle-check', 'Automated tests for the full purchase flow']
        ]) +
        actions(btn(GITHUB + '/buyzone-ecommerce', 'Source code', 'fab fa-github')),
      chips: ['CanFighter', 'RNT College ERP', 'JARVIS']
    },
    {
      id: 'jarvis',
      keys: ['jarvis', 'gesture', 'hand', 'computer vision', 'vision', 'opencv', 'mediapipe', 'opengl', '3d', 'hologram', 'webcam'],
      answer:
        title('hand', 'JARVIS — gesture-controlled 3D') +
        p('Control 3D holographic objects with your <strong>bare hands</strong> through a normal webcam.') +
        list([
          ['eye', 'MediaPipe hand tracking — 21 landmarks per hand'],
          ['wave-square', 'Gesture engine with One-Euro / EMA smoothing'],
          ['cube', 'OpenGL renderer with a live sci-fi HUD'],
          ['vial-circle-check', '19/19 automated tests · Windows .exe build']
        ]) +
        actions(btn(GITHUB + '/fingergesture-computer-vision', 'Source code', 'fab fa-github')),
      chips: ['CanFighter', 'RNT College ERP', 'Skills']
    },
    {
      id: 'projects',
      keys: ['project', 'projects', 'his work', 'your work', 'show work', 'portfolio', 'built', 'build', 'made', 'banaya', 'banaye', 'case study', 'case studies', 'apps', 'github repo'],
      weight: 0.85,
      answer:
        title('folder-open', 'Featured projects') +
        list([
          ['heart-pulse', '<strong>CanFighter</strong>', 'AI cancer-care platform · Django + Gemini API'],
          ['building-columns', '<strong>RNT College ERP</strong>', 'Complete college management system · Django'],
          ['cart-shopping', '<strong>BuyZone</strong>', 'End-to-end e-commerce · Django'],
          ['hand', '<strong>JARVIS</strong>', 'Gesture-controlled 3D interface · OpenCV + MediaPipe']
        ]) +
        p('Ask about any of them by name.') +
        actions(btn('#work', 'See case studies', 'fas fa-arrow-down'), btn(GITHUB, 'GitHub', 'fab fa-github', true)),
      chips: ['CanFighter', 'RNT College ERP', 'BuyZone', 'JARVIS']
    },
    {
      id: 'experience',
      keys: ['experience', 'experienced', 'work', 'company', 'golden birds', 'golden', 'currently', 'current', 'kaam', 'employer', 'working', 'deeksha', 'career', 'years'],
      answer:
        title('briefcase', 'Work experience') +
        list([
          ['circle', '<strong>Internal Tools &amp; Automation Developer</strong>', 'Golden Birds Mining Pvt. Ltd. · Full-time · Present'],
          ['circle', '<strong>Technical Assistant</strong>', 'Deeksha International School, Kapasan · 9 months']
        ]) +
        p('At Golden Birds he builds internal software and Python automation that replaces repetitive manual work.'),
      chips: ['Skills', 'Projects', 'Is he available?']
    },
    {
      id: 'skills',
      keys: ['skill', 'skills', 'tech', 'stack', 'technology', 'technologies', 'language', 'languages', 'framework', 'frameworks', 'tools', 'know', 'aata', 'python', 'django', 'flask', 'react', 'sql', 'database', 'backend', 'frontend', 'expertise'],
      answer:
        title('code', 'Tech stack') +
        list([
          ['server', '<strong>Backend</strong>', 'Python · Django · Flask · FastAPI · REST APIs'],
          ['window-maximize', '<strong>Frontend</strong>', 'JavaScript · React · HTML5 · CSS3'],
          ['database', '<strong>Data</strong>', 'PostgreSQL · MySQL · SQLite · Excel/CSV · Git'],
          ['wand-magic-sparkles', '<strong>AI / ML</strong>', 'Gemini API · LLMs · scikit-learn · OpenCV · MediaPipe']
        ]) +
        note('Also: Java, C, C++, DSA, OOP, automated testing.'),
      chips: ['Projects', 'Experience', 'Why hire him?']
    },
    {
      id: 'ai',
      keys: ['ai', 'artificial intelligence', 'machine learning', 'ml', 'llm', 'llms', 'genai', 'chatgpt', 'claude', 'deep learning'],
      answer:
        title('wand-magic-sparkles', 'AI experience') +
        list([
          ['heart-pulse', '<strong>CanFighter</strong> — Gemini API generates personalised health plans'],
          ['hand', '<strong>JARVIS</strong> — real-time hand tracking with MediaPipe + OpenCV'],
          ['brain', 'scikit-learn classification and NLP basics'],
          ['terminal', 'Daily use of LLMs (Claude, Gemini) for development']
        ]),
      chips: ['CanFighter', 'JARVIS', 'Skills']
    },
    {
      id: 'education',
      keys: ['education', 'study', 'studies', 'studying', 'college', 'degree', 'mca', 'bca', 'padhai', 'qualification', 'school', 'cgpa', 'marks', 'university', 'riet', 'graduation', 'student'],
      answer:
        title('graduation-cap', 'Education') +
        list([
          ['circle', '<strong>MCA</strong> — RIET, Jaipur', '2026 – present'],
          ['circle', '<strong>BCA</strong> — RNT PG College, Kapasan (MLSU)', '2024 – 2026 · 8.67 CGPA · College Topper · MLSU Merit Medal'],
          ['circle', '<strong>Schooling</strong> — PM Shri Govt. Sr. Sec. School, Kapasan', 'Secondary 86% · Senior Secondary 73%']
        ]),
      chips: ['Achievements', 'Projects']
    },
    {
      id: 'achievements',
      keys: ['achievement', 'achievements', 'award', 'awards', 'topper', 'certificate', 'certificates', 'certification', 'medal', 'prize', 'recognition', 'hackathon', 'hackathons', 'sih', 'competition'],
      answer:
        title('medal', 'Recognition') +
        list([
          ['medal', '<strong>BCA College Topper</strong> · 8.67 CGPA · MLSU Merit Medal'],
          ['star', '<strong>BCA Sem-4 Topper</strong> 2024-25 · SGPA 9.10'],
          ['code', '<strong>Best Coder Award</strong> & <strong>Best Speech Award</strong> — RNT PG College'],
          ['laptop-code', '<strong>Hackathon participant</strong>', 'Smart India Hackathon 2026 (built e-DMS) and Google Lakhcity Hackathon 2026 (built CanFighter)'],
          ['fab fa-python', '<strong>Advanced Python Programming</strong> certificate']
        ]) +
        actions(btn('#recognition', 'See photos', 'fas fa-images', true)),
      chips: ['Education', 'Projects']
    },
    {
      id: 'services',
      keys: ['service', 'services', 'offer', 'do for', 'help with', 'can he do', 'can you do', 'what does he do', 'what he do'],
      answer:
        title('toolbox', 'What Ayan can build') +
        list([
          ['gears', '<strong>Internal tools &amp; automation</strong>', 'Replace spreadsheets and manual steps with Python tools'],
          ['window-maximize', '<strong>Full-stack web apps</strong>', 'ERP modules, e-commerce, portals — Django/Flask + React'],
          ['wand-magic-sparkles', '<strong>AI-powered features</strong>', 'LLM integrations, assistants, classification, vision']
        ]) + CONTACT_ACTIONS,
      chips: ['Projects', 'Is he available?']
    },
    {
      id: 'location',
      keys: ['where', 'location', 'located', 'live', 'lives', 'city', 'kaha', 'kahan', 'rehte', 'from', 'based', 'jaipur', 'rajasthan', 'india', 'hometown'],
      weight: 0.8,
      answer:
        title('location-dot', 'Location') +
        p('Ayan is from <strong>Kapasan (Chittorgarh), Rajasthan, India</strong> — time zone IST (UTC+5:30). He studies MCA at RIET, Jaipur.') +
        note('For remote work or relocation, please ask Ayan directly.') + CONTACT_ACTIONS,
      chips: ['Is he available?', 'Contact']
    },
    {
      id: 'social',
      keys: ['github', 'linkedin', 'social', 'profile', 'profiles', 'link', 'links', 'website'],
      answer:
        title('link', 'Profiles') +
        list([
          ['fab fa-github', `<a href="${GITHUB}" target="_blank" rel="noopener">github.com/ayanshorger</a>`],
          ['fab fa-linkedin-in', `<a href="${LINKEDIN}" target="_blank" rel="noopener">linkedin.com/in/ayan-shorger</a>`]
        ]),
      chips: ['Projects', 'Contact']
    },
    {
      id: 'personal',
      keys: ['salary', 'ctc', 'package', 'expected', 'expectation', 'pay', 'rate', 'charges', 'price', 'cost', 'fees', 'age', 'old', 'married', 'notice', 'notice period', 'relocate', 'relocation', 'remote', 'religion', 'family', 'girlfriend'],
      answer:
        title('user-lock', 'Best asked directly') +
        p("That's something Ayan prefers to discuss personally — reach out and he'll get back to you within a day.") +
        CONTACT_ACTIONS,
      chips: ['Is he available?', 'Download résumé']
    },
    {
      id: 'bot',
      keys: ['bot', 'are you', 'who are you', 'real person', 'human', 'robot', 'assistant'],
      weight: 0.6,
      answer: p("I'm a small assistant Ayan built into this site. I can answer questions about his <strong>skills, projects, experience, education</strong> and <strong>how to contact or hire him</strong>. For anything else, message him directly.") + CONTACT_ACTIONS,
      chips: ['Who is Ayan?', 'Projects', 'Contact']
    },
    {
      id: 'about',
      keys: ['who', 'about', 'introduce', 'introduction', 'kaun', 'bare', 'baare', 'tell me', 'yourself', 'ayan', 'shorger', 'summary', 'profile', 'bio', 'him'],
      weight: 0.4,
      answer:
        title('user', 'About Ayan') +
        p('<strong>Ayan Shorger</strong> is a <strong>Full Stack Python Developer</strong> from Rajasthan, India. He works full-time as an <strong>Internal Tools &amp; Automation Developer at Golden Birds Mining</strong> and is pursuing his <strong>MCA at RIET, Jaipur</strong>.') +
        list([
          ['code', 'Django / Flask web apps, automation and AI features'],
          ['folder-open', 'Built CanFighter, a college ERP, BuyZone and JARVIS'],
          ['medal', 'BCA college topper · 8.67 CGPA']
        ]),
      more:
        title('user', 'More about Ayan') +
        p("He enjoys turning slow, manual processes into tools people rely on every day. He's looking for a team where he can own backend and automation work and keep learning from experienced engineers.") +
        actions(btn('#about', 'Read more', 'fas fa-arrow-down', true), btn(RESUME, 'Résumé', 'fas fa-file-arrow-down', true)),
      chips: ['Projects', 'Skills', 'Contact']
    },
    {
      id: 'thanks',
      keys: ['thank', 'thanks', 'thankyou', 'thx', 'shukriya', 'dhanyavad', 'great', 'nice', 'awesome', 'cool', 'helpful', 'perfect', 'ok', 'okay'],
      weight: 0.5,
      answer: p("You're welcome! 😊 Anything else you'd like to know about Ayan?"),
      chips: ['Projects', 'Contact', 'Download résumé']
    },
    {
      id: 'bye',
      keys: ['bye', 'goodbye', 'see you', 'alvida', 'tata', 'later'],
      weight: 0.6,
      answer: p('Thanks for stopping by! 👋 If you have a role or project in mind, Ayan would love to hear from you.') + CONTACT_ACTIONS
    },
    {
      id: 'greet',
      keys: ['hi', 'hii', 'hiii', 'hello', 'helo', 'hey', 'heyy', 'namaste', 'namaskar', 'salam', 'good morning', 'good evening', 'good afternoon', 'yo', 'sup'],
      weight: 0.3,
      answer: p("Hi there! 👋 I'm Ayan's assistant. I can tell you about his <strong>projects</strong>, <strong>skills</strong>, <strong>experience</strong> — or help you <strong>contact or hire him</strong>."),
      chips: ['Who is Ayan?', 'Projects', 'Is he available?', 'Contact']
    }
  ];

  const FOLLOW_UP = ['more', 'tell me more', 'details', 'detail', 'elaborate', 'explain', 'aur batao', 'aur', 'continue', 'go on', 'and'];

  const CHIP_QUERY = {
    'Who is Ayan?': 'who is ayan',
    'Is he available?': 'is he available for hire',
    'Why hire him?': 'why should we hire him',
    'Download résumé': 'resume',
    'RNT College ERP': 'college erp'
  };
  const START_CHIPS = ['Who is Ayan?', 'Projects', 'Skills', 'Is he available?', 'Contact'];

  /* ---------- Matching engine ---------- */
  const STOP = new Set(['i', 'me', 'my', 'a', 'an', 'the', 'is', 'are', 'was', 'to', 'of', 'in', 'on', 'for', 'and', 'or', 'do', 'does', 'did', 'can', 'could', 'you', 'your', 'he', 'his', 'she', 'it', 'what', 'how', 'please', 'need', 'want', 'know', 'tell', 'ka', 'ke', 'ki', 'hai', 'h', 'kya', 'ko', 'se', 'mujhe', 'batao', 'bata', 'with', 'about', 'this', 'that', 'there', 'any', 'have', 'has']);

  const normalise = (t) => t.toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9+#\s-]/g, ' ')
    .replace(/\s+/g, ' ').trim();

  // Damerau-Levenshtein (optimal string alignment) distance — handles swaps like "eductaion"
  function distance(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }

  // How well one token matches one keyword (0 = no match)
  function tokenScore(tok, key) {
    if (tok === key) return 3;
    if (key.length >= 4 && tok.length >= 4 && (tok.startsWith(key) || key.startsWith(tok))) return 2.5; // plural / stem
    if (key.length >= 5 && tok.length >= 4) {
      const dist = distance(tok, key);
      if (dist === 1) return 2.2;
      if (dist === 2 && key.length >= 7) return 1.6;
    }
    return 0;
  }

  function scoreIntent(intent, text, tokens) {
    let score = 0;
    const words = [];
    for (const raw of intent.keys) {
      const key = normalise(raw);
      if (key.includes(' ')) {
        if ((' ' + text + ' ').includes(' ' + key + ' ')) score += 3 + key.split(' ').length;
      } else {
        words.push(key);
      }
    }
    // Each word in the question counts once per intent (no stacking of "project" + "projects")
    for (const t of tokens) {
      let best = 0;
      for (const key of words) best = Math.max(best, tokenScore(t, key));
      score += best;
    }
    return score * (intent.weight || 1);
  }

  function rank(question) {
    const text = normalise(question);
    const all = text.split(' ').filter(Boolean);
    const tokens = all.filter(t => !STOP.has(t));
    const useTokens = tokens.length ? tokens : all;
    return INTENTS
      .map(intent => ({ intent, score: scoreIntent(intent, text, useTokens) }))
      .filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score);
  }

  const isFollowUp = (q) => {
    const t = normalise(q);
    return FOLLOW_UP.some(f => t === f || t.startsWith(f + ' ') || t.endsWith(' ' + f));
  };

  /* ---------- Conversation state ---------- */
  let lastIntent = null;

  function respond(question) {
    const ranked = rank(question);

    // "tell me more" → continue the previous topic
    if (isFollowUp(question) && lastIntent && (!ranked.length || ranked[0].score < 2.5)) {
      const deep = ['projects', 'canfighter', 'erp', 'buyzone', 'jarvis', 'experience', 'skills', 'education', 'achievements', 'about', 'why', 'ai', 'services'];
      if (lastIntent.more || deep.includes(lastIntent.id)) {
        return { html: lastIntent.more || lastIntent.answer, chips: lastIntent.chips };
      }
      return { html: p('Sure — what would you like to know more about?'), chips: START_CHIPS };
    }

    if (!ranked.length || ranked[0].score < 1.5) {
      return {
        html: title('circle-question', "I didn't quite get that") +
          p("I can help with Ayan's <strong>projects, skills, experience, education, achievements</strong>, his <strong>availability</strong> and <strong>contact details</strong>.") +
          note('Try: “what has he built?” or “how can I contact him?”') + CONTACT_ACTIONS,
        chips: START_CHIPS
      };
    }

    const top = ranked[0];
    lastIntent = top.intent;

    // Two strong, different topics in one question → answer both
    const second = ranked[1];
    const generic = ['about', 'greet', 'thanks', 'bot', 'location'];
    const projectIds = ['canfighter', 'erp', 'buyzone', 'jarvis', 'projects'];
    const sameFamily = second && projectIds.includes(top.intent.id) && projectIds.includes(second.intent.id) &&
      (top.intent.id === 'projects' || second.intent.id === 'projects');
    if (second && !sameFamily && second.score >= 1.8 && second.score >= top.score * 0.7 &&
        !generic.includes(second.intent.id) && !generic.includes(top.intent.id)) {
      return { html: top.intent.answer + '<hr style="border:0;border-top:1px solid rgba(255,255,255,.08);margin:.9rem 0">' + second.intent.answer, chips: top.intent.chips };
    }

    return { html: top.intent.answer, chips: top.intent.chips };
  }

  // Expose for testing in the console: AyanBot.ask('how to contanct him')
  window.AyanBot = { ask: (q) => { const r = rank(q); return r.length ? r[0].intent.id : 'fallback'; }, reply: (q) => respond(q).html };

  /* ---------- UI ---------- */
  const launcher = document.getElementById('chat-launcher');
  const win = document.getElementById('chat-window');
  if (!launcher || !win) return;
  const body = document.getElementById('chat-body');
  const chipsEl = document.getElementById('chat-chips');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-text');
  let started = false;

  function addMessage(content, from) {
    const msg = document.createElement('div');
    msg.className = 'chat-msg ' + from;
    if (from === 'user') msg.textContent = content; // visitor input is never rendered as HTML
    else msg.innerHTML = content;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
    return msg;
  }

  function setChips(items) {
    chipsEl.innerHTML = '';
    (items || []).forEach(label => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chat-chip';
      b.textContent = label;
      b.addEventListener('click', () => ask(label, CHIP_QUERY[label] || label));
      chipsEl.appendChild(b);
    });
  }

  function ask(shown, query) {
    addMessage(shown, 'user');
    setChips([]);
    const typing = addMessage('<span class="typing"><i></i><i></i><i></i></span>', 'bot');
    const reply = respond(query || shown);
    setTimeout(() => {
      typing.innerHTML = reply.html;
      body.scrollTop = body.scrollHeight;
      setChips(reply.chips || START_CHIPS);
    }, 380 + Math.random() * 320);
  }

  function greet() {
    body.innerHTML = '';
    lastIntent = null;
    addMessage(
      p("Hi! 👋 I'm <strong>Ayan's assistant</strong>.") +
      p('Ask me about his projects, skills, experience — or how to <strong>contact or hire</strong> him. Typos and Hinglish are fine!'),
      'bot');
    setChips(START_CHIPS);
  }

  function openChat(open) {
    win.classList.toggle('open', open);
    win.setAttribute('aria-hidden', String(!open));
    launcher.setAttribute('aria-expanded', String(open));
    launcher.classList.toggle('hidden', open);
    if (open && !started) { started = true; greet(); }
    if (open) setTimeout(() => input.focus(), 200);
  }

  launcher.addEventListener('click', () => openChat(true));
  document.getElementById('chat-close').addEventListener('click', () => openChat(false));
  document.getElementById('chat-reset').addEventListener('click', greet);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && win.classList.contains('open')) openChat(false); });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    ask(text);
  });

  // In-page links inside answers: close the full-screen chat on phones so the section is visible
  body.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && window.innerWidth < 680) openChat(false);
  });
})();
