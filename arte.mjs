// Vitral, monograma e símbolos litúrgicos, todos desenhados em SVG.

const f = (n) => +n.toFixed(2);
const pol = (r, graus) => {
  const a = ((graus - 90) * Math.PI) / 180;
  return `${f(r * Math.cos(a))},${f(r * Math.sin(a))}`;
};

// Setor de anel entre dois raios e dois ângulos.
const setor = (r1, r2, a1, a2) =>
  `M${pol(r1, a1)}L${pol(r2, a1)}A${r2},${r2} 0 0 1 ${pol(r2, a2)}L${pol(r1, a2)}A${r1},${r1} 0 0 0 ${pol(r1, a1)}Z`;

export const estrela = (r, pontas = 5, dentro = 0.4) => {
  const p = [];
  for (let i = 0; i < pontas * 2; i++) p.push(pol(i % 2 ? r * dentro : r, (i * 180) / pontas));
  return `M${p.join('L')}Z`;
};

// "Auspice Maria": A e M entrelaçados sob a cruz.
export const monograma = `<path d="M-27,30V-15L0,17L27,-15V30M-34,30h14M20,30h14"/><path d="M-17,30L0,-22L17,30M-11.5,13H11.5"/><path d="M0,-22V-47M-8,-39H8"/>`;

const AZUIS = ['#1d4f9c', '#2a66b8', '#173f80', '#3b7fcb', '#215aa8', '#5a9bdc'];
const OUROS = ['#e3b341', '#f0c963', '#cf9a2b'];
const CLAROS = ['#eef4fb', '#dbe8f6'];

// Rosácea com doze pétalas: doze cantos, doze estrelas da coroa de Maria.
export function rosacea() {
  // camadas: fundo, pétalas e, por cima, os losangos
  const v = [[], [], []];
  const vidro = (d, cor, camada = 1) => v[camada].push(`<path d="${d}" fill="${cor}"/>`);
  for (let i = 0; i < 12; i++) {
    const c = i * 30;
    // fundo entre as pétalas
    vidro(setor(150, 192, c - 15, c), AZUIS[(i * 2) % 6], 0);
    vidro(setor(150, 192, c, c + 15), AZUIS[(i * 2 + 3) % 6], 0);
    vidro(setor(66, 150, c + 9, c + 21), AZUIS[(i + 2) % 3], 0);
    // pétala em arco ogival, em três vidros
    const [a, b] = [c - 11, c + 11];
    vidro(`M${pol(70, c - 10)}L${pol(104, a)}L${pol(104, c)}L${pol(70, c)}Z`, AZUIS[(i + 3) % 6]);
    vidro(`M${pol(70, c + 10)}L${pol(104, b)}L${pol(104, c)}L${pol(70, c)}Z`, AZUIS[(i + 5) % 6]);
    vidro(
      `M${pol(104, a)}Q${pol(136, a - 1)} ${pol(153, c)}Q${pol(136, b + 1)} ${pol(104, b)}Z`,
      i % 2 ? CLAROS[(i >> 1) % 2] : OUROS[(i >> 1) % 3],
    );
    // losango no encontro das pétalas
    vidro(`M${pol(128, c + 15)}L${pol(142, c + 19)}L${pol(158, c + 15)}L${pol(142, c + 11)}Z`, OUROS[(i + 1) % 3], 2);
  }
  const medalhoes = Array.from({ length: 12 }, (_, i) => {
    const [x, y] = pol(174, i * 30).split(',');
    return `<g transform="translate(${x} ${y})"><circle r="15.5" fill="#12305f"/><path d="${estrela(9.5)}" fill="#f0c963" stroke="none"/></g>`;
  }).join('');
  const raios = Array.from({ length: 24 }, (_, i) =>
    `<path d="${setor(50, 66, i * 15, i * 15 + 15)}" fill="${i % 2 ? OUROS[0] : '#173f80'}"/>`).join('');
  return `<svg class="rosacea" viewBox="-200 -200 400 400" role="img" aria-label="Vitral em rosácea com o monograma de Maria e doze estrelas">
<defs><radialGradient id="luz"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".55" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#04122e" stop-opacity=".38"/></radialGradient></defs>
<g stroke="#081a38" stroke-width="2.6" stroke-linejoin="round">${v.flat().join('')}${raios}<circle r="50" fill="#f4f8fd"/></g>
<circle r="192" fill="url(#luz)"/>
<g stroke="#081a38" stroke-width="2.6">${medalhoes}</g>
<circle r="194" fill="none" stroke="#c99a35" stroke-width="4"/><circle r="50" fill="none" stroke="#c99a35" stroke-width="2.5"/>
<g transform="translate(0 6) scale(.86)" fill="none" stroke="#173a72" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${monograma}</g>
</svg>`;
}

