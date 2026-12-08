(() => {
  const grid = document.getElementById('work-grid');
  const gallery = document.getElementById('collection-gallery');
  const player = document.getElementById('gallery-player');
  const collectionTitle = document.getElementById('collection-title');
  const reelTitle = document.getElementById('reel-title');
  const reelStory = document.getElementById('reel-story');
  const reelNavigation = gallery.querySelector('.reel-navigation');
  const cards = Array.from(grid.querySelectorAll('[data-collection]'));
  const collections = new Map(cards.map(card => [
    card.dataset.collection,
    { card, list: document.getElementById(card.dataset.collection) },
  ]));
  const stories = {
    'blacklion-tire-reveal': {
      fa: 'معرفی محصول تایردونی با یک رونمایی صحنه‌پردازی‌شده، نماهای نزدیک از لاستیک و اجرای مقابل دوربین.',
      en: 'A Tiredooni product introduction with a staged reveal, close-ups of the tire and an on-camera presentation.',
    },
    'michelin-story': {
      fa: 'روایت تاریخچهٔ میشلن با تدوین گفتار، تصویرسازی و موشن‌گرافیک با حال‌وهوای روزنامه‌های قدیمی.',
      en: 'Michelin’s story told through on-camera narration, editing and animated graphics inspired by vintage newspapers.',
    },
    'posterior-stop': {
      fa: 'ویدیوی آموزشی دندان‌پزشکی که توضیح مقابل دوربین رو با نماهای متحرک از فک و دندان ترکیب می‌کنه.',
      en: 'A dental explainer that pairs an on-camera presentation with animated views of the jaw and teeth.',
    },
    'decorara-office-desk': {
      fa: 'معرفی میز دکورآرا در استودیو با نماهای نزدیک از متریال و جزئیات ساخت.',
      en: 'A studio product video for Decorara, with close-ups of the desk’s materials and construction.',
    },
  };
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let activeCollection;
  let activeReel;
  let preview;
  const playbackStatus = document.createElement('p');
  playbackStatus.setAttribute('role', 'status');
  playbackStatus.setAttribute('aria-live', 'polite');
  reelStory.after(playbackStatus);
  player.addEventListener('loadstart', () => {
    playbackStatus.textContent = document.documentElement.lang === 'en' ? 'Loading video…' : 'در حال بارگذاری ویدیو…';
  });
  player.addEventListener('playing', () => { playbackStatus.textContent = ''; });
  player.addEventListener('error', () => {
    playbackStatus.textContent = document.documentElement.lang === 'en'
      ? 'The video could not load. Check your connection and select the video again.'
      : 'ویدیو بارگذاری نشد. اتصال اینترنت را بررسی کن و دوباره روی ویدیو بزن.';
  });

  function updateReelNavigation() {
    const list = activeCollection?.list;
    reelNavigation.hidden = !list || list.scrollWidth <= list.clientWidth + 1;
  }

  function updateCopy() {
    const english = document.documentElement.lang === 'en';
    reelNavigation.children[0].setAttribute('aria-label', english ? 'Scroll to earlier videos' : 'عقب در نوار ویدیوها');
    reelNavigation.children[1].setAttribute('aria-label', english ? 'Scroll to later videos' : 'جلو در نوار ویدیوها');
    for (const { card, list } of collections.values()) {
      list.setAttribute('aria-label', card.querySelector('h2').textContent);
    }
    if (!activeReel) return;
    collectionTitle.textContent = activeCollection.card.querySelector('h2').textContent;
    reelTitle.textContent = activeReel.querySelector('span').textContent;
    const description = stories[activeReel.dataset.reel]?.[document.documentElement.lang];
    reelStory.textContent = description ?? '';
    reelStory.hidden = !description;
    updateReelNavigation();
  }

  function stopPreview() {
    if (!preview) return;
    preview.pause();
    preview.parentElement.classList.remove('is-playing');
    preview = undefined;
  }

  function startPreview(card) {
    if (reducedMotion.matches || !gallery.hidden) return;
    const video = card.querySelector('video');
    if (preview === video) return;
    stopPreview();
    preview = video;
    if (!video.src) video.src = video.dataset.preview;
    video.play().catch(() => {
      if (preview === video) stopPreview();
    });
  }

  for (const card of cards) {
    const video = card.querySelector('video');
    if (!video) continue;
    video.addEventListener('playing', () => {
      if (preview === video) video.parentElement.classList.add('is-playing');
    });
    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') startPreview(card);
    });
    card.addEventListener('pointerleave', () => {
      if (preview === video) stopPreview();
    });
    card.addEventListener('focus', () => {
      if (card.matches(':focus-visible')) startPreview(card);
    });
    card.addEventListener('blur', () => {
      if (preview === video) stopPreview();
    });
  }

  function selectReel(link, play = false) {
    if (activeReel !== link || player.error) {
      activeReel?.removeAttribute('aria-current');
      activeReel = link;
      link.setAttribute('aria-current', 'true');
      player.pause();
      player.poster = link.querySelector('img').src;
      player.src = link.href;
      player.load();
      updateCopy();
    }
    if (play) player.play().catch(() => {
      playbackStatus.textContent = document.documentElement.lang === 'en'
        ? 'Tap the play button to start the video.'
        : 'برای شروع ویدیو، دکمهٔ پخش را بزن.';
    });
  }

  function showCollection(collection, moveFocus) {
    if (activeCollection !== collection) {
      stopPreview();
      activeReel?.removeAttribute('aria-current');
      activeReel = undefined;
      if (activeCollection) {
        activeCollection.list.hidden = true;
        activeCollection.card.removeAttribute('aria-current');
      }
      activeCollection = collection;
      gallery.hidden = !collection;
      if (collection) {
        collection.card.setAttribute('aria-current', 'true');
        collection.list.hidden = false;
        selectReel(collection.list.querySelector('.reel-card'));
      } else {
        player.pause();
        player.removeAttribute('src');
        player.load();
      }
    }
    if (!moveFocus) return;
    if (collection) collectionTitle.focus({preventScroll: true});
    (collection ? gallery : grid).scrollIntoView({
      block: 'start',
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  }

  function collectionFromLocation() {
    return collections.get(location.hash.slice(1));
  }

  grid.addEventListener('click', event => {
    const card = event.target.closest('[data-collection]');
    if (!card || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== card.hash) history.pushState(null, '', card.hash);
    showCollection(collections.get(card.dataset.collection), true);
    if (activeReel) selectReel(activeReel, true);
  });

  gallery.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const step = event.target.closest('[data-reel-step]');
    if (step && activeCollection) {
      const list = activeCollection.list;
      const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
      list.scrollBy({
        left: direction * Number(step.dataset.reelStep) * list.clientWidth * .7,
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
      });
      return;
    }
    const link = event.target.closest('.reel-card');
    if (link) {
      event.preventDefault();
      selectReel(link, true);
      player.scrollIntoView({block: 'nearest', behavior: reducedMotion.matches ? 'instant' : 'smooth'});
    }
    if (event.target.closest('.gallery-back')) {
      event.preventDefault();
      const previousCard = activeCollection?.card;
      history.pushState(null, '', '#work-grid');
      showCollection(undefined, true);
      previousCard?.focus({preventScroll: true});
    }
  });

  addEventListener('hashchange', () => showCollection(collectionFromLocation(), false));
  addEventListener('popstate', () => showCollection(collectionFromLocation(), false));
  addEventListener('languagechange', updateCopy);
  addEventListener('resize', updateReelNavigation);
  reducedMotion.addEventListener('change', stopPreview);
  showCollection(collectionFromLocation(), Boolean(collectionFromLocation()));
  updateCopy();
})();

