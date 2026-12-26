(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const local = location.protocol === 'file:';   // YouTube refuses to play inside a page opened from a folder
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Accepts any YouTube link (watch, youtu.be, shorts, embed, live) or a bare video id.
  const ytId = s => {
    s = (s || '').trim();
    const m = s.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live|v)\/)([\w-]{11})(?![\w-])/) || s.match(/^([\w-]{11})$/);
    return m ? m[1] : '';
  };

  // Accepts any Instagram reel or post link.
  const igId = s => ((s || '').match(/instagram\.com\/(?:[\w.]+\/)?(?:reels?|p|tv)\/([\w-]+)/) || [])[1] || '';

  // Stand-in artwork, shown until a video has a link.
  const curves = [
    'M-40 420C180 410 250 330 330 230S520 90 860 60', 'M-40 90C200 60 260 380 440 360S600 90 860 130',
    'M-40 300C120 60 260 60 380 230S620 440 860 180', 'M100 500C160 260 330 330 420 210S560 -20 760 -40',
    'M-40 200C160 420 330 400 420 240S640 20 860 330'];
  const art = n => {
    const box = make('span'); 
    box.innerHTML = `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="${curves[n % curves.length]}"/></svg>`;
    return box.firstChild;
  };
  const picture = (v, n) => {
    const pic = make('span', { className: 'pic' }), id = v && ytId(v.link);
    // Wide videos sit whole inside the tall frame, over a soft blurred copy of themselves.
    const frame = img => {
      if (v.vertical) return;
      pic.classList.add('wide');
      const back = make('img', { alt: '', className: 'back', src: img.src }); pic.prepend(back);
    };
    if (v && v.cover) {
      const own = make('img', { alt: '', loading: 'lazy', decoding: 'async', src: v.cover });
      own.onerror = () => own.replaceWith(art(n)); own.onload = () => { own.onload = null; frame(own); }; pic.append(own); return pic;
    }
    if (!id) { pic.append(art(n)); return pic; }
    const base = `https://i.ytimg.com/vi/${id}/`;
    // YouTube answers a missing size with a tiny grey picture, so check the width too.
    const tries = v.vertical ? ['oardefault.jpg', 'hqdefault.jpg'] : ['maxresdefault.jpg', 'hqdefault.jpg'];
    const img = make('img', { alt: '', loading: 'lazy', decoding: 'async' });
    let i = 0;
    const next = () => { if (++i < tries.length) img.src = base + tries[i]; else img.replaceWith(art(n)); };
    img.onerror = next; img.onload = () => { if (img.naturalWidth <= 120) next(); else { img.onload = null; img.classList.add('yt'); frame(img); } };
    img.src = base + tries[0]; pic.append(img);
    return pic;
  };

  // Accent colour
  const COLORS = { orange: 'rgb(216,124,76)', blue: 'rgb(116,158,228)', violet: 'rgb(166,146,190)', red: 'rgb(208,104,92)', gold: 'rgb(212,168,92)', green: 'rgb(150,174,120)' };   // all matte
  const accent = COLORS[SITE.color] || SITE.color || COLORS.blue;
  document.documentElement.style.setProperty('--accent', accent);
  $('link[rel=icon]').href = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="rgb(19,30,58)"/><path d="M4 26C14 25 12 9 28 6" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/></svg>`);

  // Shared text
  document.title = SITE.name;
  $$('.name').forEach(e => e.textContent = SITE.name);
  // Contact buttons: the number opens a WhatsApp chat, the email opens a new Gmail message
  const button = (a, href, icon, label, value) => {
    a.href = href; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>`;
    a.append(make('span', {}, make('small', { textContent: label }), value));
  };
  const hasMouse = matchMedia('(hover: hover)').matches;
  $$('.mail').forEach(a => {
    if (!SITE.email) return a.remove();
    // On phones the normal mail link opens the Gmail app itself
    const to = hasMouse ? 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(SITE.email) : 'mailto:' + SITE.email;
    button(a, to, '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7.5l8 6 8-6"/>', 'Gmail', SITE.email);
    if (!hasMouse) a.removeAttribute('target');
  });
  $$('.phone').forEach(a => {
    if (!SITE.phone) return a.remove();
    button(a, 'https://wa.me/' + SITE.phone.replace(/\D/g, ''), '<path d="M4 20l1.3-4A8 8 0 1 1 8.3 19z"/><path d="M8.5 11h7M8.5 14h4.5"/>', 'WhatsApp', SITE.phone);
    a.parentElement.prepend(a);
  });
  $$('.reach').forEach(r => r.before(make('h2', { className: 'reveal', textContent: 'Contact me' })));
  $$('.cv').forEach(e => { if (!SITE.cv) return e.remove(); e.href = SITE.cv; });
  $$('.about').forEach(e => e.textContent = SITE.about);
  $$('.social').forEach(e => Object.entries(SITE.links).forEach(([t, u]) => u && e.append(make('a', { href: u, textContent: t, target: '_blank', rel: 'noopener' }))));

  // Client counter: one number every 4 seconds, and it keeps going for as long as the page is open.
  // To make it stop at your real number, add  clientsStop: true,  under clients in videos.js.
  // The old digit leaves upward, the new one rises from below.
  $$('.count').forEach(e => {
    const end = SITE.clients, start = calm ? end : Math.min(SITE.clientsFrom ?? end, end);
    const cell = d => make('span', { className: 'dig' }, make('i', { textContent: d }));
    const num = make('span', { className: 'num' }, ...[...String(start)].map(cell));
    e.append(make('span', { textContent: '+' }), num, make('span', { textContent: 'clients' }));
    e.setAttribute('role', 'img'); e.setAttribute('aria-label', `More than ${end} clients`);
    const roll = n => {
      const next = [...String(n)];
      while (num.children.length < next.length) num.prepend(cell(''));
      next.forEach((d, i) => {
        const box = num.children[i], old = box.lastElementChild;
        if (old.textContent === d) return;
        box.style.width = old.offsetWidth + 'px';
        const now = make('i', { textContent: d, className: 'rise' });
        old.className = 'leave'; box.append(now);
        requestAnimationFrame(() => box.style.width = now.offsetWidth + 'px');
        now.onanimationend = () => { old.remove(); now.className = ''; box.style.width = ''; };
      });
    };
    if (!calm) new IntersectionObserver(([x], o) => {
      if (!x.isIntersecting) return;
      o.disconnect(); let n = start;
      const timer = setInterval(() => {
        if (document.hidden) return;
        if (SITE.clientsStop && n >= end) return clearInterval(timer);
        roll(++n);
      }, 4000);
    }, { threshold: .4 }).observe(e);
  });

  // Home: one tile for each kind of work
  const tiles = $('.tiles');
  if (tiles) SITE.pages.forEach((p, n) => {
    const canvas = make('canvas', { className: 'pic' }); canvas.setAttribute('aria-hidden', 'true');
    const a = make('a', { className: 'tile reveal', href: 'work.html?type=' + encodeURIComponent(p.id) }, canvas, make('b', { textContent: p.title }));
    motionCover(canvas, p.id, calm);
    a.style.setProperty('--d', n * .1 + 's'); tiles.append(a);
  });

  // Hover preview: plays silently inside the tile, no click needed.
  // YouTube links work by themselves. Any video can also have its own short clip:  preview: "assets/previews/name.mp4"
  const hoverPlay = (button, v) => {
    const id = ytId(v.link), tile = $('.tile', button);
    if (calm || !matchMedia('(hover: hover)').matches || !(v.preview || (id && !local))) return;
    let wait = 0, live = null, tidy = null;
    const stop = () => { clearTimeout(wait); if (tidy) tidy(); if (live) live.remove(); live = tidy = null; };
    const start = () => {
      stop();
      const cls = 'preview' + (v.vertical ? '' : ' flat');
      if (v.preview) {
        live = make('video', { className: cls, src: v.preview, muted: true, loop: true, playsInline: true, autoplay: true });
        const me = live; me.onplaying = () => me.classList.add('on'); tile.append(me); me.play().catch(() => {});
        return;
      }
      const host = 'https://www.youtube-nocookie.com';
      const me = live = make('iframe', { className: cls, title: '', tabIndex: -1, allow: 'autoplay; encrypted-media', referrerPolicy: 'strict-origin-when-cross-origin',
        src: `${host}/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1&rel=0&disablekb=1&fs=0&iv_load_policy=3&enablejsapi=1&origin=${encodeURIComponent(location.origin)}` });
      me.setAttribute('aria-hidden', 'true');
      // Stay on the thumbnail until YouTube says the video is really playing
      const hear = e => {
        if (e.source !== me.contentWindow || e.origin !== host) return;
        let m = e.data; try { if (typeof m === 'string') m = JSON.parse(m); } catch { return; }
        if (m && ((m.event === 'onStateChange' && m.info === 1) || (m.info && m.info.playerState === 1))) me.classList.add('on');
      };
      addEventListener('message', hear);
      const ask = setInterval(() => me.contentWindow && me.contentWindow.postMessage('{"event":"listening","id":1,"channel":"widget"}', host), 250);
      const late = setTimeout(() => me.classList.add('on'), 4000);
      tidy = () => { removeEventListener('message', hear); clearInterval(ask); clearTimeout(late); };
      tile.append(me);
    };
    button.addEventListener('pointerenter', () => { clearTimeout(wait); wait = setTimeout(start, 250); });
    button.addEventListener('pointerleave', stop);
    button.addEventListener('click', stop);
  };

  // Work page
  const list = $('.videos');
  if (list) {
    const page = SITE.pages.find(p => p.id === new URLSearchParams(location.search).get('type')) || SITE.pages[0];
    document.title = `${page.title} | ${SITE.name}`;
    $('h1').textContent = page.title;
    SITE.pages.forEach(p => { const a = make('a', { href: 'work.html?type=' + encodeURIComponent(p.id), textContent: p.title }); if (p === page) a.setAttribute('aria-current', 'page'); $('.kinds').append(a); });
    const own = SITE.videos.filter(v => v.page === page.id);
    if (!own.length) list.append(make('p', { className: 'empty', textContent: 'New work coming soon.' }));
    const total = own.length;
    list.style.setProperty('--cols', total < 4 ? 3 : total < 6 ? total : total % 4 && total % 3 === 0 ? 3 : 4);
    own.forEach((item, n) => {
      const v = { ...item, title: `${page.label || page.title} ${n + 1}` };
      const b = make('button', { className: 'video reveal', type: 'button', onclick: () => play(v) },
        make('span', { className: 'tile' }, picture(v, n)),
        make('span', { className: 'meta' }, make('span', { textContent: v.title }), make('span', { textContent: [v.role, v.year].filter(Boolean).join(', ') })));
      b.setAttribute('aria-label', 'Play ' + v.title);
      b.style.setProperty('--d', (n % 4) * .1 + 's'); list.append(b); hoverPlay(b, v);
    });
  }

  // Player
  const box = $('.player'), screen = $('.screen');
  const play = v => {
    const id = ytId(v.link), ig = igId(v.link);
    if (id && local) return void window.open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener');
    if (ig && local) return void window.open(`https://www.instagram.com/reel/${ig}/`, '_blank', 'noopener');
    box.classList.toggle('insta', !!ig); screen.style.width = screen.style.height = '';
    screen.replaceChildren(ig
      ? make('iframe', { title: v.title, allow: 'autoplay; fullscreen; encrypted-media; picture-in-picture', allowFullscreen: true, src: `https://www.instagram.com/reel/${ig}/embed/` })
      : id
      ? make('iframe', { title: v.title, allow: 'autoplay; fullscreen; encrypted-media; picture-in-picture', allowFullscreen: true, referrerPolicy: 'strict-origin-when-cross-origin', src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1` })
      : make('p', { textContent: 'Paste a YouTube or Instagram link for this video in videos.js' }));
    box.classList.toggle('up', !!v.vertical);
    $('.now').textContent = [v.title, v.role, v.year].filter(Boolean).join(', ');
    document.documentElement.style.overflow = 'hidden';
    box.showModal();
  };
  // Instagram reports how tall its card is. Fit the window to it, narrower if it would not fit on screen.
  addEventListener('message', e => {
    if (e.origin !== 'https://www.instagram.com' || !box.classList.contains('insta')) return;
    let m = e.data; try { if (typeof m === 'string') m = JSON.parse(m); } catch { return; }
    const h = m && m.type === 'MEASURE' && m.details && +m.details.height;
    if (!h) return;
    const room = innerHeight - 130, w = screen.clientWidth;
    if (h > room && w > 330) screen.style.width = Math.max(326, Math.floor(w - (h - room) / 1.25)) + 'px';
    screen.style.height = Math.min(h, room) + 'px';
  });
  $('.close').onclick = () => box.close();
  box.onclick = e => { if (e.target === box) box.close(); };
  box.onclose = () => { screen.replaceChildren(); document.documentElement.style.overflow = ''; };

  // Intro: muted loop, faded in only once it is really playing
  const film = $('.film'), introId = ytId(SITE.intro);
  if (film) {
    const bar = $('.bar');
    new IntersectionObserver(([e]) => bar.classList.toggle('clear', e.intersectionRatio > .12), { threshold: [0, .12, .3] }).observe($('.intro'));
    if (introId && !local && !calm) {
      const spot = make('div'); film.append(spot);
      window.onYouTubeIframeAPIReady = () => {
        const player = new YT.Player(spot, {
          videoId: introId, host: 'https://www.youtube-nocookie.com',
          playerVars: { autoplay: 1, mute: 1, controls: 0, loop: 1, playlist: introId, playsinline: 1, rel: 0, disablekb: 1, fs: 0, iv_load_policy: 3 },
          events: {
            onReady: e => { e.target.mute(); e.target.playVideo(); const f = e.target.getIframe(); f.tabIndex = -1; f.title = 'Intro video'; },
            onStateChange: e => { if (e.data === 1) { film.classList.add('on'); sound.hidden = false; } }
          }
        });
        const sound = $('.sound');
        sound.onclick = () => {
          const on = sound.getAttribute('aria-pressed') !== 'true';
          on ? (player.unMute(), player.setVolume(100)) : player.mute();
          sound.setAttribute('aria-pressed', on); sound.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
        };
        new IntersectionObserver(([e]) => player.playVideo && (e.isIntersecting ? player.playVideo() : player.pauseVideo())).observe($('.intro'));
      };
      document.head.append(make('script', { src: 'https://www.youtube.com/iframe_api' }));
    }
  }

  // Play the shared animation when things come into view
  // Repeat the logo row so it can slide forever
  const belt = $('.belt');
  if (belt && !calm) for (let i = 0; i < 3; i++) { const copy = belt.firstElementChild.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); belt.append(copy); }
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal,.line').forEach(e => { seen.observe(e); e.addEventListener('animationend', ev => { if (ev.target === e && e.classList.contains('reveal')) e.classList.add('done'); }); });
  // The last items on a page can sit below that margin, so finish them at the bottom.
  addEventListener('scroll', () => { if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) $$('.reveal:not(.in)').forEach(e => e.classList.add('in')); }, { passive: true });
})();