// Rosácea pequena da barra: a pétala do canto atual acende.
export const rosaMini = () =>
  `<svg class="mini" viewBox="-50 -50 100 100" aria-hidden="true"><circle r="48"/>${Array.from({ length: 12 }, (_, i) =>
    `<path data-petala="${i}" d="M${pol(16, i * 30)}Q${pol(32, i * 30 - 17)} ${pol(43, i * 30)}Q${pol(32, i * 30 + 17)} ${pol(16, i * 30)}Z"/>`).join('')}<circle class="miolo" r="9"/></svg>`;

const folha = (x, y, g) => `<path d="M0,0C-3.6,-2.6 -3.6,-6.4 0,-9C3.6,-6.4 3.6,-2.6 0,0Z" transform="translate(${x} ${y}) rotate(${g})"/>`;

// Símbolos de cada parte da Missa, em grade de 48.
const SIMBOLOS = {
  maria: `<g transform="translate(24 27.5) scale(.46)" stroke-width="4.6">${monograma}</g>`,
  cruz: '<path d="M24,7V41M13,18H35"/>',
  estrela: `<path d="${estrela(17, 8, 0.42)}" transform="translate(24 24)"/>`,
  lira: '<path d="M15,9C8,20 13,33 24,34C35,33 40,20 33,9M13.5,14H34.5M20,14V33M24,14V34M28,14V33M24,34V40M17,40H31"/>',
  livro: '<path d="M24,14C19,10 12,10 7,12V36C12,34 19,34 24,38C29,34 36,34 41,36V12C36,10 29,10 24,14ZM24,14V38M32.5,17V29M28.8,21H36.2"/>',
  trigo: `<path d="M24,42V16"/>${folha(24, 16, 0)}${[18, 24, 30].map((y) => folha(24, y + 3, -48) + folha(24, y + 3, 48)).join('')}`,
  chama: '<path d="M24,6C27,15 36,19 36,29C36,36.5 30.5,41 24,41C17.5,41 12,36.5 12,29C12,23 16,20.5 18,16C20,19 21,20 21.5,22C24,17 24.5,11 24,6ZM24,41C20,38 19.5,33 24,28C28.5,33 28,38 24,41Z"/>',
  chirho: '<path d="M24,7V41M24,7H28.5A6.5,6.5 0 0 1 28.5,20H24M13,18L35,38M35,18L13,38"/>',
  calice: '<circle cx="24" cy="11.5" r="5.5"/><path d="M13,20H35C35,28 30,31.5 24,31.5C18,31.5 13,28 13,20ZM24,31.5V40M16,41H32M24,8.8V14.2M21.3,11.5H26.7"/>',
  belem: `<path d="${estrela(10, 4, 0.3)}" transform="translate(24 15)"/><path d="M24,25V31M9,40C13,31 35,31 39,40ZM14,8L17,11M34,8L31,11"/>`,
  agua: '<path d="M24,7C29,14 32,17.5 32,22A8,8 0 0 1 16,22C16,17.5 19,14 24,7ZM7,35C11,31.5 14,31.5 18,35S26,38.5 30,35S37,31.5 41,35M12,41.5C15,39.5 17,39.5 20,41.5S26,43.5 29,41.5S33,39.5 36,41.5"/>',
  coroa: `<path d="M10,35L7,18L16.5,25L24,13L31.5,25L41,18L38,35ZM10,40H38"/><path d="${estrela(3.6)}" transform="translate(24 7.5)" fill="currentColor" stroke="none"/>`,
};

export const simbolo = (nome) => {
  if (!SIMBOLOS[nome]) throw new Error(`Símbolo desconhecido: ${nome}. Use um destes: ${Object.keys(SIMBOLOS).join(', ')}`);
  return `<svg class="simbolo" viewBox="0 0 48 48" aria-hidden="true">${SIMBOLOS[nome]}</svg>`;
};

