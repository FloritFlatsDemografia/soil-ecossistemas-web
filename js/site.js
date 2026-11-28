/* ===== Contato: mude aqui e vale para o site inteiro ===== */
const CONTATO = {
  whatsapp: '5543991415034',              // só números, com 55 + DDD
  telefone: '(43) 99141-5034',
  email: 'leonardo-rodrigo1@hotmail.com',
  instagram: 'https://www.instagram.com/soil.ecossistemas/'
};

/* ===== Projetos: cada item vira um card e uma ficha =====
   fotos: nomes em img/ sem extensão (precisa existir nome.webp e nome-sm.webp)
   cat: jardins | pomares | arvores | manutencao */
const PROJETOS = [
  { id:'jardim-muro-verde', cat:'jardins', grande:true,
    titulo:'Canteiro de folhagens contornando o gramado', onde:'Residência em Londrina',
    texto:'Canteiro sinuoso ao longo do muro, com folhagens em alturas diferentes e bordas em pedrisco branco. A cliente mandou depois: "Está lindo mesmo! Estamos amando."',
    fotos:['cliente-3','cliente-2','hero-jardim','cliente-4','cliente-5'], plantas:[] },
  { id:'jardim-oriental', cat:'jardins',
    titulo:'Jardim oriental', onde:'Residência em Londrina',
    texto:'Bambus para dar altura e privacidade, podocarpos e buxinhos podados em bola e pedras naturais com lanterna japonesa.',
    fotos:['oriental-1','oriental-2','oriental-3','oriental-4'],
    plantas:[['Bambu celestial','Nandina domestica'],['Bambu mossô','Phyllostachys edulis'],['Podocarpo','Podocarpus macrophyllus'],['Buxinho','Buxus sempervirens'],['Pedras naturais','']] },
  { id:'pomar-ecovilas', cat:'pomares',
    titulo:'Pomar em condomínio fechado', onde:'Ecovilas do Lago',
    texto:'Implantação de pomar com frutíferas de quase vinte espécies em um único terreno, com coroamento individual em cada muda.',
    fotos:['pomar-1','pomar-2','pomar-3','pomar-4'],
    plantas:[['Maracujá azedo e doce',''],['Limão-siciliano, cravo e galego',''],['Tangerina murcote',''],['Lima-da-pérsia',''],['Carambola',''],['Nêspera',''],['Jabuticaba',''],['Framboesa',''],['Mirtilo',''],['Acerola',''],['Caju',''],['Amora',''],['Cereja',''],['Laranja-lima',''],['Pera','']] },
  { id:'arborizacao-loteamento', cat:'arvores',
    titulo:'Arborização das ruas de um loteamento', onde:'Loteamento em Londrina',
    texto:'Plantio de 260 árvores nas calçadas de um loteamento novo, com ipês de quatro cores e outras espécies nativas e ornamentais.',
    fotos:['arborizacao-1','arborizacao-2','arborizacao-3','arborizacao-4'],
    plantas:[['Ipê-branco','Tabebuia roseoalba'],['Ipê-amarelo','Handroanthus sp.'],['Ipê-rosa','Handroanthus heptaphyllus'],['Ipê-roxo','Handroanthus impetiginosus'],['Carobinha',''],['Alecrim-de-campinas','Holocalyx balansae'],['Jacarandá-de-minas','Jacaranda cuspidifolia'],['Sibipiruna','Cenostigma pluviosum'],['Resedá-gigante','Lagerstroemia speciosa']] },
  { id:'oliveiras', cat:'arvores',
    titulo:'Oliveiras de 30 anos e cerca viva', onde:'Terreno em Londrina',
    texto:'Transplante de duas oliveiras adultas e plantio de lágrimas-de-cristo junto à grade, para que a trepadeira cubra e reduza a visão de fora para dentro.',
    fotos:['oliveiras-1','oliveiras-2','oliveiras-3','oliveiras-4'],
    plantas:[['Oliveira (2, cerca de 30 anos)','Olea europaea'],['Lágrima-de-cristo (15)','Clerodendrum thomsoniae']] },
  { id:'terreno-3000', cat:'jardins', grande:true,
    titulo:'Projeto e implantação em terreno de 3.000 m²', onde:'Residência em Londrina',
    texto:'Do projeto no papel à obra: 1.500 m² de grama-esmeralda e sete palmeiras rabo-de-raposa acompanhando a casa.',
    fotos:['terreno-2','terreno-1','terreno-3','terreno-4','terreno-projeto'],
    plantas:[['Palmeira rabo-de-raposa (7)','Wodyetia bifurcata'],['Grama-esmeralda (1.500 m²)','Zoysia japonica']] },
  { id:'baixa-manutencao', cat:'jardins',
    titulo:'Jardim de baixa manutenção', onde:'Residência em Londrina',
    texto:'Canteiros cobertos com pedra branca e plantas resistentes, que pedem pouca água e pouca poda.',
    fotos:['baixa-manutencao-1','baixa-manutencao-2'],
    plantas:[['Bromélia-imperial','Alcantarea imperialis'],['Cróton','Codiaeum variegatum'],['Alpínia','Alpinia purpurata'],['Singônio','Syngonium podophyllum'],['Ráfia','Rhapis excelsa'],['Espada-de-são-jorge','Dracaena trifasciata'],['Clorofito','Chlorophytum comosum']] },
  { id:'composicao-muro', cat:'jardins',
    titulo:'Composição de muro', onde:'Residência em Londrina',
    texto:'Podocarpos em linha para cobrir o muro, alpínias embaixo e palmeiras para dar altura.',
    fotos:['muro-1','muro-2','muro-3','muro-4'],
    plantas:[['Podocarpo','Podocarpus macrophyllus'],['Alpínia vermelha','Alpinia purpurata'],['Helicônia','Heliconia rostrata'],['Palmeira rabo-de-raposa','Wodyetia bifurcata']] },
  { id:'bromelias', cat:'jardins',
    titulo:'Canteiro de bromélias e monstera', onde:'Residência em Londrina',
    texto:'Canteiro de meia-sombra com bromélias de flor vermelha e monstera variegata.',
    fotos:['bromelias-1','bromelias-2','bromelias-3','bromelias-4'],
    plantas:[['Monstera Thai Constellation','Monstera deliciosa'],['Bromélia tocha-de-fogo','Guzmania sp.'],['Bromélia estrela-escarlate','Guzmania lingulata'],['Bromélia guzmânia variegata','Guzmania sp.'],['Filodendro','Philodendron squamiferum']] },
  { id:'floreira-60', cat:'jardins',
    titulo:'Floreira de 60 m² com gotejamento', onde:'Residência em Londrina',
    texto:'Floreira grande com irrigação por gotejamento e acabamento em casca de pinus.',
    fotos:['floreira-1','floreira-2'],
    plantas:[['Russélia vermelha pendente','Russelia equisetiformis'],['Grama-amendoim','Arachis repens'],['Rabo-de-gato','Acalypha reptans']] },
  { id:'cantinho-copa', cat:'pomares',
    titulo:'Floreira com temperos na área gourmet', onde:'Residência em Londrina',
    texto:'Floreira junto à churrasqueira que mistura plantas ornamentais e temperos para usar na cozinha.',
    fotos:['copa-1','copa-2','copa-3'],
    plantas:[['Alpínia','Alpinia purpurata'],['Xanadu','Thaumatophyllum xanadu'],['Singônio','Syngonium podophyllum'],['Salsinha',''],['Cebolinha',''],['Alecrim',''],['Manjericão','']] },
  { id:'floreira-garagem', cat:'jardins',
    titulo:'Floreira estreita na garagem', onde:'Residência em Londrina',
    texto:'Floreira junto ao muro da garagem, com trepadeira que vai subir para o pergolado.',
    fotos:['garagem-1','garagem-2'],
    plantas:[['Sapatinho-de-judia','Thunbergia mysorensis'],['Agapanto azul','Agapanthus africanus']] },
  { id:'manutencao-condominio', cat:'manutencao',
    titulo:'Reforma e manutenção em condomínio fechado', onde:'Casa em condomínio, Londrina',
    texto:'Reforma dos canteiros da frente e manutenção periódica do jardim.',
    fotos:['manut-condominio-1','manut-condominio-2','manut-condominio-3'], plantas:[] },
  { id:'manutencao-centro', cat:'manutencao',
    titulo:'Residência com 10 anos de manutenção', onde:'Região central de Londrina',
    texto:'Frente e fundos de uma casa que recebe manutenção há dez anos.',
    fotos:['manut-centro-1','manut-centro-2','manut-centro-3'], plantas:[] }
];

