// Lê folheto.txt e gera a página pronta em docs/.  Uso: node gerar.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { nossaSenhora, rosacea, rosaMini, simbolo } from './arte.mjs';

const ENDERECO = 'https://1-leooliveira.github.io/Paroquia/';
const ler = (n) => readFileSync(new URL(n, import.meta.url), 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '');
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const [cabecalho, ...partes] = ler('folheto.txt').split(/^# /m);
const d = Object.fromEntries(
  cabecalho.split('\n').filter((l) => l.includes(':')).map((l) => {
    const i = l.indexOf(':');
    return [l.slice(0, i).trim(), esc(l.slice(i + 1).trim())];
  }),
);
for (const c of ['paroquia', 'local', 'titulo', 'celebracao', 'data', 'cor', 'ocasiao', 'versiculo', 'referencia'])
  if (!(c in d)) throw new Error(`Falta a linha "${c}:" no começo de folheto.txt`);

const cantos = partes.map((p) => {
  const [titulo, ...resto] = p.split('\n');
  const m = titulo.match(/^(.+?)\s*\[(\w+)\]\s*$/);
  if (!m) throw new Error(`Título sem símbolo: "${titulo}". Exemplo: # Entrada [maria]`);
  const nome = m[1];
  const id = nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const estrofes = resto.join('\n').trim().split(/\n\s*\n/).map((e) => e.split('\n'));
  return { nome: esc(nome), id, icone: simbolo(m[2]), estrofes };
});

const letra = ({ estrofes }) => {
  let capitular = false;
  return estrofes.map((linhas) => {
    const refrao = linhas[0].startsWith('>');
    const classes = [];
    if (refrao) classes.push('refrao');
    else {
      if (!capitular) classes.push('capitular');
      capitular = true;
      if (linhas.length === 1 && linhas[0].length > 90) classes.push('prosa');
    }
    const corpo = linhas.map((l) => `<span>${esc(l.replace(/^>\s*/, ''))}</span>`).join('\n');
    return `<p${classes.length ? ` class="${classes.join(' ')}"` : ''}>${corpo}</p>`;
  }).join('\n');
};

const pingente = '<svg class="pingente" viewBox="0 0 44 48" aria-hidden="true"><path d="M22,0V14"/><path class="cheia" d="M22,14V44M13,24H31"/></svg>';
const terco = `<ol class="terco">${cantos.map((c) => `<li><a href="#${c.id}"><span class="conta">${c.icone}</span>${c.nome}</a></li>`).join('\n')}</ol>`;
const tamanho = `<div class="tamanho"><span>Tamanho da letra</span><div><button type="button" data-letra="-1" aria-label="Diminuir a letra">A−</button><button type="button" data-letra="1" aria-label="Aumentar a letra">A+</button></div></div>`;
const seta = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const icone = `data:image/svg+xml,${encodeURIComponent(rosacea().replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}`;

const folhaLivro = (frente) => `<div class="folha-livro">${frente}<i class="pauta"></i></div>`;
const abertura = `<div class="carregando" aria-hidden="true">
${nossaSenhora()}
<div class="livro"><div class="capa-fim pauta"></div>${folhaLivro(`<i class="capa">${simbolo('cruz')}</i>`)}${folhaLivro('<i class="pauta"></i>').repeat(2)}</div>
<p>${d.paroquia}</p>
</div>
<script>if (location.hash) document.documentElement.classList.add('com-canto')</script>`;

const html = `<!DOCTYPE html>
<html lang="pt-BR" class="sem-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${d.titulo}: ${d.celebracao}</title>
<meta name="description" content="Cantos da Santa Missa na ${d.paroquia}, ${d.local}.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0b2145">
<meta property="og:title" content="${d.titulo}: ${d.celebracao}">
<meta property="og:description" content="${d.paroquia}, ${d.local}">
<meta property="og:type" content="website">
<meta property="og:url" content="${ENDERECO}">
<meta property="og:image" content="${ENDERECO}compartilhar.png">
<link rel="icon" href="${icone}">
<style>${ler('estilo.css')}</style>
</head>
<body>
${abertura}
<a class="pular" href="#cantos">Ir para os cantos</a>
<header class="abertura">
${rosacea()}
<p class="paroquia">${d.paroquia}<span>${d.local}</span></p>
<h1>${d.titulo}</h1>
<p class="celebracao">${d.celebracao.replace(/\b(Santa|Santo|São|Nossa|Mãe) (?=\S)/g, '$1\u00a0')}</p>
<p class="dados"><span>${d.data}, ${d.ocasiao}</span><span>Cor litúrgica: ${d.cor}</span></p>
</header>
<nav class="indice" id="cantos" aria-labelledby="t-indice"><div class="coluna">
<h2 id="t-indice">Cantos da Missa</h2>
${tamanho}
${terco}${pingente}
</div></nav>
<main class="coluna">
<blockquote class="versiculo"><p>${d.versiculo}</p><cite>${d.referencia}</cite></blockquote>
${cantos.map((c) => `<section class="canto" id="${c.id}" data-nome="${c.nome}" aria-labelledby="t-${c.id}">
<header><span class="conta">${c.icone}</span><h2 id="t-${c.id}" tabindex="-1">${c.nome}</h2></header>
<div class="letra">
${letra(c)}
</div>
</section>`).join('\n')}
</main>
<footer class="fim">${simbolo('maria')}<p>${d.paroquia}</p><p>${d.local}</p></footer>
<div class="barra" role="navigation" aria-label="Navegar entre os cantos"><div>
<button type="button" class="passo" aria-label="Canto anterior">${seta('M15 5l-7 7 7 7')}</button>
<button type="button" class="atual" id="abrir" aria-haspopup="dialog">${rosaMini()}<span><strong id="nome">Escolher canto</strong><small id="conta">${cantos.length} cantos</small></span></button>
<button type="button" class="passo" aria-label="Próximo canto">${seta('M9 5l7 7-7 7')}</button>
</div></div>
<dialog id="lista" aria-labelledby="t-lista">
<div class="topo"><h2 id="t-lista">Cantos da Missa</h2><button type="button" id="fechar">Fechar</button></div>
<div class="folha">${tamanho}${terco}</div>
</dialog>
<script>${ler('app.js')}</script>
</body>
</html>
`;
writeFileSync(new URL('docs/index.html', import.meta.url), html);

// Rede primeiro (para o folheto novo aparecer), cópia guardada se o sinal falhar.
writeFileSync(new URL('docs/sw.js', import.meta.url), `self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open('folheto').then((c) => c.add('./'))); });
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open('folheto').then((c) => c.put('./', copia))); }
    return r;
  }).catch(() => caches.match('./')));
});
`);
console.log(`Página gerada com ${cantos.length} cantos (${Math.round(html.length / 1024)} KB).`);
