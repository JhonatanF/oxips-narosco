const CITY_ROUTES = {
  Catende: {
    fee: 5,
    freeThreshold: 60,
    info: 'Rota Catende: entrega local no mesmo dia (R$ 5,00 · grátis acima de R$ 60,00) ou retirada sem taxa na fábrica.'
  },
  Caruaru: {
    fee: 8,
    freeThreshold: 75,
    info: 'Rota Caruaru: entregas programadas no Agreste (R$ 8,00 · grátis acima de R$ 75,00) + pontos de venda parceiros.'
  },
  Recife: {
    fee: 10,
    freeThreshold: 90,
    info: 'Rota Recife: entrega metropolitana em 24h (R$ 10,00 · grátis acima de R$ 90,00) ou retirada em empórios parceiros.'
  },
  Maceió: {
    fee: 12,
    freeThreshold: 100,
    info: 'Rota Maceió: entrega semanal Litoral Sul/Orla (R$ 12,00 · grátis acima de R$ 100,00) e reposição para lojistas.'
  }
};

const PRODUCTS = [
  {
    id: 'banana-sal',
    name: 'Chips de Banana-da-Terra Sal Marinho',
    category: 'chips',
    weight: '90g',
    tag: 'Mais pedido',
    price: 12.9,
    description: 'Lâminas finas e crocantes preparadas artesanalmente, sem conservantes nem aromatizantes artificiais.',
    color: '#E5A018',
    labelBg: '#D95D1E'
  },
  {
    id: 'macaxeira',
    name: 'Chips de Macaxeira Crocante',
    category: 'chips',
    weight: '90g',
    tag: 'Sabor regional',
    price: 11.9,
    description: 'Raiz selecionada com toque leve de sal marinho, ideal para acompanhar pastas, guacamole ou lanches rápidos.',
    color: '#F0C75E',
    labelBg: '#2F5630'
  },
  {
    id: 'batata-doce',
    name: 'Chips de Batata-Doce Roxa & Ervas',
    category: 'chips',
    weight: '90g',
    tag: 'Linha natural',
    price: 13.5,
    description: 'Corte artesanal com ervas finas naturais, textura firme e sabor adocicado equilibrado.',
    color: '#C8743A',
    labelBg: '#6B3420'
  },
  {
    id: 'banana-paprica',
    name: 'Chips de Banana-da-Terra Páprica Defumada',
    category: 'chips',
    weight: '90g',
    tag: 'Para petiscar',
    price: 13.5,
    description: 'Levemente defumado com páprica natural — destaque nos encontros com amigos e harmonização com bebidas.',
    color: '#D95D1E',
    labelBg: '#9B340E'
  },
  {
    id: 'combo-vinho',
    name: 'Combo Noite do Vinho & Amigas',
    category: 'combos',
    weight: '4 pacotes (360g)',
    tag: 'Inspirado nos Reels',
    price: 46.0,
    description: 'Seleção pronta para receber em casa: 2 Bananas Sal Marinho, 1 Macaxeira e 1 Páprica Defumada na sacola kraft.',
    color: '#E5A018',
    labelBg: '#1F1916'
  },
  {
    id: 'caixa-b2b',
    name: 'Caixa Degustação Lojista B2B',
    category: 'b2b',
    weight: '24 pacotes (90g)',
    tag: 'Para revendedores',
    price: 192.0,
    description: 'Mix sortido de alto giro (R$ 8,00/un. no atacado) com display kraft e material de ponto de venda.',
    color: '#2F5630',
    labelBg: '#D95D1E'
  }
];

