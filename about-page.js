(() => {
  const faq = document.getElementById('contact-faq');
  const wa = document.getElementById('gallery-wa');
  document.querySelectorAll('[data-info="faq"]').forEach(b => b.addEventListener('click', () => faq.showModal()));
  document.querySelectorAll('#nav-wa, footer .wa-link').forEach(a => a.addEventListener('click', e => {
    if (!window.TKContact?.number) { e.preventDefault(); wa.showModal(); }
  }));
})();
