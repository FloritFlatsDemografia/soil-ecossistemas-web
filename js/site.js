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
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), {threshold:.25});
  camadas.forEach(c => io.observe(c));
} else camadas.forEach(c => c.classList.add('visto'));

// Antes e depois
const ad = $('.ad');
if (ad) {
  const range = $('.ad-range', ad), antes = $('.ad-antes', ad), depois = $('.ad-depois', ad), leg = $('.ad-legenda');
  const pos = v => ad.style.setProperty('--p', v + '%');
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

const ano = $('#ano'); if (ano) ano.textContent = new Date().getFullYear();
