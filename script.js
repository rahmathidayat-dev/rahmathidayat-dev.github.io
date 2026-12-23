{
  // Teks Indonesia ada di HTML, teks Inggris di atribut data-en*.
  const kinds = [
    ['data-en', el => el.innerHTML, (el, v) => { el.innerHTML = v; }],
    ['data-en-label', el => el.getAttribute('aria-label'), (el, v) => el.setAttribute('aria-label', v)],
    ['data-en-alt', el => el.alt, (el, v) => { el.alt = v; }],
  ];
  const items = kinds.flatMap(([attr, get, set]) =>
    [...document.querySelectorAll(`[${attr}]`)].map(el => ({ el, set, id: get(el), en: el.getAttribute(attr) })));
  const button = document.getElementById('lang');

  const setLang = lang => {
    items.forEach(item => item.set(item.el, item[lang]));
    document.documentElement.lang = lang;
    const en = lang === 'en';
    button.textContent = en ? 'Indonesia' : 'English';
    button.lang = en ? 'id' : 'en';
    button.setAttribute('aria-label', en ? 'Ganti ke bahasa Indonesia' : 'Switch to English');
  };
  const save = lang => { try { localStorage.setItem('lang', lang); } catch { /* penyimpanan diblokir */ } };
  const saved = () => { try { return localStorage.getItem('lang'); } catch { return null; } };

  button.addEventListener('click', () => {
    const next = document.documentElement.lang === 'en' ? 'id' : 'en';
    setLang(next);
    save(next);
  });
  const asked = new URLSearchParams(location.search).get('lang') || saved();
  if (asked === 'en') setLang('en');

  // Menu ponsel.
  const menu = document.getElementById('menu');
  const toggle = document.getElementById('toggle');
  const openMenu = open => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  };
  toggle.addEventListener('click', () => openMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', event => { if (event.target.closest('a')) openMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) { openMenu(false); toggle.focus(); }
  });

  // Tandai bagian yang sedang dibaca dan tampilkan tombol ke atas.
  const links = [...menu.querySelectorAll('a')];
  const parts = links.map(link => document.querySelector(link.hash));
  const topLink = document.getElementById('top');
  const update = () => {
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const now = end ? parts.length - 1 : parts.findLastIndex(part => part.getBoundingClientRect().top <= 140);
    links.forEach((link, i) => i === Math.max(now, 0) ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current'));
    topLink.classList.toggle('show', scrollY > 600);
  };
  addEventListener('scroll', update, { passive: true });
  update();

  // Perbesar foto; klik di luar foto juga menutupnya.
  const photo = document.getElementById('photo');
  document.getElementById('zoom').addEventListener('click', () => photo.showModal());
  photo.addEventListener('click', (e) => { if (e.target === photo) photo.close(); });
}
