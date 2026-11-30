/* ==========================================================================
   CB STUDIO — datos de la propuesta «construcción modular» (es)
   Para un rubro nuevo: copiar este archivo, cambiar los textos y los módulos
   (GRUPOS) y las mini demos (DEMOS), y enlazarlo en la página del rubro.
   Nivel de cada módulo: 1 básico · 2 intermedio · 3 avanzado.
   ========================================================================== */
window.CB_RUBRO = (() => {
  const $ = (s) => document.querySelector(s);

  const RUBRO = 'construcción modular';
  const UI = {
    none: 'Todavía no elegiste nada',
    areas: (a, n) => `${a} de ${n} áreas con luz encendida`,
    count: n => n + (n === 1 ? ' módulo' : ' módulos'),
    try: 'Probar demo',
    note: 'Es una muestra con valores de ejemplo. En tu web usaría tus modelos y precios.',
    msg: (nom, emp, lista, nota) => `Hola, soy ${nom} de ${emp}. Armé mi selección para una web de construcción modular y me interesan estos módulos:\n\n` + lista.map(n => '• ' + n).join('\n') + (nota ? `\n\n${nota}` : '') + '\n\n¿Me armás una maqueta?',
    pop: "★ Lo más pedido",
    presets: [["pop", "Lo más pedido"], ["1", "Solo lo esencial"], ["all", "Seleccionar todo"], ["0", "Limpiar"]],
    send: "Enviar mi selección por WhatsApp",
    send0: "Pedir recomendación por WhatsApp",
    min: "No hace falta elegir: podés enviarla así y te recomendamos los módulos más útiles para tu empresa.",
    msg0: (nom, emp, nota) => `Hola, soy ${nom} de ${emp}. Vi la propuesta de web para construcción modular y todavía no elegí módulos. ¿Me recomendás cuáles tendrían más sentido para nosotros y me armás una maqueta?` + (nota ? `\n\n${nota}` : ''),
    tiposT: "Una web que muestra cada uso posible",
    tiposP: "Viviendas, oficinas, alojamientos y locales: cada uno merece su propio recorrido en la web.",
    tipos: [["Vivienda", "Casa lista para vivir"], ["Oficina", "Espacios de trabajo"], ["Alojamiento turístico", "Cabañas con deck y pérgola"], ["Local comercial", "Cafés, tiendas y kioscos"], ["Dos niveles", "Proyectos que crecen en altura"]],
    demosT: "Probá lo que vería tu cliente",
    demosP: "Tres herramientas que pueden vivir en tu web. Tocá y jugá con los valores.",
    cards: [["cfg", "Configurador y cotizador", "Elegí modelo, terminación y extras y mirá el valor al instante."], ["fin", "Simulador de financiación", "Mové anticipo y cuotas y mirá cuánto se paga por mes."], ["ren", "Calculadora de rentabilidad", "Para inversores: ingreso anual y años de recupero."]]
  };

  /* nivel: 1 básico, 2 intermedio, 3 avanzado · 5.º valor = 1 si es de «lo más pedido» */
  const GRUPOS = [
    ["Herramientas para decidir", [
      ["Configurador de proyecto", "El cliente arma su modelo, elige terminaciones y extras, y ve el resultado al instante.", 2, "cfg", 1],
      ["Cotizador por WhatsApp", "El cliente se arma el presupuesto solo, a cualquier hora, y te lo manda listo por WhatsApp.", 2, "cfg", 1],
      ["Simulador de financiación", "Anticipo, cuotas y plazos a la vista: la duda del precio se resuelve sola.", 2, "fin"],
      ["Calculadora de rentabilidad", "Para alojamientos turísticos: el inversor ve en cuántos años recupera lo invertido.", 2, "ren"],
      ["¿Qué modelo necesito?", "Tres preguntas simples y la web recomienda el modelo ideal para cada cliente.", 2, "quiz"],
      ["Armador de módulos combinados", "El cliente suma uno, dos o tres módulos y ve los m² totales y el valor desde.", 2, "combo"]]],
    ["Catálogo", [
      ["Fichas de modelos", "Una página por modelo con medidas, ambientes, fotos y planos.", 1, "", 1],
      ["Comparador de modelos", "Hasta tres modelos lado a lado.", 1, "cmp"],
      ["Ficha técnica en PDF", "Cada modelo con su ficha lista para descargar y compartir.", 1],
      ["Qué incluye cada modelo", "Lo que viene y lo que no en cada modelo, claro desde el principio y sin malentendidos al cotizar.", 1],
      ["Muestrario de terminaciones", "Colores y materiales a la vista para que el cliente elija viendo, no imaginando.", 1]]],
    ["Confianza", [
      ["Garantías y certificaciones", "Lo que respalda la fabricación, de forma clara.", 1],
      ["Testimonios y video de fábrica", "Clientes reales y el proceso a la vista: confianza antes del primer mensaje.", 1, "", 1],
      ["Modular vs. obra tradicional", "Plazos, costos y obra en el terreno lado a lado: despeja la duda más común antes de que llegue.", 1]]],
    ["Obra", [
      ["Proceso paso a paso", "De la idea a la entrega, explicado con dibujos.", 1],
      ["Galería del proceso de fabricación", "Fotos de cada etapa de fabricación, para que se vea cómo se construye un módulo.", 1],
      ["Antes y después de la obra", "Del terreno vacío al módulo instalado, con un deslizador de fotos.", 1]]],
    ["Alcance", [
      ["Formulario que califica al cliente", "Terreno, presupuesto y plazo: llegan consultas listas para cotizar.", 2, "", 1],
      ["Galería de obras entregadas", "Tu trayectoria a la vista, filtrable por tipo y provincia.", 2],
      ["Sección para empresas", "Campamentos, oficinas y desarrollos, con pedido por volumen.", 1],
      ["Sección de redes sociales", "Botones a tus redes y una grilla con tus mejores obras que llevan directo a tus perfiles.", 1],
      ["Guía del terreno y normativa", "Qué preparar, qué habilitar y una checklist descargable.", 1],
      ["Agendar visita a fábrica", "El cliente pide día y horario para conocer la fábrica o un modelo, y te llega por WhatsApp.", 1],
      ["Costo y plazo de envío por zona", "El cliente elige su zona y ve el valor estimado del traslado y cuándo llega.", 2, "flete"]]],
    ["Visibilidad", [
      ["Guías y artículos para Google", "Notas como «cuánto cuesta una casa container» que traen visitas desde el buscador.", 2]]]
  ];
  const NIVELES = ['', 'Básico', 'Intermedio', 'Avanzado'];

  /* ---------- Mini demos (valores de ejemplo, no reales) ---------- */
  const usd = n => 'USD ' + Math.round(n).toLocaleString('es-AR');
  const MODELOS = [['Modelo chico', 18, 'Monoambiente', 1], ['Modelo medio', 36, '1 dormitorio', 1], ['Modelo grande', 60, '2 dormitorios', 1]];
  const LINEAS = [['Estándar', 1000], ['Premium', 1200], ['Deluxe', 1400]];
  const EXTRAS = [['Pérgola', 1800], ['Deck', 2400], ['Cerramientos de seguridad', 1200]];
  const rng = (id, t, min, max, step, v) => `<label>${t}: <b id="${id}-o"></b><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
  const opts = (a, f) => a.map((x, i) => `<option value="${i}">${f(x)}</option>`).join('');

  const ZONAS = [['Hasta 100 km de la fábrica', 600, '1 día'], ['De 100 a 400 km', 1500, '1 a 2 días'], ['De 400 a 900 km', 2800, '2 a 3 días'], ['Más de 900 km', 4500, '3 a 5 días']];
  const FACTOR = [1, 1.3, 1.8];

  const DEMOS = {
    cfg: ['Configurá tu módulo', () => `
      <label>Modelo<select id="a">${opts(MODELOS, m => m[0] + ' · ' + m[1] + ' m²')}</select></label>
      <label>Terminación<select id="b">${opts(LINEAS, l => l[0])}</select></label>
      <fieldset><legend>Extras</legend>${EXTRAS.map((e, i) => `<label class="ck"><input type="checkbox" class="ex" value="${i}"> ${e[0]}</label>`).join('')}</fieldset>
      <p class="res" id="res"></p>`, () => {
      const m = MODELOS[$('#a').value], l = LINEAS[$('#b').value];
      const ex = [...document.querySelectorAll('.ex:checked')].reduce((s, c) => s + EXTRAS[c.value][1], 0);
      $('#res').innerHTML = `<b>${usd(m[1] * l[1] + ex)}</b> estimado<br><small>${m[1]} m² · ${m[2]} · fabricación en 60 a 90 días</small>`;
    }],
    cmp: ['Comparador de modelos', () => `
      <div class="duo"><select id="a">${opts(MODELOS, m => m[0])}</select><select id="b">${opts(MODELOS, m => m[0]).replace('value="1"','value="1" selected')}</select></div>
      <table id="res"></table>`, () => {
      const A = MODELOS[$('#a').value], B = MODELOS[$('#b').value];
      const row = (t, f) => `<tr><th>${t}</th><td>${f(A)}</td><td>${f(B)}</td></tr>`;
      $('#res').innerHTML = row('Superficie', m => m[1] + ' m²') + row('Ambientes', m => m[2]) + row('Desde', m => usd(m[1] * 1000));
    }, 1],
    fin: ['Simulador de financiación', () => `
      ${rng('p', 'Valor del proyecto', 10000, 150000, 1000, 50000)}${rng('q', 'Anticipo', 20, 80, 5, 40)}${rng('n', 'Cuotas', 6, 48, 6, 24)}
      <p class="res" id="res"></p>`, () => {
      const P = +$('#p').value, q = +$('#q').value, n = +$('#n').value, s = P * (1 - q / 100), i = 0.015;
      $('#p-o').textContent = usd(P); $('#q-o').textContent = q + '%'; $('#n-o').textContent = n;
      $('#res').innerHTML = `Anticipo <b>${usd(P * q / 100)}</b><br>Cuota mensual <b>${usd(s * i / (1 - Math.pow(1 + i, -n)))}</b><br><small>Interés de ejemplo: 1,5% mensual</small>`;
    }],
    ren: ['Calculadora de rentabilidad', () => `
      ${rng('p', 'Inversión', 15000, 120000, 1000, 40000)}${rng('q', 'Precio por noche', 40, 300, 10, 120)}${rng('n', 'Ocupación', 20, 90, 5, 55)}
      <p class="res" id="res"></p>`, () => {
      const P = +$('#p').value, q = +$('#q').value, n = +$('#n').value, r = q * 365 * n / 100 * 0.7;
      $('#p-o').textContent = usd(P); $('#q-o').textContent = usd(q); $('#n-o').textContent = n + '%';
      $('#res').innerHTML = `Ingreso neto anual <b>${usd(r)}</b><br>Recupero en <b>${(P / r).toFixed(1)} años</b><br><small>Descuenta 30% de gastos. Valores de ejemplo.</small>`;
    }],
    quiz: ['¿Qué modelo necesito?', () => `
      <label>¿Cuántas personas lo van a usar?<select id="a"><option value="0">1 o 2</option><option value="1">3 o 4</option><option value="2">5 o más</option></select></label>
      <label>¿Para qué es?<select id="b"><option value="0">Vivienda permanente</option><option value="1">Alojamiento turístico</option><option value="2">Oficina o local</option></select></label>
      <label>Presupuesto aproximado<select id="c"><option value="20000">Hasta USD 20.000</option><option value="40000" selected>Hasta USD 40.000</option><option value="90000">Más de USD 40.000</option></select></label>
      <p class="res" id="res"></p>`, () => {
      const P = +$('#a').value, B = +$('#c').value;
      let i = P; while (i > 0 && MODELOS[i][1] * 1000 > B) i--;
      const m = MODELOS[i];
      const sug = [`Terminación ${LINEAS[1][0]}`, `${EXTRAS[0][0]} y ${EXTRAS[1][0]}`, EXTRAS[2][0]][+$('#b').value];
      $('#res').innerHTML = `Te conviene el <b>${m[0]}</b><br>${m[1]} m² · ${m[2]} · desde ${usd(m[1] * 1000)}<br><small>${i < P ? 'Es el más grande que entra en tu presupuesto.' : 'Entra bien en tu presupuesto.'} Sugerencia: ${sug}.</small>`;
    }],
    combo: ['Armá tu combinación', () => `
      ${[1, 2, 3].map(n => `<label>Módulo ${n}<select id="m${n}">${n > 1 ? '<option value="-1">Sin módulo</option>' : ''}${opts(MODELOS, m => m[0] + ' · ' + m[1] + ' m²')}</select></label>`).join('')}
      <p class="res" id="res"></p>`, () => {
      const ms = [1, 2, 3].map(n => +$('#m' + n).value).filter(v => v >= 0).map(v => MODELOS[v]);
      const m2 = ms.reduce((s, m) => s + m[1], 0);
      $('#res').innerHTML = `<b>${m2} m²</b> en total<br>${ms.length} ${ms.length === 1 ? 'módulo' : 'módulos'} · desde ${usd(m2 * 1000)}`;
    }],
    flete: ['Envío y plazo de entrega', () => `
      <label>Zona de entrega<select id="a">${opts(ZONAS, z => z[0])}</select></label>
      <label>Modelo<select id="b">${opts(MODELOS, m => m[0] + ' · ' + m[1] + ' m²')}</select></label>
      <p class="res" id="res"></p>`, () => {
      const z = ZONAS[$('#a').value];
      $('#res').innerHTML = `Envío estimado <b>${usd(z[1] * FACTOR[$('#b').value])}</b><br><small>Fabricación en 60 a 90 días + traslado de ${z[2]}</small>`;
    }]
  };

  return { RUBRO, UI, GRUPOS, NIVELES, DEMOS };
})();