const REGIONS = {
  agreste: {
    title: 'Corredor 1: Origem & Agreste (Catende · Palmares · Caruaru · Gravatá)',
    summary: 'Aproveita a proximidade direta da fábrica em Catende para validar densidade de pontos de venda com frete enxuto e reposição rápida.',
    points: [
      'Alvos prioritários: empórios regionais, lojas de produtos naturais, delicatessens e cafeterias de fim de semana em Gravatá e Caruaru.',
      'Argumento-chave: produto artesanal produzido na Mata Sul/Agreste pernambucano, giro rápido no caixa e apoio no destaque "Onde estamos".',
      'Operação Narosco: rota fixa semanal automatizada avisando os lojistas 48h antes da saída do veículo para consolidar pedidos.'
    ],
    offer: 'Kit de entrada: Caixa mista de 24 pacotes + reposição programada a cada 15 dias.',
    targetPartners: '15 a 25 lojas',
    margin: '38% a 45%'
  },
  recife: {
    title: 'Corredor 2: Grande Recife (Recife · Olinda · Jaboatão)',
    summary: 'Principal polo de consumo saudável e encontros sociais — conectado diretamente ao posicionamento de Reels como "Ôxips combina com vinho".',
    points: [
      'Alvos prioritários: adegas/wine bars, empórios saudáveis em Casa Forte, Graças, Espinheiro e Boa Viagem, além de minimercados de condomínio.',
      'Argumento-chave: alternativa limpa aos salgadinhos ultraprocessados para harmonizar com vinhos, cervejas artesanais e tábuas.',
      'Operação Narosco: agente B2C no WhatsApp redireciona quem pede 1 ou 2 pacotes urgentes para o empório parceiro mais próximo.'
    ],
    offer: 'Entrada com teste de 15 dias em adegas + post collab de ativação no bairro.',
    targetPartners: '20 a 35 lojas',
    margin: '35% a 42%'
  },
  alagoas: {
    title: 'Corredor 3: Litoral & Interior de Alagoas (Maceió · Marechal · Arapiraca)',
    summary: 'Maceió já está ativa na bio da Ôxips; o foco é transformar entregas pontuais em vitrines permanentes em zonas turísticas e de alto fluxo.',
    points: [
      'Alvos prioritários: conveniências de orla (Ponta Verde, Pajuçara, Jatiúca), pousadas boutique, beach clubs e lojas de gastronomia nordestina.',
      'Argumento-chave: snack leve com identidade nordestina autêntica, fácil de transportar e sem conservantes artificiais.',
      'Operação Narosco: consolidação automática de pedidos B2B + B2C antes da rota semanal para reduzir custo logístico por pacote.'
    ],
    offer: 'Lote inicial de 24 ou 48 pacotes com display de balcão em papel kraft.',
    targetPartners: '12 a 20 lojas',
    margin: '35% a 42%'
  },
  nordeste: {
    title: 'Corredor 4: Expansão Nordeste (Campina Grande · João Pessoa · Natal · Aracaju)',
    summary: 'Próxima onda escalável usando a base da Narosco em Campina Grande - PB como cabeça de ponte para testar novas capitais sem abrir filial.',
    points: [
      'Alvos prioritários: redes de empórios regionais, distribuidores de alimentos naturais e cafeterias universitárias/executivas.',
      'Argumento-chave: validação prévia em 4 cidades de PE/AL e atendimento digital pronto para gerar demanda local para o lojista.',
      'Operação Narosco: prospecção ativa automatizada por cidade via Google Maps + envio de caixa amostra apenas para leads pré-qualificados.'
    ],
    offer: 'Programa Pioneiro Regional: exclusividade inicial por bairro para os 5 primeiros parceiros da cidade.',
    targetPartners: '30+ lojas',
    margin: '35% a 45%'
  }
};

const PARTNER_SCRIPTS = {
  emporio: `Olá, [Nome do Responsável]! Tudo bem? Aqui é da Ôxips — fábrica artesanal de chips naturais de Catende (já atendendo Caruaru, Recife e Maceió).

Vi o trabalho do [Nome do Empório] e notei que vocês valorizam snacks limpos, sem conservantes nem aromatizantes artificiais.

Preparamos uma Caixa Degustação B2B (24 pacotes sortidos de banana-da-terra, macaxeira e batata-doce) com margem de até 42% e divulgação do seu ponto no nosso Instagram (@oxips_).

Posso te enviar nossa tabela rápida de atacado por aqui para você avaliar sem compromisso?`,
  adega: `Oi, [Nome]! Tudo bem? Aqui é da Ôxips (chips artesanais naturais do Nordeste).

Vimos que nossos clientes em Recife e Caruaru consomem muito nossos chips de banana-da-terra e páprica defumada justamente acompanhando vinhos e tábuas de petisco.

Queremos testar um expositor enxuto no balcão da [Nome da Adega/Bar] com condição especial de entrada para parceiros do bairro — giro rápido e zero preparo na cozinha.

Faz sentido eu mandar a condição de teste para você dar uma olhada?`,
  cafe: `Olá, [Nome]! Tudo bem? Somos da Ôxips, fábrica artesanal de chips naturais sem conservantes.

Estamos selecionando cafeterias e pousadas parceiras em [Cidade] para oferecer um snack nordestino crocante e pronto para consumo no balcão ou frigobar.

Além da margem de revenda, incluímos a [Nome da Empresa] no nosso roteiro "Onde estamos" e direcionamos clientes da região que chamam nosso atendimento no WhatsApp.

Posso te passar os valores da caixa inicial de 24 unidades?`
};

