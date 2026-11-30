const lista = document.getElementById('lista');
const resumo = document.getElementById('resumo');
const vazio = document.getElementById('vazio');
const filtros = document.getElementById('filtros');
const selectCategoria = document.getElementById('categoria');
const modelo = document.getElementById('tpl-item');

let itens = [];
let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];

function preencherCategorias(dados) {
  const categorias = [];

  for (let i = 0; i < dados.length; i++) {
    const cat = dados[i].categoria;
    if (!categorias.includes(cat)) {
      categorias.push(cat);
    }
  }

  categorias.sort();

  for (let i = 0; i < categorias.length; i++) {
    const option = document.createElement('option');
    option.value = categorias[i];
    option.textContent = categorias[i];
    selectCategoria.appendChild(option);
  }
}

function criarCartao(item) {
  const cartao = modelo.content.firstElementChild.cloneNode(true);
  cartao.dataset.id = item.id;
  cartao.dataset.disponivel = item.disponivel;

  cartao.querySelector('.nome').textContent = item.nome + ' (' + item.categoria + ')';
  cartao.querySelector('.marca').textContent = item.detalhes.marca + ' - ' + item.detalhes.info;
  cartao.querySelector('.jogos').textContent = 'Jogos: ' + item.jogos.join(', ');

  const status = item.disponivel ? 'Em estoque' : 'Indisponível';
  const precoFormatado = item.preco.toFixed(2).replace('.', ',');
  cartao.querySelector('.preco').textContent = 'R$ ' + precoFormatado + ' - ' + status;

  const botao = cartao.querySelector('.fav');
  const ehFavorito = favoritos.includes(item.id);
  botao.setAttribute('aria-pressed', String(ehFavorito));
  botao.textContent = ehFavorito ? 'Favorito' : 'Favoritar';

  return cartao;
}

function atualizarLista() {
  const dados = new FormData(filtros);
  const busca = dados.get('busca').toLowerCase().trim();
  const categoria = dados.get('categoria');
  const ordem = dados.get('ordem');
  const soDisponiveis = dados.has('soDisponiveis');

  const filtrados = itens.filter(function (item) {
    const texto = (item.nome + ' ' + item.detalhes.marca + ' ' + item.jogos.join(' ')).toLowerCase();

    if (busca !== '' && !texto.includes(busca)) {
      return false;
    }
    if (categoria !== '' && item.categoria !== categoria) {
      return false;
    }
    if (soDisponiveis && !item.disponivel) {
      return false;
    }
    return true;
  });

  filtrados.sort(function (a, b) {
    if (ordem === 'menor-preco') {
      return a.preco - b.preco;
    }
    if (ordem === 'maior-preco') {
      return b.preco - a.preco;
    }
    return a.nome.localeCompare(b.nome);
  });

  lista.innerHTML = '';
  for (let i = 0; i < filtrados.length; i++) {
    lista.appendChild(criarCartao(filtrados[i]));
  }

  vazio.hidden = filtrados.length > 0;

  if (filtrados.length === 0) {
    resumo.textContent = '0 equipamento(s) encontrado(s).';
    return;
  }

  const totalPreco = filtrados.reduce(function (soma, item) {
    return soma + item.preco;
  }, 0);

  let disponiveis = 0;
  for (let i = 0; i < filtrados.length; i++) {
    if (filtrados[i].disponivel) {
      disponiveis++;
    }
  }

  const media = (totalPreco / filtrados.length).toFixed(2).replace('.', ',');
  resumo.textContent =
    filtrados.length + ' equipamento(s) · ' +
    disponiveis + ' disponível(is) · Preço médio: R$ ' + media;
}

async function carregar() {
  try {
    const resposta = await fetch('dados.json');
    if (!resposta.ok) {
      throw new Error('HTTP ' + resposta.status);
    }
    itens = await resposta.json();
    preencherCategorias(itens);
    atualizarLista();
  } catch (erro) {
    resumo.textContent = 'Erro ao carregar o catálogo: ' + erro.message;
  }
}

lista.addEventListener('click', function (evento) {
  if (!evento.target.classList.contains('fav')) {
    return;
  }

  const cartao = evento.target.parentElement;
  const id = Number(cartao.dataset.id);
  const posicao = favoritos.indexOf(id);

  if (posicao === -1) {
    favoritos.push(id);
  } else {
    favoritos.splice(posicao, 1);
  }

  localStorage.setItem('favoritos', JSON.stringify(favoritos));
  atualizarLista();
});

filtros.addEventListener('input', atualizarLista);
carregar();