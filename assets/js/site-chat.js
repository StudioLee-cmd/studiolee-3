// Installed once in the root layout or at the end of each static page by own_sites.py.
(() => {
  const config = {"site": "studiolee", "brand": "StudioLee", "questions": ["Wat kost een AI chatbot?", "Hoe werkt de AI chatbot?", "Voor wie is StudioLee er?"], "endpoint": "https://ezida-dashboard.vercel.app/api/site-chat", "consent": "Ja, StudioLee mag me over deze aanvraag mailen of bellen en mijn gesprek erbij bewaren.", "avatar": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 42 39\">\n<path fill-rule=\"evenodd\" d=\"M1 3Q10 3 21 9Q32 3 41 3L39 19Q38 30 21 37Q4 30 3 19ZM12.3 11a7 7 0 1 0 .1 0M29.7 11a7 7 0 1 0 .1 0M18 25L21 29L24 25Z\"/>\n<circle cx=\"13.8\" cy=\"18.2\" r=\"3.35\"/><circle cx=\"28.2\" cy=\"18.2\" r=\"3.35\"/></svg>", "welcome": "Hoi! Ik ben de assistent van StudioLee. Waar kan ik je mee helpen?"};
  if (document.querySelector('[data-own-chat]')) return;
  // Dense groups of consecutive controls can fill the entire screen. Give
  // them a gutter so the launcher still has a place even halfway through.
  const clearance = document.createElement('style');
  clearance.textContent = `@media (max-width: 640px) {
    .banner-section .col-xl-6 > p { padding-inline-end: max(62px, calc(env(safe-area-inset-right) + 46px)); }
    .services-sticker-grid, #faq, #homepage-latest-blogs,
    main a[href="/#pricing"]:has(> div), main a[href^="/blog/"]:has(> div) {
      margin-inline-end: 62px;
      width: auto;
    }
    .services-sticker-grid .svc-card { padding-inline: 12px; overflow-wrap: anywhere; }
  }`;
  document.head.append(clearance);
  const host = document.createElement('div');
  host.dataset.ownChat = config.site;
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
    <style>
      :host { all: initial; position: fixed; z-index: 9800; left: var(--chat-right); top: var(--chat-bottom);
        transform: translate(-100%, -100%); font: 16px/1.45 var(--font-outfit, system-ui), sans-serif;
        --accent: var(--primary, #fed835); --ink: var(--foreground, #19191d);
        --paper: var(--card-background, #fff); --soft: var(--hero-background, #f3f3f5);
        --edge: var(--card-border, #e1e2e5); color: var(--ink); }
      :host([data-own-chat="studiolee"]) { --accent: #c1ff72; --paper: #fff; --ink: #141419; --soft: #f4f5f2; }
      @media (prefers-color-scheme: dark) {
        :host([data-own-chat="studiolee"]) { --paper: #1c1c22; --ink: #fff; --soft: #141419; --edge: #44444c; }
      }
      * { box-sizing: border-box; }
      [hidden] { display: none !important; }
      button, input, textarea { font: inherit; color: inherit; }
      button { cursor: pointer; border: 0; background: none; padding: 0; min-height: 44px; }
      button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
      button:disabled { cursor: wait; opacity: .65; }
      a { color: inherit; text-underline-offset: 3px; }
      .launch, .send { background: var(--accent); color: #141419; display: grid; place-items: center; border-radius: 50%; }
      .launch { width: 54px; height: 54px; box-shadow: 0 3px 14px #0002, 0 0 0 1px #0001; }
      .launch:hover, .send:hover { filter: brightness(.95); }
      .panel { width: min(374px, calc(100vw - 32px)); height: min(550px, var(--chat-space, 80dvh));
        display: flex; flex-direction: column; background: var(--paper); border: 1px solid var(--edge);
        border-radius: 22px; overflow: hidden; box-shadow: 0 12px 50px #0003; }
      header, .compose, .actions { display: flex; align-items: center; gap: 12px; }
      header { padding: 12px 14px; background: linear-gradient(110deg, color-mix(in srgb, var(--accent) 23%, var(--paper)), var(--paper)); }
      .figure { display: grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; background: var(--accent); color: #141419; }
      .figure svg { width: 40px; height: 40px; fill: currentColor; }
      header strong { flex: 1; font-weight: 650; }
      header button { font-size: 26px; width: 44px; border-radius: 50%; }
      header button:hover { background: var(--soft); }
      .thread, .contact { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 16px; }
      .thread { background: var(--soft); }
      .line { width: fit-content; max-width: 92%; overflow-wrap: anywhere; white-space: pre-line; font-size: 15px;
        margin: 0 0 12px; border-radius: 16px 16px 16px 4px; background: var(--paper); padding: 11px 14px; }
      .mine { margin-left: auto; background: var(--accent); color: #141419; border-radius: 16px 16px 4px 16px; }
      .suggestions { display: grid; justify-items: start; gap: 8px; }
      @media (min-width: 641px) {
        .thread:has(.suggestions) { padding: 10px 12px; }
        .thread:has(.suggestions) .line { padding: 8px 12px; margin-bottom: 8px; }
        .suggestions { gap: 4px; }
        .suggestions button { font-size: 14px; }
      }
      .suggestions button { padding: 8px 14px; background: var(--paper); border: 1px solid var(--edge);
        border-radius: 18px; font-size: 15px; text-align: left; }
      .suggestions button:hover { border-color: var(--ink); }
      .line a { display: block; font-size: 13px; margin-top: 6px; }
      .compose { padding: 12px 14px 0; }
      input, textarea { background: var(--paper); border: 1px solid var(--edge); border-radius: 14px; padding: 10px 12px; width: 100%; }
      textarea { resize: none; height: 48px; }
      .send { min-width: 44px; height: 44px; }
      .actions { min-height: 44px; padding: 0 16px max(2px, env(safe-area-inset-bottom)); justify-content: space-between; font-size: 14px; }
      .actions button { font-weight: 600; }
      .actions a { margin-left: auto; }
      .contact label { display: block; margin-bottom: 12px; font-size: 15px; }
      .contact input { margin-top: 5px; font-size: 16px; }
      .contact input[type=checkbox] { width: 18px; height: 18px; margin: 0 6px 0 0; vertical-align: middle; }
      .contact button { background: var(--accent); color: #141419; border-radius: 24px; width: 100%; font-weight: 600; }
      .notice { margin: 0 0 14px; font-size: 15px; }
      @media (max-width: 640px) {
        .panel { width: var(--chat-width, 100vw); height: var(--chat-space, 100dvh); border: 0; border-radius: 0; }
        header { padding-top: max(12px, env(safe-area-inset-top)); }
      }
    </style>
    <button class="launch" aria-label="Chat openen" aria-haspopup="dialog" aria-expanded="false">
      <span class="figure" aria-hidden="true">${config.avatar}</span>
    </button>
    <section class="panel" role="dialog" aria-labelledby="title" hidden>
      <header><span class="figure" aria-hidden="true">${config.avatar}</span><strong id="title"></strong><button class="close" aria-label="Chat sluiten">×</button></header>
      <div class="thread" role="log" aria-live="polite"></div>
      <form class="compose">
        <textarea aria-label="Je vraag" placeholder="Stel je vraag…" maxlength="600" rows="1" required></textarea>
        <button class="send" aria-label="Vraag versturen">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>
        </button>
      </form>
      <form class="contact" hidden>
        <p class="notice">Je gesprek gaat mee naar StudioLee. Vul je e-mailadres of telefoonnummer in.</p>
        <label>Naam<input name="name" autocomplete="name" maxlength="80" required></label>
        <label>E-mailadres<input type="email" name="email" autocomplete="email" maxlength="254"></label>
        <label>Telefoonnummer<input type="tel" name="phone" autocomplete="tel" maxlength="32"></label>
        <label><input type="checkbox" required><span></span></label>
        <p role="status" class="notice"></p>
        <button>Aanvraag versturen</button>
      </form>
      <div class="actions"><button class="switch">Contact opnemen</button><a href="/privacy">Privacy</a></div>
    </section>`;
  const find = selector => root.querySelector(selector);
  const launch = find('.launch'), panel = find('.panel'), thread = find('.thread');
  const compose = find('.compose'), question = find('textarea'), contact = find('.contact');
  const toggle = find('.switch'), status = find('[role=status]');
  const conversation = [];
  let requestId, retry, sent = false;
  find('#title').textContent = config.brand + ' · AI-assistent';
  find('.contact span').textContent = config.consent;
  function message(text, mine = false, sources = []) {
    const line = document.createElement('div');
    line.className = mine ? 'line mine' : 'line';
    line.textContent = text;
    for (const source of sources) {
      if (!/^\/(?![\/\\])/.test(source.path)) continue;
      const link = document.createElement('a');
      link.textContent = source.title;
      link.href = source.path;
      line.append(link);
    }
    thread.append(line);
    thread.scrollTop = thread.scrollHeight;
    return line;
  }
  function showSuggestions() {
    const suggestions = document.createElement('div');
    suggestions.className = 'suggestions';
    for (const prompt of config.questions) {
      const button = document.createElement('button');
      button.textContent = prompt;
      button.onclick = () => {
        question.value = prompt;
        compose.requestSubmit();
      };
      suggestions.append(button);
    }
    thread.append(suggestions);
    thread.scrollTop = thread.scrollHeight;
  }
  function phoneClearance(obstacles, left, right, top, bottom, height) {
    // Measure rendered lines, including wrapped links and prices. A paragraph's
    // box alone would also exclude the empty space beside its shorter lines.
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.textContent.trim()) continue;
      range.selectNodeContents(node);
      const bounds = range.getBoundingClientRect();
      if (bounds.left >= right || bounds.right <= left || bounds.bottom <= top || bounds.top >= bottom) continue;
      if (node.parentElement.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) === false) continue;
      for (const line of range.getClientRects()) {
        if (line.left < right && line.right > left) obstacles.push(line);
      }
    }
    let edge = bottom;
    for (const rect of obstacles.sort((a, b) => b.bottom - a.bottom)) {
      if (rect.top < edge + 4 && rect.bottom > edge - height - 4) {
        edge = rect.top - 4;
      }
    }
    return edge >= top + height ? edge : bottom;
  }
  function position() {
    const viewport = window.visualViewport;
    const bottom = viewport ? viewport.height + viewport.offsetTop : innerHeight;
    const right = viewport ? viewport.width + viewport.offsetLeft : innerWidth;
    host.style.setProperty('--chat-width', (viewport?.width || innerWidth) + 'px');
    const phone = (viewport?.width || innerWidth) <= 640;
    const mobile = phone && !panel.hidden;
    const box = panel.hidden ? launch : panel;
    const left = right - box.offsetWidth - 24;
    let top = (viewport?.offsetTop || 0) + (mobile ? 0 : 16);
    let gap = mobile ? 0 : 16;
    const obstacles = [];
    for (const el of document.querySelectorAll('a[href],button,input,select,textarea,[role=button],#cb,.ck-banner-outer,[data-cookie-banner],#cookie-banner,[data-callback-popup="popup"],[role=dialog]')) {
      const rect = el.getBoundingClientRect();
      if (!rect.height || rect.bottom <= 0 || rect.top >= bottom || rect.right < left || rect.left >= right) continue;
      if (el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) === false) continue;
      const bar = el.matches('#cb,.ck-banner-outer,[data-cookie-banner],#cookie-banner') || el.closest('#cb,.ck-banner-outer,[data-cookie-banner],#cookie-banner');
      if (!mobile && el.closest('header,nav') && rect.top < 120) {
        top = Math.max(top, rect.bottom + 10);
        continue;
      }
      if (bar || !mobile && (phone || el.matches('button,[role=button],.btn,[class*=button],[class*=cta]') || el.closest('header,nav') === null && rect.height >= 32)) obstacles.push(rect);
    }
    // Fit against the available space on every scroll, including after a
    // previous pass shortened the panel. Keep the header clear at both ends.
    const height = panel.hidden ? launch.offsetHeight : 550;
    if (phone && panel.hidden) {
      gap = bottom - phoneClearance(obstacles, left, right, top, bottom - gap, height);
    } else for (const rect of obstacles.sort((a,b) => b.bottom - a.bottom)) {
      if (rect.bottom > bottom - gap - height && rect.top < bottom - gap) {
        const above = bottom - rect.top + 10;
        if (above <= bottom - top - (panel.hidden ? 54 : 290)) gap = above;
        else if (!mobile && rect.bottom + 10 < bottom - gap) top = Math.max(top, rect.bottom + 10);
      }
    }
    host.style.setProperty('--chat-right', (right - (mobile ? 0 : 16)) + 'px');
    host.style.setProperty('--chat-bottom', (bottom - gap) + 'px');
    host.style.setProperty('--chat-space', (bottom - gap - top) + 'px');
  }
  let frame;
  function refresh() {
    if (!frame) frame = requestAnimationFrame(() => { frame = null; position(); });
  }
  function close() {
    panel.hidden = true;
    launch.hidden = false;
    launch.setAttribute('aria-expanded', 'false');
    host.removeAttribute('data-open');
    refresh();
  }
  launch.addEventListener('click', () => {
    if (!thread.children.length) {
      message(config.welcome);
      showSuggestions();
    }
    launch.hidden = true;
    launch.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    host.dataset.open = '';
    position();
    find('.close').focus({ preventScroll: true });
  });
  find('.close').onclick = () => { close(); launch.focus({ preventScroll: true }); };
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) find('.close').click();
  });
  document.addEventListener('pointerdown', event => {
    if (!panel.hidden && !event.composedPath().includes(host)) close();
  });
  window.addEventListener('pagehide', close);
  window.addEventListener('pageshow', close);
  window.addEventListener('popstate', close);
  if (window.navigation) window.navigation.addEventListener('navigatesuccess', close);
  window.addEventListener('scroll', refresh, { passive: true });
  window.addEventListener('resize', refresh);
  window.addEventListener('load', refresh);
  document.fonts.ready.then(refresh);
  window.visualViewport?.addEventListener('resize', refresh);
  window.visualViewport?.addEventListener('scroll', refresh);
  new MutationObserver(refresh).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class','hidden'] });
  document.body.append(host);
  position();

  function switchView(show) {
    contact.hidden = !show;
    compose.hidden = thread.hidden = show;
    toggle.textContent = show ? 'Terug naar chat' : 'Contact opnemen';
    if (show) contact.elements.name.focus();
    else question.focus();
  }
  toggle.onclick = () => switchView(contact.hidden);
  async function post(data) {
    const response = await fetch(config.endpoint, {
      method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, page: location.pathname }), signal: AbortSignal.timeout(32000)
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.message || 'Probeer het straks opnieuw.');
    return result;
  }
  question.onkeydown = event => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      compose.requestSubmit();
    }
  };
  compose.onsubmit = async event => {
    event.preventDefault();
    const text = question.value.trim();
    if (!text || question.disabled) return;
    const repeating = retry?.text === text;
    if (!repeating && conversation.length >= 20) {
      message('Je kunt dit gesprek meesturen via Contact opnemen.');
      return;
    }
    question.value = '';
    question.disabled = find('.send').disabled = toggle.disabled = true;
    const previous = (repeating ? conversation.slice(0, -1) : conversation)
      .filter(entry => entry.role === 'user').slice(-2).map(entry => entry.text);
    if (repeating) retry.notice.remove();
    else {
      find('.suggestions')?.remove();
      message(text, true);
      conversation.push({ role: 'user', text });
    }
    retry = null;
    const pending = message('Ik zoek het voor je op…');
    try {
      const result = await post({ question: text, previous });
      pending.remove();
      message(result.answer, false, result.sources);
      conversation.push({ role: 'assistant', text: result.answer });
      if (result.showExamples && conversation.length < 20) showSuggestions();
    } catch (error) {
      pending.textContent = error instanceof TypeError || error.name === 'TimeoutError'
        ? 'De chat is even niet bereikbaar. Probeer het opnieuw.' : error.message;
      retry = { text, notice: pending };
      question.value = text;
    } finally {
      question.disabled = find('.send').disabled = toggle.disabled = false;
      if (!panel.hidden && contact.hidden) question.focus({ preventScroll: true });
    }
  };
  contact.oninput = () => { status.textContent = ''; };
  contact.onsubmit = async event => {
    event.preventDefault();
    if (sent || find('.contact button').disabled) return;
    const data = Object.fromEntries(new FormData(contact));
    if (!data.name.trim() || !(data.email.trim() || data.phone.trim())) {
      status.textContent = 'Vul je naam en je e-mailadres of telefoonnummer in.';
      return;
    }
    requestId ||= crypto.randomUUID();
    find('.contact button').disabled = toggle.disabled = true;
    status.textContent = 'Je aanvraag wordt verstuurd…';
    try {
      const result = await post({ contact: data, conversation, consent: config.consent, requestId });
      sent = true;
      contact.reset();
      switchView(false);
      message(result.preview ? 'Testaanvraag in de preview. Er is niets verstuurd.' : 'Je aanvraag is binnen. We nemen contact met je op.');
      toggle.hidden = true;
    } catch (error) {
      const problem = error instanceof TypeError || error.name === 'TimeoutError' ? 'Versturen lukt nu niet.' : error.message;
      status.textContent = problem + ' Je gegevens staan er nog.';
    } finally {
      find('.contact button').disabled = toggle.disabled = false;
    }
  };
})();
