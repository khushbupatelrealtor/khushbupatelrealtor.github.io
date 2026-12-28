/* ==========================================================================
   Khushbu Patel — Real Estate Channel Partner
   script.js  (vanilla JavaScript, no dependencies)
   ========================================================================== */

/* --------------------------------------------------------------------------
   SITE CONFIG — edit these values
   -------------------------------------------------------------------------- */
const CONFIG = {
  // WhatsApp number in international format, digits only (91 = India).
  whatsappNumber: '918320053933',

  // Optional: a form backend URL (e.g. https://formspree.io/f/xxxxxxx).
  // Leave empty to send enquiries through WhatsApp instead.
  formEndpoint: '',

  // Testimonial autoplay interval in milliseconds (0 = off).
  carouselInterval: 6500,
};

(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;
  const whatsappLink = (text) =>
    `https://wa.me/${CONFIG.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

  /* ------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------ */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ------------------------------------------------------------------------
     WhatsApp links with pre-filled messages  (data-wa="message")
     ------------------------------------------------------------------------ */
  $$('[data-wa]').forEach((link) => { link.href = whatsappLink(link.dataset.wa); });

  /* ------------------------------------------------------------------------
     Khushbu's photos: no right-click, long-press or drag to save
     (a deterrent only: screenshots cannot be blocked)
     ------------------------------------------------------------------------ */
  ['contextmenu', 'dragstart'].forEach((type) => document.addEventListener(type, (event) => {
    if (event.target.closest?.('img[src*="/khushbu-patel-"]')) event.preventDefault();
  }));

  /* ------------------------------------------------------------------------
     Header state + back-to-top button
     ------------------------------------------------------------------------ */
  const header = $('#header');
  const toTop = $('.to-top');
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    toTop.classList.toggle('is-visible', y > 700);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ------------------------------------------------------------------------
     Phone action bar: appears once the hero buttons are gone, steps aside for the contact section
     ------------------------------------------------------------------------ */
  if ('IntersectionObserver' in window) {
    const inView = new Set([$('.hero__cta')]); // every page has these buttons, only the home page has #contact
    const barWatcher = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => (isIntersecting ? inView.add(target) : inView.delete(target)));
      document.body.classList.toggle('has-action-bar', inView.size === 0);
      document.body.classList.toggle('at-contact', inView.has($('#contact')));
    }, { rootMargin: '0px 0px -15% 0px' });
    [$('.hero__cta'), $('#contact')].filter(Boolean).forEach((el) => barWatcher.observe(el));
  }

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  const menuToggle = $('.menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const pageRegions = [$('#main'), $('.footer')];

  const setMenu = (open) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.inert = !open;
    pageRegions.forEach((region) => { region.inert = open; });
    header.classList.toggle('menu-open', open);
    document.body.classList.toggle('no-scroll', open);
  };

  menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });
  mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });
  window.matchMedia('(min-width: 1181px)').addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });

  /* ------------------------------------------------------------------------
     Active navigation link while scrolling
     ------------------------------------------------------------------------ */
  const navLinks = $$('.nav__link');
  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  if ('IntersectionObserver' in window) {
    const navIds = navLinks.map((link) => link.getAttribute('href').slice(1));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const { id } = entry.target;
        if (navIds.includes(id)) setActiveLink(id);
        else if (id === 'home') setActiveLink(null);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((section) => spy.observe(section));
  }

  /* ------------------------------------------------------------------------
     Scroll reveal animations
     ------------------------------------------------------------------------ */
  // Give every content block an entrance animation without touching the markup.
  // [selector, variant, stagger step in seconds, items per row before the delay restarts]
  const autoReveal = [
    ['.section-head > *', 'up', 0.1, 4],
    ['.about__content > *', 'up', 0.08, 8],
    ['.focus > li', 'up', 0.12, 2],
    ['.numbers__title', 'up', 0, 1],
    ['.process__intro > *', 'up', 0.1, 6],
    ['.filters', 'up', 0, 1],
    ['.projects__grid > .project-card', 'up', 0.1, 3],
    ['.projects__foot', 'up', 0, 1],
    ['.why__quote', 'zoom', 0, 1],
    ['.why__content > :not(.why__list)', 'up', 0.08, 6],
    ['.carousel', 'zoom', 0, 1],
    ['.stats__grid > li', 'up', 0.1, 4],
    ['.award-feature__media', 'left', 0, 1],
    ['.award-feature__body', 'right', 0, 1],
    ['.contact__info > *', 'left', 0.08, 8],
    ['.footer__brand, .footer__col', 'up', 0.1, 4],
    ['.footer > .container:not(:first-child)', 'fade', 0, 1],
    ['.areas__viewport', 'fade', 0, 1],
    ['.nri-guide > li, .nri-services li', 'up', 0.08, 3],
    ['.nri-uses > li', 'up', 0.1, 4],
    ['.tabs', 'up', 0, 1],
    ['.nri-homes > .project-card', 'up', 0.1, 3],
    ['.place > *', 'up', 0.12, 2],
    ['.checks > li', 'up', 0.08, 3],
  ];
  // Parents that already animate as one block: tag their children instead of the parent
  $$('.stats__grid[data-reveal], .award-feature[data-reveal]').forEach((el) => {
    el.removeAttribute('data-reveal');
  });
  autoReveal.forEach(([selector, variant, step, perRow]) => {
    const groups = new Map();
    $$(selector).forEach((el) => {
      if (el.hasAttribute('data-reveal') || el.closest('[data-reveal]')) return;
      el.setAttribute('data-reveal', variant === 'up' ? '' : variant);
      const list = groups.get(el.parentElement) || [];
      list.push(el);
      groups.set(el.parentElement, list);
    });
    groups.forEach((list) => list.forEach((el, i) => {
      if (step) el.style.setProperty('--reveal-delay', `${((i % perRow) * step).toFixed(2)}s`);
    }));
  });

  const revealEls = $$('[data-reveal]');

  // Stagger children of [data-reveal-group] (4 per row)
  $$('[data-reveal-group]').forEach((group) => {
    $$('[data-reveal]', group).forEach((el, i) => {
      el.style.setProperty('--reveal-delay', `${(i % 4) * 0.09}s`);
    });
  });

  const finishReveal = (el) => {
    el.removeAttribute('data-reveal');
    el.classList.remove('is-visible');
    el.style.removeProperty('--reveal-delay');
  };

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        observer.unobserve(el);
        el.classList.add('is-visible');
        // Once the animation is done, hand control back to the element's own styles
        const delay = parseFloat(el.style.getPropertyValue('--reveal-delay')) || 0;
        window.setTimeout(() => finishReveal(el), (delay + 1.1) * 1000);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => revealer.observe(el));
  } else {
    revealEls.forEach(finishReveal);
  }

  /* ------------------------------------------------------------------------
     Animated counters  (data-count="500")
     ------------------------------------------------------------------------ */
  const counters = $$('[data-count]');
  const formatNumber = new Intl.NumberFormat('en-IN');

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1800;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatNumber.format(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  };

  if (!reduceMotion && 'IntersectionObserver' in window) {
    counters.forEach((el) => { el.textContent = '0'; });
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        animateCounter(entry.target);
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Once each: the steps fill with gold as they are read, and a light runs round the enquiry form
     ------------------------------------------------------------------------ */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const light = new IntersectionObserver((entries, observer) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add('is-lit');
        observer.unobserve(target);
      });
    }, { rootMargin: '0px 0px -35% 0px' });
    $$('.process__steps .step, .contact__form-wrap').forEach((el) => light.observe(el));
  }

  /* ------------------------------------------------------------------------
     Small icons and labels pop once when they scroll into view
     ------------------------------------------------------------------------ */
  const popSelectors = [
    '.hl-icon', '.step__title .icon', '.why-item__icon', '.stat__icon',
    '.contact-item__icon', '.social-card__icon', '.wa-badge',
    '.t-card__avatar', '.award-feature__badge',
    '.social-links a',
  ];
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const popper = new IntersectionObserver((entries, observer) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        // Drop the class afterwards so the hover animations can take over
        target.addEventListener('animationend', (event) => {
          if (event.animationName === 'popIn') target.classList.remove('pop-in');
        });
        target.classList.replace('pop-wait', 'pop-in');
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    $$(popSelectors.join(', ')).forEach((el) => {
      el.classList.add('pop-wait');
      popper.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Motion effects: scroll progress line, hero depth & gold dust, card light
     ------------------------------------------------------------------------ */
  if (!reduceMotion) {
    const hero = $('.hero'); // home page only
    const heroBg = $('.hero__bg');
    const random = (min, max) => min + Math.random() * (max - min);

    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progress);

    let cityLights = null; // canvas over the hero photo, created below
    let motionFrame = null;
    const onMotionScroll = () => {
      motionFrame = null;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      if (hero && y < hero.offsetHeight) {
        const shift = `0 ${(y * 0.25).toFixed(1)}px`;
        heroBg.style.translate = shift;
        if (cityLights) cityLights.style.translate = shift;
      }
    };
    window.addEventListener('scroll', () => {
      if (!motionFrame) motionFrame = window.requestAnimationFrame(onMotionScroll);
    }, { passive: true });
    onMotionScroll();

    // Building windows light up floor by floor, bottom to top.
    // Each row is one flat side of a building, measured on this exact photo (so the lights follow its tilt):
    // [top left x, y, top right x, y, bottom left x, y, bottom right x, y, floors, windows per floor, glass height].
    // With another hero photo the effect stays off until that photo is measured.
    const CITY_PHOTO = 'hero-sg-highway';
    const PHOTO_WIDTH = 2440;
    const PHOTO_HEIGHT = 1844;
    const FACADES = [
      [1142, 766, 1359, 780, 1159, 976, 1389, 991, 5, 14, 0.7], // Privilon, top box
      [1071, 812, 1138, 766, 1084, 1008, 1155, 976, 5, 6, 0.7], // Privilon, top box side
      [1347, 1029, 1566, 1043, 1376, 1244, 1592, 1256, 5, 14, 0.7], // Privilon, middle box
      [1208, 1420, 1446, 1428, 1225, 1564, 1463, 1569, 3, 14, 0.74], // Privilon, bottom box
      [1136, 1441, 1204, 1424, 1152, 1583, 1219, 1567, 3, 6, 0.7], // Privilon, bottom box side
      [462, 1021, 547, 942, 466, 1165, 551, 1090, 4, 7, 0.65], // Second tower, upper side
      [616, 1084, 747, 1090, 630, 1330, 759, 1336, 6, 8, 0.75], // Second tower, lower front
      [516, 1160, 615, 1084, 526, 1392, 629, 1330, 6, 7, 0.7], // Second tower, lower side
      [772, 857, 853, 860, 786, 1281, 880, 1285, 11, 5, 0.8], // Second tower, glass core
      [1708, 888, 1850, 895, 1742, 1175, 1875, 1182, 7, 6, 0.55], // Apartments, front
      [1956, 902, 2015, 905, 1975, 1180, 2038, 1183, 7, 3, 0.5], // Apartments, right
    ];

    const setupCityLights = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      canvas.className = 'hero__lights';
      canvas.setAttribute('aria-hidden', 'true');
      $('.hero__overlay').after(canvas);
      cityLights = canvas;
      onMotionScroll();

      const GROUND = 1600; // photo y where the lights start climbing
      const PACE = 10.5; // ms per photo pixel, so all buildings light up level with each other
      const RISE = (GROUND - 760) * PACE;
      const HOLD = 5000; // ms fully lit before starting again
      const FADE = 1600; // ms, matches the CSS transition
      const FADE_STEPS = 3; // each window brightens over this many draws, ending equally bright
      const COLOURS = ['255, 212, 128', '255, 224, 158'];
      let towers = [];
      let elapsed = 0;
      let last = 0;
      let frame = null;

      const reset = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        const width = hero.clientWidth;
        const height = hero.clientHeight;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        // Same maths as object-fit: cover, so windows sit on the photographed buildings
        const scale = Math.max(width / PHOTO_WIDTH, height / PHOTO_HEIGHT);
        const offsetX = (width - PHOTO_WIDTH * scale) / 2;
        const offsetY = (height - PHOTO_HEIGHT * scale) / 2;
        ctx.setTransform(scale * ratio, 0, 0, scale * ratio, offsetX * ratio, offsetY * ratio);
        towers = FACADES.map(([ax, ay, bx, by, cx, cy, dx, dy, floors, columns, glass]) => {
          // Point on the facade: u runs left to right, v top to bottom
          const point = (u, v) => [
            (ax * (1 - u) + bx * u) * (1 - v) + (cx * (1 - u) + dx * u) * v,
            (ay * (1 - u) + by * u) * (1 - v) + (cy * (1 - u) + dy * u) * v,
          ];
          const windows = [];
          for (let floor = floors - 1; floor >= 0; floor -= 1) {
            for (let column = 0; column < columns; column += 1) {
              if (Math.random() < 0.55) {
                const [left, right] = [(column + 0.12) / columns, (column + 0.88) / columns];
                const [top, bottom] = [floor / floors, (floor + glass) / floors];
                windows.push({
                  pane: [point(left, top), point(right, top), point(right, bottom), point(left, bottom)],
                  colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
                });
              }
            }
          }
          const bottom = Math.max(cy, dy);
          return { windows, delay: (GROUND - bottom) * PACE, time: (bottom - Math.min(ay, by)) * PACE, drawn: 0 };
        });
        elapsed = 0;
        canvas.classList.remove('is-dimmed');
      };

      const drawWindow = ({ pane, colour }) => {
        ctx.fillStyle = `rgba(${colour}, 0.36)`;
        ctx.beginPath();
        pane.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.fill();
      };

      const loop = (now) => {
        frame = window.requestAnimationFrame(loop);
        const step = now - last;
        if (step < 45) return; // about 20 draws a second is plenty
        last = now;
        elapsed += Math.min(step, 100);
        towers.forEach((tower) => {
          const progress = Math.min(Math.max((elapsed - tower.delay) / tower.time, 0), 1);
          // Every window is drawn FADE_STEPS times in total, so all of them end up the same brightness
          const goal = Math.floor(progress * (tower.windows.length + FADE_STEPS - 1));
          for (; tower.drawn < goal; tower.drawn += 1) {
            for (let pass = 0; pass < FADE_STEPS; pass += 1) {
              const pane = tower.windows[tower.drawn - pass];
              if (pane) drawWindow(pane);
            }
          }
        });
        const end = RISE + HOLD;
        if (elapsed > end) canvas.classList.add('is-dimmed');
        if (elapsed > end + FADE) reset();
      };

      const play = () => { if (!frame) { last = performance.now(); frame = window.requestAnimationFrame(loop); } };
      const pause = () => { window.cancelAnimationFrame(frame); frame = null; };
      reset();
      new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : pause())).observe(hero);
      let size = `${hero.clientWidth}x${hero.clientHeight}`;
      new ResizeObserver(() => {
        const next = `${hero.clientWidth}x${hero.clientHeight}`;
        if (next !== size) { size = next; reset(); }
      }).observe(hero);
    };

    if (heroBg && heroBg.src.includes(CITY_PHOTO) && 'IntersectionObserver' in window && 'ResizeObserver' in window) {
      if (heroBg.complete && heroBg.naturalWidth) setupCityLights();
      else heroBg.addEventListener('load', setupCityLights, { once: true });
    }

    // Gold dust drifting up behind the hero text
    const dust = document.createElement('div');
    dust.className = 'hero__dust';
    dust.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < (window.innerWidth < 768 ? 10 : 20); i += 1) {
      const speck = document.createElement('i');
      const size = random(2, 5).toFixed(1);
      const time = random(9, 18);
      speck.style.cssText = `left:${random(2, 98).toFixed(1)}%;top:${random(35, 100).toFixed(1)}%;`
        + `width:${size}px;height:${size}px;--drift:${random(-40, 40).toFixed(0)}px;`
        + `animation-duration:${time.toFixed(1)}s;animation-delay:-${random(0, time).toFixed(1)}s`;
      dust.appendChild(speck);
    }
    if (hero) hero.appendChild(dust);

    // Mouse only: hero layers shift with the pointer
    if (canHover) {
      hero?.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        const box = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
        hero.style.setProperty('--my', (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
      });
      hero?.addEventListener('pointerleave', () => {
        hero.style.setProperty('--mx', '0');
        hero.style.setProperty('--my', '0');
      });

      // Soft gold light that follows the pointer across a card
      $$('.why-item, .social-card').forEach((card) => {
        card.classList.add('has-spotlight');
        card.addEventListener('pointermove', (event) => {
          const box = card.getBoundingClientRect();
          card.style.setProperty('--px', `${(event.clientX - box.left).toFixed(0)}px`);
          card.style.setProperty('--py', `${(event.clientY - box.top).toFixed(0)}px`);
        });
      });

      // Main buttons lean slightly towards the pointer
      $$('.btn--gold, .hero .btn--ghost, .wa-float').forEach((button) => {
        button.addEventListener('pointermove', (event) => {
          if (event.pointerType !== 'mouse') return;
          const box = button.getBoundingClientRect();
          const x = (event.clientX - box.left - box.width / 2) * 0.16;
          const y = (event.clientY - box.top - box.height / 2) * 0.25;
          button.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
        });
        button.addEventListener('pointerleave', () => { button.style.translate = ''; });
      });
    }

    if ('IntersectionObserver' in window) {
      // Section headings: words rise one after another, then the gold word is underlined
      const titleObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          observer.unobserve(target);
          target.classList.add('is-in');
        });
      }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });

      $$('.section-title').forEach((title) => {
        let index = 0;
        const splitWords = (node) => {
          [...node.childNodes].forEach((child) => {
            if (child.nodeType === Node.ELEMENT_NODE) { splitWords(child); return; }
            if (child.nodeType !== Node.TEXT_NODE) return;
            const parts = child.textContent.split(/(\s+)/).filter(Boolean).map((part) => {
              if (!part.trim()) return document.createTextNode(' ');
              const word = document.createElement('span');
              word.className = 'word';
              word.textContent = part;
              word.style.setProperty('--i', index);
              index += 1;
              return word;
            });
            const before = child.previousElementSibling;
            child.replaceWith(...parts);
            // Keep punctuation on the same line as the highlighted word before it
            if (before && /^[,.!?]/.test(parts[0].textContent)) {
              const pair = document.createElement('span');
              pair.style.whiteSpace = 'nowrap';
              before.replaceWith(pair);
              pair.append(before, parts[0]);
            }
          });
        };
        splitWords(title);
        title.style.setProperty('--words', index);
        finishReveal(title); // the words animate instead of the whole heading
        title.classList.add('split-title');
        titleObserver.observe(title);
      });

      // Pause looping animations in sections that are off screen (saves battery)
      const pauser = new IntersectionObserver((entries) => {
        entries.forEach(({ isIntersecting, target }) => target.classList.toggle('is-offscreen', !isIntersecting));
      }, { rootMargin: '100px 0px' });
      $$('.hero, .proof, .areas, .devs, .testimonials, .stats, .social, .footer').forEach((section) => pauser.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     Reusable filter buttons
     ------------------------------------------------------------------------ */
  const replayEntrance = (el) => {
    if (el.hasAttribute('data-reveal')) finishReveal(el);
    el.classList.remove('is-entering');
    void el.offsetWidth; // restart the CSS animation
    el.classList.add('is-entering');
  };

  const setupFilter = ({ buttons, items, attr, matches, onChange }) => {
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const value = button.dataset[attr];
        buttons.forEach((b) => {
          const active = b === button;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        let shown = 0;
        items.forEach((item) => {
          const visible = value === 'all' || matches(item, value);
          item.hidden = !visible;
          if (visible) { shown += 1; if (!reduceMotion) replayEntrance(item); }
        });
        if (onChange) onChange(value, shown);
      });
    });
  };

  /* Featured projects */
  const projectStatus = $('#projects-status');
  const projectGrid = $('#projects .projects__grid');
  const projectMore = $('#projects-more');
  let projectsOpen = false;
  const shortenProjects = (on) => { // style.css shows the first 6 cards; phones swipe through all of them
    if (!projectGrid || !projectMore) return;
    projectGrid.classList.toggle('is-short', on);
    projectMore.hidden = !on;
  };
  setupFilter({
    buttons: $$('[data-filter]'),
    items: $$('.project-card'),
    attr: 'filter',
    matches: (card, value) => card.dataset.category.split(' ').includes(value),
    onChange: (value, shown) => {
      shortenProjects(value === 'all' && !projectsOpen);
      projectGrid.scrollTo({ left: 0, behavior: 'instant' });
      projectStatus.textContent = `Showing ${shown} ${shown === 1 ? 'project' : 'projects'}`;
    },
  });
  if (projectMore) {
    const cards = $$('.project-card', projectGrid);
    const moreButton = $('button', projectMore);
    moreButton.textContent = `Show all ${cards.length} projects`;
    moreButton.addEventListener('click', () => {
      const firstNew = cards.find((card) => !card.offsetParent);
      projectsOpen = true;
      shortenProjects(false);
      projectStatus.textContent = `Showing ${cards.length} projects`;
      if (firstNew) $('a', firstNew).focus({ preventScroll: true });
    });
    shortenProjects(true);

    // Phones: a gold line shows how far the row has been swiped
    projectGrid.addEventListener('scroll', () => cards.forEach(finishReveal), { once: true, passive: true });
    projectGrid.addEventListener('scroll', () => {
      const room = projectGrid.scrollWidth - projectGrid.clientWidth;
      if (room > 0) projectGrid.parentElement.style.setProperty('--swiped', (projectGrid.scrollLeft / room).toFixed(3));
    }, { passive: true });
  }
  // Expertise tiles and footer links open the matching project filter
  $$('[data-show]').forEach((link) => link.addEventListener('click', () => {
    $(`[data-filter="${link.dataset.show}"]`)?.click();
  }));

  /* ------------------------------------------------------------------------
     Testimonials carousel (CSS scroll-snap + buttons, dots & autoplay)
     ------------------------------------------------------------------------ */
  const carousel = $('.carousel');
  if (carousel) {
    const track = $('.carousel__track', carousel);
    const slides = $$('.t-card', track);
    const dotsWrap = $('.carousel__dots', carousel);
    let dots = [];
    let pages = 1;
    let timer = null;
    let targetPage = null; // page a smooth scroll is still heading to

    const stepSize = () => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return slides[0].getBoundingClientRect().width + gap;
    };
    const currentPage = () => Math.min(pages - 1, Math.round(track.scrollLeft / stepSize()));
    const goTo = (page) => {
      targetPage = ((page % pages) + pages) % pages;
      track.scrollTo({ left: targetPage * stepSize(), behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    // Count from the target page so quick repeated clicks are not lost mid-scroll
    const goBy = (step) => goTo((targetPage ?? currentPage()) + step);
    const updateDots = () => {
      const page = currentPage();
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === page);
        dot.setAttribute('aria-current', i === page ? 'true' : 'false');
      });
    };
    const buildDots = () => {
      const perView = Math.max(1, Math.round(track.clientWidth / stepSize()));
      pages = Math.max(1, slides.length - perView + 1);
      dotsWrap.innerHTML = '';
      dots = Array.from({ length: pages }, (_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel__dot';
        dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
        dot.addEventListener('click', () => { goTo(i); restart(); });
        dotsWrap.appendChild(dot);
        return dot;
      });
      updateDots();
    };

    // Autoplay runs only while the carousel is on screen and nobody is using it
    let onScreen = !('IntersectionObserver' in window);
    const busy = { hover: false, focus: false, touch: false };
    const stop = () => { window.clearInterval(timer); timer = null; };
    const start = () => {
      if (reduceMotion || !CONFIG.carouselInterval || timer) return;
      if (!onScreen || busy.hover || busy.focus || busy.touch) return;
      timer = window.setInterval(() => goBy(1), CONFIG.carouselInterval);
    };
    const setBusy = (key, value) => { busy[key] = value; if (value) stop(); else start(); };
    const restart = () => { stop(); start(); };

    $('[data-carousel-prev]', carousel).addEventListener('click', () => { goBy(-1); restart(); });
    $('[data-carousel-next]', carousel).addEventListener('click', () => { goBy(1); restart(); });

    let scrollFrame = null;
    let settleTimer = null;
    track.addEventListener('scroll', () => {
      window.cancelAnimationFrame(scrollFrame);
      scrollFrame = window.requestAnimationFrame(updateDots);
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => { targetPage = null; }, 150);
    }, { passive: true });

    // Pause while the visitor is reading or interacting
    // (mouse only: a tap also fires "enter" on touch screens but never "leave")
    carousel.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') setBusy('hover', true); });
    carousel.addEventListener('pointerleave', () => setBusy('hover', false));
    carousel.addEventListener('focusin', (event) => setBusy('focus', event.target.matches(':focus-visible')));
    carousel.addEventListener('focusout', () => setBusy('focus', false));
    carousel.addEventListener('touchstart', () => setBusy('touch', true), { passive: true });
    ['touchend', 'touchcancel'].forEach((type) => carousel.addEventListener(type, () => setBusy('touch', false)));

    // Only autoplay while the carousel is on screen
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) start();
        else stop();
      }, { threshold: 0.35 })
        .observe(carousel);
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(buildDots, 200);
    });
    buildDots();
  }

  /* ------------------------------------------------------------------------
     YouTube facade — loads the player only when clicked
     ------------------------------------------------------------------------ */
  $$('.yt').forEach((wrapper) => {
    const button = $('.yt__play', wrapper);
    button.addEventListener('click', () => {
      const id = wrapper.dataset.youtubeId.trim();
      if (!id) {
        window.open(wrapper.dataset.channel, '_blank', 'noopener');
        return;
      }
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      iframe.title = button.getAttribute('aria-label') || 'YouTube video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      wrapper.replaceChildren(iframe);
    });
  });

  /* ------------------------------------------------------------------------
     Enquiry form
     ------------------------------------------------------------------------ */
  const form = $('#enquiry-form');
  const toast = $('.toast');
  let toastTimer = null;

  const showToast = (message, isError = false) => {
    toast.textContent = message;
    toast.classList.toggle('is-error', isError);
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 5000);
  };

  /* Shared by both enquiry forms: one question at a time, with a progress bar.
     A step with data-need="field" must be answered first; data-error is its message. */
  const stepForm = (formEl) => {
    const pages = $$('.steps__page', formEl);
    const marks = $$('.steps__bar button', formEl);
    const errorLine = $('.steps__error', formEl);
    const [back, next, send] = ['back', 'next', 'send'].map((name) => $(`.steps__${name}`, formEl));
    const picked = (name) => $$(`[name="${name}"]:checked`, formEl).map((input) => input.value);
    let step = 0;

    const showStep = (index, focus = true) => {
      formEl.style.setProperty('--from', index < step ? '-28px' : '28px');
      step = index;
      pages.forEach((fieldset, i) => { fieldset.hidden = i !== step; });
      marks.forEach((mark, i) => {
        mark.classList.toggle('is-done', i < step);
        if (i === step) mark.setAttribute('aria-current', 'step');
        else mark.removeAttribute('aria-current');
      });
      formEl.style.setProperty('--done', `${((step + 1) / pages.length) * 100}%`);
      back.hidden = step === 0;
      next.hidden = step === pages.length - 1;
      send.hidden = step !== pages.length - 1;
      errorLine.textContent = '';
      if (focus) {
        $('legend', pages[step]).focus({ preventScroll: true });
        if (formEl.getBoundingClientRect().top < 0) {
          formEl.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }
      }
    };

    // Going back is always possible; going forward stops at the first unanswered step
    const goToStep = (target) => {
      const missing = pages.findIndex(({ dataset }, i) => i < target && dataset.need && !picked(dataset.need).length);
      const stop = missing === -1 ? target : missing;
      if (stop !== step) showStep(stop);
      if (stop !== target) errorLine.textContent = pages[stop].dataset.error;
    };
    next.addEventListener('click', () => goToStep(step + 1));
    back.addEventListener('click', () => goToStep(step - 1));
    marks.forEach((mark, i) => mark.addEventListener('click', () => goToStep(i)));
    formEl.addEventListener('change', () => { errorLine.textContent = ''; });
    // Enter moves on instead of sending half an enquiry
    formEl.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && step < pages.length - 1 && event.target.matches('input')) {
        event.preventDefault();
        next.click();
      }
    });
    showStep(0, false);
    formEl.classList.add('is-ready');

    const choose = (name, value) => {
      $$(`[name="${name}"]`, formEl).forEach((input) => { input.checked = input.value === value; });
    };
    return { picked, choose, showStep, isLast: () => step === pages.length - 1 };
  };

  if (form) {
    const steps = stepForm(form);

    // "Schedule Site Visit" buttons answer the first question. For a named project only the contact step is left.
    let autoMessage = '';
    $$('[data-site-visit]').forEach((trigger) => trigger.addEventListener('click', () => {
      const { message, name } = form.elements;
      const { project } = trigger.dataset;
      const typed = message.value.replace(autoMessage, '').trim();
      autoMessage = project
        ? `I'd like to schedule a site visit for ${project}. Please share available slots.`
        : '';
      message.value = [autoMessage, typed].filter(Boolean).join('\n\n');
      steps.choose('interest', 'Schedule a Site Visit');
      steps.showStep(project ? 2 : 1, false);
      if (canHover && project) window.setTimeout(() => name.focus({ preventScroll: true }), 800);
    }));
    $$('[data-interest]').forEach((link) => link.addEventListener('click', () => {
      steps.choose('interest', link.dataset.interest);
      steps.showStep(1, false);
    }));

    const rules = {
      name: (value) => value.trim().length >= 2 || 'Please enter your full name.',
      phone: (value) => {
        const digits = value.replace(/\D/g, '');
        return (/^[+\d\s()-]+$/.test(value.trim()) && digits.length >= 10 && digits.length <= 15)
          || 'Please enter a valid phone number (at least 10 digits).';
      },
      consent: (value, field) => field.checked || 'Please agree so I can get back to you.',
    };

    const validateField = (field) => {
      const rule = rules[field.name];
      if (!rule) return true;
      const result = rule(field.value, field);
      const valid = result === true;
      const wrapper = field.closest('.field');
      const error = wrapper && $('.field__error', wrapper);
      if (wrapper) wrapper.classList.toggle('has-error', !valid);
      field.setAttribute('aria-invalid', String(!valid));
      if (error) error.textContent = valid ? '' : result;
      return valid;
    };

    // "Other" in a dropdown reveals a text box for a custom answer
    $$('[data-other-toggle]', form).forEach((select) => {
      const other = $('#' + select.dataset.otherToggle, form);
      if (!other) return;
      const sync = () => {
        const show = select.value === 'Other';
        other.hidden = !show;
        if (show) other.focus();
        else other.value = '';
      };
      select.addEventListener('change', sync);
      form.addEventListener('reset', () => { other.hidden = true; });
    });

    // Re-validate a field as soon as the visitor fixes it
    form.addEventListener('input', (event) => {
      if (event.target.closest('.has-error')) validateField(event.target);
    });
    form.addEventListener('change', (event) => {
      if (event.target.closest('.has-error')) validateField(event.target);
    });
    form.addEventListener('focusout', (event) => {
      if (rules[event.target.name] && event.target.value && event.target.type !== 'checkbox') {
        validateField(event.target);
      }
    });

    // Optional fields are left out when empty (null), the blank line after the greeting is kept
    const buildMessage = (data) => [
      'Hello Khushbu, I would like to enquire about a property.',
      '',
      `*Name:* ${data.name}`,
      `*Phone:* ${data.phone}`,
      `*Looking for:* ${data.interest}`,
      data.budget ? `*Budget:* ${data.budget}` : null,
      data.location ? `*Preferred location:* ${data.location === 'Other' ? (data.location_other || 'Other') : data.location}` : null,
      data.message ? `*Message:* ${data.message}` : null,
    ].filter((line) => line !== null).join('\n');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!steps.isLast()) return;

      const fields = $$('input, select, textarea', form).filter((field) => rules[field.name]);
      const firstInvalid = fields.map((field) => (validateField(field) ? null : field)).find(Boolean);
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const data = Object.fromEntries(
        [...new FormData(form).entries()].map(([key, value]) => [key, String(value).trim()])
      );

      // Option A: send to a form service (Formspree, Web3Forms, Getform…)
      if (CONFIG.formEndpoint) {
        const submit = $('[type="submit"]', form);
        submit.disabled = true;
        try {
          const response = await fetch(CONFIG.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(data),
          });
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          form.reset();
          steps.showStep(0);
          showToast('Thank you! Your enquiry has been sent. I will get back to you shortly.');
        } catch (error) {
          showToast('Sorry, something went wrong. Please call or WhatsApp me instead.', true);
        } finally {
          submit.disabled = false;
        }
        return;
      }

      // Option B (default): open WhatsApp with the enquiry pre-filled
      window.open(whatsappLink(buildMessage(data)), '_blank', 'noopener');
      showToast('WhatsApp is opening. Press send there to reach me.');
    });
  }

  /* ------------------------------------------------------------------------
     Background video (nri.html): loads after the page, plays only while it is on screen.
     Visitors with reduce motion, data saver or a slow connection keep the still picture.
     ------------------------------------------------------------------------ */
  const heroVideo = $('.nri-hero__video');
  const connection = navigator.connection || {};
  const slowLink = connection.saveData || /(^|-)2g|3g/.test(connection.effectiveType || '');
  if (heroVideo && !reduceMotion && !slowLink && 'IntersectionObserver' in window) {
    const startVideo = () => {
      const small = window.matchMedia('(max-width: 767px)').matches;
      heroVideo.src = small ? heroVideo.dataset.srcSmall : heroVideo.dataset.src;
      heroVideo.addEventListener('playing', () => heroVideo.classList.add('is-playing'), { once: true });
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) heroVideo.play().catch(() => {}); // blocked autoplay keeps the still
        else heroVideo.pause();
      }).observe(heroVideo);
    };
    if (document.readyState === 'complete') startVideo();
    else window.addEventListener('load', startVideo, { once: true });
  }

  /* ------------------------------------------------------------------------
     Reel (How I Help): downloads when it comes near, plays silently while on screen.
     The visitor can pause it or turn the sound on. Leaving the screen silences it again.
     ------------------------------------------------------------------------ */
  const reel = $('#reel');
  if (reel) {
    const video = $('.reel__video', reel);
    const playButton = $('[data-reel-play]', reel);
    const soundButton = $('[data-reel-sound]', reel);
    // browsers often report ordinary mobile data as 3g, so only 2g and data saver wait for a tap
    let wantsPlay = !reduceMotion && !connection.saveData && !/2g/.test(connection.effectiveType || '');
    let heard = false;

    const loadReel = () => {
      if (video.getAttribute('src')) return;
      video.src = video.dataset.src;
    };
    const playReel = () => {
      loadReel();
      video.play().catch(() => {}); // blocked autoplay keeps the still and the play button
    };
    const setSound = (on) => {
      video.muted = !on;
      $('span', soundButton).textContent = on ? 'Mute' : 'Play sound';
      $('use', soundButton).setAttribute('href', on ? '#i-volume' : '#i-volume-off');
    };
    const showState = () => {
      playButton.setAttribute('aria-label', video.paused ? 'Play reel' : 'Pause reel');
      $('use', playButton).setAttribute('href', video.paused ? '#i-play' : '#i-pause');
    };
    video.addEventListener('play', showState);
    video.addEventListener('pause', showState);

    playButton.addEventListener('click', () => {
      wantsPlay = video.paused;
      if (wantsPlay) playReel();
      else video.pause();
    });
    soundButton.addEventListener('click', () => {
      const on = video.muted;
      if (on && !heard && video.readyState) video.currentTime = 0; // first listen starts at the beginning
      heard = heard || on;
      setSound(on);
      if (on) { wantsPlay = true; playReel(); }
    });
    $$('[data-video]').forEach((button) => button.addEventListener('click', () => setSound(false)));

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry], observer) => {
        if (!entry.isIntersecting || !wantsPlay) return;
        loadReel();
        observer.disconnect();
      }, { rootMargin: '400px 0px' }).observe(reel);
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          if (wantsPlay) playReel();
        } else {
          video.pause();
          setSound(false);
        }
      }, { threshold: 0.25 }).observe(reel);
    }
  }

  /* ------------------------------------------------------------------------
     Journey (nri.html): the picture follows the step being read
     ------------------------------------------------------------------------ */
  const journey = $('.nri-journey');
  if (journey && 'IntersectionObserver' in window) {
    const steps = $$('.nri-guide > li', journey);
    const pictures = $$('.nri-journey__stage img', journey);
    const count = $('.nri-journey__count', journey);
    const setStep = (index) => {
      steps.forEach((item, i) => item.classList.toggle('is-active', i === index));
      pictures.forEach((picture, i) => picture.classList.toggle('is-active', i === index));
      count.textContent = index + 1;
    };
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => { if (isIntersecting) setStep(steps.indexOf(target)); });
    }, { rootMargin: '-45% 0px -54% 0px' });
    steps.forEach((item) => watcher.observe(item));
    journey.classList.add('is-live');
    setStep(0);
  }

  /* ------------------------------------------------------------------------
     Tabs  (without JavaScript every panel is simply shown)
     ------------------------------------------------------------------------ */
  $$('[data-tabs]').forEach((box) => {
    const tabs = $$('[role="tab"]', box);
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
    const select = (index, focus) => {
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      if (focus) tabs[index].focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', (event) => {
        const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (move) select((i + move + tabs.length) % tabs.length, true);
      });
    });
    const linked = panels.findIndex((panel) => `#${panel.id}` === window.location.hash);
    select(Math.max(linked, 0));
    box.classList.add('is-live');
  });

  /* ------------------------------------------------------------------------
     NRI enquiry in four steps (nri.html). Nothing is stored: the answers open as a WhatsApp message
     ------------------------------------------------------------------------ */
  const nriForm = $('#nri-form');
  if (nriForm) {
    const steps = stepForm(nriForm);
    const { picked } = steps;

    // The "What are you buying for?" list answers the first question
    $$('[data-purpose]').forEach((link) => link.addEventListener('click', () => {
      steps.choose('purpose', link.dataset.purpose);
      steps.showStep(1, false);
    }));

    const checks = {
      name: (field) => field.value.trim().length >= 2 || 'Please enter your full name.',
      phone: (field) => {
        const digits = field.value.replace(/\D/g, '');
        return (/^[+\d\s()-]+$/.test(field.value.trim()) && digits.length >= 8 && digits.length <= 15)
          || 'Please enter your number with the country code.';
      },
      email: (field) => !field.value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(field.value.trim())
        || 'Please enter a valid email address.',
      consent: (field) => field.checked || 'Please agree so I can get back to you.',
    };
    const checkField = (name) => {
      const field = nriForm.elements[name];
      const result = checks[name](field);
      field.setAttribute('aria-invalid', String(result !== true));
      $(`#${field.id}-err`, nriForm).textContent = result === true ? '' : result;
      return result === true;
    };
    nriForm.addEventListener('input', (event) => {
      if (event.target.getAttribute('aria-invalid') === 'true') checkField(event.target.name);
    });

    nriForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!steps.isLast()) return;
      const failed = Object.keys(checks).filter((name) => !checkField(name));
      if (failed.length) { nriForm.elements[failed[0]].focus(); return; }
      const value = (name) => nriForm.elements[name].value.trim();
      const lines = [
        ['Name', value('name')],
        ['Phone', value('phone')],
        ['Email', value('email')],
        ['Living in', value('country')],
        ['Buying', picked('purpose').join('')],
        ['Property type', picked('type').join(', ')],
        ['Areas', picked('area').join(', ')],
        ['Budget', picked('budget').join('')],
        ['When', picked('timeline').join('')],
        ['Best time to call (my local time)', value('calltime')],
      ].filter(([, answer]) => answer).map(([label, answer]) => `*${label}:* ${answer}`);
      window.open(whatsappLink(`Hello Khushbu, I live abroad and I would like to buy property in Ahmedabad.\n\n${lines.join('\n')}`), '_blank', 'noopener');
      showToast('WhatsApp is opening. Press send there to reach me.');
    });
  }

  /* ------------------------------------------------------------------------
     Video reviews: open the clip in a modal player
     ------------------------------------------------------------------------ */
  const videoModal = $('#video-modal');
  if (videoModal && typeof videoModal.showModal === 'function') {
    const player = $('.video-modal__player', videoModal);
    $$('[data-video]').forEach((button) => {
      button.addEventListener('click', () => {
        player.poster = button.dataset.poster || '';
        player.src = button.dataset.video;
        videoModal.showModal();
        player.play().catch(() => {});
      });
    });
    $('[data-video-close]', videoModal).addEventListener('click', () => videoModal.close());
    videoModal.addEventListener('click', (event) => {
      if (event.target === videoModal) videoModal.close();
    });
    videoModal.addEventListener('close', () => {
      player.pause();
      player.removeAttribute('src');
      player.load();
    });
  }
})();
