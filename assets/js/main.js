(() => {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const navLinks = [...document.querySelectorAll('[data-nav]')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  // Header border on scroll + active-section highlighting
  // One deterministic calculation per scroll frame (no observer race with the
  // bottom-of-page rule): the last section whose top has passed the probe line wins.
  // (Project pages have no header/nav — every step below guards for that.)
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);

    if (!sections.length) return;
    const probe = window.innerHeight * 0.35;
    let currentId = '';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= probe) currentId = section.id;
    }
    // Short last section (Contact) never reaches the probe line when the page
    // is scrolled to the very bottom — force it there.
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom) currentId = sections[sections.length - 1].id;

    navLinks.forEach((link) =>
      link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`)
    );
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  // (JS active: let CSS animate the panel via .is-open; keep `hidden` only for no-JS)
  // Project pages have no toggle/menu — skip entirely so nothing below breaks.
  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
  };

  if (toggle && menu) {
    menu.hidden = false;
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('is-open', !open);
    });

    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (e) => {
      if (!menu.hidden && !menu.contains(e.target) && !toggle.contains(e.target)) closeMenu();
    });
  }

  // Reveal-on-scroll: fade-up each element marked with [data-reveal]
  // the first time it enters the viewport. Skipped for users who
  // prefer reduced motion (accessibility setting).
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const targets = [...document.querySelectorAll('[data-reveal]')];
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target); // reveal once only
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );
    targets.forEach((el) => revealObserver.observe(el));
  } else {
    // no observer or reduced motion: show everything immediately
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
  }
})();
