(() => {
  const $$ = (s) => [...document.querySelectorAll(s)];
  const raiz = document.documentElement;
  raiz.classList.remove('sem-js');

  // Um toque pula a abertura
  const abertura = document.querySelector('.carregando');
  abertura.addEventListener('click', () => abertura.remove());
  abertura.addEventListener('animationend', (e) => { if (e.target === abertura) abertura.remove(); });

  // Tamanho da letra, lembrado no aparelho
  const TAM = [1.0625, 1.25, 1.5, 1.8125, 2.125];
  let t = 1;
  try { const g = parseInt(localStorage.getItem('letra'), 10); if (TAM[g]) t = g; } catch {}
  const aplicar = () => {
    raiz.style.setProperty('--letra', TAM[t] + 'rem');
    $$('[data-letra="-1"]').forEach((b) => (b.disabled = t === 0));
    $$('[data-letra="1"]').forEach((b) => (b.disabled = t === TAM.length - 1));
  };
  aplicar();

  const cantos = $$('.canto');
  const lista = document.getElementById('lista');
  const [antes, depois] = $$('.passo');
  const nome = document.getElementById('nome');
  const conta = document.getElementById('conta');
  let atual = null;

  function acompanhar() {
    const linha = innerHeight * 0.35;
    let n = -1;
    cantos.forEach((c, i) => { if (c.getBoundingClientRect().top <= linha) n = i; });
    if (n === atual) return;
    atual = n;
    nome.textContent = n < 0 ? 'Escolher canto' : cantos[n].dataset.nome;
    conta.textContent = n < 0 ? `${cantos.length} cantos` : `${n + 1} de ${cantos.length}`;
    antes.disabled = n < 0;
    depois.disabled = n === cantos.length - 1;
    $$('.mini path').forEach((p, i) => p.classList.toggle('acesa', i === n));
    $$('.terco a').forEach((a) => {
      if (n >= 0 && a.hash === '#' + cantos[n].id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  // Ir direto ao canto, sem encher o histórico do botão "voltar"
  function ir(n) {
    const alvo = cantos[n];
    if (alvo) {
      alvo.scrollIntoView({ behavior: 'instant' });
      history.replaceState(null, '', '#' + alvo.id);
      alvo.querySelector('h2').focus({ preventScroll: true });
    } else scrollTo({ top: 0, behavior: 'instant' });
    acompanhar();
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-letra]');
    if (b) {
      const antigo = atual >= 0 ? cantos[atual] : null;
      const y = antigo && antigo.getBoundingClientRect().top;
      const h = antigo && antigo.offsetHeight;
      t = Math.min(TAM.length - 1, Math.max(0, t + Number(b.dataset.letra)));
      aplicar();
      // mantém a leitura no mesmo ponto quando o texto cresce
      if (antigo && y < 0) scrollBy({ top: antigo.getBoundingClientRect().top - (y * antigo.offsetHeight) / h, behavior: 'instant' });
      try { localStorage.setItem('letra', t); } catch {}
      return;
    }
    const a = e.target.closest('.terco a');
    if (a) {
      e.preventDefault();
      if (lista.open) lista.close();
      ir(cantos.findIndex((c) => '#' + c.id === a.hash));
      return;
    }
    if (e.target === lista) lista.close();
  });
  antes.addEventListener('click', () => ir(atual - 1));
  depois.addEventListener('click', () => ir(atual + 1));
  document.getElementById('abrir').addEventListener('click', () => {
    lista.showModal();
    lista.querySelector('[aria-current]')?.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
  document.getElementById('fechar').addEventListener('click', () => lista.close());

  let marcado = false;
  const agendar = () => {
    if (marcado) return;
    marcado = true;
    requestAnimationFrame(() => { marcado = false; acompanhar(); });
  };
  addEventListener('scroll', agendar, { passive: true });
  addEventListener('resize', agendar);
  acompanhar();

  // Mantém a tela acesa durante os cantos, quando o aparelho permite
  const acordar = () => {
    if (document.visibilityState === 'visible') navigator.wakeLock?.request('screen').catch(() => {});
  };
  document.addEventListener('visibilitychange', acordar);
  document.addEventListener('click', acordar, { once: true });
  acordar();

  // Guarda o folheto no aparelho: continua abrindo se o sinal cair
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