const SIMULATOR_SCENARIOS = {
  'b2c-noite': [
    { from: 'user', text: 'Oi! Tô em Recife, vocês entregam hoje à noite e quanto tá o chip de banana?' },
    {
      from: 'bot',
      text: `Oi! Aqui é o atendente digital da Ôxips 🌵\n\nEm Recife trabalhamos com:\n• Banana-da-Terra Sal Marinho (90g): R$ 12,90\n• Banana-da-Terra Páprica (90g): R$ 13,50\n• Combo Noite do Vinho (4 un.): R$ 46,00\n\nEntregas programadas em Recife em até 24h (taxa fixa R$ 10,00 ou grátis acima de R$ 90,00). Se quiser pra já, também indico o parceiro mais próximo do seu bairro!\n\nQual sabor você quer garantir?`
    }
  ],
  'b2b-maceio': [
    { from: 'user', text: 'Tenho um empório na Ponta Verde em Maceió e queria revender Ôxips.' },
    {
      from: 'bot',
      text: `Que massa! Adoramos novos parceiros em Maceió 📦\n\nPara lojistas trabalhamos com a Caixa Degustação B2B (24 pacotes de 90g sortidos — sem conservantes):\n• Valor atacado: R$ 192,00 (R$ 8,00/un.)\n• Margem sugerida na prateleira: 38% a 42%\n• Bônus: sua loja entra no nosso destaque "Onde estamos" + post collab.\n\nQual o nome do seu empório para eu gerar a tabela completa e já reservar na próxima rota de Maceió?`
    }
  ],
  'caruaru-pdv': [
    { from: 'user', text: 'Onde compro Ôxips presencialmente em Caruaru ou posso pedir por aqui?' },
    {
      from: 'bot',
      text: `Em Caruaru você escolhe o que for mais rápido 🙂\n\n1) Pedir direto por aqui: entrega agendada no Agreste por R$ 8,00 (grátis acima de R$ 75,00) com pagamento no PIX.\n2) Retirar em ponto parceiro: me diz seu bairro que eu te passo a loja mais próxima com estoque confirmado.\n\nQuer montar seu kit agora em poucos cliques?`
    }
  ]
};

const state = {
  city: 'Catende',
  category: 'all',
  payment: 'pix',
  cart: {}
};

