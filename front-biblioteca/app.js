const API_URL = 'http://localhost:8089/livros';

const form = document.querySelector('#form-livro');
const campoId = document.querySelector('#livro-id');
const campoTitulo = document.querySelector('#titulo');
const campoDisponivel = document.querySelector('#disponivel');
const campoCapa = document.querySelector('#capa');
const btnCancelar = document.querySelector('#btn-cancelar');
const tabela = document.querySelector('#tabela-livros');
const mensagem = document.querySelector('#mensagem');

function mostrarMensagem(texto, erro = false) {
  mensagem.textContent = texto;
  mensagem.className = erro ? 'erro' : 'ok';
}

async function lerErro(response) {
  try {
    const erro = await response.json();
    return erro.mensagem || `Erro ${response.status}`;
  } catch {
    return `Erro ${response.status}`;
  }
}

function textoDoErro(e) {
  if (e instanceof TypeError) {
    return 'Não foi possível falar com a API. Ela está rodando? O CORS está liberado?';
  }
  return e.message;
}

async function carregarLivros() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(await lerErro(response));
    const livros = await response.json();
    desenharTabela(livros);
  } catch (e) {
    mostrarMensagem(textoDoErro(e), true);
  }
}

function criarCelula(texto) {
  const td = document.createElement('td');
  td.textContent = texto;
  return td;
}

function criarCelulaAcoes(livro) {
  const td = document.createElement('td');

  const btnEditar = document.createElement('button');
  btnEditar.textContent = 'Editar';
  btnEditar.addEventListener('click', () => preencherFormulario(livro));

  const btnExcluir = document.createElement('button');
  btnExcluir.textContent = 'Excluir';
  btnExcluir.addEventListener('click', () => excluirLivro(livro.id));

  td.append(btnEditar, btnExcluir);
  return td;
}

function desenharTabela(livros) {
  tabela.innerHTML = '';
  for (const livro of livros) {
    const tr = document.createElement('tr');
    tr.append(
      criarCelula(livro.id),
      criarCelula(livro.titulo),
      criarCelula(livro.disponivel ? 'Sim' : 'Não'),
      criarCelula(livro.capa),
      criarCelulaAcoes(livro)
    );
    tabela.appendChild(tr);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const id = campoId.value;
  const livro = {
    titulo: campoTitulo.value,
    disponivel: campoDisponivel.checked,
    capa: campoCapa.value
  };

  const url = id ? `${API_URL}/${id}` : API_URL;
  const metodo = id ? 'PUT' : 'POST';

  try {
    const response = await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(livro)
    });
    if (!response.ok) throw new Error(await lerErro(response));

    mostrarMensagem(id ? 'Livro atualizado!' : 'Livro cadastrado!');
    limparFormulario();
    carregarLivros();
  } catch (e) {
    mostrarMensagem(textoDoErro(e), true);
  }
});

function preencherFormulario(livro) {
  campoId.value = livro.id;
  campoTitulo.value = livro.titulo;
  campoDisponivel.checked = livro.disponivel;
  campoCapa.value = livro.capa;
  btnCancelar.hidden = false;
}

function limparFormulario() {
  form.reset();
  campoId.value = '';
  btnCancelar.hidden = true;
}

btnCancelar.addEventListener('click', limparFormulario);

async function excluirLivro(id) {
  if (!confirm('Excluir este livro?')) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error(await lerErro(response));

    mostrarMensagem('Livro excluído.');
    carregarLivros();
  } catch (e) {
    mostrarMensagem(textoDoErro(e), true);
  }
}

carregarLivros();