const CATS = {jardins:'Jardim', pomares:'Pomar e horta', arvores:'Árvores', manutencao:'Manutenção'};

/* ===== Daqui para baixo não precisa mexer ===== */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const waLink = (txt) => `https://wa.me/${CONTATO.whatsapp}` + (txt ? `?text=${encodeURIComponent(txt)}` : '');
const ICO = {
  esq:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>',
  dir:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg>'
};

document.documentElement.classList.add('js');

// Intro: o logo cresce e a página entra (uma vez por sessão)
(() => {
  const html = document.documentElement, intro = document.getElementById('intro');
  if (!intro) return;
  if (!html.classList.contains('com-intro')) { intro.remove(); return; }
  let saiu = false;
  const sair = () => {
    if (saiu) return; saiu = true;
    try { sessionStorage.setItem('soil-intro', '1'); } catch (e) {}
    intro.classList.add('sai'); html.classList.add('intro-fora');
    setTimeout(() => { html.classList.remove('com-intro', 'intro-fora'); intro.remove(); }, 1050);
  };
  setTimeout(sair, 3500);
  intro.querySelector('.intro-pular').addEventListener('click', sair);
  intro.addEventListener('click', e => { if (e.target === intro) sair(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') sair(); }, {once:true});
})();

// Links de contato espalhados pela página
$$('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-tel]').forEach(a => { a.href = 'tel:+' + CONTATO.whatsapp; a.textContent = CONTATO.telefone; });
$$('[data-email]').forEach(a => { a.href = 'mailto:' + CONTATO.email; a.textContent = CONTATO.email; });
$$('[data-insta]').forEach(a => { a.href = CONTATO.instagram; a.target = '_blank'; a.rel = 'noopener'; });

// Cabeçalho e menu
const topo = $('.topo');
if (topo) {
  const marca = () => topo.classList.toggle('rolou', scrollY > 40);
  addEventListener('scroll', marca, {passive:true}); marca();
  const bt = $('.abre-menu'), menu = $('.menu');
  bt && bt.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    topo.classList.toggle('menu-aberto', aberto);
    bt.setAttribute('aria-expanded', aberto);
  });
  $$('.menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('aberto'); topo.classList.remove('menu-aberto'); bt && bt.setAttribute('aria-expanded', false); }));
}

// Grade de projetos
const grade = $('#grade-projetos');
if (grade) {
  grade.innerHTML = PROJETOS.map(p => `
    <button class="proj${p.grande ? ' grande' : ''}" data-cat="${p.cat}" data-id="${p.id}" type="button" aria-haspopup="dialog">
      <figure>
        <div class="foto">
          <img src="img/${p.fotos[0]}${p.grande ? '' : '-sm'}.webp" alt="${p.titulo}" loading="lazy" decoding="async" width="${p.grande?1200:600}" height="${p.grande?1200:600}">
          <span class="n">${p.fotos.length} fotos</span>
          ${p.plantas.length ? `<span class="etiqueta" aria-hidden="true"><b>Composição</b>${p.plantas.slice(0,3).map(x => x[0]).join(', ')}${p.plantas.length > 3 ? ` e mais ${p.plantas.length - 3}` : ''}</span>` : ''}
        </div>
        <figcaption><h3>${p.titulo}</h3><span>${CATS[p.cat]}</span></figcaption>
      </figure>
    </button>`).join('');

  $$('.filtros button').forEach(b => b.addEventListener('click', () => {
    $$('.filtros button').forEach(x => x.setAttribute('aria-pressed', x === b));
    const c = b.dataset.f;
    $$('.proj', grade).forEach(el => el.hidden = !(c === 'todos' || el.dataset.cat === c));
  }));

  const dlg = $('#ficha');
  const abre = (id) => {
    const p = PROJETOS.find(x => x.id === id); if (!p) return;
    const lista = p.plantas.length ? `
      <div class="composicao"><h4>Composição</h4><ul>
        ${p.plantas.map(([n, c]) => `<li>${n}${c ? `<i>${c}</i>` : ''}</li>`).join('')}
      </ul></div>` : '';
    dlg.innerHTML = `
      <button class="fecha" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <div class="ficha-in">
        <div class="galeria">
          <div class="trilho" tabindex="0" aria-label="Fotos do projeto">
            ${p.fotos.map((f, i) => `<img src="img/${f}.webp" alt="${p.titulo}, foto ${i + 1}" loading="${i ? 'lazy' : 'eager'}">`).join('')}
          </div>
          ${p.fotos.length > 1 ? `<span class="gal-cont">1 / ${p.fotos.length}</span>
          <div class="gal-nav"><button type="button" data-d="-1" aria-label="Foto anterior">${ICO.esq}</button><button type="button" data-d="1" aria-label="Próxima foto">${ICO.dir}</button></div>` : ''}
        </div>
        <div class="ficha-txt">
          <span class="onde">${p.onde}</span>
          <h3 id="ficha-titulo">${p.titulo}</h3>
          <p>${p.texto}</p>
          ${lista}
          <a class="btn btn-terra" href="${waLink('Olá, Leonardo! Vi o projeto "' + p.titulo + '" no site e quero algo parecido.')}" target="_blank" rel="noopener">${ICO.wa}Quero algo parecido</a>
        </div>
      </div>`;
    dlg.setAttribute('aria-labelledby', 'ficha-titulo');
    const trilho = $('.trilho', dlg), cont = $('.gal-cont', dlg);
    $$('.gal-nav button', dlg).forEach(b => b.addEventListener('click', () => trilho.scrollBy({left: trilho.clientWidth * +b.dataset.d, behavior:'smooth'})));
    trilho.addEventListener('scroll', () => { if (cont) cont.textContent = `${Math.round(trilho.scrollLeft / trilho.clientWidth) + 1} / ${p.fotos.length}`; }, {passive:true});
    trilho.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); trilho.scrollBy({left: trilho.clientWidth * (e.key === 'ArrowRight' ? 1 : -1), behavior:'smooth'}); }});
    $('.fecha', dlg).addEventListener('click', () => dlg.close());
    dlg.showModal();
    history.replaceState(null, '', '#' + p.id);
  };
  grade.addEventListener('click', e => { const b = e.target.closest('.proj'); if (b) abre(b.dataset.id); });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => history.replaceState(null, '', location.pathname + '#projetos'));
  const h = location.hash.slice(1); if (PROJETOS.some(p => p.id === h)) abre(h);
  $$('[data-abre]').forEach(b => b.addEventListener('click', () => abre(b.dataset.abre)));
}