function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function buildBagSvg(accentColor, labelColor) {
  return `
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <rect x="20" y="10" width="56" height="76" rx="10" fill="#FFFDF8" stroke="#D8C9B5" stroke-width="2"/>
      <path d="M24 18h48" stroke="#E4D8C8" stroke-width="2" stroke-dasharray="3 3"/>
      <circle cx="38" cy="64" r="9" fill="${accentColor}" opacity="0.88"/>
      <circle cx="52" cy="67" r="10" fill="${accentColor}"/>
      <circle cx="60" cy="58" r="8" fill="#F4C14E"/>
      <rect x="26" y="25" width="44" height="24" rx="6" fill="${labelColor}"/>
      <text x="48" y="41" text-anchor="middle" fill="#FFFDF8" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="10">ÔXIPS</text>
    </svg>
  `;
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  const visible = PRODUCTS.filter((p) => state.category === 'all' || p.category === state.category);

  grid.innerHTML = visible
    .map((product) => {
      const qty = state.cart[product.id] || 0;
      const actionHtml =
        qty > 0
          ? `
            <div class="stepper" aria-label="Quantidade de ${product.name}">
              <button type="button" data-action="dec" data-id="${product.id}" aria-label="Diminuir quantidade">-</button>
              <span>${qty}</span>
              <button type="button" data-action="inc" data-id="${product.id}" aria-label="Aumentar quantidade">+</button>
            </div>
          `
          : `<button type="button" class="btn-add" data-action="inc" data-id="${product.id}">Adicionar</button>`;

      return `
        <article class="product-card">
          <div class="product-art">
            ${buildBagSvg(product.color, product.labelBg)}
            <span class="product-tag">${product.tag}</span>
          </div>
          <div class="product-body">
            <h3>${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <p class="product-meta">${product.weight} · Sem conservantes artificiais</p>
            <div class="product-footer">
              <span class="product-price">${formatBRL(product.price)}</span>
              ${actionHtml}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function updateCityUI() {
  const route = CITY_ROUTES[state.city];
  document.getElementById('city-route-info').textContent = route.info;
  document.getElementById('drawer-city-label').textContent = `Praça selecionada: ${state.city}`;
  document.getElementById('cart-city-name').textContent = state.city;
  document.querySelectorAll('.city-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.city === state.city);
  });
}

function getCartEntries() {
  return Object.entries(state.cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === id);
      return { product, qty };
    })
    .filter((entry) => Boolean(entry.product));
}

function renderCart() {
  const entries = getCartEntries();
  const totalCount = entries.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-count').textContent = totalCount;

  const container = document.getElementById('cart-items-container');
  const footer = document.getElementById('cart-footer');

  if (entries.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <strong>Seu carrinho está vazio</strong>
        <p>Adicione qualquer sabor ou use um dos atalhos de 1 clique na vitrine para testar o checkout.</p>
      </div>
    `;
    footer.hidden = true;
    return;
  }

  footer.hidden = false;
  container.innerHTML = entries
    .map(
      ({ product, qty }) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${product.name}</div>
          <div class="cart-item-price">${qty} × ${formatBRL(product.price)} = <strong>${formatBRL(product.price * qty)}</strong></div>
        </div>
        <div class="cart-item-actions">
          <div class="stepper">
            <button type="button" data-action="dec" data-id="${product.id}" aria-label="Remover 1">-</button>
            <span>${qty}</span>
            <button type="button" data-action="inc" data-id="${product.id}" aria-label="Adicionar 1">+</button>
          </div>
          <button type="button" class="btn-remove" data-action="remove" data-id="${product.id}">Excluir</button>
        </div>
      </div>
    `
    )
    .join('');

  const subtotal = entries.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  const route = CITY_ROUTES[state.city];
  const freeShippingReached = subtotal >= route.freeThreshold;
  const shipping = freeShippingReached ? 0 : route.fee;
  const discount = state.payment === 'pix' ? subtotal * 0.05 : 0;
  const total = subtotal + shipping - discount;

  const remaining = Math.max(0, route.freeThreshold - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / route.freeThreshold) * 100));
  document.getElementById('shipping-hint-text').textContent = freeShippingReached
    ? `Frete grátis liberado para ${state.city}!`
    : `Faltam ${formatBRL(remaining)} para frete grátis em ${state.city}`;
  document.getElementById('shipping-progress').style.width = `${progressPct}%`;

  document.getElementById('cart-subtotal').textContent = formatBRL(subtotal);
  document.getElementById('cart-shipping').textContent = shipping === 0 ? 'Grátis' : formatBRL(shipping);
  document.getElementById('discount-row').hidden = discount === 0;
  document.getElementById('cart-discount').textContent = `- ${formatBRL(discount)}`;
  document.getElementById('cart-total').textContent = formatBRL(total);
}

function changeQuantity(id, delta) {
  const next = Math.max(0, (state.cart[id] || 0) + delta);
  if (next === 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = next;
  }
  document.getElementById('order-preview').hidden = true;
  renderProducts();
  renderCart();
}

function openDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  backdrop.hidden = false;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  drawer.focus();
}

function closeDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  backdrop.hidden = true;
}

function applyQuickKit(kitKey) {
  if (kitKey === 'degustacao') {
    changeQuantity('banana-sal', 1);
    changeQuantity('macaxeira', 1);
    changeQuantity('batata-doce', 1);
  } else if (kitKey === 'vinho') {
    changeQuantity('combo-vinho', 1);
  } else if (kitKey === 'lojista') {
    changeQuantity('caixa-b2b', 1);
  }
  openDrawer();
}

function renderRegion(regionKey) {
  const region = REGIONS[regionKey];
  const panel = document.getElementById('region-detail-panel');
  panel.innerHTML = `
    <div>
      <h3>${region.title}</h3>
      <p class="region-summary">${region.summary}</p>
      <ul class="region-points">
        ${region.points.map((pt) => `<li>${pt}</li>`).join('')}
      </ul>
    </div>
    <div class="region-offer-card">
      <strong>Oferta de entrada recomendada</strong>
      <p>${region.offer}</p>
      <div class="region-kpis">
        <div class="region-kpi">
          <span>Meta de parceiros</span>
          <strong>${region.targetPartners}</strong>
        </div>
        <div class="region-kpi">
          <span>Margem ao lojista</span>
          <strong>${region.margin}</strong>
        </div>
      </div>
    </div>
  `;

  document.querySelectorAll('.region-tab').forEach((tab) => {
    const active = tab.dataset.region === regionKey;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });
}

function renderScript(scriptKey) {
  document.getElementById('script-preview').textContent = PARTNER_SCRIPTS[scriptKey];
  document.getElementById('copy-feedback').textContent = '';
  document.querySelectorAll('.script-tab').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.script === scriptKey);
  });
}

function updateCalculator() {
  const partners = Number(document.getElementById('input-partners').value);
  const boxes = Number(document.getElementById('input-boxes').value);
  const boxPrice = Number(document.getElementById('input-box-price').value);

  document.getElementById('val-partners').textContent = partners;
  document.getElementById('val-boxes').textContent = boxes;
  document.getElementById('val-box-price').textContent = formatBRL(boxPrice).replace(',00', '');

  const monthly = partners * boxes * boxPrice;
  const annual = monthly * 12;
  const units = partners * boxes * 24;

  document.getElementById('calc-monthly').textContent = formatBRL(monthly).replace(',00', '');
  document.getElementById('calc-annual').textContent = formatBRL(annual).replace(',00', '');
  document.getElementById('calc-units').textContent = `${units.toLocaleString('pt-BR')} pacotes`;
}

function renderSimulator(simKey) {
  const messages = SIMULATOR_SCENARIOS[simKey];
  const chatLog = document.getElementById('sim-chat-log');
  chatLog.innerHTML = messages
    .map((m) => `<div class="chat-bubble ${m.from}">${m.text}</div>`)
    .join('');

  document.querySelectorAll('.sim-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.sim === simKey);
  });
}

function buildOrderMessage() {
  const entries = getCartEntries();
  const name = document.getElementById('customer-name').value.trim() || 'Cliente';
  const neighborhood = document.getElementById('customer-neighborhood').value.trim() || 'A combinar';
  const subtotal = entries.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  const route = CITY_ROUTES[state.city];
  const shipping = subtotal >= route.freeThreshold ? 0 : route.fee;
  const discount = state.payment === 'pix' ? subtotal * 0.05 : 0;
  const total = subtotal + shipping - discount;

  const lines = entries.map(({ product, qty }) => `- ${qty}x ${product.name} (${formatBRL(product.price * qty)})`);

  return [
    `Olá Ôxips! Quero finalizar meu pedido:`,
    `Nome: ${name}`,
    `Cidade: ${state.city} · Bairro: ${neighborhood}`,
    `Pagamento: ${state.payment === 'pix' ? 'PIX (5% off)' : 'Cartão / Link'}`,
    ``,
    ...lines,
    ``,
    `Entrega: ${shipping === 0 ? 'Grátis' : formatBRL(shipping)}`,
    `Total estimado: ${formatBRL(total)}`
  ].join('\n');
}

function buildProposalSummary() {
  const partners = Number(document.getElementById('input-partners').value);
  const boxes = Number(document.getElementById('input-boxes').value);
  const boxPrice = Number(document.getElementById('input-box-price').value);
  const monthlyB2B = partners * boxes * boxPrice;

  return [
    `PROPOSTA DE CRESCIMENTO — NAROSCO × ÔXIPS`,
    ``,
    `1. Diagnóstico atual (@oxips_):`,
    `- Marca artesanal forte e 4 praças ativas (Catende, Caruaru, Recife e Maceió), mas sem link na bio e dependendo 100% de pedidos manuais no Direct.`,
    ``,
    `2. Entregáveis recomendados:`,
    `- Loja Express com carrinho em 3 cliques e checkout direto no WhatsApp por cidade.`,
    `- Agente IA 24/7 com tabela determinística de preços (B2C + B2B) e fechamento via PIX.`,
    `- Máquina de captação de parceiros regionais (empórios, adegas, cafeterias e conveniências).`,
    `- Agente de Social Media (bboost) com aprovação em 1 clique para manter consistência semanal.`,
    ``,
    `3. Potencial simulado no B2B:`,
    `- ${partners} parceiros × ${boxes} caixas/mês (${formatBRL(boxPrice)}/cx) = ${formatBRL(monthlyB2B)}/mês recorrentes.`
  ].join('\n');
}

async function copyText(text, feedbackEl) {
  try {
    await navigator.clipboard.writeText(text);
    feedbackEl.textContent = 'Copiado!';
  } catch {
    feedbackEl.textContent = 'Texto pronto para copiar manualmente.';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCityUI();
  renderCart();
  renderRegion('agreste');
  renderScript('emporio');
  updateCalculator();
  renderSimulator('b2c-noite');

  document.querySelectorAll('.city-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.city = btn.dataset.city;
      updateCityUI();
      renderCart();
    });
  });

  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.category;
      document.querySelectorAll('.cat-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderProducts();
    });
  });

  document.querySelectorAll('[data-quick-kit]').forEach((btn) => {
    btn.addEventListener('click', () => applyQuickKit(btn.dataset.quickKit));
  });

  document.getElementById('product-grid').addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === 'inc') changeQuantity(id, 1);
    if (action === 'dec') changeQuantity(id, -1);
  });

  document.getElementById('cart-items-container').addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === 'inc') changeQuantity(id, 1);
    if (action === 'dec') changeQuantity(id, -1);
    if (action === 'remove') changeQuantity(id, -999);
  });

  document.querySelectorAll('.pay-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.payment = btn.dataset.pay;
      document.querySelectorAll('.pay-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.getElementById('order-preview').hidden = true;
      renderCart();
    });
  });

  document.getElementById('open-cart-btn').addEventListener('click', openDrawer);
  document.getElementById('close-cart-btn').addEventListener('click', closeDrawer);
  document.getElementById('cart-backdrop').addEventListener('click', closeDrawer);

  document.getElementById('checkout-form').addEventListener('submit', (event) => {
    event.preventDefault();
    if (getCartEntries().length === 0) return;
    document.getElementById('order-preview-text').textContent = buildOrderMessage();
    document.getElementById('order-preview').hidden = false;
  });

  document.getElementById('copy-order-btn').addEventListener('click', () => {
    const msg = document.getElementById('order-preview-text').textContent;
    const btn = document.getElementById('copy-order-btn');
    navigator.clipboard?.writeText(msg).then(() => {
      btn.textContent = 'Copiado!';
      setTimeout(() => {
        btn.textContent = 'Copiar';
      }, 1800);
    });
  });

  document.querySelectorAll('.region-tab').forEach((tab) => {
    tab.addEventListener('click', () => renderRegion(tab.dataset.region));
  });

  document.querySelectorAll('.script-tab').forEach((tab) => {
    tab.addEventListener('click', () => renderScript(tab.dataset.script));
  });

  document.getElementById('copy-script-btn').addEventListener('click', () => {
    copyText(
      document.getElementById('script-preview').textContent,
      document.getElementById('copy-feedback')
    );
  });

  ['input-partners', 'input-boxes', 'input-box-price'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateCalculator);
  });

  document.querySelectorAll('.sim-btn').forEach((btn) => {
    btn.addEventListener('click', () => renderSimulator(btn.dataset.sim));
  });

  const modal = document.getElementById('proposal-modal');
  const modalBackdrop = document.getElementById('proposal-backdrop');

  function closeProposalModal() {
    modal.hidden = true;
    modalBackdrop.hidden = true;
  }

  document.getElementById('open-proposal-summary').addEventListener('click', () => {
    document.getElementById('proposal-summary-text').textContent = buildProposalSummary();
    document.getElementById('proposal-copy-feedback').textContent = '';
    modalBackdrop.hidden = false;
    modal.hidden = false;
  });

  document.getElementById('close-proposal-btn').addEventListener('click', closeProposalModal);
  modalBackdrop.addEventListener('click', closeProposalModal);

  document.getElementById('copy-proposal-btn').addEventListener('click', () => {
    copyText(
      document.getElementById('proposal-summary-text').textContent,
      document.getElementById('proposal-copy-feedback')
    );
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDrawer();
      closeProposalModal();
    }
  });
});
