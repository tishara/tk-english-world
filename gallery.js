/* The gallery is media-driven, so new results and videos can be added as markup. */
(() => {
  const tabs = Array.from(document.querySelectorAll('.gallery-tabs [role=tab]'));
  const videos = Array.from(document.querySelectorAll('.gallery-video video'));
  const pauseVideos = except => videos.forEach(video => { if (video !== except && !video.paused) video.pause(); });
  const validTab = key => tabs.some(t => t.dataset.tab === key) ? key : 'results';
  const tabFromHash = () => validTab(location.hash.slice(1));
  function showTab(key, updateHistory = false, focus = false) {
    key = validTab(key);
    pauseVideos();
    for (const tab of tabs) {
      const active = tab.dataset.tab === key;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
      if (active && focus) tab.focus();
    }
    if (updateHistory && location.hash !== '#' + key) history.pushState(null, '', '#' + key);
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => showTab(tab.dataset.tab, true));
    tab.addEventListener('keydown', e => {
      let target;
      if (e.key === 'ArrowRight') target = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') target = (i + tabs.length - 1) % tabs.length;
      else if (e.key === 'Home') target = 0;
      else if (e.key === 'End') target = tabs.length - 1;
      else return;
      e.preventDefault(); showTab(tabs[target].dataset.tab, true, true);
    });
  });
  addEventListener('popstate', () => showTab(tabFromHash()));
  addEventListener('hashchange', () => showTab(tabFromHash()));
  showTab(tabFromHash());
  videos.forEach(video => {
    const card = video.closest('.gallery-video');
    const button = card.querySelector('.gallery-play');
    button.addEventListener('click', () => {
      pauseVideos(video);
      video.play().catch(() => { card.classList.remove('is-started'); });
    });
    video.addEventListener('play', () => {
      pauseVideos(video);
      card.classList.add('is-started');
    });
    video.addEventListener('ended', () => {
      card.classList.remove('is-started');
      video.currentTime = 0;
      video.load();
    });
    video.addEventListener('error', () => card.classList.remove('is-started'));
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseVideos(); });
  const cards = Array.from(document.querySelectorAll('.gallery-result'));
  const lightbox = document.getElementById('gallery-lightbox');
  const full = lightbox.querySelector('img');
  const count = lightbox.querySelector('.gallery-count');
  let current = 0, openedFrom = null;
  function display(i) {
    current = (i + cards.length) % cards.length;
    const image = cards[current].querySelector('img');
    full.src = image.currentSrc || image.src;
    full.alt = image.alt;
    count.textContent = (current + 1) + ' / ' + cards.length;
  }
  cards.forEach((card,i) => card.addEventListener('click', () => {
    openedFrom = card; display(i); lightbox.showModal(); lightbox.querySelector('.gallery-close').focus();
  }));
  lightbox.querySelector('.gallery-prev').addEventListener('click', () => display(current - 1));
  lightbox.querySelector('.gallery-next').addEventListener('click', () => display(current + 1));
  lightbox.querySelector('.gallery-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', e => { if (e.target === lightbox) {const rect=lightbox.getBoundingClientRect(); if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)lightbox.close();} });
  lightbox.addEventListener('keydown', e => {
    if(e.key==='ArrowLeft'){ e.preventDefault(); display(current-1); }
    if(e.key==='ArrowRight'){ e.preventDefault(); display(current+1); }
  });
  lightbox.addEventListener('close', () => openedFrom?.focus());
  document.querySelector('[data-info=faq]')?.addEventListener('click',()=>document.getElementById('contact-faq').showModal());
  document.querySelectorAll('#nav-wa,footer .wa-link').forEach(a=>a.addEventListener('click',e=>{if(!window.TKContact?.number){e.preventDefault();document.getElementById('gallery-wa').showModal();}}));
})();