// Orçamento: monta a mensagem e abre o WhatsApp
const form = $('#form-orc');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(form);
  const servicos = fd.getAll('servico');
  const linhas = ['Olá, Leonardo! Vim pelo site da Soil Ecossistemas.'];
  if (fd.get('nome')) linhas.push(`Meu nome é ${fd.get('nome')}.`);
  if (servicos.length) linhas.push(`Preciso de: ${servicos.join(', ').toLowerCase()}.`);
  if (fd.get('imovel')) linhas.push(`Imóvel: ${fd.get('imovel')}.`);
  if (fd.get('area')) linhas.push(`Área aproximada: ${fd.get('area')}.`);
  if (fd.get('bairro')) linhas.push(`Bairro ou condomínio: ${fd.get('bairro')}.`);
  if (fd.get('msg')) linhas.push(fd.get('msg'));
  window.open(waLink(linhas.join('\n')), '_blank', 'noopener');
});

// Projeto em destaque: progresso do scroll vira --p (0 a 1)
const dest = $('.destaque');
if (dest && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let pend = false;
  const upd = () => {
    pend = false;
    const r = dest.getBoundingClientRect(), total = r.height - innerHeight;
    const p = Math.min(1, Math.max(0, (-r.top + innerHeight * .15) / (total * .7)));
    dest.style.setProperty('--p', p.toFixed(3));
  };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(upd); } }, {passive:true});
  addEventListener('resize', upd); upd();
}

// Camadas do método: a foto brota quando entra na tela
const camadas = $$('.camada');
if (camadas.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), {threshold:.12});
  camadas.forEach(c => io.observe(c));
} else camadas.forEach(c => c.classList.add('visto'));

