/* ==========================================================================
   CB STUDIO — propuestas.js
   Lógica de las páginas de propuesta por rubro (selector de módulos, mini demos
   y envío por WhatsApp). Los datos del rubro vienen de /assets/data/rubros/*.js
   (window.CB_RUBRO) y el número de WhatsApp de <script id="cb-config">.
   ========================================================================== */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const { UI, GRUPOS, NIVELES, DEMOS } = window.CB_RUBRO;
  const sel = new Set();

  let wa = '';
  try { wa = JSON.parse($('#cb-config').textContent).wa; } catch (_) { /* sin config */ }
  const waUrl = (text) => `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;

  /* Nombre de la empresa desde el link: ?empresa=Nombre */
  const emp = (new URLSearchParams(location.search).get('empresa') || '').trim().slice(0, 40);
  if (emp) {
    $('#empresa').textContent = emp;
    $('#cname').textContent = emp;
    $('#inp-empresa').value = emp;
  }

  /* La grúa baja el contenedor cuando la figura entra en pantalla
     (en celular queda debajo del texto y la animación pasaba sin que se viera) */
  const fig = document.querySelector('.ph-art');
  if (fig && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    fig.classList.add('espera');
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { fig.classList.add('vista'); io.disconnect(); }
    }, { threshold: 0.5 });
    io.observe(fig);
  }

  /* Cada rubro con ilustración propia ubica sus ventanas en otro lugar; el nombre se achica si es largo */
  const KIND = !fig ? '' : fig.classList.contains('ph-art--salud') ? 'salud' : fig.classList.contains('ph-art--gastro') ? 'gastro' : fig.classList.contains('ph-art--inmo') ? 'inmo' : '';
  const VENT = {
    salud: [[176, 114, 70, 52], [274, 114, 70, 52], [46, 196, 46, 56], [428, 196, 46, 56], [100, 196, 46, 56], [374, 196, 46, 56]],
    inmo: [[44, 118, 28, 34], [92, 118, 28, 34], [232, 222, 42, 42], [356, 222, 42, 42], [297, 146, 36, 30]],
    gastro: [[172, 176, 48, 64], [300, 176, 48, 64], [114, 176, 48, 64], [358, 176, 48, 64], [56, 176, 48, 64], [416, 176, 48, 64]]
  }[KIND];
  if (KIND && emp) $('#cname').setAttribute('font-size', Math.max(11, Math.min(KIND === 'gastro' ? 20 : 17, Math.floor((KIND === 'gastro' ? 520 : KIND === 'inmo' ? 70 : 300) / emp.length))));
  /* Inmobiliarias: el nombre del cartel se mide y se acomoda para que siempre entre
     (un renglón; si no entra, dos; si aún no, se achica; una palabra enorme se comprime) */
  if (KIND === 'inmo') {
    const t = $('#cname'), NS = 'http://www.w3.org/2000/svg', X = 474, CY = 221, MAXW = 78;
    const nombre = (emp || t.textContent).replace(/\s+/g, ' ').trim();
    const pon = (ls, z, squeeze) => {
      t.textContent = '';
      t.setAttribute('font-size', z);
      ls.forEach((s, k) => {
        const sp = document.createElementNS(NS, 'tspan');
        sp.setAttribute('x', X);
        sp.setAttribute('y', (CY + z * .35 + (k - (ls.length - 1) / 2) * 1.05 * z).toFixed(1));
        sp.textContent = s;
        if (squeeze) { sp.setAttribute('textLength', MAXW); sp.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
        t.appendChild(sp);
      });
      return Math.max(...[...t.children].map((n) => n.getComputedTextLength()));
    };
    const partir = () => {
      let best = null, bm = 1e9;
      [...nombre].forEach((c, k) => { if (c === ' ') { const m = Math.max(k, nombre.length - k - 1); if (m < bm) { bm = m; best = [nombre.slice(0, k), nombre.slice(k + 1)]; } } });
      return best;
    };
    const tres = (z) => {
      const pal = nombre.split(' '), ls = [''];
      for (const w of pal) {
        const c = ls[ls.length - 1] ? ls[ls.length - 1] + ' ' + w : w;
        if (pon([c], z) <= MAXW) ls[ls.length - 1] = c; else if (ls[ls.length - 1]) ls.push(w); else return null;
      }
      return ls.length <= 3 && ls.length * 1.05 * z <= 32 && pon(ls, z) <= MAXW ? ls : null;
    };
    const ajustar = () => {
      for (let z = 15; z >= 11; z -= .5) if (pon([nombre], z) <= MAXW) return;
      const dos = partir();
      if (dos) for (let z = 15; z >= 8; z -= .5) if (pon(dos, z) <= MAXW) return;
      for (let z = 11; z >= 8; z -= .5) if (tres(z)) return;
      pon([nombre], 8, true);
    };
    ajustar();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustar);
  }

  /* Una ventana del contenedor por cada grupo de módulos */
  const NS = 'http://www.w3.org/2000/svg';
  GRUPOS.forEach((_, i) => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'win');
    g.id = `w${i}`;
    if (VENT && VENT[i]) {
      const [x, y, w, h] = VENT[i];
      g.innerHTML = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/><path d="M${x + w / 2} ${y}V${y + h}${KIND === 'salud' ? `M${x} ${y + h / 2}H${x + w}` : ''}"/>`;
    } else {
      g.innerHTML = `<rect x="${44 + i * 62}" y="118" width="52" height="84" rx="2"/><path class="gl" d="M${50 + i * 62} 196L${74 + i * 62} 124H${84 + i * 62}L${60 + i * 62} 196Z"/><path d="M${70 + i * 62} 118V202M${44 + i * 62} 160H${96 + i * 62}"/>`;
    }
    $('#wins').appendChild(g);
  });


  /* Presets (si el rubro los define) */
  if (UI.presets && $('.presets')) $('.presets').innerHTML = UI.presets.map(([k, t]) => `<button type="button" data-p="${k}">${t}</button>`).join('');

  /* Containers dibujados: sección «usos» y tarjetas de demos (solo si el rubro las define) */
  const S = '#211D1A', G = '#E6C79A';
  const unit = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})"><rect width="216" height="84" rx="3" fill="url(#cb-pc)"/><rect width="216" height="84" rx="3" fill="url(#cb-sh)"/><rect width="216" height="8" fill="${S}"/><rect y="76" width="216" height="8" fill="${S}"/>${inner}<g fill="#B18A62" stroke="${S}" stroke-width="2.5"><rect width="10" height="10"/><rect x="206" width="10" height="10"/><rect y="74" width="10" height="10"/><rect x="206" y="74" width="10" height="10"/></g></g>`;
  const win = (x, y, w, h, cr = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${G}" stroke="${S}" stroke-width="2.5"/><path d="M${x + w / 2} ${y}v${h}${cr ? `M${x} ${y + h / 2}h${w}` : ''}" stroke="${S}" stroke-width="2"/>`;
  const door = (x) => `<rect x="${x}" y="16" width="40" height="60" fill="#4A3526" stroke="${S}" stroke-width="2.5"/><rect x="${x + 28}" y="44" width="5" height="14" rx="1" fill="${G}"/>`;
  const box = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${S}" stroke-width="2"/>`;
  const TIPO = {
    viv: () => unit(12, 68, 1, win(22, 22, 40, 34) + win(78, 22, 40, 34) + door(148)) +
      `<path d="M4 68V52L232 60V68Z" fill="#3C322B" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><rect x="184" y="46" width="9" height="14" fill="#5E4636" stroke="${S}" stroke-width="2"/><path d="M188.5 41c-4-5 4-8 0-13" fill="none" stroke="#5E5147" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/><path d="M142 98h6" stroke="${S}" stroke-width="2"/><circle cx="145" cy="101" r="3.5" fill="${G}" stroke="${S}" stroke-width="1.5"/>`,
    ofi: () => unit(12, 68, 1, win(16, 22, 110, 34, 0) + `<path d="M43 22v34M71 22v34M99 22v34" stroke="${S}" stroke-width="2"/>` + win(148, 16, 44, 60, 0)) +
      box(150, 54, 44, 14, '#5E4636') + `<path d="M158 58v6M166 58v6M174 58v6M182 58v6" stroke="${G}" stroke-width="2"/><path d="M40 68V44" stroke="${S}" stroke-width="2.5"/><path d="M34 44h12" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
    alo: () => unit(8, 92, .72, win(22, 20, 70, 38, 0) + win(112, 16, 76, 60, 0)) +
      box(2, 85, 168, 7, '#3C322B') + box(164, 146, 72, 6, '#B18A62') +
      box(170, 100, 5, 46, '#765943') + box(225, 100, 5, 46, '#765943') + box(164, 94, 72, 7, '#765943') +
      [172, 184, 196, 208, 220, 228].map((x) => box(x, 89, 4, 5, '#765943')).join('') +
      `<path d="M174 104Q202 116 228 104" fill="none" stroke="${S}" stroke-width="1.5"/>` + [186, 200, 214].map((x) => `<circle cx="${x}" cy="${x === 200 ? 112 : 110}" r="2.8" fill="${G}" stroke="${S}" stroke-width="1"/>`).join(''),
    loc: () => unit(12, 68, 1, box(14, 10, 126, 13, '#3C322B') + `<path d="M22 16.5h44" stroke="${G}" stroke-width="3" stroke-linecap="round"/>` +
      [0, 1, 2, 3, 4, 5].map((i) => { const c = i % 2 ? '#F5F1E9' : '#B18A62'; return box(14 + i * 21, 25, 21, 12, c) + `<path d="M${14 + i * 21} 37a10.5 10 0 0 0 21 0Z" fill="${c}" stroke="${S}" stroke-width="2"/>`; }).join('') +
      box(20, 50, 114, 22, G) + box(24, 62, 106, 10, '#765943') + `<circle cx="46" cy="58" r="4" fill="#F5F1E9" stroke="${S}" stroke-width="1.5"/><circle cx="66" cy="58" r="4" fill="#F5F1E9" stroke="${S}" stroke-width="1.5"/>` + door(152) + box(160, 24, 24, 10, '#F5F1E9') + `<path d="M164 29h16" stroke="${S}" stroke-width="2"/>`),
    duo: () => unit(12, 96.6, .66, win(22, 18, 96, 42, 0) + door(148)) + unit(12, 41.2, .66, win(22, 22, 40, 34) + win(78, 22, 40, 34) + door(160)) +
      box(153, 89, 32, 4, '#B18A62') + `<path d="M183 99H153M155 70V89" fill="none" stroke="${S}" stroke-width="2"/><path d="M183 94V152H228V142H219V132H210V122H201V112H192V102H183Z" fill="#765943" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M184 70V89M184 70L228 126M207 98V116" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`
  };
  const ART = {
    cfg: () => unit(10, 24, .62, win(22, 22, 40, 34) + door(148)) + [['#765943', 22], ['#B18A62', 46], ['#3C322B', 70]].map(([c, x]) => `<circle cx="${x}" cy="90" r="8" fill="${c}" stroke="${S}" stroke-width="2.5"/>`).join('') + `<circle cx="22" cy="90" r="12" fill="none" stroke="#B18A62" stroke-width="2.5"/><rect x="154" y="12" width="36" height="86" rx="8" fill="#FBF9F4" stroke="${S}" stroke-width="2.5"/>` + [0, 1, 2].map((i) => `<rect x="162" y="22${i * 0}" width="0" height="0"/><rect x="161" y="${22 + i * 20}" width="9" height="9" rx="2" fill="${i < 2 ? G : '#FBF9F4'}" stroke="${S}" stroke-width="2"/><path d="M174 ${26.5 + i * 20}h9" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`).join('') + `<rect x="160" y="82" width="24" height="10" rx="5" fill="${S}"/><path d="M167 87h10" stroke="${G}" stroke-width="3" stroke-linecap="round"/>`,
    fin: () => box(20, 26, 28, 56, '#B18A62') + `<circle cx="34" cy="16" r="7" fill="${G}" stroke="${S}" stroke-width="2.5"/>` + [0, 1, 2, 3, 4, 5, 6].map((i) => box(56 + i * 19, 52, 14, 30, '#765943')).join('') + `<path d="M12 82H192" stroke="${S}" stroke-width="2.5"/><path d="M20 96H188" stroke="${S}" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/><circle cx="104" cy="96" r="6" fill="#B18A62" stroke="${S}" stroke-width="2.5"/>`,
    ren: () => `<path d="M96 88L120 76L144 60L166 40L188 20V98H96Z" fill="#B18A62" fill-opacity=".22"/><path d="M96 88L120 76L144 60L166 40L188 20" fill="none" stroke="#B18A62" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>` + [[120, 76], [144, 60], [166, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#FBF9F4" stroke="${S}" stroke-width="2"/>`).join('') + `<circle cx="188" cy="20" r="6" fill="${S}"/>` + unit(14, 71, .3, win(22, 22, 40, 34) + door(148)) + `<path d="M8 98H194M8 98V8" fill="none" stroke="${S}" stroke-width="2"/>`
  };

  /* Inmobiliarias: casas, carteles y escenas */
  const C = { w: '#F3E9D8', r: '#9C4A32', s: '#B5452F', g: '#8DA27A', g2: '#6F8860', k: '#765943', d: '#4A3526', sl: '#3A5068', iv: '#FBF9F4' };
  const st = (w = 2) => `stroke="${S}" stroke-width="${w}" stroke-linejoin="round"`;
  const tx = (x, y, t, z, f = '#fff') => `<text x="${x}" y="${y}" font-family="Inter,sans-serif" font-weight="700" font-size="${z}" letter-spacing=".5" fill="${f}" text-anchor="middle">${t}</text>`;
  const tree = (x, y, r, g = 146) => box(x - 3, y, 6, g - y, C.k) + `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.g}" ${st()}/><circle cx="${x - r * .35}" cy="${y - r * .25}" r="${r * .42}" fill="${C.g2}" opacity=".6"/>`;
  const post = (x, y, w, t, col = C.s, g = 146) => box(x + 5, y + 20, 4, g - y - 20, C.k) + box(x + w - 9, y + 20, 4, g - y - 20, C.k) + box(x, y, w, 24, col) + `<rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="18" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/>` + tx(x + w / 2, y + 16, t, w < 60 ? 8 : 9);
  const bush = (x, y, r = 11) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r}" fill="${C.g2}" ${st()}/>`;
  const fence = (x, y, n) => Array.from({ length: n }, (_, i) => box(x + i * 9, y, 6, 18, C.iv)).join('') + `<path d="M${x - 2} ${y + 5}H${x + n * 9}M${x - 2} ${y + 13}H${x + n * 9}" stroke="${S}" stroke-width="1.8"/>`;
  const house = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><polygon points="0,72 0,28 50,2 100,28 100,72" fill="${C.w}" ${st()}/><path d="M-7 31L50 -5L107 31" fill="none" stroke="${C.r}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 31L50 -5L107 31" fill="none" ${st(1.5)} opacity=".5"/>${box(72, 6, 10, 18, '#5E4636')}<circle cx="50" cy="26" r="7" fill="${G}" ${st()}/>${win(10, 40, 22, 18)}${win(68, 40, 22, 18)}${box(40, 44, 20, 28, C.d)}<circle cx="55" cy="59" r="1.8" fill="${G}"/></g>`;
  const pin = (x, y, c) => `<path d="M${x} ${y}c-8-9-12-14-12-20a12 12 0 0 1 24 0c0 6-4 11-12 20Z" fill="${c}" ${st(2)}/><circle cx="${x}" cy="${y - 20}" r="4" fill="#fff"/>`;
  const grass = '<rect x="0" y="146" width="240" height="6" fill="#8DA27A"/>';
  const SG = UI.sg || { v: 'SE VENDE', a: 'ALQUILA', p: 'EN POZO', l: 'LOCAL' };
  const TIPOI = {
    cas: () => grass + bush(24, 142) + `<path d="M58 146L46 152H84L72 146Z" fill="#E3D3B8"/>` + house(18, 56, 1.25) + bush(146, 142, 9) + tree(166, 98, 20) + post(186, 104, 52, SG.v),
    dep: () => grass + box(52, 22, 112, 124, C.sl) + box(46, 16, 124, 8, S) + [0, 1, 2].map((r) => [0, 1].map((c) => win(66 + c * 58, 34 + r * 34, 26, 18) + box(62 + c * 58, 56 + r * 34, 34, 5, '#B18A62')).join('')).join('') + box(92, 112, 32, 34, C.d) + box(70, 126, 14, 8, C.iv) + box(60, 100, 96, 14, C.s) + tx(108, 111, SG.a, 9) + tree(24, 108, 16) + tree(206, 108, 16),
    ter: () => `<path d="M14 146L52 106H188L226 146Z" fill="${C.g}" ${st()}/><path d="M60 114H180M44 130H196" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>` + [[50, 102], [184, 102], [14, 142], [220, 142]].map(([x, y]) => box(x - 3, y, 6, 8, '#E3D3B8')).join('') + tree(40, 80, 14, 106) + tree(204, 80, 14, 106) + post(92, 70, 56, SG.v) + box(98, 98, 44, 13, C.iv) + tx(120, 108, '600 m²', 8, S),
    loc: () => grass + box(34, 66, 172, 80, '#E3D3B8') + box(34, 50, 172, 18, C.sl) + tx(120, 63, SG.l, 11, G) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => box(34 + i * 21.5, 68, 21.5, 14, i % 2 ? C.iv : C.s) + `<path d="M${34 + i * 21.5} 82a10.75 9 0 0 0 21.5 0Z" fill="${i % 2 ? C.iv : C.s}" ${st()}/>`).join('') + box(46, 98, 70, 44, G) + `<path d="M81 98v44M46 120h70" stroke="${S}" stroke-width="2"/>` + box(52, 104, 44, 13, C.s) + tx(74, 114, SG.a, SG.a.length > 7 ? 7 : 8) + box(138, 94, 44, 52, C.d) + box(144, 100, 32, 26, '#6B8CA6') + box(186, 100, 12, 22, C.iv),
    poz: () => grass + box(54, 52, 104, 94, '#CFC4AE') + [0, 1, 2].map((i) => box(54, 52 + i * 31, 104, 7, '#8F8574')).join('') + [0, 1, 2, 3].map((i) => box(58 + i * 32, 52, 6, 94, '#8F8574')).join('') + `<path d="M170 146V70M170 70L140 146M170 94H146M170 118H150" stroke="${S}" stroke-width="2" fill="none"/>` + box(196, 20, 7, 126, '#B18A62') + `<path d="M150 22H232M203 22L160 22" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + box(212, 22, 14, 8, C.s) + `<path d="M219 30V58" stroke="${S}" stroke-width="2"/>` + box(212, 58, 14, 10, C.k) + post(10, 104, 56, SG.p, C.r)
  };
  const ARTI = {
    bus: () => `<circle cx="84" cy="52" r="34" fill="${C.iv}" ${st(4)}/><path d="M110 78L140 104" stroke="${S}" stroke-width="12" stroke-linecap="round"/><path d="M110 78L140 104" stroke="#B18A62" stroke-width="5" stroke-linecap="round"/>` + house(62, 34, .44) + pin(30, 40, C.s) + pin(150, 44, C.sl) + pin(172, 84, '#B18A62') + `<path d="M12 98H188" stroke="${S}" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>`,
    fin: () => `<circle cx="42" cy="38" r="16" fill="${G}" ${st(3)}/><circle cx="42" cy="38" r="5" fill="${C.iv}" ${st(2)}/>` + box(56, 34, 62, 9, G) + box(100, 43, 7, 11, G) + box(111, 43, 7, 8, G) + box(22, 62, 50, 26, C.iv) + `<path d="M30 70h24M30 78h34" stroke="${S}" stroke-width="2" stroke-linecap="round"/>` + `<rect x="128" y="10" width="58" height="88" rx="7" fill="${C.iv}" ${st(2.5)}/>` + box(135, 18, 44, 18, C.sl) + tx(157, 31, '1.250', 10, G) + [0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${136 + c * 15}" y="${44 + r * 16}" width="11" height="11" rx="2" fill="${c === 2 ? C.s : '#E3D3B8'}" ${st(1.5)}/>`).join('')).join(''),
    fav: () => `<rect x="30" y="12" width="124" height="86" rx="8" fill="${C.iv}" ${st(2.5)}/>` + box(38, 20, 108, 44, '#DDE6EE') + house(76, 24, .5) + `<path d="M40 76h60M40 86h38" stroke="${S}" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><g transform="translate(150 28) scale(.8)"><path d="M0 8C-12-6-28 8 0 28C28 8 12-6 0 8Z" fill="${C.s}" ${st(2.5)}/></g><g stroke="${S}" stroke-width="2"><path d="M164 84L180 74M164 84L180 94" fill="none"/><circle cx="164" cy="84" r="6" fill="${C.sl}"/><circle cx="182" cy="73" r="6" fill="${C.g}"/><circle cx="182" cy="95" r="6" fill="${C.g}"/></g>`
  };
  const DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="cb-pc" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#765943"/><rect width="4" height="10" fill="#5E4636"/></pattern><linearGradient id="cb-sh" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs></svg>';
  const KEYS = KIND === 'inmo' ? ['cas', 'dep', 'ter', 'loc', 'poz'] : ['viv', 'ofi', 'alo', 'loc', 'duo'];
  const TP = KIND === 'inmo' ? TIPOI : TIPO, AR = KIND === 'inmo' ? ARTI : ART;
  if (UI.tipos && $('#tipos')) {
    $('#tipos').innerHTML = `${DEFS}<h2>${UI.tiposT}</h2><p class="lead">${UI.tiposP}</p><div class="row">${UI.tipos.map(([n, d], i) => `<figure class="tipo"><svg viewBox="0 0 240 160" role="img" aria-label="${n}">${TP[KEYS[i]]()}<path d="M0 152H240" stroke="${S}" stroke-opacity=".35" stroke-width="2"/></svg><figcaption><b>${n}</b><span>${d}</span></figcaption></figure>`).join('')}</div>`;
  }
  if (UI.cards && $('#demos')) {
    $('#demos').innerHTML = `<h2>${UI.demosT}</h2><p class="lead">${UI.demosP}</p><div class="dgrid">${UI.cards.map(([k, t, d]) => `<article class="card"><svg viewBox="0 0 200 110" aria-hidden="true">${AR[k]()}</svg><h3>${t}</h3><p>${d}</p><button type="button" class="try" data-demo="${k}">${UI.try}</button></article>`).join('')}</div>`;
  }

  /* Lista de módulos */
  $('#lista').innerHTML = GRUPOS.map(([g, mods], gi) => `
    <div class="grupo"><h3><svg class="gi" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/></svg>${g}</h3>${mods.map(([n, d, v, demo, pop], mi) => `
      <label class="mod"><input type="checkbox" data-g="${gi}" data-m="${mi}">
        <div><b>${n}${pop && UI.pop ? `<small class="pop">${UI.pop}</small>` : ''}</b><span>${d}</span></div>
        <em class="nivel">${[1, 2, 3].map((k) => `<i class="${k <= v ? 'f' : ''}"></i>`).join('')}${NIVELES[v]}${demo ? `<button type="button" class="try" data-demo="${demo}">${UI.try}</button>` : ''}</em>
      </label>`).join('')}</div>`).join('');

  const nombres = () => [...sel].sort().map((k) => { const [g, m] = k.split('-'); return GRUPOS[g][1][m][0]; });

  const actualizar = () => {
    const n = sel.size;
    const activos = new Set([...sel].map((k) => k.split('-')[0]));
    GRUPOS.forEach((_, i) => $(`#w${i}`).classList.toggle('on', activos.has(String(i))));
    if (fig) fig.classList.toggle('sold', activos.size === GRUPOS.length);
    $('#avance').textContent = n ? UI.areas(activos.size, GRUPOS.length) : UI.none;
    $('#cuenta').textContent = UI.count(n);
    $('#bar').hidden = !n;
    const libre = !!UI.send0;
    $('#enviar-btn').disabled = !n && !libre;
    if (libre) $('#enviar-btn').textContent = n ? UI.send : UI.send0;
    $('#resumen').textContent = n ? nombres().join(' · ') : UI.min;
  };

  actualizar();

  document.addEventListener('change', (e) => {
    const c = e.target.closest('input[data-g]');
    if (!c) return;
    const k = `${c.dataset.g}-${c.dataset.m}`;
    if (c.checked) sel.add(k); else sel.delete(k);
    actualizar();
  });

  /* Atajos: solo lo esencial / todo / limpiar */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-p]');
    if (!b) return;
    document.querySelectorAll('input[data-g]').forEach((c) => {
      const [, , nivel, , pop] = GRUPOS[c.dataset.g][1][c.dataset.m];
      const p = b.dataset.p;
      c.checked = p === 'all' || (p === '1' && nivel === 1) || (p === 'pop' && !!pop);
      const k = `${c.dataset.g}-${c.dataset.m}`;
      if (c.checked) sel.add(k); else sel.delete(k);
    });
    actualizar();
  });

  /* Mini demos */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.try');
    if (!b) return;
    e.preventDefault();
    const [titulo, html, calc] = DEMOS[b.dataset.demo];
    $('#demo-t').textContent = titulo;
    $('#demo-b').innerHTML = `${html()}<p class="fine">${UI.note}</p>`;
    $('#demo-b').oninput = calc;
    calc();
    $('#demo').showModal();
  });

  /* Envío por WhatsApp */
  $('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    /* Sin espacios de más al principio o al final (el teclado del celular suele dejar uno) */
    const v = (k) => String(f.get(k) || '').replace(/\s+/g, ' ').trim();
    const nota = String(f.get('nota') || '').trim();
    const texto = sel.size || !UI.msg0 ? UI.msg(v('nombre'), v('empresa'), nombres(), nota) : UI.msg0(v('nombre'), v('empresa'), nota);
    window.open(waUrl(texto), '_blank', 'noopener');
  });
})();
