// Manual de marca DISA: fichas de color, tipografía, escalado de piezas, carruseles e índice activo.
(() => {
  // Fichas de color (tocar para copiar el HEX)
  const C = [
    {n:"Celeste DISA", h:"#0064A4", rgb:"0 · 100 · 164", cmyk:"100 · 39 · 0 · 36", u:"Azul del logo. Paneles, franjas, botones.", bg:"#0064a4", fg:"#fff", c:"big"},
    {n:"Azul profundo", h:"#0A2547", rgb:"10 · 37 · 71", cmyk:"86 · 48 · 0 · 72", u:"Fondos oscuros y pies.", bg:"#0a2547", fg:"#fff"},
    {n:"Verde colibrí", h:"#4BA84E", rgb:"75 · 168 · 78", cmyk:"55 · 0 · 54 · 34", u:"Acento. Texto encima en azul profundo.", bg:"#4ba84e", fg:"#0a2547"},
    {n:"Amarillo ruta", h:"#F9CF00", rgb:"249 · 207 · 0", cmyk:"0 · 17 · 100 · 2", u:"Solo guiños: cifras, palabras, astillas.", bg:"#f9cf00", fg:"#0a2547"},
    {n:"Azul web", h:"#194988", rgb:"25 · 73 · 136", cmyk:"82 · 46 · 0 · 47", u:"Bandas secundarias.", bg:"#194988", fg:"#fff"},
    {n:"Tinta", h:"#0E1B2E", rgb:"14 · 27 · 46", cmyk:"70 · 41 · 0 · 82", u:"Texto principal.", bg:"#0e1b2e", fg:"#fff"},
    {n:"Gris suave", h:"#F3F6FA", rgb:"243 · 246 · 250", cmyk:"3 · 2 · 0 · 2", u:"Fondos de sección.", bg:"#f3f6fa", fg:"#0e1b2e", soft:true}
  ];
  const sw = document.getElementById('sw');
  if (sw) {
    sw.innerHTML = C.map(c => `<button class="${c.c||''}" style="background:${c.bg};color:${c.fg};${c.soft?'box-shadow:inset 0 0 0 1px #dce3ec;grid-column:span 2':''}" data-h="${c.h}">
      <span class="cp">Copiar</span>
      <span><span class="n">${c.n}</span><br><span class="h">HEX ${c.h}<br>RGB ${c.rgb}<br>CMYK ${c.cmyk}</span></span>
      <span class="h">${c.u}</span></button>`).join('');
    sw.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const cp = b.querySelector('.cp');
      navigator.clipboard?.writeText(b.dataset.h).then(() => {
        cp.textContent = 'Copiado'; b.classList.add('ok');
        setTimeout(() => { cp.textContent = 'Copiar'; b.classList.remove('ok'); }, 1400);
      }).catch(() => { cp.textContent = b.dataset.h; });
    });
  }

  // Tipografía
  const ladder = document.getElementById('ladder');
  if (ladder) ladder.innerHTML = [200,250,400,500,650,750,800].map(w => `<div style="font-weight:${w}">Combustible <small>${w}</small></div>`).join('');
  const S = [["Display","El combustible que nos une","88 / 0.95 · 250 + 800","clamp(34px,5vw,64px)",250,"-.04em"],["Título 1","3 motivos para elegirnos","56 / 1.02 · 750","clamp(28px,3.6vw,44px)",750,"-.03em"],["Título 2","Combustibles y lubricantes","36 / 1.1 · 700","clamp(24px,2.6vw,32px)",700,"-.02em"],["Título 3","Tienda, café y servicios","24 / 1.2 · 650","22px",650,"-.01em"],["Bajada","5 estaciones DISA en tu camino.","20 / 1.45 · 400","19px",400,"0"],["Cuerpo","Combustible, lubricantes Mobil, tienda y servicios.","16 / 1.55 · 400","16px",400,"0"],["Sobretítulo","ESTACIONES DE SERVICIO","12 · 750 · +0.16em","12px",750,".16em"]];
  const scale = document.getElementById('scale');
  if (scale) scale.innerHTML = S.map((s,i) => `<div class="r"><span>${s[0]}</span><span class="x" style="font-size:${s[3]};font-weight:${s[4]};letter-spacing:${s[5]};line-height:1.1">${i==0?'El <b style="font-weight:800">combustible</b> que nos une':s[1]}</span><span>${s[2]}</span></div>`).join('');
  const wt = document.getElementById('wt'), wo = document.getElementById('wo'), b1 = document.getElementById('b1'), b2 = document.getElementById('b2');
  if (wt) {
    const setW = v => { b1.style.fontWeight = v; wo.value = v; b2.style.fontWeight = Math.max(200, Math.min(800, 1050 - v)); };
    wt.addEventListener('input', () => setW(+wt.value));
    document.querySelectorAll('.chips button').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.chips button').forEach(x => x.setAttribute('aria-pressed', x === b));
      const [t1, t2] = b.dataset.t.split('|'); b1.textContent = t1; b2.textContent = t2;
    }));
    setW(250);
  }

  // Escalado: cada contenedor con data-w muestra su pieza (.pg) a escala
  const boxes = document.querySelectorAll('[data-w]');
  const fit = () => boxes.forEach(f => f.style.setProperty('--s', f.clientWidth / (+f.dataset.w)));
  const ro = new ResizeObserver(fit); boxes.forEach(f => ro.observe(f)); fit();

  // Carruseles
  document.querySelectorAll('[data-rail]').forEach(nav => {
    const rail = document.getElementById(nav.dataset.rail);
    const step = d => rail.scrollBy({left: d * (rail.querySelector('figure').clientWidth + 20), behavior: 'smooth'});
    nav.querySelector('.pv').addEventListener('click', () => step(-1));
    nav.querySelector('.nx').addEventListener('click', () => step(1));
    rail.tabIndex = 0;
    rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
  });

  // Índice: marca la sección visible
  const links = [...document.querySelectorAll('nav.idx a')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), {rootMargin: '-45% 0px -50% 0px'});
  links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });
})();
