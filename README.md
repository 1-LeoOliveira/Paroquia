# Paroquia: Folheto de Cantos

Site do folheto da Santa Missa, aberto pelo QR Code: https://paroquianossasenhoradefatima-five.vercel.app/

Feito com [Vite](https://vite.dev).

- `npm install`: instala o Vite (só na primeira vez).
- `npm run dev`: abre o site no computador e atualiza ao salvar.
- `npm run build`: compila para `docs/`.

## Trocar o folheto

1. Mude o `folheto.txt`. É o único arquivo a mudar a cada Missa.
2. Rode `npm run build`.
3. Envie tudo ao GitHub, inclusive a pasta `docs/`: é ela que o GitHub Pages publica. A Vercel compila sozinha.

No `folheto.txt`:

- `# Nome do canto [simbolo]` começa um canto.
- Uma linha em branco separa as estrofes.
- `> ` no começo da linha marca o refrão.
- Símbolos: maria, cruz, estrela, lira, livro, trigo, chama, chirho, calice, belem, agua, coroa.

O vitral pequeno da barra tem doze pétalas, uma por canto. Com mais de doze cantos, os últimos não acendem pétala.

## Vercel

Importe o repositório com **Root Directory** na raiz. O `vercel.json` já define o resto.

## Impressão

`impressao/` tem o cartaz A4 e o QR Code. O endereço não muda, então o cartaz serve para todas as Missas.
