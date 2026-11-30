/* CB STUDIO — datos de la propuesta «inmobiliarias» (es). Nivel: 1 básico · 2 intermedio · 3 avanzado. */
window.CB_RUBRO = (() => {
  const $ = (s) => document.querySelector(s);
  const RUBRO = 'inmobiliarias';
  const UI = {
    none: 'Todavía no elegiste nada',
    areas: (a, n) => `${a} de ${n} áreas con luz encendida`,
    count: n => n + (n === 1 ? ' módulo' : ' módulos'),
    try: 'Probar demo',
    note: 'Es una muestra con valores de ejemplo. En tu web usaría tus propiedades y condiciones.',
    msg: (nom, emp, lista, nota) => `Hola, soy ${nom} de ${emp}. Armé mi selección para una web inmobiliaria y me interesan estos módulos:\n\n` + lista.map(n => '• ' + n).join('\n') + (nota ? `\n\n${nota}` : '') + '\n\n¿Me armás una maqueta?',
    pop: '★ Lo más pedido',
    presets: [['pop', 'Lo más pedido'], ['1', 'Solo lo esencial'], ['all', 'Seleccionar todo'], ['0', 'Limpiar']],
    send: 'Enviar mi selección por WhatsApp',
    send0: 'Pedir recomendación por WhatsApp',
    min: 'No hace falta elegir: podés enviarla así y te recomendamos los módulos más útiles para tu inmobiliaria.',
    msg0: (nom, emp, nota) => `Hola, soy ${nom} de ${emp}. Vi la propuesta de web para inmobiliarias y todavía no elegí módulos. ¿Me recomendás cuáles tendrían más sentido para nosotros y me armás una maqueta?` + (nota ? `\n\n${nota}` : ''),
    tiposT: 'Una web que muestra cada propiedad',
    tiposP: 'Casas, departamentos, terrenos, locales y emprendimientos: cada tipo merece su propio recorrido en la web.',
    tipos: [['Casas', 'Con jardín, cochera y cartel de venta'], ['Departamentos', 'Con balcón, ficha y consulta directa'], ['Terrenos', 'Lotes con medidas y ubicación'], ['Locales', 'Comerciales, para alquilar o vender'], ['Emprendimientos', 'Pozo y obra con avance']],
    demosT: 'Probá lo que vería tu cliente',
    demosP: 'Tres herramientas que pueden vivir en tu web. Tocá y jugá con los valores.',
    cards: [['bus', 'Buscador con filtros', 'Elegí operación, tipo y zona y mirá las propiedades al instante.'], ['fin', 'Simulador de cuotas', 'Mové anticipo y cuotas y mirá cuánto se paga por mes.'], ['fav', 'Favoritos y compartir', 'Guardá propiedades con un toque y compartilas por WhatsApp.']]
  };

  /* nivel: 1 básico, 2 intermedio, 3 avanzado · 5.º valor = 1 si es de «lo más pedido» */
  const GRUPOS = [
    ['Herramientas para decidir', [
      ['Buscador con filtros', 'Operación, tipo, zona y precio: el cliente encuentra la propiedad sin escribirte.', 2, 'bus', 1],
      ['Simulador de cuotas', 'Anticipo, plazo y cuota mensual a la vista para resolver la duda del precio.', 2, 'fin'],
      ['Favoritos y compartir por WhatsApp', 'El cliente guarda propiedades y las comparte con su familia en un toque.', 1, '', 1],
      ['Botón de WhatsApp en cada propiedad', 'Cada ficha abre un mensaje ya armado con la propiedad de interés.', 1, '', 1]]],
    ['Catálogo', [
      ['Fichas de propiedad con galería', 'Una página por propiedad con fotos, medidas, características y ubicación.', 1, '', 1],
      ['Mapa de propiedades', 'Cada propiedad ubicada en el mapa de la zona.', 2],
      ['Video o recorrido 360', 'Un recorrido incrustado en la ficha para visitar sin moverse de casa.', 1],
      ['Ficha en PDF para compartir', 'Cada propiedad lista para descargar, imprimir o enviar.', 1]]],
    ['Captación', [
      ['Formulario «quiero vender o alquilar»', 'Los propietarios te dejan sus datos y los de la propiedad para una tasación.', 2, '', 1],
      ['Formulario que califica al interesado', 'Presupuesto, zona y plazo: llegan consultas listas para atender.', 2],
      ['Agendar visita por WhatsApp', 'El cliente elige día y horario y te llega el pedido armado.', 1],
      ['Sección de emprendimientos', 'Desarrollos en pozo o en construcción, con unidades y avance de obra.', 2]]],
    ['Confianza', [
      ['Equipo y matrícula', 'Quiénes son, su trayectoria y su matrícula profesional, de forma clara.', 1],
      ['Testimonios', 'Clientes que compraron o alquilaron con vos.', 1],
      ['Preguntas frecuentes', 'Responde las dudas habituales antes de que lleguen por mensaje.', 1]]],
    ['Base técnica', [
      ['Varios idiomas', 'Español, inglés y portugués, con SEO para cada uno.', 2],
      ['SEO local e indexación', 'Para aparecer en tu zona: web enviada a Google, Search Console y tu ficha de Google Business.', 1],
      ['Estadísticas de visitas', 'Qué propiedades miran más y de dónde llegan, con una opción sin cookies si preferís.', 1]]]
  ];
  const NIVELES = ['', 'Básico', 'Intermedio', 'Avanzado'];

  /* ---------- Mini demos (valores de ejemplo, no reales) ---------- */
  const usd = n => 'USD ' + Math.round(n).toLocaleString('es-AR');
  const PROPS = [['Casa 3 amb. con jardín', 'venta', 'casa', 'Zona norte', 142000], ['Depto 2 amb. con balcón', 'venta', 'depto', 'Centro', 78000], ['Depto 1 amb. amoblado', 'alquiler', 'depto', 'Centro', 450], ['Casa 4 amb. con pileta', 'alquiler', 'casa', 'Zona norte', 1200], ['Terreno 600 m²', 'venta', 'terreno', 'Zona sur', 35000]];
  const rng = (id, t, min, max, step, v) => `<label>${t}: <b id="${id}-o"></b><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
  const sel = (id, t, a) => `<label>${t}<select id="${id}"><option value="">Todos</option>${a.map(x => `<option>${x}</option>`).join('')}</select></label>`;

  const DEMOS = {
    bus: ['Buscá una propiedad', () => `${sel('a', 'Operación', ['venta', 'alquiler'])}${sel('b', 'Tipo', ['casa', 'depto', 'terreno'])}${sel('c', 'Zona', ['Centro', 'Zona norte', 'Zona sur'])}<p class="res" id="res"></p>`, () => {
      const f = ['a', 'b', 'c'].map(i => $('#' + i).value), r = PROPS.filter(p => [1, 2, 3].every((k, j) => !f[j] || p[k] === f[j]));
      $('#res').innerHTML = (r.length ? r.map(p => `<b>${p[0]}</b><br><small>${p[3]} · ${usd(p[4])}${p[1] === 'alquiler' ? ' /mes' : ''}</small>`).join('<br>') : 'Sin resultados con esos filtros');
    }],
    fin: ['Simulador de cuotas', () => `${rng('p', 'Valor de la propiedad', 20000, 250000, 1000, 90000)}${rng('q', 'Anticipo', 20, 80, 5, 40)}${rng('n', 'Cuotas', 12, 120, 12, 60)}<p class="res" id="res"></p>`, () => {
      const P = +$('#p').value, q = +$('#q').value, n = +$('#n').value, s = P * (1 - q / 100), i = 0.01;
      $('#p-o').textContent = usd(P); $('#q-o').textContent = q + '%'; $('#n-o').textContent = n;
      $('#res').innerHTML = `Anticipo <b>${usd(P * q / 100)}</b><br>Cuota mensual <b>${usd(s * i / (1 - Math.pow(1 + i, -n)))}</b><br><small>Interés de ejemplo: 1% mensual</small>`;
    }],
    fav: ['Tus favoritas', () => PROPS.map((p, i) => `<label class="fv"><input type="checkbox" value="${i}"> ♥ ${p[0]} <small>${p[3]} · ${usd(p[4])}</small></label>`).join('') + '<p class="res" id="res"></p>', () => {
      const n = [...document.querySelectorAll('.fv input:checked')].map(i => PROPS[+i.value][0]);
      $('#res').innerHTML = n.length ? `Guardaste <b>${n.length}</b><br><a href="https://wa.me/?text=${encodeURIComponent('Mirá estas propiedades:\n' + n.join('\n'))}" target="_blank" rel="noopener">Compartir por WhatsApp</a>` : 'Tocá un corazón para guardar';
    }]
  };

  return { RUBRO, UI, GRUPOS, NIVELES, DEMOS };
})();