// Antes e depois
const ad = $('.ad');
if (ad) {
  const range = $('.ad-range', ad), antes = $('.ad-antes', ad), depois = $('.ad-depois', ad), leg = $('.ad-legenda');
  const pos = v => { ad.style.setProperty('--p', v + '%'); ad.style.setProperty('--pv', v); };
  range.addEventListener('input', () => pos(range.value));
  const ALT = {entrada:['terra exposta junto ao portão','canteiro de pedrisco com palmeira junto ao portão'], faixa:['faixa de terra ao longo da cerca viva','faixa coberta com pedrisco ao longo da cerca viva'], garagem:['floreira vazia na garagem','floreira da garagem plantada com agapantos']};
  $$('.ad-tabs button').forEach(b => b.addEventListener('click', () => {
    $$('.ad-tabs button').forEach(x => x.setAttribute('aria-selected', x === b));
    const k = b.dataset.par;
    antes.src = `img/antes-${k}.webp`; depois.src = `img/depois-${k}.webp`;
    antes.alt = 'Antes: ' + ALT[k][0]; depois.alt = 'Depois: ' + ALT[k][1];
    leg.textContent = b.dataset.legenda;
    range.value = 50; pos(50);
  }));
  // pré-carrega os outros pares
  ['faixa','garagem'].forEach(k => ['antes','depois'].forEach(t => { const i = new Image(); i.src = `img/${t}-${k}.webp`; }));
}


/* ================== Animações ================== */
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
window.__florada = calmo ? 1 : 0;
const naTela = (el, cb, opt) => { const io = new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting, e)), opt || {}); io.observe(el); return io; };

// Hero: fotos que se revezam
(() => {
  const hero = $('.hero'); if (!hero) return;
  const slides = $$('.slide', hero), barras = $$('.slide-barras button', hero), leg = $('.slide-legenda', hero), grupo = $('.slide-barras', hero);
  if (slides.length < 2) return;
  const DUR = 6500; let atual = 0, timer = null, visivel = true;
  const vai = n => {
    slides[atual].classList.remove('ativo'); barras[atual].removeAttribute('aria-current');
    barras.forEach((b, i) => b.classList.toggle('visto', i < n));
    atual = (n + slides.length) % slides.length;
    if (atual === 0) barras.forEach(b => b.classList.remove('visto'));
    const s = slides[atual]; s.classList.add('ativo');
    const img = $('img', s); img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
    const b = barras[atual]; b.setAttribute('aria-current', 'true'); const sp = $('span', b); sp.style.display = 'none'; void sp.offsetWidth; sp.style.display = '';
    leg.textContent = s.dataset.legenda;
    agenda();
  };
  const agenda = () => { clearTimeout(timer); if (!calmo && visivel && !document.hidden) timer = setTimeout(() => vai(atual + 1), DUR); };
  grupo.style.setProperty('--dur', DUR + 'ms');
  barras.forEach((b, i) => b.addEventListener('click', () => vai(i)));
  document.addEventListener('visibilitychange', agenda);
  naTela(hero, v => { visivel = v; grupo.classList.toggle('pausado', !v); agenda(); });
  // espera a intro terminar para começar a contar
  const comeca = () => agenda();
  if (document.documentElement.classList.contains('com-intro')) { grupo.classList.add('pausado'); const t = setInterval(() => { if (!document.documentElement.classList.contains('com-intro')) { clearInterval(t); grupo.classList.remove('pausado'); vai(0); } }, 200); }
  else comeca();
  // parallax leve com o mouse
  if (!calmo && matchMedia('(hover:hover)').matches) {
    const sl = $('.slides', hero);
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); sl.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5) * -16 + 'px'); sl.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5) * -10 + 'px'); });
    hero.addEventListener('pointerleave', () => { sl.style.setProperty('--mx', '0px'); sl.style.setProperty('--my', '0px'); });
  }
})();

// Raiz: cresce conforme o scroll atravessa as camadas; folhas de costela no "Quem cuida"
(() => {
  const cam = $('.camadas'), sobre = $('.sobre'); let pend = false;
  const raiz = cam && $('.raiz', cam);
  if (raiz) {
    const paths = $$('path', raiz); paths.forEach(p => p.dataset.d = p.getAttribute('d'));
    const escala = () => {
      const h = cam.offsetHeight; raiz.setAttribute('viewBox', `0 0 120 ${h}`);
      paths.forEach(p => { let i = 0; p.setAttribute('d', p.dataset.d.replace(/-?\d+(?:\.\d+)?/g, n => (i++ % 2 ? +n * h / 1000 : +n * 1.2).toFixed(1))); });
    };
    escala(); addEventListener('resize', escala); addEventListener('load', escala);
  }
  const upd = () => {
    pend = false;
    if (cam) { const r = cam.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight * .65 - r.top) / r.height)); cam.style.setProperty('--r', p.toFixed(4)); }
    if (sobre) { const r = sobre.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) sobre.style.setProperty('--s', (r.top - innerHeight / 2).toFixed(0)); }
  };
  if (calmo) { cam && cam.style.setProperty('--r', 1); return; }
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(upd); } }, {passive:true});
  addEventListener('resize', upd); upd();
})();

// Ícones dos serviços se redesenham ao passar o mouse
$$('.servico svg *').forEach(el => el.setAttribute('pathLength', '1'));

