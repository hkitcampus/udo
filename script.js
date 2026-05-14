/* ────────────────────────────────────────────────
   UDO Webzine — interactions
   - scroll reveals via IntersectionObserver (taste-skill)
   - sticky nav state
   - hero "Watch the Film" → scrolls to video and plays
   - "더보기" video summary toggle
   - mock SNS login + comments (localStorage)
   ──────────────────────────────────────────────── */

(() => {
  // ── 1. NAV scroll state ──────────────────────────
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 24) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── 2. IntersectionObserver reveal ───────────────
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          // slight stagger for groups close together
          setTimeout(() => e.target.classList.add('in'), (i % 4) * 80);
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  // ── 3. Hero CTA → scroll to video & play ─────────
  const heroPlay = document.getElementById('heroPlay');
  const ytFrame = document.getElementById('ytFrame');
  if (heroPlay && ytFrame) {
    heroPlay.addEventListener('click', () => {
      const vid = document.getElementById('video');
      vid?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // append autoplay if not present
      const src = ytFrame.getAttribute('src');
      if (src && !/autoplay=1/.test(src)) {
        const sep = src.includes('?') ? '&' : '?';
        ytFrame.setAttribute('src', src + sep + 'autoplay=1');
      }
    });
  }

  // ── 4. 더보기 video summary toggle ────────────────
  const sum = document.getElementById('videoSummary');
  const moreBtn = document.getElementById('moreBtn');
  if (sum && moreBtn) {
    moreBtn.addEventListener('click', () => {
      const collapsed = sum.dataset.collapsed === 'true';
      sum.dataset.collapsed = collapsed ? 'false' : 'true';
      moreBtn.setAttribute('aria-expanded', collapsed ? 'true' : 'false');
      moreBtn.querySelector('.more-btn__label').textContent = collapsed ? '접기' : '더보기';
    });
  }

  // ── 5. Smooth-scroll anchor links ────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ── 6. SNS login (mock) + guestbook comments ─────
  const STORE = 'udo_webzine_guestbook_v1';
  const SESSION = 'udo_webzine_session_v1';

  const auth = document.getElementById('gbAuth');
  const editor = document.getElementById('gbEditor');
  const list = document.getElementById('gbList');
  const input = document.getElementById('gbInput');
  const count = document.getElementById('gbCount');
  const submit = document.getElementById('gbSubmit');
  const logout = document.getElementById('gbLogout');
  const nick = document.getElementById('gbNick');
  const prov = document.getElementById('gbProv');
  const avatar = document.getElementById('gbAvatar');
  const ssoBtns = document.querySelectorAll('.sso');

  const ANIMALS = ['파도','바람','등대','해녀','산호','조랑말','일출','별빛','한라','갈매기'];
  const COLORS = ['ocean','aqua','sand','coral'];
  const randomNick = () => `우도의 ${ANIMALS[Math.floor(Math.random()*ANIMALS.length)]} ${Math.floor(Math.random()*900+100)}`;

  const getSession = () => {
    try { return JSON.parse(localStorage.getItem(SESSION) || 'null'); } catch { return null; }
  };
  const setSession = (s) => localStorage.setItem(SESSION, JSON.stringify(s));
  const clearSession = () => localStorage.removeItem(SESSION);

  const getComments = () => {
    try { return JSON.parse(localStorage.getItem(STORE) || '[]'); } catch { return []; }
  };
  const saveComments = (arr) => localStorage.setItem(STORE, JSON.stringify(arr));

  const seedColor = (s) => {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h*31 + s.charCodeAt(i)) | 0;
    return COLORS[Math.abs(h) % COLORS.length];
  };

  const fmtTime = (ts) => {
    const diff = (Date.now() - ts) / 1000;
    if (diff < 60) return '방금 전';
    if (diff < 3600) return `${Math.floor(diff/60)}분 전`;
    if (diff < 86400) return `${Math.floor(diff/3600)}시간 전`;
    if (diff < 86400*7) return `${Math.floor(diff/86400)}일 전`;
    const d = new Date(ts);
    return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`;
  };

  const renderComment = (c, prepend = false) => {
    const li = document.createElement('li');
    li.className = 'gb__item';
    const initial = (c.nick || 'U').trim().charAt(0);
    const palette = {
      ocean: 'linear-gradient(135deg,#1B4F73,#5FAFC4)',
      aqua:  'linear-gradient(135deg,#5FAFC4,#C7E2EA)',
      sand:  'linear-gradient(135deg,#D4A574,#E5C99B)',
      coral: 'linear-gradient(135deg,#E37B5C,#F2A488)'
    }[c.color] || 'linear-gradient(135deg,#1B4F73,#5FAFC4)';
    li.innerHTML = `
      <div class="gb__avatar" style="background:${palette}">${escapeHtml(initial)}</div>
      <div class="gb__body">
        <header><strong>${escapeHtml(c.nick)}</strong><span>via ${escapeHtml(c.provider)} · ${fmtTime(c.ts)}</span></header>
        <p>${escapeHtml(c.text)}</p>
      </div>`;
    if (prepend) list.prepend(li);
    else list.appendChild(li);
  };

  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, m => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'
  }[m]));

  const renderAll = () => {
    // remove dynamically added items, keep seed examples
    list.querySelectorAll('.gb__item.user').forEach(n => n.remove());
    const all = getComments();
    all.forEach(c => {
      const li = document.createElement('li');
      li.className = 'gb__item user';
      const initial = (c.nick || 'U').trim().charAt(0);
      const palette = {
        ocean: 'linear-gradient(135deg,#1B4F73,#5FAFC4)',
        aqua:  'linear-gradient(135deg,#5FAFC4,#C7E2EA)',
        sand:  'linear-gradient(135deg,#D4A574,#E5C99B)',
        coral: 'linear-gradient(135deg,#E37B5C,#F2A488)'
      }[c.color] || 'linear-gradient(135deg,#1B4F73,#5FAFC4)';
      li.innerHTML = `
        <div class="gb__avatar" style="background:${palette}">${escapeHtml(initial)}</div>
        <div class="gb__body">
          <header><strong>${escapeHtml(c.nick)}</strong><span>via ${escapeHtml(c.provider)} · ${fmtTime(c.ts)}</span></header>
          <p>${escapeHtml(c.text)}</p>
        </div>`;
      list.prepend(li);
    });
  };

  const updateAuthUI = () => {
    const s = getSession();
    if (s) {
      auth.classList.add('hidden');
      editor.classList.remove('hidden');
      nick.textContent = s.nick;
      prov.textContent = `via ${s.provider}`;
      avatar.textContent = (s.nick || 'U').trim().charAt(0);
      avatar.style.background = {
        ocean: 'linear-gradient(135deg,#1B4F73,#5FAFC4)',
        aqua:  'linear-gradient(135deg,#5FAFC4,#C7E2EA)',
        sand:  'linear-gradient(135deg,#D4A574,#E5C99B)',
        coral: 'linear-gradient(135deg,#E37B5C,#F2A488)'
      }[s.color] || 'linear-gradient(135deg,#1B4F73,#5FAFC4)';
    } else {
      auth.classList.remove('hidden');
      editor.classList.add('hidden');
    }
  };

  ssoBtns.forEach(b => b.addEventListener('click', () => {
    const provider = b.dataset.provider;
    const n = randomNick();
    const session = { provider, nick: n, color: seedColor(n) };
    setSession(session);
    updateAuthUI();
    setTimeout(() => input.focus(), 220);
  }));

  if (logout) logout.addEventListener('click', () => {
    clearSession();
    updateAuthUI();
  });

  if (input && count) {
    input.addEventListener('input', () => {
      count.textContent = `${input.value.length} / 280`;
    });
  }

  if (submit) {
    submit.addEventListener('click', () => {
      const text = (input.value || '').trim();
      if (!text) {
        input.focus();
        input.style.borderColor = 'var(--coral)';
        setTimeout(() => input.style.borderColor = '', 700);
        return;
      }
      const s = getSession();
      if (!s) return;
      const all = getComments();
      const item = { ...s, text, ts: Date.now() };
      all.push(item);
      saveComments(all);
      input.value = '';
      count.textContent = '0 / 280';
      renderAll();
    });
  }

  updateAuthUI();
  renderAll();
})();
