import { readFile, writeFile } from 'node:fs/promises';
import { catalogo, categorias, produtos } from '../catalogo/dados.mjs';
import { calcularPreco } from '../catalogo/precos.mjs';

const arquivo = new URL('../produtos/index.html', import.meta.url);
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const caminhoFoto = foto => `../assets/images/catalogo/${encodeURIComponent(foto)}`;
const caracteresHtml = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const html = valor => String(valor).replace(/[&<>"']/g, caractere => caracteresHtml[caractere]);
const icones = new Map([
  ['todas', '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><rect x="14" y="14" width="6.5" height="6.5" rx="1"/>'],
  ['mesa', '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4m-4 0h8"/>'],
  ['decoracao', '<path d="M9 4h6m-5 0v5c0 2-4 3.5-4 7a5 5 0 0 0 2 4h8a5 5 0 0 0 2-4c0-3.5-4-5-4-7V4"/>'],
  ['personalizados', '<path d="M3.5 4h8l8.5 8.5a2 2 0 0 1 0 3l-4.5 4.5a2 2 0 0 1-3 0L4 12V4Z"/><circle cx="8.4" cy="8.4" r="1"/>'],
]);
const numero = catalogo.whatsapp.trim();
if (numero && !/^[1-9]\d{7,14}$/.test(numero)) throw new Error('Informe o WhatsApp com DDI, DDD e número, usando só dígitos.');
if (!catalogo.preVisualizacao && !numero) throw new Error('Configure o WhatsApp antes de abrir os pedidos.');

function pedido(mensagem, { exemplo = false, personalizado = false } = {}) {
  if (!catalogo.preVisualizacao && !exemplo) {
    const destino = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
    const rotulo = personalizado ? 'Pedir orçamento no WhatsApp' : 'Pedir pelo WhatsApp';
    return `<a class="catalog-button order-button" href="${html(destino)}" target="_blank" rel="noopener noreferrer">${rotulo} <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>`;
  }
  const rotulo = personalizado ? 'Prévia do orçamento' : 'Prévia do pedido';
  return `<details class="request-preview">
              <summary class="catalog-button order-button">${rotulo} <span aria-hidden="true">↓</span></summary>
              <div class="request-message"><p>${html(mensagem)}</p><small>Mensagem de exemplo. Pedidos ainda não estão disponíveis.</small></div>
            </details>`;
}

const titulos = new Map(categorias.map(({ id, nome }) => [id, nome]));
const ficha = produtos.map(produto => {
  if (!titulos.has(produto.categoria)) throw new Error(`Categoria desconhecida em ${produto.nome}`);
  const variantes = produto.variantes?.map(variante => ({
    ...variante, valores: calcularPreco({ ...produto, ...variante }, catalogo),
  }));
  const valores = variantes?.length
    ? variantes.reduce((menor, variante) => variante.valores.preco < menor.preco ? variante.valores : menor, variantes[0].valores)
    : calcularPreco(produto, catalogo);
  return { ...produto, variantes, valores };
});

function mensagemPedido(nome, valor, coresPersonalizaveis) {
  const pedidoDeCor = coresPersonalizaveis ? '\nCores de preferência:' : '';
  return `Olá, trvzera! Tenho interesse em encomendar ${nome} (${valor} por unidade). Qual é o prazo de produção?\nQuantidade:${pedidoDeCor}\nCEP para calcular o frete:`;
}

function pedidosPorVariante(nome, variantes, { exemplo, coresPersonalizaveis }) {
  return `<details class="product-variants">
              <summary class="catalog-button order-button">Ver aberturas e preços <span aria-hidden="true">↓</span></summary>
              <ul class="product-variant-list" aria-label="Aberturas disponíveis">
                ${variantes.map(variante => {
                  const preco = moeda.format(variante.valores.preco);
                  const abertura = `Abertura de ${variante.nome}`;
                  const mensagem = mensagemPedido(`${nome} — ${abertura.toLowerCase()}`, preco, coresPersonalizaveis);
                  return `<li><div class="product-variant-price"><strong>${html(abertura)}</strong><span>${html(preco)}</span></div>${pedido(mensagem, { exemplo })}</li>`;
                }).join('\n                ')}
              </ul>
            </details>`;
}

function card(produto, index) {
  const { nome, categoria, descricao, foto, alt, fotosExtras = [], medidas, filamentos = [], exemplo, valores, precoReferencia,
    tags = [], coresPersonalizaveis, coresDaFoto, fotoInteira, variantes = [] } = produto;
  const valor = moeda.format(valores.preco);
  const temReferencia = Number.isFinite(precoReferencia) && precoReferencia > valores.preco;
  const referencia = temReferencia ? `<span class="product-price-reference">De <s>${html(moeda.format(precoReferencia))}</s></span>` : '';
  const coresDaPeca = filamentos.map(({ cor }) => cor);
  const cores = [...new Set(coresPersonalizaveis ? coresDaFoto ?? coresDaPeca : coresDaPeca)].join(' · ');
  const precoPrefixo = variantes.length ? 'A partir de ' : temReferencia ? 'Por ' : '';
  const acao = variantes.length ? pedidosPorVariante(nome, variantes, { exemplo, coresPersonalizaveis })
    : pedido(mensagemPedido(nome, valor, coresPersonalizaveis), { exemplo });
  const termos = [nome, descricao, titulos.get(categoria), cores, ...tags, ...variantes.map(({ nome }) => nome)];
  if (temReferencia) termos.push('Promoção', 'Oferta');
  if (coresPersonalizaveis) termos.push('Cores personalizáveis', 'Personalização');
  const titulo = `produto-${html(produto.id)}`;
  const fotos = [{ foto, alt }, ...fotosExtras];
  const galeria = fotosExtras.length ? `
              <div class="product-gallery" role="group" aria-label="Fotos de ${html(nome)}">
                ${fotos.map(({ foto, alt }, posicao) => `<a href="${caminhoFoto(foto)}" data-photo-alt="${html(alt)}" aria-label="Ver foto ${posicao + 1} de ${fotos.length}"${posicao === 0 ? ' aria-current="true"' : ''}></a>`).join('\n                ')}
              </div>` : '';
  const dimensoes = medidas ? `
              <p class="product-dimensions"><strong>Medidas</strong>${html(medidas.comprimento)} cm de comprimento × ${html(medidas.altura)} cm de altura</p>` : '';
  const notaDeCor = coresPersonalizaveis ? '<small>Você pode pedir outras cores, conforme disponibilidade. Valor e prazo podem variar.</small>' : '';
  const notaDaFoto = coresDaFoto && !coresPersonalizaveis ? `<small>Cor na foto: ${html(coresDaFoto.join(' · '))}.</small>` : '';
  return `<div class="product-item" data-category="${html(categoria)}" data-search="${html(termos.join(' '))}" data-reveal>
          <article class="product-card glass-surface" aria-labelledby="${titulo}">
            <div class="product-media">
              <img class="product-photo${fotoInteira ? ' product-photo-contain' : ''}" src="${caminhoFoto(foto)}" alt="${html(alt)}" width="720" height="540"${index > 2 ? ' loading="lazy"' : ''} decoding="async">${galeria}
            </div>
            <div class="product-body">
              <div class="product-meta"><span>${html(titulos.get(categoria))}</span>${exemplo ? '<span>Exemplo</span>' : ''}${temReferencia ? '<span class="product-offer">Promoção</span>' : ''}</div>
              <h3 id="${titulo}">${html(nome)}</h3>
              <p class="product-description">${html(descricao)}</p>${dimensoes}
              <p class="product-colors"><span>${coresPersonalizaveis ? 'Cores da foto' : 'Cores da peça'}</span>${html(cores)}${notaDeCor}${notaDaFoto}</p>
              <div class="product-price">${referencia}<strong>${precoPrefixo}${html(valor)}</strong><span>por unidade · frete à parte</span></div>
              ${acao}
            </div>
          </article>
          </div>`;
}

const filtros = [{ id: 'todas', nome: 'Todas as peças' }, ...categorias].map(({ id, nome }) => {
  const total = id === 'todas' ? ficha.length : ficha.filter(produto => produto.categoria === id).length;
  if (!total && id !== 'todas') return '';
  const icone = icones.get(id) ?? icones.get('todas');
  return `<button type="button" data-filter="${html(id)}" aria-controls="product-grid" aria-pressed="${id === 'todas'}">
            <span class="category-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icone}</svg></span>
            <span class="category-name">${html(nome)}</span><span class="category-count" aria-hidden="true">${total}</span>
          </button>`;
}).filter(Boolean).join('\n          ');

let pagina = await readFile(arquivo, 'utf8');
const substituicoes = {
  'Preview robots': catalogo.preVisualizacao ? '<meta name="robots" content="noindex">' : '',
  'Preview notice': catalogo.preVisualizacao ? '<p class="catalog-preview-note glass-surface"><strong>Prévia do catálogo.</strong> Os preços são estimativas. As peças marcadas como “Exemplo” são ilustrativas. Pedidos ainda não estão disponíveis.</p>' : '',
  'Category filters': filtros,
  'Product cards': ficha.length ? ficha.map(card).join('\n          ') : '<p class="product-description">As peças serão adicionadas em breve.</p>',
  'Custom order': pedido('Olá, trvzera! Gostaria de um orçamento de impressão 3D sob encomenda.\nIdeia ou peça:\nTamanho e cor:\nQuantidade:\nCEP para calcular o frete:', { personalizado: true }),
};
for (const [marca, conteudo] of Object.entries(substituicoes)) {
  const trecho = new RegExp(`(<!-- ${marca}:start -->)[\\s\\S]*?(<!-- ${marca}:end -->)`);
  if (!trecho.test(pagina)) throw new Error(`Marcador ausente no catálogo: ${marca}`);
  pagina = pagina.replace(trecho, (_, inicio, fim) => `${inicio}\n          ${conteudo}\n          ${fim}`);
}
await writeFile(arquivo, pagina);
console.table(ficha.flatMap(({ nome, valores, variantes }) => {
  const opcoes = variantes?.length ? variantes : [{ valores }];
  return opcoes.map(opcao => ({
    produto: opcao.nome ? `${nome} — ${opcao.nome}` : nome,
    impressaoMin: opcao.valores.minutosImpressaoConsiderados,
    custo: moeda.format(opcao.valores.custo),
    venda: moeda.format(opcao.valores.preco),
  }));
}));
