// Funções usadas por todas as telas: login, cabeçalho, mensagens,
// confirmação de exclusão, mostrar/ocultar senha e DataTables.

// Endereços e chave das APIs. A chave fica visível no site, porque o projeto não tem servidor.
const CONFIG = {
  API_NINJAS_CHAVE: '0Wkamm4vb7cmwn2yB7lr6yZ0Nbn862JDlH4FpWc2',
  API_NINJAS_URL: 'https://api.api-ninjas.com/v1/cars',
  BRASIL_API_FERIADOS_URL: 'https://brasilapi.com.br/api/feriados/v1/'
};

/* ---------- login ---------- */

// No login guardamos no navegador o nome e o perfil de quem entrou
function buscarUsuarioLogado() {
  const texto = localStorage.getItem('voltrix-usuario');
  if (texto) {
    return JSON.parse(texto);
  }
  return null;
}

// Telas internas: se ninguém entrou, volta para o login
function verificarLogin() {
  const usuario = buscarUsuarioLogado();
  if (!usuario) {
    window.location.replace('index.html');
    return;
  }
  document.getElementById('nome-usuario').textContent = usuario.nome;
  document.getElementById('perfil-usuario').textContent = 'Perfil ' + usuario.perfil;
}

function sair() {
  localStorage.removeItem('voltrix-usuario');
  window.location.href = 'index.html';
}

/* ---------- mensagens de sucesso e erro ---------- */

// tipo: success (verde), danger (vermelho), warning (amarelo) ou info (azul)
function mostrarMensagem(texto, tipo = 'success') {
  const mensagem = document.createElement('div');
  mensagem.className = `toast align-items-center border-0 text-bg-${tipo}`;
  mensagem.setAttribute('role', 'alert');
  mensagem.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${texto}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Fechar"></button>
    </div>`;

  document.getElementById('area-mensagens').appendChild(mensagem);
  new bootstrap.Toast(mensagem, { delay: 5000 }).show();
}

// Para mostrar a mensagem depois de trocar de página (ex.: "Carro salvo" ao voltar para a lista)
function guardarMensagemParaProximaPagina(texto) {
  sessionStorage.setItem('voltrix-mensagem', texto);
}

function mostrarMensagemGuardada() {
  const texto = sessionStorage.getItem('voltrix-mensagem');
  if (texto) {
    sessionStorage.removeItem('voltrix-mensagem');
    mostrarMensagem(texto);
  }
}

// Erro mostrado dentro do formulário, acima dos botões
function mostrarErroNoFormulario(texto) {
  document.getElementById('erro-formulario').innerHTML = `<div class="alert alert-danger" role="alert">${texto}</div>`;
}

function limparErroNoFormulario() {
  document.getElementById('erro-formulario').innerHTML = '';
}

/* ---------- confirmação de exclusão ---------- */

// Usa a janela #janela-confirmacao que está no HTML da tela
function confirmarExclusao(texto, aoConfirmar) {
  const janela = bootstrap.Modal.getOrCreateInstance('#janela-confirmacao');
  document.getElementById('texto-confirmacao').textContent = texto;
  document.getElementById('botao-confirmar-exclusao').onclick = function () {
    janela.hide();
    aoConfirmar();
  };
  janela.show();
}

/* ---------- mostrar/ocultar senha ---------- */

function ativarBotoesDeSenha() {
  for (const botao of document.querySelectorAll('[data-alternar-senha]')) {
    botao.addEventListener('click', function () {
      const campo = document.getElementById(botao.dataset.alternarSenha);
      if (campo.type === 'password') {
        campo.type = 'text';
        botao.innerHTML = '<i class="bi bi-eye"></i>';
      } else {
        campo.type = 'password';
        botao.innerHTML = '<i class="bi bi-eye-slash"></i>';
      }
    });
  }
}

/* ---------- DataTables ---------- */

// Ativa pesquisa, ordenação e paginação numa tabela que já está no HTML.
// Cada botão de excluir (data-excluir="nome do item") remove a linha depois de confirmar.
function ativarTabela(idDaTabela) {
  const tabela = new DataTable('#' + idDaTabela, {
    language: {
      emptyTable: 'Nenhum registro encontrado',
      info: 'Mostrando _START_ a _END_ de _TOTAL_ registros',
      infoEmpty: 'Mostrando 0 registros',
      infoFiltered: '(filtrado de _MAX_ registros)',
      lengthMenu: 'Exibir _MENU_ por página',
      search: 'Pesquisar:',
      zeroRecords: 'Nenhum registro encontrado'
    }
  });

  document.getElementById(idDaTabela).addEventListener('click', function (evento) {
    const botao = evento.target.closest('[data-excluir]');
    if (!botao) {
      return;
    }
    const nome = botao.dataset.excluir;
    confirmarExclusao(`Deseja excluir ${nome}?`, function () {
      tabela.row(botao.closest('tr')).remove().draw();
      mostrarMensagem('Registro excluído.', 'danger');
    });
  });
}

/* ---------- ao abrir qualquer tela ---------- */

// nas telas internas (que têm o cabeçalho) é preciso estar logado
if (document.getElementById('nome-usuario')) {
  verificarLogin();
}
ativarBotoesDeSenha();
mostrarMensagemGuardada();