// Chuva de ipês: contador + flores caindo, o mouse faz vento
(() => {
  const sec = $('.ipes'); if (!sec) return;
  if (calmo) return;
  const cv = $('.ipes-canvas', sec), ctx = cv.getContext('2d');
  const CORES = ['#E9B925', '#F2C94C', '#E48AB0', '#D46A9C', '#9B6BC4', '#7E57B0', '#F5F2EA'];
  let W, H, dpr, flores = [], rodando = false, vento = 0, mx = -999, my = -999, mvx = 0;
  const nova = (topo) => ({ x: Math.random() * W, y: topo ? -20 - Math.random() * H * .3 : Math.random() * H, r: 5 + Math.random() * 7, c: CORES[Math.random() * CORES.length | 0], a: Math.random() * 6.28, va: (Math.random() - .5) * .04, vy: .4 + Math.random() * .7, vx: 0, f: Math.random() * 6.28, flor: Math.random() < .45 });
  const pin = $('.ipes-pin', sec);
  const medir = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = pin.clientWidth; H = pin.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); const n = Math.round(Math.min(110, W / 12)); while (flores.length < n) flores.push(nova(false)); flores.length = n; };
  const petala = (r) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(r * .55, -r * .3, r * .5, -r, 0, -r * 1.15); ctx.bezierCurveTo(-r * .5, -r, -r * .55, -r * .3, 0, 0); ctx.fill(); };
  const desenha = () => {
    ctx.clearRect(0, 0, W, H); vento *= .96; mvx *= .9;
    if ((window.__florada ?? 1) <= 0.001) { if (rodando) requestAnimationFrame(desenha); return; }
    for (const p of flores) {
      p.f += .03; const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
      if (d2 < 22000) { const k = 1 - d2 / 22000; p.vx += mvx * .06 * k + (dx > 0 ? 1 : -1) * .25 * k; p.vy += (dy > 0 ? .15 : -.1) * k; }
      p.vx = p.vx * .97 + Math.sin(p.f) * .05 + vento * .02; p.vy = Math.min(2.2, p.vy * .99 + .01);
      p.x += p.vx; p.y += p.vy; p.a += p.va + p.vx * .01;
      if (p.y > H + 20 || p.x < -40 || p.x > W + 40) Object.assign(p, nova(true));
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.globalAlpha = .92 * (window.__florada ?? 1);
      if (p.flor) { for (let i = 0; i < 5; i++) { ctx.rotate(1.2566); petala(p.r * .75); } ctx.fillStyle = '#5b3d12'; ctx.globalAlpha = .7; ctx.beginPath(); ctx.arc(0, 0, p.r * .16, 0, 6.28); ctx.fill(); }
      else { ctx.scale(1, .7 + Math.sin(p.f * 2) * .3); petala(p.r); }
      ctx.restore();
    }
    if (rodando) requestAnimationFrame(desenha);
  };
  pin.addEventListener('pointermove', e => { const r = pin.getBoundingClientRect(), nx = e.clientX - r.left; mvx = nx - (mx < -900 ? nx : mx); mx = nx; my = e.clientY - r.top; vento += mvx * .05; });
  pin.addEventListener('pointerleave', () => { mx = my = -999; });
  addEventListener('resize', () => { if (W) medir(); });
  naTela(sec, v => { if (v && !rodando) { if (!W) medir(); rodando = true; requestAnimationFrame(desenha); } else if (!v) rodando = false; });
})();


// Ipê: semente, raiz, tronco, folhas e flores conforme o scroll
(() => {
  const sec = $('.ipes'); if (!sec) return;
  const copa = $('.ipe-copa', sec), num = $('[data-conta]', sec), NS = 'http://www.w3.org/2000/svg';
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pontos = [];
  for (let i = 0; i < 70; i++) { const t = rnd() * Math.PI * 2, r = Math.sqrt(rnd()); pontos.push([200 + Math.cos(t) * r * 150, 222 + Math.sin(t) * r * 96]); }
  pontos.sort((a, b) => Math.hypot(a[0] - 200, a[1] - 250) - Math.hypot(b[0] - 200, b[1] - 250));
  let html = '';
  pontos.forEach(([x, y], i) => {
    const o = i / pontos.length;
    for (let k = 0; k < 2; k++) {
      const a = .5 + o * .16 + rnd() * .04, ang = (rnd() * 360) | 0;
      html += `<g transform="translate(${(x + (rnd() - .5) * 14).toFixed(1)} ${(y + (rnd() - .5) * 10).toFixed(1)}) rotate(${ang})"><ellipse class="folha" style="--a:${a.toFixed(3)};--b:${(a + .06).toFixed(3)};--c:${(.83 + rnd() * .1).toFixed(3)}" cx="9" cy="0" rx="9" ry="3.6"/></g>`;
    }
  });
  pontos.forEach(([x, y], i) => {
    const a = .74 + (i / pontos.length) * .14 + rnd() * .03, s = (1 + rnd() * .55).toFixed(2);
    html += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})"><g class="flor" style="--a:${a.toFixed(3)};--b:${(a + .05).toFixed(3)}"><circle cx="-4" cy="-2" r="6"/><circle cx="4" cy="-3" r="6"/><circle cx="0" cy="4" r="6"/><circle class="miolo" cx="0" cy="0" r="1.8"/></g></g>`;
  });
  copa.innerHTML = html;
  const fixo = calmo;
  const upd = () => {
    const r = sec.getBoundingClientRect(), total = r.height - innerHeight;
    let q = fixo ? 1 : Math.min(1, Math.max(0, -r.top / (total * .82)));
    sec.style.setProperty('--q', q.toFixed(4));
    if (num) num.textContent = Math.round(260 * Math.min(1, Math.max(0, (q - .04) / .84)));
    window.__florada = Math.min(1, Math.max(0, (q - .86) / .12));
  };
  let pend = false;
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; upd(); }); } }, {passive:true});
  addEventListener('resize', upd); upd();
})();


