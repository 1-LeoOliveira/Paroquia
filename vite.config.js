import { defineConfig } from 'vite';
import { montar } from './src/pagina.js';

// Coloca o conteúdo de folheto.txt dentro do index.html.
const folheto = () => ({
  name: 'folheto',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      const { cabeca, corpo } = montar();
      return html.replace('<!--cabeca-->', () => cabeca).replace('<!--corpo-->', () => corpo);
    },
  },
  handleHotUpdate({ file, server }) {
    if (file.endsWith('folheto.txt')) server.ws.send({ type: 'full-reload' });
  },
});

// Junta estilo e script na própria página: um só arquivo, que abre com sinal fraco e fica guardado no celular.
const arquivoUnico = () => ({
  name: 'arquivo-unico',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, pacote) {
    const pagina = pacote['index.html'];
    for (const [nome, item] of Object.entries(pacote)) {
      if (!nome.startsWith('assets/')) continue;
      const css = nome.endsWith('.css');
      const marca = css ? new RegExp(`<link[^>]*${nome}[^>]*>`) : new RegExp(`<script[^>]*${nome}[^>]*></script>`);
      if (!marca.test(pagina.source)) this.error(`Não encontrei ${nome} na página`);
      pagina.source = pagina.source.replace(marca, () => (css ? `<style>${item.source}</style>` : `<script type="module">${item.code}</script>`));
      delete pacote[nome];
    }
  },
});

export default defineConfig({
  base: './',
  plugins: [folheto(), arquivoUnico()],
  build: {
    outDir: 'docs', // pasta que o GitHub Pages publica; a Vercel usa a mesma
    target: ['es2020', 'safari14', 'chrome87'],
    modulePreload: false,
  },
});
