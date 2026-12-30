# Paroquia: Folheto de Cantos

Site do folheto da Santa Missa, aberto pelo QR Code: https://1-leooliveira.github.io/Paroquia/

- `folheto.txt`: o conteúdo. É o único arquivo a mudar a cada Missa.
- `node gerar.mjs`: gera a página em `docs/`, que é a pasta publicada.
- `impressao/`: cartaz A4 e QR Code. O endereço não muda, então o cartaz serve para todas as Missas.

## Como escrever o folheto.txt

- `# Nome do canto [simbolo]` começa um canto.
- Uma linha em branco separa as estrofes.
- `> ` no começo da linha marca o refrão.
- Símbolos: maria, cruz, estrela, lira, livro, trigo, chama, chirho, calice, belem, agua, coroa.

O vitral pequeno da barra tem doze pétalas, uma por canto. Com mais de doze cantos, os últimos não acendem pétala.