// Beija-flor: de vez em quando atravessa a tela e para perto de uma flor
(() => {
  const bf = $('.beija-flor'); if (!bf || calmo) return;
  let vezes = 0;
  const alvo = () => {
    const cands = [$('.ipes'), $('.slide.ativo'), $('.l-reforma.on'), $('.gramado.plantou'), $('.ad')].filter(Boolean);
    for (const el of cands) { const r = el.getBoundingClientRect(); if (r.top < innerHeight * .8 && r.bottom > innerHeight * .2) return r; }
    return null;
  };
  const voa = () => {
    if (document.hidden || vezes > 4) return agenda();
    vezes++;
    const W = innerWidth, H = innerHeight, daEsq = Math.random() < .5;
    const r = alvo(), px = r ? Math.min(W - 140, Math.max(60, r.left + r.width * (.3 + Math.random() * .4))) : W * (.35 + Math.random() * .3);
    const py = r ? Math.min(H - 140, Math.max(90, r.top + r.height * .35)) : H * (.3 + Math.random() * .3);
    const x0 = daEsq ? -120 : W + 40, x2 = daEsq ? W + 40 : -120, y0 = py + (Math.random() - .5) * 200;
    bf.classList.toggle('esq', !daEsq);
    const k = [
      { transform: `translate(${x0}px,${y0}px)`, opacity: 1, offset: 0 },
      { transform: `translate(${(x0 + px) / 2}px,${py - 60}px)`, opacity: 1, offset: .22 },
      { transform: `translate(${px}px,${py}px)`, opacity: 1, offset: .38 },
      { transform: `translate(${px + 6}px,${py - 8}px)`, opacity: 1, offset: .5 },
      { transform: `translate(${px - 4}px,${py + 4}px)`, opacity: 1, offset: .62 },
      { transform: `translate(${px}px,${py}px)`, opacity: 1, offset: .7 },
      { transform: `translate(${(px + x2) / 2}px,${py - 120}px)`, opacity: 1, offset: .86 },
      { transform: `translate(${x2}px,${py - 200}px)`, opacity: 1, offset: 1 }
    ];
    bf.animate(k, { duration: 6500, easing: 'ease-in-out' }).onfinish = () => { bf.style.opacity = 0; agenda(); };
  };
  const agenda = () => setTimeout(voa, 30000 + Math.random() * 25000);
  setTimeout(voa, 14000);
})();

// Trepadeira: cresce com a página; cada folha leva a uma seção
(() => {
  const nav = $('.trepadeira'); if (!nav) return;
  const SEC = [['inicio','Início'],['como-trabalhamos','Como trabalhamos'],['destaque','Projeto em destaque'],['projetos','Projetos'],['arvores','260 árvores'],['antes-e-depois','Antes e depois'],['manutencao','Manutenção'],['servicos','Serviços'],['sobre','Quem cuida'],['orcamento','Orçamento']]
    .map(([id, nome]) => [document.getElementById(id), nome]).filter(([el]) => el);
  const ol = $('.trep-folhas', nav);
  const total = () => document.documentElement.scrollHeight - innerHeight;
  ol.innerHTML = SEC.map(([el, nome], i) => `<li><button type="button" aria-label="Ir para ${nome}"></button><span class="rot">${nome}</span></li>`).join('');
  const lis = $$('li', ol);
  const posicoes = () => SEC.forEach(([el], i) => { const y = Math.min(1, Math.max(0, (el.getBoundingClientRect().top + scrollY) / total())); lis[i].style.setProperty('--y', (y * 100).toFixed(2) + '%'); lis[i].dataset.y = y; });
  lis.forEach((li, i) => $('button', li).addEventListener('click', () => SEC[i][0].scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' })));
  let pend = false;
  const upd = () => {
    pend = false; const p = Math.min(1, Math.max(0, scrollY / total()));
    nav.style.setProperty('--tp', p.toFixed(4));
    let atual = 0; lis.forEach((li, i) => { const ok = p + .004 >= +li.dataset.y; li.classList.toggle('passou', ok); if (ok) atual = i; });
    lis.forEach((li, i) => li.classList.toggle('atual', i === atual));
  };
  posicoes(); upd();
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(upd); } }, {passive:true});
  addEventListener('resize', () => { posicoes(); upd(); });
  addEventListener('load', () => { posicoes(); upd(); });
  setTimeout(() => { posicoes(); upd(); }, 2500);
})();

