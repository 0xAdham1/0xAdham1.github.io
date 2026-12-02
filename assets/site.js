(() => {
  const header = document.querySelector('.header-inner');
  const nav = header?.querySelector('.nav-links');
  if (!nav) return;
  const brand = header.querySelector('.brand');
  if (brand) brand.textContent = '0xAdham';
  const items = [['/about/','About'],['/research/','Research'],['/d0x-me/','d0x me']];
  const links = items.map(([url,label]) => {
    const a = document.createElement('a');
    a.href = url; a.textContent = label;
    if (location.pathname === url) a.setAttribute('aria-current','page');
    return a;
  });
  nav.replaceChildren(...links);
  nav.removeAttribute('id');
  header.querySelector('.menu-toggle')?.remove();
})();