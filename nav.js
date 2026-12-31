// Google Analytics and shared optional-cookie controls.
// Previous preview-only choices are deliberately not treated as analytics consent.
(() => {
  const measurementId = 'G-9VGBDRYKBB';
  const preferenceKey = 'vivian-analytics-preference-v1';
  const disableKey = 'ga-disable-' + measurementId;
  let started = false;
  let choice = null;
  try { choice = localStorage.getItem(preferenceKey); } catch {}
  window[disableKey] = choice !== 'accepted';

  const production = /^(www\.)?viviancobb\.com$/i.test(location.hostname);
  function startAnalytics() {
    if (started || !production) return;
    started = true;
    window[disableKey] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    // Keep campaign attribution, but omit other query parameters and fragments.
    const page = new URL(location.href);
    for (const key of [...page.searchParams.keys()]) {
      if (!/^(utm_source|utm_medium|utm_campaign|utm_id|utm_term|utm_content)$/i.test(key)) page.searchParams.delete(key);
    }
    page.hash = '';
    const config = {
      page_location: page.href,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    };
    if (document.referrer) {
      try {
        const referrer = new URL(document.referrer);
        referrer.search = '';
        referrer.hash = '';
        config.page_referrer = referrer.href;
      } catch {}
    }
    window.gtag('config', measurementId, config);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(script);
  }

  function clearAnalyticsCookies() {
    const names = document.cookie.split(';').map(cookie => cookie.trim().split('=')[0])
      .filter(name => /^_ga(?:_|$)/.test(name));
    for (const name of names) {
      document.cookie = name + '=; Max-Age=0; Path=/';
      document.cookie = name + '=; Max-Age=0; Path=/; Domain=viviancobb.com';
    }
  }

  const styles = document.createElement('style');
  styles.textContent = `
    .cookie-settings:not([hidden]) { cursor:pointer; color:inherit; font:inherit; text-decoration:underline; background:none; border:0; padding:0; }
    #cookie-notice { box-sizing:border-box; width:min(560px,calc(100% - 2rem)); max-height:calc(100% - 2rem); margin:auto; padding:1.5rem; border:1px solid #bbc3c8; border-radius:12px; background:#fff; color:#1c3b4a; box-shadow:0 10px 40px #1c3b4a30; font-family:inherit; }
    #cookie-notice::backdrop { background:#1c3b4a40; }
    #cookie-notice h2 { font-size:1.65rem; margin:0 0 .6rem; }
    #cookie-notice p { margin:0 0 1rem; line-height:1.5; }
    #cookie-notice .cookie-actions { display:flex; gap:.65rem; flex-wrap:wrap; }
    #cookie-notice .cookie-actions button { font:inherit; font-weight:700; background:#1c3b4a; color:white; border:1px solid #1c3b4a; padding:.7rem 1rem; border-radius:6px; cursor:pointer; }
    #cookie-notice button:focus-visible, .cookie-settings:focus-visible { outline:3px solid #1b9aa3; outline-offset:3px; }
  `;
  document.head.append(styles);
  let notice = document.getElementById('cookie-notice');
  if (!notice) {
    notice = document.createElement('dialog');
    notice.id = 'cookie-notice';
    notice.className = 'cookie-notice';
    notice.setAttribute('aria-labelledby', 'cookie-title');
    notice.setAttribute('aria-describedby', 'cookie-description');
    notice.innerHTML = '<h2 id="cookie-title" tabindex="-1">Cookie preferences</h2><p id="cookie-description"></p><div class="cookie-actions"><button class="button" type="button" data-cookie-choice="rejected">Reject optional cookies</button><button class="button" type="button" data-cookie-choice="accepted">Accept optional cookies</button></div>';
    document.body.append(notice);
  }
  notice.querySelector('#cookie-description').textContent = 'We use optional Google Analytics cookies to understand how visitors use this website. Analytics is loaded only if you accept. You can change your choice at any time in Cookie settings.';
  if (!document.querySelector('.cookie-settings')) {
    const footer = document.querySelector('.footer-links') || document.querySelector('footer') || document.body;
    const button = document.createElement('button');
    button.className = 'cookie-settings';
    button.type = 'button';
    button.textContent = 'Cookie settings';
    button.setAttribute('aria-controls', 'cookie-notice');
    footer.append(button);
  }
  let trigger = null;
  function openNotice(from) {
    trigger = from || null;
    if (!notice.open) notice.showModal();
  }
  for (const button of document.querySelectorAll('.cookie-settings')) {
    button.hidden = false;
    button.addEventListener('click', () => openNotice(button));
  }
  for (const button of notice.querySelectorAll('[data-cookie-choice]')) {
    button.addEventListener('click', () => {
      choice = button.dataset.cookieChoice;
      try { localStorage.setItem(preferenceKey, choice); } catch {}
      notice.close();
      if (choice === 'accepted') startAnalytics();
      else {
        window[disableKey] = true;
        clearAnalyticsCookies();
        // Stop any already loaded analytics runtime after a withdrawal.
        if (started) location.reload();
      }
    });
  }
  notice.addEventListener('close', () => {
    trigger?.focus();
    trigger = null;
  });
  notice.addEventListener('cancel', event => {
    if (choice !== 'accepted' && choice !== 'rejected') event.preventDefault();
  });
  window.addEventListener('storage', event => {
    if (event.key === preferenceKey || event.key === null) location.reload();
  });
  if (choice === 'accepted') startAnalytics();
  else {
    clearAnalyticsCookies();
    if (choice !== 'rejected') openNotice();
  }
})();

