const galleryEnglish = document.documentElement.lang === 'en';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const slideDuration = 5200;

function setupStackGallery(gallery) {
  const slides = [...gallery.querySelectorAll('.gallery-stage > figure')];
  if (slides.length < 2) return;

  const advance = gallery.querySelector('.gallery-advance');
  const footer = gallery.querySelector('.gallery-footer');
  const previous = gallery.querySelector('[data-gallery-action="previous"]');
  const next = gallery.querySelector('[data-gallery-action="next"]');
  const toggle = gallery.querySelector('[data-gallery-action="toggle"]');
  const caption = gallery.querySelector('.gallery-caption');
  const indexText = gallery.querySelector('.gallery-index');
  const status = gallery.querySelector('.gallery-status');

  let index = 0;
  let playing = !prefersReducedMotion.matches;
  let inView = !('IntersectionObserver' in window);
  let hovered = false;
  let focused = false;
  let timer;

  function scheduleSlide() {
    clearTimeout(timer);
    if (playing && inView && !hovered && !focused && !document.hidden) {
      timer = setTimeout(() => move(1), slideDuration);
    }
  }

  function updatePlayback() {
    toggle.textContent = galleryEnglish
      ? (playing ? 'Pause' : 'Play')
      : (playing ? '暂停' : '播放');
    scheduleSlide();
  }

  function show(announce = false) {
    slides.forEach((slide, i) => {
      const offset = (i - index + slides.length) % slides.length;
      slide.dataset.position = ['front', 'middle', 'back'][offset] || 'hidden';
      if (offset === 0) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
    });
    caption.textContent = slides[index].querySelector('figcaption').textContent;
    indexText.textContent = `${index + 1} / ${slides.length}`;
    if (announce) {
      status.textContent = galleryEnglish
        ? `Photo ${index + 1} of ${slides.length}. ${caption.textContent}`
        : `第 ${index + 1} 张，共 ${slides.length} 张。${caption.textContent}`;
    }
  }

  function move(step, announce = false) {
    index = (index + step + slides.length) % slides.length;
    show(announce);
    scheduleSlide();
  }

  advance.addEventListener('click', () => move(1, true));
  previous.addEventListener('click', () => move(-1, true));
  next.addEventListener('click', () => move(1, true));
  toggle.addEventListener('click', () => {
    playing = !playing;
    if (playing) focused = false;
    updatePlayback();
  });

  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1, true);
    }
  });

  gallery.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    scheduleSlide();
  });
  gallery.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = false;
    scheduleSlide();
  });
  gallery.addEventListener('focusin', () => {
    focused = true;
    scheduleSlide();
  });
  gallery.addEventListener('focusout', event => {
    if (gallery.contains(event.relatedTarget)) return;
    focused = false;
    scheduleSlide();
  });
  document.addEventListener('visibilitychange', scheduleSlide);
  prefersReducedMotion.addEventListener('change', event => {
    if (event.matches) {
      playing = false;
      updatePlayback();
    }
  });

  show();
  gallery.classList.add('is-ready');
  advance.hidden = false;
  footer.hidden = false;
  updatePlayback();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.25;
      scheduleSlide();
    }, { threshold: 0.25 });
    observer.observe(gallery);
  }
}

document.querySelectorAll('.stack-gallery').forEach(setupStackGallery);