// Coroamento: limpar o mato com o mouse ou o dedo
(() => {
  const box = $('.coroa'); if (!box) return;
  const grid = $('.coroa-grid'), cv = $('.coroa-mato', box), ctx = cv.getContext('2d'), status = $('.coroa-status'), reset = $('.coroa-reset');
  const CX = .555, CY = .625, RX = .40, RY = .285, dentro = (x, y) => ((x - CX) / RX) ** 2 + ((y - CY) / RY) ** 2 <= 1 && !(x > .405 && x < .665 && y < .66);
  let S, dpr, total = 0, feito = false, ultimo = null, seed = 3;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const VERDES = ['#4f7f2a', '#5f9234', '#3e6a22', '#78a842', '#6b8f2e'];
  const mato = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); S = box.clientWidth; cv.width = cv.height = S * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, S, S); seed = 3; feito = false; grid.classList.remove('feito');
    const n = 2600;
    for (let i = 0; i < n; i++) {
      const x = rnd(), y = rnd(); if (!dentro(x, y)) continue;
      const px = x * S, py = y * S, tipo = rnd(), cor = VERDES[(rnd() * VERDES.length) | 0], esc = S / 600;
      ctx.save(); ctx.translate(px, py); ctx.rotate(rnd() * 6.28); ctx.fillStyle = cor; ctx.strokeStyle = cor;
      if (tipo < .55) { ctx.lineWidth = 1.6 * esc; ctx.lineCap = 'round'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(0, 0); const a = (rnd() - .5) * 1.6, l = (10 + rnd() * 14) * esc; ctx.quadraticCurveTo(Math.sin(a) * l * .5, -l * .6, Math.sin(a) * l, -l); ctx.stroke(); } }
      else if (tipo < .8) { for (let k = 0; k < 3; k++) { ctx.rotate(2.094); ctx.beginPath(); ctx.arc(0, -5 * esc, 4.6 * esc, 0, 6.28); ctx.fill(); } }
      else if (tipo < .96) { for (let k = 0; k < 7; k++) { ctx.rotate(.9); ctx.beginPath(); ctx.ellipse(0, -9 * esc, 3 * esc, 9 * esc, 0, 0, 6.28); ctx.fill(); } }
      else { ctx.fillStyle = '#f2cf3a'; ctx.beginPath(); ctx.arc(0, 0, 3.4 * esc, 0, 6.28); ctx.fill(); }
      ctx.restore();
    }
    total = conta(); atualiza();
  };
  const conta = () => { const d = ctx.getImageData(0, 0, cv.width, cv.height).data, w = cv.width; let c = 0; for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) { const px = ((x + .5) / 48 * w) | 0, py = ((y + .5) / 48 * w) | 0; if (d[(py * w + px) * 4 + 3] > 40) c++; } return c; };
  const atualiza = () => {
    const resta = total ? Math.round(conta() / total * 100) : 0;
    status.textContent = feito ? 'Coroamento feito. Agora a planta respira.' : `Mato no círculo: ${resta}%`;
    if (!feito && resta <= 22) { feito = true; grid.classList.add('feito'); cv.style.transition = 'opacity .8s'; cv.style.opacity = 0; status.textContent = 'Coroamento feito. Agora a planta respira.'; }
  };
  const limpa = (x, y) => {
    ctx.globalCompositeOperation = 'destination-out'; const r = S * .075;
    const g = ctx.createRadialGradient(x, y, r * .3, x, y, r); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    const pts = ultimo ? Math.max(1, Math.ceil(Math.hypot(x - ultimo[0], y - ultimo[1]) / (r * .4))) : 1;
    for (let i = 1; i <= pts; i++) { const ix = ultimo ? ultimo[0] + (x - ultimo[0]) * i / pts : x, iy = ultimo ? ultimo[1] + (y - ultimo[1]) * i / pts : y; ctx.save(); ctx.translate(ix - x, iy - y); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.28); ctx.fill(); ctx.restore(); }
    ultimo = [x, y];
  };
  let tick = 0;
  const mover = e => {
    if (feito) return; if (e.pointerType !== 'mouse' && !e.pressure && e.type === 'pointermove' && e.buttons === 0) return;
    const r = box.getBoundingClientRect(); limpa(e.clientX - r.left, e.clientY - r.top);
    const now = performance.now(); if (now - tick > 250) { tick = now; atualiza(); }
  };
  box.addEventListener('pointermove', mover);
  box.addEventListener('pointerdown', e => { ultimo = null; box.setPointerCapture && box.setPointerCapture(e.pointerId); mover(e); });
  box.addEventListener('pointerleave', () => { ultimo = null; atualiza(); });
  box.addEventListener('pointerup', () => { ultimo = null; atualiza(); });
  reset.addEventListener('click', () => { cv.style.transition = 'none'; cv.style.opacity = 1; mato(); });
  naTela(box, v => { if (v && !S) mato(); }, {rootMargin:'200px'});
  addEventListener('resize', () => { if (S && Math.abs(box.clientWidth - S) > 4) mato(); });
})();

// Monte seu jardim: o desenho acompanha o formulário
(() => {
  const form = $('#form-orc'), jv = $('.jardim-vivo'); if (!form || !jv) return;
  const leg = $('.jardim-legenda', jv);
  const IM = {'Casa':'casa','Casa em condomínio':'cond','Prédio ou condomínio':'predio','Empresa':'empresa','Chácara ou terreno':'chacara','Loteamento':'lote'};
  const ESC = {'até 20 m²':.62,'20 a 100 m²':.76,'100 a 500 m²':.9,'mais de 500 m²':1,'não sei':.84};
  const NOMES = {projeto:'projeto', reforma:'reforma dos canteiros', manutencao:'manutenção', pomar:'pomar e horta', arvores:'árvores', gramado:'gramado', rocagem:'roçagem', outro:'caminho de pedras'};
  const upd = () => {
    const marc = $$('input[data-l]', form).filter(i => i.checked).map(i => i.dataset.l);
    $$('.l', jv).forEach(g => g.classList.toggle('on', marc.some(k => g.classList.contains('l-' + k))));
    const im = form.elements.imovel.value, ar = form.elements.area.value;
    jv.dataset.imovel = IM[im] || '';
    jv.style.setProperty('--esc', ESC[ar] || .92);
    const partes = marc.map(k => NOMES[k]);
    leg.textContent = partes.length || im || ar
      ? 'Seu jardim' + (im ? ` (${im.toLowerCase()})` : '') + (partes.length ? ': ' + partes.join(', ') : '') + (ar ? `, ${ar}` : '') + '.'
      : 'Escolha abaixo e veja o seu jardim tomar forma.';
  };
  form.addEventListener('change', upd); upd();
})();

