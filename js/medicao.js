/* Soil Ecossistemas – medição de contatos (Google Ads) e aviso de cookies (LGPD)

   - A etiqueta do Google só carrega depois que o visitante clica em "Aceitar".
   - "Aceitar" e "Recusar" têm o mesmo peso; a escolha fica guardada no navegador
     e pode ser mudada em qualquer elemento com o atributo data-cookies.
   - Conta como contato (conversão): abrir o WhatsApp, tocar no telefone ou
     enviar o formulário de orçamento.
   - Quem chega por um anúncio (gclid/gbraid/wbraid na URL) recebe a mensagem de
     WhatsApp começando com "Vi o anúncio no Google" (feito em site.js). Isso não
     usa cookies e funciona mesmo para quem recusa. */
(() => {
  const ADS_ID = 'AW-18544243249';
  const CONVERSAO = 'AW-18544243249/05DaCMfFhccdELHkyopF';
  const CHAVE = 'soil-cookies';

  // Visita vinda de anúncio: vale para a sessão inteira
  try {
    if (/[?&](gclid|gbraid|wbraid)=/.test(location.search)) sessionStorage.setItem('soil-ads', '1');
  } catch (e) {}

  const ler = () => { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } };
  const gravar = (v) => { try { localStorage.setItem(CHAVE, v); } catch (e) {} };

  let ativa = false;
  function carregaEtiqueta() {
    if (ativa) return;
    ativa = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied', analytics_storage: 'denied' });
    gtag('js', new Date());
    gtag('config', ADS_ID);
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ADS_ID;
    document.head.appendChild(s);
  }

  function contato() {
    if (ativa && window.gtag) gtag('event', 'conversion', { send_to: CONVERSAO, transport_type: 'beacon' });
  }

  // Cliques em WhatsApp e telefone, em qualquer parte da página
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const h = a.getAttribute('href') || '';
    if (h.startsWith('https://wa.me/') || h.startsWith('https://api.whatsapp.com/') || h.startsWith('tel:')) contato();
  }, true);

  // Formulário de orçamento (abre o WhatsApp)
  document.addEventListener('submit', (e) => {
    if (e.target && e.target.id === 'form-orc') contato();
  }, true);

  // Aviso de cookies
  const CSS = '.cookies{position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:9999;max-width:34rem;margin-inline:auto;background:var(--calcario,#F0F1EA);color:var(--tinta,#1D2316);border-radius:16px;box-shadow:0 10px 40px #1d231640;padding:1.1rem 1.2rem;font:400 .95rem/1.45 var(--sans,system-ui,sans-serif)}'
    + '.cookies p{margin:0 0 .9rem;max-width:none}.cookies a{color:inherit}'
    + '.cookies div{display:flex;gap:.6rem}.cookies button{flex:1;font:600 .95rem/1 var(--sans,system-ui,sans-serif);padding:.85em 1em;border-radius:999px;border:2px solid var(--folha,#2F3A18);background:transparent;color:var(--folha,#2F3A18);cursor:pointer}'
    + '.cookies button:hover{background:var(--folha,#2F3A18);color:var(--calcario,#F0F1EA)}';

  function mostraAviso() {
    if (document.querySelector('.cookies')) return;
    if (!document.getElementById('cookies-css')) {
      const st = document.createElement('style');
      st.id = 'cookies-css';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    const box = document.createElement('div');
    box.className = 'cookies';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Aviso de cookies');
    box.innerHTML = '<p>Usamos cookies do Google Ads só para saber quantos contatos chegam pelos nossos anúncios. Você pode aceitar ou recusar; o site funciona igual. <a href="privacidade.html#cookies">Saiba mais</a>.</p>'
      + '<div><button type="button" data-escolha="nao">Recusar</button><button type="button" data-escolha="sim">Aceitar</button></div>';
    box.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-escolha]');
      if (!b) return;
      const v = b.dataset.escolha;
      const antes = ler();
      gravar(v);
      box.remove();
      if (v === 'sim') carregaEtiqueta();
      else if (antes === 'sim' && ativa) location.reload(); // descarrega a etiqueta
    });
    document.body.appendChild(box);
  }

  // Reabrir a escolha (ex.: link "Preferências de cookies" na política)
  document.addEventListener('click', (e) => {
    const el = e.target.closest && e.target.closest('[data-cookies]');
    if (!el) return;
    e.preventDefault();
    mostraAviso();
  });

  const escolha = ler();
  if (escolha === 'sim') carregaEtiqueta();
  else if (escolha !== 'nao') {
    if (document.body) mostraAviso();
    else document.addEventListener('DOMContentLoaded', mostraAviso);
  }
})();