(() => {
  // Paths are relative to nav.js, which sits beside the homepage.
  const siteRoot = new URL('.', document.currentScript.src);
  const menuLinks = [
    { label: 'Speaking', path: 'speaking/', children: [
      { label: 'Workshops', path: 'workshops/' },
      { label: 'Couples Cohorts', path: 'couples-cohorts/' },
      { label: 'Media Kit', path: 'media-kit/' },
    ] },
    { label: 'The Book', path: './#book' },
    { label: 'Meet Vivian', path: 'meet-vivian/' },
    { label: 'Read & Listen', path: './#resources', children: [
      { label: 'Articles', path: 'blog/' },
    ] },
    { label: 'Free Resources', path: 'free-resources/' },
    { label: 'Book Vivian', path: 'contact/', button: true },
  ];

  const styles = document.createElement('style');
  styles.textContent = `
    .nav{gap:clamp(.8rem,1.75vw,1.6rem)}
    .nav-group{position:relative}
    .nav-group-row{display:flex;align-items:center;gap:.1rem}
    .nav-expand{
      display:grid;place-items:center;min-width:26px;min-height:44px;padding:0;
      border:0;background:transparent;color:inherit;cursor:pointer
    }
    .nav-expand::after{
      content:"";width:7px;height:7px;border-right:2px solid;border-bottom:2px solid;
      transform:translateY(-2px) rotate(45deg)
    }
    .nav-expand[aria-expanded="true"]::after{transform:translateY(2px) rotate(225deg)}
    .nav-expand:focus-visible{outline:3px solid currentColor;outline-offset:-2px}
    .nav-submenu{
      position:absolute;top:100%;left:0;z-index:5;display:grid;min-width:10rem;
      background:var(--white,#fff);border:1px solid var(--line,#bbc3c8);
      border-top:3px solid var(--teal,#1b9aa3);box-shadow:0 .45rem 1.1rem #1c3b4a25
    }
    .nav-submenu[hidden]{display:none}
    .nav-submenu a{display:flex;align-items:center;min-height:44px;padding:.35rem .8rem;white-space:nowrap}
    .nav-submenu a:hover,.nav-submenu a:focus-visible{background:var(--lavender,#d8c1e8)}
    .nav-submenu a:focus-visible{outline-offset:-3px}
    .mobile-nav .nav-group-row>a{display:flex;align-items:center;min-height:44px}
    .mobile-nav .nav-expand{min-width:44px}
    .mobile-nav .nav-submenu{position:static;border:0;border-left:3px solid var(--teal,#1b9aa3);box-shadow:none;margin-left:.4rem}
    .mobile-nav .nav-submenu [aria-current]{text-decoration:underline;text-underline-offset:4px}
  `;
  document.head.append(styles);

  // Remove the unwanted controls on the two stage-reel banners; keep playback behavior intact.
  document.querySelectorAll('#reel-motion-toggle, #speaking-reel-toggle').forEach(button => button.remove());

  function pagePath(url) {
    return url.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '');
  }

  const currentPage = new URL(document.URL);
  function createLink({ label, path, button }) {
    const target = new URL(path, siteRoot);
    const samePage = target.origin === currentPage.origin && pagePath(target) === pagePath(currentPage);
    const link = document.createElement('a');
    link.href = samePage && target.hash ? target.hash : target.href;
    link.textContent = label;
    if (button) link.classList.add('button');
    if (samePage && !target.hash) link.setAttribute('aria-current', 'page');
    return link;
  }

  function createGroup(item, navigationIndex) {
    const group = document.createElement('div');
    group.className = 'nav-group';
    const row = document.createElement('div');
    row.className = 'nav-group-row';
    const toggle = document.createElement('button');
    toggle.className = 'nav-expand';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', item.label + ' submenu');

    const submenu = document.createElement('div');
    submenu.className = 'nav-submenu';
    submenu.id = item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-submenu-' + navigationIndex;
    toggle.setAttribute('aria-controls', submenu.id);
    submenu.append(...item.children.map(createLink));

    function setOpen(open) {
      submenu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    }

    setOpen(false);
    toggle.addEventListener('click', () => setOpen(submenu.hidden));
    group.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') setOpen(true);
    });
    group.addEventListener('pointerleave', () => {
      if (!group.contains(document.activeElement)) setOpen(false);
    });
    group.addEventListener('focusout', event => {
      if (!group.contains(event.relatedTarget)) setOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || submenu.hidden || !group.getClientRects().length) return;

      const focusInside = group.contains(document.activeElement);
      setOpen(false);
      if (focusInside) {
        event.stopPropagation();
        toggle.focus();
      }
    }, true);
    group.addEventListener('keydown', event => {
      if (event.target !== toggle || event.key !== 'ArrowDown') return;

      event.preventDefault();
      setOpen(true);
      submenu.firstElementChild.focus();
    });

    row.append(createLink(item), toggle);
    group.append(row, submenu);
    return group;
  }

  document.querySelectorAll('[data-shared-nav]').forEach((nav, index) => {
    nav.replaceChildren(...menuLinks.map(item => item.children ? createGroup(item, index) : createLink(item)));
  });

  const mobileMenu = document.querySelector('.mobile-nav');
  if (!mobileMenu) return;

  const summary = mobileMenu.querySelector('summary');
  mobileMenu.addEventListener('click', event => {
    if (!event.target.closest('a')) return;

    mobileMenu.open = false;
    summary.focus();
  });
  mobileMenu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !mobileMenu.open) return;

    mobileMenu.open = false;
    summary.focus();
  });
})();