// Grama: cada folha se afasta do mouse (ou do dedo); clique para plantar
(() => {
  const cv = $('.grama'); if (!cv) return;
  const ctx = cv.getContext('2d'); let W, H, dpr, laminas = [], rodando = false, mx = -999, t = 0;
  const flores = [], TIPOS = ['agapanto', 'lavanda', 'bromelia', 'costela']; let prox = 0;
  const VERDES = ['#4E7A2A', '#5E8C33', '#3F6A24', '#6F9C3E', '#7FAE47', '#355C1F'];
  const medir = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    laminas = []; const n = Math.round(W / 3.2);
    for (let i = 0; i < n; i++) laminas.push({ x: (i + Math.random()) * W / n, h: H * (.35 + Math.random() * .62), w: 2 + Math.random() * 2.6, c: VERDES[Math.random() * VERDES.length | 0], f: Math.random() * 6.28, b: 0 });
    laminas.sort((a, b) => a.h - b.h);
  };
  const desenha = () => {
    t += .016; ctx.clearRect(0, 0, W, H);
    for (const l of laminas) {
      const d = l.x - mx, alvo = Math.abs(d) < 90 ? Math.sign(d || 1) * (1 - Math.abs(d) / 90) * 1.1 : 0;
      l.b += (alvo - l.b) * .12;
      const sway = calmo ? 0 : Math.sin(t * 1.6 + l.f + l.x * .004) * .1;
      const ang = sway + l.b, tx = l.x + Math.sin(ang) * l.h, ty = H - Math.cos(ang) * l.h;
      const cx = l.x + Math.sin(ang * .5) * l.h * .5, cy = H - l.h * .55;
      ctx.fillStyle = l.c; ctx.beginPath(); ctx.moveTo(l.x - l.w / 2, H); ctx.quadraticCurveTo(cx - l.w * .3, cy, tx, ty); ctx.quadraticCurveTo(cx + l.w * .3, cy, l.x + l.w / 2, H); ctx.fill();
    }
    for (const f of flores) {
      const g = Math.min(1, (performance.now() - f.t0) / 900), e = 1 - Math.pow(1 - g, 3), bo = g < 1 ? Math.sin(g * Math.PI) * .08 : 0;
      const sw = Math.sin(t * 1.4 + f.x * .01) * .04;
      ctx.save(); ctx.translate(f.x, H); ctx.rotate(sw); ctx.scale(f.s * (e + bo), f.s * (e + bo));
      if (f.tipo === 'agapanto') {
        ctx.strokeStyle = '#4d7a2a'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(4, -50, 0, -100); ctx.stroke();
        for (let k = 0; k < 18; k++) { const a = k / 18 * 6.28, rr = 12 + (k % 3) * 3; const x = Math.cos(a) * rr, y = -100 + Math.sin(a) * rr * .8;
          ctx.strokeStyle = '#6b8f3a'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(0, -100); ctx.lineTo(x, y); ctx.stroke();
          ctx.fillStyle = k % 2 ? '#5b7fd6' : '#7c9be6'; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 6.28); ctx.fill(); }
        ctx.fillStyle = '#3f6a24'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 8, -14, 3, 16, s * .5, 0, 6.28); ctx.fill(); }
      } else if (f.tipo === 'lavanda') {
        for (const [dx, h, r] of [[-7, 70, -.15], [0, 84, 0], [7, 74, .15]]) {
          ctx.save(); ctx.rotate(r); ctx.strokeStyle = '#7a8f5a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(dx * .3, 0); ctx.lineTo(dx, -h); ctx.stroke();
          for (let k = 0; k < 8; k++) { ctx.fillStyle = k % 2 ? '#8e6cc8' : '#a585d8'; ctx.beginPath(); ctx.ellipse(dx + (k % 2 ? 2 : -2), -h + k * 4, 2.6, 3.4, 0, 0, 6.28); ctx.fill(); }
          ctx.restore(); }
      } else if (f.tipo === 'bromelia') {
        for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * .32; ctx.save(); ctx.rotate(a + Math.PI / 2); ctx.fillStyle = k % 2 ? '#4f7d2c' : '#5f9234'; ctx.beginPath(); ctx.moveTo(-4, 0); ctx.quadraticCurveTo(-3, -30, 0, -46); ctx.quadraticCurveTo(3, -30, 4, 0); ctx.fill(); ctx.restore(); }
        for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * .45; ctx.save(); ctx.translate(0, -22); ctx.rotate(a + Math.PI / 2); ctx.fillStyle = '#e0283a'; ctx.beginPath(); ctx.moveTo(-3.5, 0); ctx.lineTo(0, -22); ctx.lineTo(3.5, 0); ctx.fill(); ctx.restore(); }
        ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.arc(0, -22, 3, 0, 6.28); ctx.fill();
      } else {
        ctx.strokeStyle = '#3f6a24'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-6, -40, 6, -62); ctx.stroke();
        ctx.save(); ctx.translate(6, -62); ctx.rotate(-.35); ctx.fillStyle = '#2f6b2a';
        ctx.beginPath(); ctx.moveTo(0, 8); ctx.bezierCurveTo(-34, 2, -40, -38, -6, -46); ctx.bezierCurveTo(0, -40, 0, -40, 6, -46); ctx.bezierCurveTo(40, -38, 34, 2, 0, 8); ctx.fill();
        ctx.strokeStyle = '#d9e4c8'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        for (const [x1, y1, x2, y2] of [[-30, -20, -12, -16], [-26, -4, -10, -6], [-20, -36, -8, -28], [30, -20, 12, -16], [26, -4, 10, -6], [20, -36, 8, -28]]) { ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
        ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = '#4d8a3a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, -40); ctx.stroke(); ctx.restore();
      }
      ctx.restore();
    }

    if (rodando) requestAnimationFrame(desenha);
  };
  const mover = e => { const r = cv.getBoundingClientRect(); if (e.clientY < r.top - 40 || e.clientY > r.bottom + 10) { mx = -999; return; } mx = e.clientX - r.left; };
  addEventListener('pointermove', mover, {passive:true});
  cv.addEventListener('pointerleave', () => { mx = -999; });
  cv.addEventListener('pointerdown', e => {
    const r = cv.getBoundingClientRect();
    flores.push({ x: e.clientX - r.left, tipo: TIPOS[prox++ % TIPOS.length], s: 1 + Math.random() * .3, t0: performance.now() });
    if (flores.length > 30) flores.shift();
    flores.sort((a, b) => a.s - b.s);
    cv.parentElement.classList.add('plantou');
    if (!rodando) desenha();
  });
  addEventListener('resize', () => { if (W) { medir(); if (!rodando) desenha(); } });
  naTela(cv, v => { if (v && !rodando) { if (!W) medir(); rodando = true; requestAnimationFrame(desenha); } else if (!v) rodando = false; });
})();

const ano = $('#ano'); if (ano) ano.textContent = new Date().getFullYear();
