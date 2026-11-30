/* ==========================================================================
   CB STUDIO — datos de la propuesta «construcción modular» (en)
   Para un rubro nuevo: copiar este archivo, cambiar los textos y los módulos
   (GRUPOS) y las mini demos (DEMOS), y enlazarlo en la página del rubro.
   Nivel de cada módulo: 1 básico · 2 intermedio · 3 avanzado.
   ========================================================================== */
window.CB_RUBRO = (() => {
  const $ = (s) => document.querySelector(s);

  const RUBRO = 'modular construction';
  const UI = {
    none: 'You haven’t picked anything yet',
    areas: (a, n) => `${a} of ${n} areas lit up`,
    count: n => n + (n === 1 ? ' module' : ' modules'),
    try: 'Try demo',
    note: 'This is a sample with example values. On your site it would use your models and prices.',
    msg: (nom, emp, lista, nota) => `Hi, I’m ${nom} from ${emp}. I built my selection for a modular construction website and I’m interested in these modules:\n\n` + lista.map(n => '• ' + n).join('\n') + (nota ? `\n\n${nota}` : '') + '\n\nCould you put together a mockup for us?',
    pop: "★ Most requested",
    presets: [["pop", "Most requested"], ["1", "Just the essentials"], ["all", "Select all"], ["0", "Clear"]],
    send: "Send my selection on WhatsApp",
    send0: "Ask for recommendations on WhatsApp",
    min: "No need to pick: you can send it as is and we’ll recommend the most useful modules for your company.",
    msg0: (nom, emp, nota) => `Hi, I’m ${nom} from ${emp}. I saw the modular construction website proposal and haven’t picked modules yet. Could you recommend which ones make the most sense for us and put together a mockup?` + (nota ? `\n\n${nota}` : ''),
    tiposT: "A site that shows every use",
    tiposP: "Homes, offices, rentals and shops: each deserves its own path on the site.",
    tipos: [["Home", "Ready to live in"], ["Office", "Workspaces"], ["Tourist rental", "Cabins with deck and pergola"], ["Shop", "Cafés, stores and kiosks"], ["Two levels", "Projects that grow upward"]],
    demosT: "Try what your clients would see",
    demosP: "Three tools that could live on your site. Tap and play with the values.",
    cards: [["cfg", "Configurator and quote builder", "Pick a model, finish and extras and see the price instantly."], ["fin", "Financing simulator", "Move the down payment and installments to see the monthly cost."], ["ren", "ROI calculator", "For investors: yearly income and payback in years."]]
  };
  /* nivel: 1 básico, 2 intermedio, 3 avanzado · 5.º valor = 1 si es de «lo más pedido» */
  const GRUPOS = [
    ["Decision tools", [
      ["Project configurator", "Clients build their model, pick finishes and extras, and see the result instantly.", 2, "cfg", 1],
      ["Quote builder", "Clients put their own quote together at any hour and send it to you ready on WhatsApp.", 2, "cfg", 1],
      ["Financing simulator", "Down payment, installments and terms at a glance: the price question answers itself.", 2, "fin"],
      ["ROI calculator", "For tourist rentals: investors see how many years it takes to earn back the investment.", 2, "ren"],
      ["What model do I need?", "Three simple questions and the site recommends the ideal model for each client.", 2, "quiz"],
      ["Combined modules builder", "Clients add one, two or three modules and see the total m² and the starting price.", 2, "combo"]]],
    ["Catalog", [
      ["Model pages", "One page per model with sizes, rooms, photos and floor plans.", 1, "", 1],
      ["Model comparison", "Up to three models side by side.", 1, "cmp"],
      ["Spec sheet PDF", "Each model with a ready-to-download spec sheet to share.", 1],
      ["What each model includes", "What comes with each model and what doesn’t, clear from the start, so there are no surprises when quoting.", 1],
      ["Finishes sample board", "Colors and materials in plain sight so clients choose by seeing, not imagining.", 1]]],
    ["Trust", [
      ["Warranties and certifications", "What backs the manufacturing, stated clearly.", 1],
      ["Testimonials and factory video", "Real clients and the process in plain sight: trust before the first message.", 1, "", 1],
      ["Modular vs. traditional build", "Timelines, costs and on-site work side by side: it answers the most common doubt before it comes up.", 1]]],
    ["Build", [
      ["Step-by-step process", "From idea to delivery, explained with drawings.", 1],
      ["Manufacturing process gallery", "Photos of each stage of fabrication, so people see how a module is built.", 1],
      ["Before and after of the build", "From empty lot to installed module, with a photo slider.", 1]]],
    ["Reach", [
      ["Lead-qualifying form", "Land, budget and timeline: inquiries arrive ready to quote.", 2, "", 1],
      ["Delivered projects gallery", "Your track record in plain sight, filterable by type and region.", 2],
      ["Business section", "Camps, offices and developments, with bulk orders.", 1],
      ["Social media section", "Buttons to your profiles and a grid with your best projects that link straight to them.", 1],
      ["Land and regulations guide", "What to prepare, what to permit, plus a downloadable checklist.", 1],
      ["Factory visit booking", "Clients ask for a day and time to visit the factory or a model, and it reaches you on WhatsApp.", 1],
      ["Delivery cost and time by region", "Clients pick their region and see the estimated shipping cost and when it arrives.", 2, "flete"]]],
    ["Visibility", [
      ["Guides and articles for Google", "Posts like “how much does a container home cost” that bring in visits from search.", 2]]]
  ];
  const NIVELES = ['', 'Basic', 'Intermediate', 'Advanced'];

  /* ---------- Mini demos (valores de ejemplo, no reales) ---------- */
  const usd = n => 'USD ' + Math.round(n).toLocaleString('en-US');
  const MODELOS = [['Small model', 18, 'Studio', 1], ['Medium model', 36, '1 bedroom', 1], ['Large model', 60, '2 bedrooms', 1]];
  const LINEAS = [['Standard', 1000], ['Premium', 1200], ['Deluxe', 1400]];
  const EXTRAS = [['Pergola', 1800], ['Deck', 2400], ['Security shutters', 1200]];
  const rng = (id, t, min, max, step, v) => `<label>${t}: <b id="${id}-o"></b><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
  const opts = (a, f) => a.map((x, i) => `<option value="${i}">${f(x)}</option>`).join('');

  const ZONAS = [['Up to 100 km from the factory', 600, '1 day'], ['100 to 400 km', 1500, '1 to 2 days'], ['400 to 900 km', 2800, '2 to 3 days'], ['Over 900 km', 4500, '3 to 5 days']];
  const FACTOR = [1, 1.3, 1.8];

  const DEMOS = {
    cfg: ['Configure your unit', () => `
      <label>Model<select id="a">${opts(MODELOS, m => m[0] + ' · ' + m[1] + ' m²')}</select></label>
      <label>Finish<select id="b">${opts(LINEAS, l => l[0])}</select></label>
      <fieldset><legend>Extras</legend>${EXTRAS.map((e, i) => `<label class="ck"><input type="checkbox" class="ex" value="${i}"> ${e[0]}</label>`).join('')}</fieldset>
      <p class="res" id="res"></p>`, () => {
      const m = MODELOS[$('#a').value], l = LINEAS[$('#b').value];
      const ex = [...document.querySelectorAll('.ex:checked')].reduce((s, c) => s + EXTRAS[c.value][1], 0);
      $('#res').innerHTML = `<b>${usd(m[1] * l[1] + ex)}</b> estimated<br><small>${m[1]} m² · ${m[2]} · built in 60 to 90 days</small>`;
    }],
    cmp: ['Model comparison', () => `
      <div class="duo"><select id="a">${opts(MODELOS, m => m[0])}</select><select id="b">${opts(MODELOS, m => m[0]).replace('value="1"','value="1" selected')}</select></div>
      <table id="res"></table>`, () => {
      const A = MODELOS[$('#a').value], B = MODELOS[$('#b').value];
      const row = (t, f) => `<tr><th>${t}</th><td>${f(A)}</td><td>${f(B)}</td></tr>`;
      $('#res').innerHTML = row('Area', m => m[1] + ' m²') + row('Rooms', m => m[2]) + row('From', m => usd(m[1] * 1000));
    }, 1],
    fin: ['Financing simulator', () => `
      ${rng('p', 'Project value', 10000, 150000, 1000, 50000)}${rng('q', 'Down payment', 20, 80, 5, 40)}${rng('n', 'Installments', 6, 48, 6, 24)}
      <p class="res" id="res"></p>`, () => {
      const P = +$('#p').value, q = +$('#q').value, n = +$('#n').value, s = P * (1 - q / 100), i = 0.015;
      $('#p-o').textContent = usd(P); $('#q-o').textContent = q + '%'; $('#n-o').textContent = n;
      $('#res').innerHTML = `Down payment <b>${usd(P * q / 100)}</b><br>Monthly payment <b>${usd(s * i / (1 - Math.pow(1 + i, -n)))}</b><br><small>Sample interest: 1.5% per month</small>`;
    }],
    ren: ['ROI calculator', () => `
      ${rng('p', 'Investment', 15000, 120000, 1000, 40000)}${rng('q', 'Price per night', 40, 300, 10, 120)}${rng('n', 'Occupancy', 20, 90, 5, 55)}
      <p class="res" id="res"></p>`, () => {
      const P = +$('#p').value, q = +$('#q').value, n = +$('#n').value, r = q * 365 * n / 100 * 0.7;
      $('#p-o').textContent = usd(P); $('#q-o').textContent = usd(q); $('#n-o').textContent = n + '%';
      $('#res').innerHTML = `Net annual income <b>${usd(r)}</b><br>Payback in <b>${(P / r).toFixed(1)} years</b><br><small>Deducts 30% for costs. Sample values.</small>`;
    }],
    quiz: ['What model do I need?', () => `
      <label>How many people will use it?<select id="a"><option value="0">1 or 2</option><option value="1">3 or 4</option><option value="2">5 or more</option></select></label>
      <label>What is it for?<select id="b"><option value="0">Permanent home</option><option value="1">Tourist rental</option><option value="2">Office or shop</option></select></label>
      <label>Approximate budget<select id="c"><option value="20000">Up to USD 20,000</option><option value="40000" selected>Up to USD 40,000</option><option value="90000">Over USD 40,000</option></select></label>
      <p class="res" id="res"></p>`, () => {
      const P = +$('#a').value, B = +$('#c').value;
      let i = P; while (i > 0 && MODELOS[i][1] * 1000 > B) i--;
      const m = MODELOS[i];
      const sug = [`${LINEAS[1][0]} finish`, `${EXTRAS[0][0]} and ${EXTRAS[1][0]}`, EXTRAS[2][0]][+$('#b').value];
      $('#res').innerHTML = `We’d suggest the <b>${m[0]}</b><br>${m[1]} m² · ${m[2]} · from ${usd(m[1] * 1000)}<br><small>${i < P ? 'It’s the largest that fits your budget.' : 'It fits your budget well.'} Suggestion: ${sug}.</small>`;
    }],
    combo: ['Build your combination', () => `
      ${[1, 2, 3].map(n => `<label>Module ${n}<select id="m${n}">${n > 1 ? '<option value="-1">No module</option>' : ''}${opts(MODELOS, m => m[0] + ' · ' + m[1] + ' m²')}</select></label>`).join('')}
      <p class="res" id="res"></p>`, () => {
      const ms = [1, 2, 3].map(n => +$('#m' + n).value).filter(v => v >= 0).map(v => MODELOS[v]);
      const m2 = ms.reduce((s, m) => s + m[1], 0);
      $('#res').innerHTML = `<b>${m2} m²</b> in total<br>${ms.length} ${ms.length === 1 ? 'module' : 'modules'} · from ${usd(m2 * 1000)}`;
    }],
    flete: ['Delivery cost and time', () => `
      <label>Delivery region<select id="a">${opts(ZONAS, z => z[0])}</select></label>
      <label>Model<select id="b">${opts(MODELOS, m => m[0] + ' · ' + m[1] + ' m²')}</select></label>
      <p class="res" id="res"></p>`, () => {
      const z = ZONAS[$('#a').value];
      $('#res').innerHTML = `Estimated shipping <b>${usd(z[1] * FACTOR[$('#b').value])}</b><br><small>Built in 60 to 90 days + ${z[2]} of transport</small>`;
    }]
  };

  return { RUBRO, UI, GRUPOS, NIVELES, DEMOS };
})();