// Nossa Senhora de Fátima para a abertura: manto branco de barra dourada, coroa, terço e a estrela na túnica.
export function nossaSenhora() {
  const estrelas = Array.from({ length: 12 }, (_, i) => {
    const [x, y] = pol(81, i * 30 + 15).split(',');
    return `<path d="${estrela(6)}" transform="translate(${f(120 + +x)} ${f(84 + +y)})" style="--i:${i}"/>`;
  }).join('');
  const raios = Array.from({ length: 24 }, (_, i) => {
    const r = i % 2 ? 150 : 185;
    return `<path d="M${pol(50, i * 15 - 2)}L${pol(r, i * 15)}L${pol(50, i * 15 + 2)}Z"/>`;
  }).join('');
  const manga = 'M86,128C82,152 90,176 112,180L119,177V157C109,156 103,143 102,122Z';
  return `<svg class="senhora" viewBox="-20 -34 280 384" aria-hidden="true">
<g class="raios" fill="#f0c963" transform="translate(120 84)">${raios}</g>
<defs><radialGradient id="aureola"><stop offset=".45" stop-color="#ffe9a8"/><stop offset="1" stop-color="#d9a637"/></radialGradient></defs><circle cx="120" cy="84" r="55" fill="url(#aureola)"/><circle cx="120" cy="84" r="55" fill="none" stroke="#e3b95a" stroke-width="2"/>
<g class="estrelas" fill="#ffd766">${estrelas}</g>
<g stroke-linejoin="round" stroke-linecap="round">
<path d="M120,40C97,40 87,57 87,80C86,99 77,110 69,127C55,160 49,232 42,318Q120,338 198,318C191,232 185,160 171,127C163,110 154,99 153,80C153,57 143,40 120,40Z" fill="#f4f8fd" stroke="#d3a441" stroke-width="3"/>
<path d="M70,150C62,200 58,262 56,320M82,190C76,232 73,280 72,323M170,150C178,200 182,262 184,320M158,190C164,232 167,280 168,323" fill="none" stroke="#b9cce4" stroke-width="2"/>
<path d="M120,108C108,112 103,120 101,134C97,184 91,254 87,326Q120,331 153,326C149,254 143,184 139,134C137,120 132,112 120,108Z" fill="#dce8f6" stroke="#d3a441" stroke-width="3"/>
<path d="M108,196C105,240 102,284 100,326M120,250V328M132,196C135,240 138,284 140,326" fill="none" stroke="#a9c0dd" stroke-width="2"/>
<path d="${manga}" fill="#fff" stroke="#b9cce4" stroke-width="2"/><path d="${manga}" transform="matrix(-1 0 0 1 240 0)" fill="#fff" stroke="#b9cce4" stroke-width="2"/>
<path d="M120,50C105,50 99,63 99,78C99,95 108,108 120,115C132,108 141,95 141,78C141,63 135,50 120,50Z" fill="#c3d5ec" stroke="#d3a441" stroke-width="2"/>
<path d="M112,94V108Q120,115 128,108V94Z" fill="#e3b48f"/>
<path d="M120,56C109,56 105,66 105,78C105,91 112,101 120,101C128,101 135,91 135,78C135,66 128,56 120,56Z" fill="#f3d0b0"/>
<path d="M109.5,78.5Q113,81.5 116.5,78.5M123.5,78.5Q127,81.5 130.5,78.5M109.5,73.5Q113,71.5 116.5,73M123.5,73Q127,71.5 130.5,73.5M120,80V86.5L118.6,87.4" fill="none" stroke="#7a4f36" stroke-width="1.3"/><path d="M116.8,92.5Q120,94.6 123.2,92.5" fill="none" stroke="#b5604f" stroke-width="1.7"/>
<path d="M120,124C113,134 110,150 112,172Q120,177 128,172C130,150 127,134 120,124Z" fill="#f3d0b0" stroke="#c48f6b" stroke-width="1.4"/><path d="M120,126V174" stroke="#c48f6b" stroke-width="1.4"/>
<path d="M114,168C104,190 108,214 120,226C132,214 136,190 126,168" fill="none" stroke="#c08a1f" stroke-width="4.4" stroke-dasharray=".1 6.6"/><path d="M120,228V249M113.5,235H126.5" fill="none" stroke="#c08a1f" stroke-width="3.2"/>
<path d="${estrela(9)}" transform="translate(120 291)" fill="#e3b341"/>
<path d="M99,46L93,21L108,32L120,12L132,32L147,21L141,46Q120,37 99,46Z" fill="#e3b341" stroke="#9a7019" stroke-width="2"/><path d="M120,12V-6M113.5,1H126.5" stroke="#e3b341" stroke-width="3.4" fill="none"/>
<g fill="#2a66b8" stroke="none"><circle cx="120" cy="31" r="3.2"/><circle cx="106" cy="37" r="2.3"/><circle cx="134" cy="37" r="2.3"/></g>
</g></svg>`;
}
