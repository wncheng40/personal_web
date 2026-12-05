(() => {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const navLinks = [...document.querySelectorAll('[data-nav]')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  // Header border on scroll + bottom-of-page handling
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    // The last section (Contact) is short and sits at the very bottom of the
    // page, so it can never reach the active-section observer's detection band.
    // Force-highlight it when the page is scrolled all the way down.
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom && sections.length) {
      const last = `#${sections[sections.length - 1].id}`;
      navLinks.forEach((link) =>
        link.classList.toggle('is-active', link.getAttribute('href') === last)
      );
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  // (JS active: let CSS animate the panel via .is-open; keep `hidden` only for no-JS)
  menu.hidden = false;
  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
  };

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

  // Active section highlighting
  if ('IntersectionObserver' in window && sections.length) {
    const visible = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let current = '';
        let best = 0;
        visible.forEach((ratio, id) => {
          if (ratio > best) { best = ratio; current = id; }
        });

        if (current) {
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`);
          });
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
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
