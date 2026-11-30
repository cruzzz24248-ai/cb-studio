/* CB STUDIO — datos de la propuesta «real estate» (en). Nivel: 1 básico · 2 intermedio · 3 avanzado. */
window.CB_RUBRO = (() => {
  const $ = (s) => document.querySelector(s);
  const RUBRO = 'real estate';
  const UI = {
    none: 'You haven’t picked anything yet',
    areas: (a, n) => `${a} of ${n} areas lit up`,
    count: n => n + (n === 1 ? ' module' : ' modules'),
    try: 'Try demo',
    note: 'This is a sample with example values. On your site it would use your properties and terms.',
    msg: (nom, emp, lista, nota) => `Hi, I’m ${nom} from ${emp}. I built my selection for a real estate website and I’m interested in these modules:\n\n` + lista.map(n => '• ' + n).join('\n') + (nota ? `\n\n${nota}` : '') + '\n\nCould you put together a mockup for us?',
    pop: '★ Most requested',
    presets: [['pop', 'Most requested'], ['1', 'Essentials only'], ['all', 'Select all'], ['0', 'Clear']],
    send: 'Send my selection on WhatsApp',
    send0: 'Ask for recommendations on WhatsApp',
    min: 'No need to pick: you can send it as is and we’ll recommend the most useful modules for your agency.',
    msg0: (nom, emp, nota) => `Hi, I’m ${nom} from ${emp}. I saw the real estate website proposal and haven’t picked modules yet. Could you recommend which ones make the most sense for us and put together a mockup?` + (nota ? `\n\n${nota}` : ''),
    sg: { v: 'FOR SALE', a: 'FOR RENT', p: 'OFF-PLAN', l: 'SHOP' },
    tiposT: 'A website that shows every property',
    tiposP: 'Houses, apartments, land, shops and new developments: each type deserves its own path on the site.',
    tipos: [['Houses', 'With garden, garage and for-sale sign'], ['Apartments', 'With balcony, listing page and direct inquiry'], ['Land', 'Lots with sizes and location'], ['Shops', 'Commercial, for rent or sale'], ['New developments', 'Off-plan and under construction, with progress']],
    demosT: 'Try what your customer would see',
    demosP: 'Three tools that can live on your site. Tap and play with the values.',
    cards: [['bus', 'Search with filters', 'Pick operation, type and area and see properties instantly.'], ['fin', 'Payment simulator', 'Move down payment and installments and see the monthly cost.'], ['fav', 'Favorites and sharing', 'Save properties with one tap and share them on WhatsApp.']]
  };

  const GRUPOS = [
    ['Tools to decide', [
      ['Search with filters', 'Operation, type, area and price: customers find the property without messaging you.', 2, 'bus', 1],
      ['Payment simulator', 'Down payment, term and monthly installment at a glance to settle the price question.', 2, 'fin'],
      ['Favorites and sharing on WhatsApp', 'Customers save properties and share them with family in one tap.', 1, '', 1],
      ['WhatsApp button on every property', 'Each listing opens a ready-made message about the property of interest.', 1, '', 1]]],
    ['Listings', [
      ['Property pages with gallery', 'One page per property with photos, sizes, features and location.', 1, '', 1],
      ['Property map', 'Each property placed on the map of the area.', 2],
      ['Video or 360° tour', 'An embedded tour on the listing page to visit without leaving home.', 1],
      ['Shareable PDF sheet', 'Each property ready to download, print or send.', 1]]],
    ['Lead capture', [
      ['“I want to sell or rent” form', 'Owners leave their details and the property’s for a valuation.', 2, '', 1],
      ['Form that qualifies the buyer', 'Budget, area and timeline: inquiries arrive ready to handle.', 2],
      ['Book a visit on WhatsApp', 'The customer picks a day and time and the request reaches you ready-made.', 1],
      ['New developments section', 'Off-plan or under-construction projects, with units and construction progress.', 2]]],
    ['Trust', [
      ['Team and license', 'Who you are, your track record and your professional license, shown clearly.', 1],
      ['Testimonials', 'Clients who bought or rented with you.', 1],
      ['Frequently asked questions', 'Answers the usual doubts before they arrive as messages.', 1]]],
    ['Technical base', [
      ['Multiple languages', 'Spanish, English and Portuguese, with SEO for each.', 2],
      ['Local SEO and indexing', 'To show up in your area: the site sent to Google, Search Console and your Google Business profile.', 1],
      ['Visit statistics', 'Which properties get viewed most and where visitors come from, with a cookie-free option if you prefer.', 1]]]
  ];
  const NIVELES = ['', 'Basic', 'Intermediate', 'Advanced'];

  /* ---------- Mini demos (valores de ejemplo, no reales) ---------- */
  const usd = n => 'USD ' + Math.round(n).toLocaleString('en-US');
  const PROPS = [['House, 3 bedrooms with garden', 'sale', 'house', 'North side', 142000], ['Apartment, 2 rooms with balcony', 'sale', 'apartment', 'Downtown', 78000], ['Furnished studio apartment', 'rent', 'apartment', 'Downtown', 450], ['House, 4 bedrooms with pool', 'rent', 'house', 'North side', 1200], ['Land, 600 m²', 'sale', 'land', 'South side', 35000]];
  const rng = (id, t, min, max, step, v) => `<label>${t}: <b id="${id}-o"></b><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
  const sel = (id, t, a) => `<label>${t}<select id="${id}"><option value="">All</option>${a.map(x => `<option>${x}</option>`).join('')}</select></label>`;

  const DEMOS = {
    bus: ['Search for a property', () => `${sel('a', 'Operation', ['sale', 'rent'])}${sel('b', 'Type', ['house', 'apartment', 'land'])}${sel('c', 'Area', ['Downtown', 'North side', 'South side'])}<p class="res" id="res"></p>`, () => {
      const f = ['a', 'b', 'c'].map(i => $('#' + i).value), r = PROPS.filter(p => [1, 2, 3].every((k, j) => !f[j] || p[k] === f[j]));
      $('#res').innerHTML = (r.length ? r.map(p => `<b>${p[0]}</b><br><small>${p[3]} · ${usd(p[4])}${p[1] === 'rent' ? ' /mo' : ''}</small>`).join('<br>') : 'No results with those filters');
    }],
    fin: ['Payment simulator', () => `${rng('p', 'Property value', 20000, 250000, 1000, 90000)}${rng('q', 'Down payment', 20, 80, 5, 40)}${rng('n', 'Installments', 12, 120, 12, 60)}<p class="res" id="res"></p>`, () => {
      const P = +$('#p').value, q = +$('#q').value, n = +$('#n').value, s = P * (1 - q / 100), i = 0.01;
      $('#p-o').textContent = usd(P); $('#q-o').textContent = q + '%'; $('#n-o').textContent = n;
      $('#res').innerHTML = `Down payment <b>${usd(P * q / 100)}</b><br>Monthly installment <b>${usd(s * i / (1 - Math.pow(1 + i, -n)))}</b><br><small>Example interest: 1% per month</small>`;
    }],
    fav: ['Your favorites', () => PROPS.map((p, i) => `<label class="fv"><input type="checkbox" value="${i}"> ♥ ${p[0]} <small>${p[3]} · ${usd(p[4])}</small></label>`).join('') + '<p class="res" id="res"></p>', () => {
      const n = [...document.querySelectorAll('.fv input:checked')].map(i => PROPS[+i.value][0]);
      $('#res').innerHTML = n.length ? `Saved <b>${n.length}</b><br><a href="https://wa.me/?text=${encodeURIComponent('Check out these properties:\n' + n.join('\n'))}" target="_blank" rel="noopener">Share on WhatsApp</a>` : 'Tap a heart to save';
    }]
  };

  return { RUBRO, UI, GRUPOS, NIVELES, DEMOS };
})();
