/* Shared site navigation and contact settings. The school number is set here and in motion.js. */
(() => {
  const officialWhatsApp = '94770447449'; // International digits only, e.g. country code followed by local number.
  window.TKContact = {
    number: officialWhatsApp,
    url(message = 'Hello! I would like to know more about TK Teacher’s English classes.') {
      return 'https://wa.me/' + officialWhatsApp + '?text=' + encodeURIComponent(message);
    }
  };
  const route = document.body.dataset.navPage || 'home';
  const isHome = route === 'home';
  // Next may normalize the project homepage to a path without a trailing slash.
  // Resolve cross-page links against the repository/site root, not that URL.
  const path = location.pathname;
  const rootPath = path.endsWith('/') ? path : /\.html$/i.test(path) ? path.slice(0,path.lastIndexOf('/')+1) : path+'/';
  const root = new URL(rootPath,location.origin);
  const routes = {Home: 'top', About: 'about', Classes: 'explore-classes', 'Results & Gallery': 'results', 'Contact Us': 'contact'};
  const pageRoute = {home:'Home', about:'About', classes:'Classes', courses:'Classes', results:'Results & Gallery', contact:'Contact Us'};
  const links = () => Array.from(document.querySelectorAll('.skybar #destinations a, footer nav a'));
  const navName = a => a.textContent.trim();
  function syncLinks() {
    for (const a of links()) {
      const id = routes[navName(a)];
      if (!id) continue;
      const href = id === 'about' ? new URL('about.html',root).href : id === 'contact' ? new URL('contact.html',root).href : id === 'explore-classes' ? new URL('classes.html',root).href : id === 'results' ? new URL('gallery.html',root).href : isHome ? '#'+id : new URL('#'+id,root).href;
      if (a.getAttribute('href') !== href) a.setAttribute('href', href);
    }
    document.querySelectorAll('a[href="contact.html#enquiry-form"]').forEach(a=>a.href=new URL('contact.html#enquiry-form',root).href);
    document.querySelectorAll('.choices a[href="#classes"],a.contact-classes').forEach(a=>a.href=new URL('classes.html',root).href);
    const home = document.querySelector('.skybar .brand');
    if (home && !isHome) home.setAttribute('href',new URL('#top',root).href);
    const waLinks = document.querySelectorAll('#nav-wa, footer .wa-link, .contact-whatsapp, #tiny-wa');
    if (officialWhatsApp) waLinks.forEach(a => {
      // Keep a link's own starter message, such as the Sinhala ones set in motion.js.
      a.href = window.TKContact.url(new URL(a.href).searchParams.get('text') || undefined);
    });
  }
  function active(name) {
    document.querySelectorAll('.skybar #destinations a').forEach(a => {
      if (navName(a) === name) a.setAttribute('aria-current', isHome ? 'location' : 'page');
      else a.removeAttribute('aria-current');
    });
  }
  function hashName(hash) {
    const id = hash.replace(/^#/, '');
    if (['classes','explore-classes','updates'].includes(id)) return 'Classes';
    if (id === 'about') return 'About';
    if (id === 'results') return 'Results & Gallery';
    if (id === 'contact') return 'Contact Us';
    return 'Home';
  }
  function scrollName() {
    if (!isHome) return pageRoute[route] || 'Home';
    // The classroom is layered underneath the pinned hero and is inert until revealed.
    if (scrollY < 3 || document.getElementById('about')?.inert) return 'Home';
    const threshold = innerHeight * .37;
    // The classroom is revealed after the pinned hero. Keep Home selected until the classroom arrives.
    const candidates = [['about','About'],['explore-classes','Classes'],['classes','Classes'],['updates','Classes'],['results','Results & Gallery'],['contact','Contact Us']];
    let name = 'Home';
    for (const [id, label] of candidates) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= threshold) name = label;
    }
    return name;
  }
  function refresh() { syncLinks(); active(isHome ? scrollName() : pageRoute[route] || 'Home'); }
  let pending = false;
  addEventListener('scroll', () => {if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;active(scrollName())})}}, {passive:true});
  addEventListener('hashchange', () => active(isHome ? hashName(location.hash) : pageRoute[route]));
  addEventListener('popstate', () => active(isHome ? hashName(location.hash) : pageRoute[route]));
  document.addEventListener('click', e => {
    const a = e.target.closest('.skybar #destinations a, footer nav a, .choices a, a.contact-classes');
    if (a?.matches('.choices a[href="#classes"],a.contact-classes')) syncLinks();
    if (a && routes[navName(a)]) {
      syncLinks();
      active(navName(a));
    }
  }, true);
  // The existing home navbar is hydrated by React. Reapply routes and active state
  // after hydration, without replacing it or interfering with its animations/menu.
  if(!isHome) {syncLinks();active(pageRoute[route] || 'Home');}
  else {active(hashName(location.hash));}
  addEventListener('load', refresh, {once:true});
  if(!isHome) requestAnimationFrame(refresh);
  setTimeout(refresh, 900);
  if (!isHome) {
    const nav = document.querySelector('.skybar'), menu = nav?.querySelector('.hamburger'), destinations = nav?.querySelector('#destinations');
    function open(value) { menu.setAttribute('aria-expanded',String(value)); menu.textContent=value?'Close ×':'Menu ☰'; destinations.classList.toggle('expanded',value); }
    menu?.addEventListener('click',()=>open(menu.getAttribute('aria-expanded')!=='true'));
    nav?.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
    destinations?.addEventListener('click',()=>open(false));
  }
})();
