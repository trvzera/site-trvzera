const sidebar = document.getElementById('catalog-sidebar');
const filtros = [...sidebar.querySelectorAll('[data-filter]')];
const produtos = [...document.querySelectorAll('#product-grid [data-category]')];
const titulo = document.getElementById('products-title');
const contagem = document.getElementById('product-count');
const busca = document.getElementById('product-search');
const vazio = document.getElementById('product-empty');
const tags = [...document.querySelectorAll('[data-search-tag]')];
let categoriaAtiva = filtros[0];

function normalizar(texto) {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, ' ').trim();
}

const termosDosProdutos = produtos.map(produto => normalizar(produto.dataset.search ?? produto.textContent));

function atualizarResultados() {
  const categoria = categoriaAtiva.dataset.filter;
  const consulta = normalizar(busca?.value ?? '');
  const palavras = consulta.split(' ').filter(Boolean);
  let total = 0;
  produtos.forEach((produto, index) => {
    const mesmaCategoria = categoria === 'todas' || categoria === produto.dataset.category;
    const correspondeABusca = palavras.every(palavra => termosDosProdutos[index].includes(palavra));
    const visivel = mesmaCategoria && correspondeABusca;
    produto.hidden = !visivel;
    if (visivel) total += 1;
  });
  for (const tag of tags) tag.setAttribute('aria-pressed', String(normalizar(tag.dataset.searchTag) === consulta));
  if (vazio) vazio.hidden = total > 0;
  contagem.textContent = `${total} ${total === 1 ? 'peça' : 'peças'}`;
}

function selecionarCategoria(filtro) {
  categoriaAtiva = filtro;
  for (const botao of filtros) botao.setAttribute('aria-pressed', String(botao === filtro));
  titulo.textContent = filtro.querySelector('.category-name').textContent;
  atualizarResultados();
}

if (filtros.length && produtos.length) {
  selecionarCategoria(categoriaAtiva);
  filtros.forEach(filtro => filtro.addEventListener('click', () => selecionarCategoria(filtro)));
  sidebar.hidden = false;
  if (busca) {
    busca.addEventListener('input', atualizarResultados);
    tags.forEach(tag => tag.addEventListener('click', () => {
      busca.value = tag.getAttribute('aria-pressed') === 'true' ? '' : tag.dataset.searchTag;
      atualizarResultados();
    }));
    busca.closest('.catalog-search').hidden = false;
  }
}

document.querySelectorAll('.product-gallery').forEach(galeria => {
  const foto = galeria.closest('.product-media').querySelector('.product-photo');
  const links = [...galeria.querySelectorAll('a')];
  links.forEach(link => link.addEventListener('click', evento => {
    if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
    evento.preventDefault();
    if (link.hasAttribute('aria-current')) return;
    foto.src = link.href;
    foto.alt = link.dataset.photoAlt;
    galeria.querySelector('[aria-current]')?.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
  }));
});
