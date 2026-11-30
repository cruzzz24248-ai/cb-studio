/* CB STUDIO — datos de la propuesta «imobiliárias» (pt). Nivel: 1 básico · 2 intermedio · 3 avanzado. */
window.CB_RUBRO = (() => {
  const $ = (s) => document.querySelector(s);
  const RUBRO = 'imobiliárias';
  const UI = {
    none: 'Você ainda não escolheu nada',
    areas: (a, n) => `${a} de ${n} áreas com a luz acesa`,
    count: n => n + (n === 1 ? ' módulo' : ' módulos'),
    try: 'Testar demo',
    note: 'É uma amostra com valores de exemplo. No seu site usaríamos seus imóveis e condições.',
    msg: (nom, emp, lista, nota) => `Olá, sou ${nom} da ${emp}. Montei a minha seleção para um site imobiliário e tenho interesse nestes módulos:\n\n` + lista.map(n => '• ' + n).join('\n') + (nota ? `\n\n${nota}` : '') + '\n\nPodem montar uma maquete para nós?',
    pop: '★ Mais pedidos',
    presets: [['pop', 'Mais pedidos'], ['1', 'Só o essencial'], ['all', 'Selecionar tudo'], ['0', 'Limpar']],
    send: 'Enviar minha seleção pelo WhatsApp',
    send0: 'Pedir recomendação pelo WhatsApp',
    min: 'Não precisa escolher: pode enviar assim e recomendamos os módulos mais úteis para a sua imobiliária.',
    msg0: (nom, emp, nota) => `Olá, sou ${nom} da ${emp}. Vi a proposta de site para imobiliárias e ainda não escolhi módulos. Podem me recomendar quais fazem mais sentido para nós e montar uma maquete?` + (nota ? `\n\n${nota}` : '')
  };

  const GRUPOS = [
    ['Ferramentas para decidir', [
      ['Busca com filtros', 'Operação, tipo, região e preço: o cliente encontra o imóvel sem precisar escrever para você.', 2, 'bus', 1],
      ['Simulador de parcelas', 'Entrada, prazo e parcela mensal à vista para resolver a dúvida do preço.', 2, 'fin'],
      ['Favoritos e compartilhamento por WhatsApp', 'O cliente salva imóveis e compartilha com a família em um toque.', 1, '', 1],
      ['Botão de WhatsApp em cada imóvel', 'Cada ficha abre uma mensagem pronta com o imóvel de interesse.', 1, '', 1]]],
    ['Catálogo', [
      ['Fichas de imóveis com galeria', 'Uma página por imóvel com fotos, medidas, características e localização.', 1, '', 1],
      ['Mapa de imóveis', 'Cada imóvel localizado no mapa da região.', 2],
      ['Vídeo ou tour 360°', 'Um tour incorporado na ficha para visitar sem sair de casa.', 1],
      ['Ficha em PDF para compartilhar', 'Cada imóvel pronto para baixar, imprimir ou enviar.', 1]]],
    ['Captação', [
      ['Formulário «quero vender ou alugar»', 'Os proprietários deixam seus dados e os do imóvel para uma avaliação.', 2, '', 1],
      ['Formulário que qualifica o interessado', 'Orçamento, região e prazo: chegam contatos prontos para atender.', 2],
      ['Agendar visita pelo WhatsApp', 'O cliente escolhe dia e horário e o pedido chega pronto para você.', 1],
      ['Seção de lançamentos', 'Empreendimentos na planta ou em obra, com unidades e andamento da obra.', 2]]],
    ['Confiança', [
      ['Equipe e registro (CRECI)', 'Quem são, a trajetória e o registro profissional, de forma clara.', 1],
      ['Depoimentos', 'Clientes que compraram ou alugaram com você.', 1],
      ['Perguntas frequentes', 'Responde as dúvidas habituais antes que cheguem por mensagem.', 1]]],
    ['Base técnica', [
      ['Vários idiomas', 'Espanhol, inglês e português, com SEO para cada um.', 2],
      ['SEO local e indexação', 'Para aparecer na sua região: o site enviado ao Google, Search Console e o seu perfil do Google Business.', 1],
      ['Estatísticas de visitas', 'Quais imóveis são mais vistos e de onde chegam os clientes, com opção sem cookies se preferir.', 1]]]
  ];
  const NIVELES = ['', 'Básico', 'Intermediário', 'Avançado'];

  /* ---------- Mini demos (valores de ejemplo, no reales) ---------- */
  const usd = n => 'USD ' + Math.round(n).toLocaleString('pt-BR');
  const PROPS = [['Casa 3 quartos com jardim', 'venda', 'casa', 'Zona norte', 142000], ['Apartamento 2 quartos com varanda', 'venda', 'apartamento', 'Centro', 78000], ['Kitnet mobiliada', 'aluguel', 'apartamento', 'Centro', 450], ['Casa 4 quartos com piscina', 'aluguel', 'casa', 'Zona norte', 1200], ['Terreno 600 m²', 'venda', 'terreno', 'Zona sul', 35000]];
  const rng = (id, t, min, max, step, v) => `<label>${t}: <b id="${id}-o"></b><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
  const sel = (id, t, a) => `<label>${t}<select id="${id}"><option value="">Todos</option>${a.map(x => `<option>${x}</option>`).join('')}</select></label>`;

  const DEMOS = {
    bus: ['Busque um imóvel', () => `${sel('a', 'Operação', ['venda', 'aluguel'])}${sel('b', 'Tipo', ['casa', 'apartamento', 'terreno'])}${sel('c', 'Região', ['Centro', 'Zona norte', 'Zona sul'])}<p class="res" id="res"></p>`, () => {
      const f = ['a', 'b', 'c'].map(i => $('#' + i).value), r = PROPS.filter(p => [1, 2, 3].every((k, j) => !f[j] || p[k] === f[j]));
      $('#res').innerHTML = (r.length ? r.map(p => `<b>${p[0]}</b><br><small>${p[3]} · ${usd(p[4])}${p[1] === 'aluguel' ? ' /mês' : ''}</small>`).join('<br>') : 'Sem resultados com esses filtros');
    }],
    fin: ['Simulador de parcelas', () => `${rng('p', 'Valor do imóvel', 20000, 250000, 1000, 90000)}${rng('q', 'Entrada', 20, 80, 5, 40)}${rng('n', 'Parcelas', 12, 120, 12, 60)}<p class="res" id="res"></p>`, () => {
      const P = +$('#p').value, q = +$('#q').value, n = +$('#n').value, s = P * (1 - q / 100), i = 0.01;
      $('#p-o').textContent = usd(P); $('#q-o').textContent = q + '%'; $('#n-o').textContent = n;
      $('#res').innerHTML = `Entrada <b>${usd(P * q / 100)}</b><br>Parcela mensal <b>${usd(s * i / (1 - Math.pow(1 + i, -n)))}</b><br><small>Juros de exemplo: 1% ao mês</small>`;
    }]
  };

  return { RUBRO, UI, GRUPOS, NIVELES, DEMOS };
})();
