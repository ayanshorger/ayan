(function () {
  'use strict';
  const CONFIG = window.PORTFOLIO_CONFIG || {};
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const setMenu = (open) => {
    navMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
  };
  navToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
  navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Header shadow + back-to-top ---------- */
  const header = document.getElementById('header');
  const backToTop = document.getElementById('back-to-top');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
    backToTop.classList.toggle('show', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Active nav link ---------- */
  const links = document.querySelectorAll('.nav-link');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach(s => spy.observe(s));

  /* ---------- Scroll reveal ---------- */
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  /* ---------- Cinematic intro background and full video player ---------- */
  const introVideo = document.getElementById('cinema-video');
  if (introVideo) {
    const introSection = document.getElementById('intro');
    const audioToggle = document.getElementById('cinema-audio-toggle');
    const introDialog = document.getElementById('intro-dialog');
    const introDialogClose = document.getElementById('intro-dialog-close');
    const introFullVideo = document.getElementById('intro-full-video');
    let introSectionVisible = false;

    const updateAudioToggle = () => {
      const soundOn = !introVideo.muted;
      audioToggle.setAttribute('aria-pressed', String(soundOn));
      audioToggle.setAttribute('aria-label', soundOn ? 'Mute intro video' : 'Turn intro video sound on');
      audioToggle.querySelector('i').className = soundOn ? 'fas fa-volume-high' : 'fas fa-volume-xmark';
      audioToggle.querySelector('span').textContent = soundOn ? 'Sound on' : 'Sound off';
    };

    const playIntroVideo = () => {
      introVideo.play().catch(error => {
        if (!['NotAllowedError', 'AbortError'].includes(error.name)) console.error('Could not play the introduction video:', error);
      });
    };

    audioToggle.addEventListener('click', () => {
      introVideo.muted = !introVideo.muted;
      updateAudioToggle();
      if (!introVideo.muted && introVideo.paused) playIntroVideo();
    });

    const introVideoObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        introSectionVisible = entry.isIntersecting;
        if (introSectionVisible) {
          if (!reduceMotion && !introDialog.open) {
            introVideo.muted = true;
            introVideo.loop = true;
            updateAudioToggle();
            playIntroVideo();
          }
        } else if (!introDialog.open) {
          introVideo.pause();
          introVideo.muted = true;
          updateAudioToggle();
        }
      });
    }, { threshold: 0.1 });
    introVideoObs.observe(introSection);

    document.querySelectorAll('.intro-open').forEach(button => {
      button.addEventListener('click', () => {
        introVideo.pause();
        introDialog.showModal();
        if (introFullVideo.readyState > 0) introFullVideo.currentTime = 0;
        introFullVideo.play().catch(error => {
          if (!['NotAllowedError', 'AbortError'].includes(error.name)) console.error('Could not play the full introduction video:', error);
        });
      });
    });

    const closeIntroDialog = () => introDialog.close();
    introDialogClose.addEventListener('click', closeIntroDialog);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && introDialog.open) {
        event.preventDefault();
        closeIntroDialog();
      }
    });
    introDialog.addEventListener('cancel', event => {
      event.preventDefault();
      closeIntroDialog();
    });
    introDialog.addEventListener('click', event => {
      if (event.target === introDialog) closeIntroDialog();
    });
    introDialog.addEventListener('close', () => {
      introFullVideo.pause();
      if (introFullVideo.readyState > 0) introFullVideo.currentTime = 0;
      if (introSectionVisible && !reduceMotion) playIntroVideo();
    });
  }

  /* ---------- Rotating role ---------- */
  const roles = ['Automation & Internal Tools', 'Django & Flask Backends', 'AI-Powered Web Apps', 'React Frontends'];
  const roleEl = document.getElementById('rotating-role');
  let roleIdx = 0;
  if (roleEl && !reduceMotion) {
    setInterval(() => {
      roleEl.classList.add('fade');
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % roles.length;
        roleEl.textContent = roles[roleIdx];
        roleEl.classList.remove('fade');
      }, 300);
    }, 3000);
  }

  /* ---------- Project filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projects = document.querySelectorAll('.project[data-cat]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      projects.forEach(p => {
        const show = f === 'all' || p.dataset.cat.split(' ').includes(f);
        p.hidden = !show;
        if (show) p.classList.add('visible');
      });
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');
  const closeLightbox = () => lightbox.classList.remove('open');
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.setAttribute('tabindex', '0');
    const open = () => {
      lbImg.src = item.dataset.full;
      lbImg.alt = item.querySelector('img').alt;
      lbCap.textContent = item.querySelector('strong').textContent;
      lightbox.classList.add('open');
    };
    item.addEventListener('click', open);
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  /* ---------- Contact form ----------
     Visitor always gets an instant thank-you.
     In the background the message is emailed via FormSubmit.co (free, no server needed).
     First message ever: FormSubmit sends an "Activate Form" email — click it once. */
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const field = (n) => form.elements.namedItem(n).value.trim();
    const name = field('name');

    if (!field('_honey') && CONFIG.formSubmitEmail && location.protocol !== 'file:') {
      fetch('https://formsubmit.co/ajax/' + encodeURIComponent(CONFIG.formSubmitEmail), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Name: name, Email: field('email'), Subject: field('subject') || 'General enquiry', Message: field('message'),
          _replyto: field('email'), _subject: 'Portfolio message from ' + name, _template: 'table', _captcha: 'false'
        })
      }).catch(() => { /* silent: the visitor still sees the thank-you */ });
    }

    form.reset();
    note.className = 'form-note success';
    note.textContent = '✓ Thank you, ' + name.split(' ')[0] + '! Your message has been received. I\'ll get back to you soon.';
  });

  /* ---------- Scroll progress bar ---------- */
  const progress = document.getElementById('scroll-progress');
  if (progress) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* ---------- Live Jaipur clock (IST) ---------- */
  const clock = document.getElementById('clock');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });
    const tick = () => { clock.textContent = fmt.format(new Date()).toUpperCase(); };
    tick();
    setInterval(tick, 15000);
  }

  /* ---------- Copy email ---------- */
  const copyBtn = document.getElementById('email-copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        const tag = document.getElementById('copied');
        tag.classList.add('show');
        setTimeout(() => tag.classList.remove('show'), 1600);
      } catch (_) {
        window.location.href = 'mailto:' + email;
      }
    });
  }

  /* ---------- Live GitHub activity (public API, cached for the session) ---------- */
  const ghTile = document.getElementById('gh-tile');
  if (ghTile) {
    const USER = 'ayanshorger';
    const ago = (iso) => {
      const s = (Date.now() - new Date(iso).getTime()) / 1000;
      const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
      for (const [u, sec] of units) { const n = Math.floor(s / sec); if (n >= 1) return n + ' ' + u + (n > 1 ? 's' : '') + ' ago'; }
      return 'just now';
    };
    const render = (d) => {
      document.getElementById('gh-repo').textContent = d.repo;
      document.getElementById('gh-meta').textContent = 'Last push ' + ago(d.pushed) + (d.lang ? ' · ' + d.lang : '');
      document.getElementById('gh-count').textContent = d.count;
      ghTile.href = d.url;
    };
    const cached = sessionStorage.getItem('gh-activity');
    if (cached) {
      render(JSON.parse(cached));
    } else {
      Promise.all([
        fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=15`).then(r => r.ok ? r.json() : Promise.reject(r.status)),
        fetch(`https://api.github.com/users/${USER}`).then(r => r.ok ? r.json() : Promise.reject(r.status))
      ]).then(([repos, user]) => {
        // Skip this portfolio's own repo and the profile README repo — show a real project
        const SKIP = ['ayan', USER];
        const r = repos.find(x => !SKIP.includes(x.name.toLowerCase()) && !x.fork);
        if (!r) throw new Error('no repo');
        const d = { repo: r.name, pushed: r.pushed_at, lang: r.language, url: r.html_url, count: user.public_repos };
        sessionStorage.setItem('gh-activity', JSON.stringify(d));
        render(d);
      }).catch(() => {
        document.getElementById('gh-meta').textContent = 'See my latest work on GitHub';
      });
    }
  }

  /* ---------- Command palette (Ctrl/⌘ + K or "/") ---------- */
  const cmdk = document.getElementById('cmdk');
  if (cmdk) {
    const input = document.getElementById('cmdk-input');
    const listEl = document.getElementById('cmdk-list');
    const go = (id) => () => document.getElementById(id).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    const open = (url) => () => window.open(url, '_blank', 'noopener');
    const COMMANDS = [
      { icon: 'fas fa-user', label: 'Go to About', hint: 'section', run: go('about') },
      { icon: 'fas fa-folder-open', label: 'Go to Work / case studies', hint: 'section', run: go('work') },
      { icon: 'fas fa-briefcase', label: 'Go to Experience', hint: 'section', run: go('experience') },
      { icon: 'fas fa-layer-group', label: 'Go to Stack', hint: 'section', run: go('stack') },
      { icon: 'fas fa-medal', label: 'Go to Recognition', hint: 'section', run: go('recognition') },
      { icon: 'fas fa-paper-plane', label: 'Contact / send a message', hint: 'section', run: go('contact') },
      { icon: 'fas fa-file-arrow-down', label: 'Download résumé', hint: 'pdf', run: open('assets/Ayan Shorger Resume.pdf') },
      { icon: 'fas fa-copy', label: 'Copy email address', hint: 'clipboard', run: () => document.getElementById('email-copy').click() },
      { icon: 'fas fa-terminal', label: 'Ask the assistant', hint: 'chat', run: () => document.getElementById('chat-launcher').click() },
      { icon: 'fab fa-github', label: 'Open GitHub', hint: 'link', run: open('https://github.com/ayanshorger') },
      { icon: 'fab fa-linkedin-in', label: 'Open LinkedIn', hint: 'link', run: open('https://www.linkedin.com/in/ayan-shorger/') },
      { icon: 'fab fa-whatsapp', label: 'Message on WhatsApp', hint: 'link', run: open('https://wa.me/918000504443') }
    ];
    let shown = COMMANDS, active = 0, lastFocus = null;

    const draw = () => {
      listEl.innerHTML = shown.length ? '' : '<li class="cmdk-empty">No matching command</li>';
      shown.forEach((c, i) => {
        const li = document.createElement('li');
        li.className = 'cmdk-item' + (i === active ? ' active' : '');
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', String(i === active));
        li.innerHTML = `<i class="${c.icon}"></i><span>${c.label}</span><small>${c.hint}</small>`;
        li.addEventListener('mousemove', () => { if (active !== i) { active = i; draw(); } });
        li.addEventListener('click', () => runCmd(c));
        listEl.appendChild(li);
      });
      const el = listEl.children[active];
      if (el) el.scrollIntoView({ block: 'nearest' });
    };
    const filter = () => {
      const q = input.value.toLowerCase().trim();
      shown = COMMANDS.filter(c => c.label.toLowerCase().includes(q) || c.hint.includes(q));
      active = 0; draw();
    };
    const show = () => {
      lastFocus = document.activeElement;
      cmdk.hidden = false; input.value = ''; filter();
      requestAnimationFrame(() => { cmdk.classList.add('open'); input.focus(); });
    };
    const hide = () => {
      cmdk.classList.remove('open');
      setTimeout(() => { cmdk.hidden = true; }, 150);
      if (lastFocus) lastFocus.focus();
    };
    const runCmd = (c) => { hide(); setTimeout(c.run, 60); };

    document.getElementById('cmdk-open').addEventListener('click', show);
    cmdk.addEventListener('click', e => { if (e.target === cmdk) hide(); });
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % Math.max(shown.length, 1); draw(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + shown.length) % Math.max(shown.length, 1); draw(); }
      else if (e.key === 'Enter' && shown[active]) { e.preventDefault(); runCmd(shown[active]); }
      else if (e.key === 'Escape') hide();
    });
    document.addEventListener('keydown', e => {
      const typing = /input|textarea/i.test(document.activeElement.tagName);
      if ((e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        cmdk.hidden ? show() : hide();
      }
    });
    // Show ⌘ on Mac
    if (/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelector('#cmdk-open kbd').textContent = '⌘K';
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
