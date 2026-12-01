// Partes da interface usadas por todas as telas:
// login obrigatório, cabeçalho, mensagens, confirmação de exclusão, senha e tabelas.

// Evita que um texto digitado pelo usuário seja lido como HTML
function escaparHtml(texto) {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/* ---------- login e permissões ---------- */

// Retorna o usuário logado. Se ninguém estiver logado, volta para a tela de login.
function verificarLogin() {
  const usuario = buscarUsuarioLogado();
  if (!usuario) {
    window.location.replace('index.html');
    return null;
  }
  return usuario;
}

function verificarPermissao(temPermissao) {
  if (!temPermissao) {
    guardarMensagemParaProximaPagina('Seu perfil não tem permissão para acessar essa tela.', 'danger');
    window.location.replace('analytics.html');
  }
  return temPermissao;
}

function preencherCabecalho(usuario) {
  document.getElementById('nome-usuario').textContent = usuario.nome;
  document.getElementById('perfil-usuario').textContent = 'Perfil ' + usuario.perfil;

  const contador = document.getElementById('contador-notificacoes');
  let naoLidas = 0;
  for (const notificacao of notificacoesDoUsuario(usuario)) {
    if (!notificacao.lida) {
      naoLidas++;
    }
  }
  contador.textContent = naoLidas;
  contador.classList.toggle('d-none', naoLidas === 0);
}

function sair() {
  encerrarSessao();
  window.location.href = 'index.html';
}

/* ---------- mensagens de sucesso e erro ---------- */

const ICONES_DAS_MENSAGENS = {
  success: 'bi-check-circle-fill',
  danger: 'bi-x-octagon-fill',
  warning: 'bi-exclamation-triangle-fill',
  info: 'bi-info-circle-fill'
};

// tipo: success (verde), danger (vermelho), warning (amarelo) ou info (azul)
function mostrarMensagem(texto, tipo = 'success') {
  const mensagem = document.createElement('div');
  mensagem.className = `toast align-items-center border-0 text-bg-${tipo}`;
  mensagem.setAttribute('role', 'alert');
  mensagem.innerHTML = `
    <div class="d-flex">
      <div class="toast-body"><i class="bi ${ICONES_DAS_MENSAGENS[tipo]} me-2"></i>${escaparHtml(texto)}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Fechar"></button>
    </div>`;

  document.getElementById('area-mensagens').appendChild(mensagem);
  new bootstrap.Toast(mensagem, { delay: 5000 }).show();
}

// Para mostrar a mensagem depois de trocar de página (ex.: "Carro salvo" ao voltar para a lista)
function guardarMensagemParaProximaPagina(texto, tipo = 'success') {
  sessionStorage.setItem('voltrix-mensagem', JSON.stringify({ texto: texto, tipo: tipo }));
}

function mostrarMensagemGuardada() {
  const mensagemGuardada = sessionStorage.getItem('voltrix-mensagem');
  if (mensagemGuardada) {
    sessionStorage.removeItem('voltrix-mensagem');
    const mensagem = JSON.parse(mensagemGuardada);
    mostrarMensagem(mensagem.texto, mensagem.tipo);
  }
}

// Erro mostrado dentro do formulário, acima dos botões
function mostrarErroNoFormulario(texto) {
  const area = document.getElementById('erro-formulario');
  area.innerHTML = `
    <div class="alert alert-danger d-flex align-items-center" role="alert">
      <i class="bi bi-exclamation-triangle-fill me-2"></i>
      <div>${escaparHtml(texto)}</div>
    </div>`;
}

function limparErroNoFormulario() {
  document.getElementById('erro-formulario').innerHTML = '';
}

/* ---------- confirmação de exclusão ---------- */

// Usa a janela #janela-confirmacao que está no HTML da tela
function confirmarExclusao(texto, aoConfirmar) {
  const janela = document.getElementById('janela-confirmacao');
  document.getElementById('texto-confirmacao').textContent = texto;

  const modal = bootstrap.Modal.getOrCreateInstance(janela);
  document.getElementById('botao-confirmar-exclusao').onclick = function () {
    modal.hide();
    aoConfirmar();
  };
  modal.show();
}

/* ---------- mostrar/ocultar senha ---------- */

function ativarBotoesDeSenha() {
  const botoes = document.querySelectorAll('[data-alternar-senha]');
  for (const botao of botoes) {
    botao.addEventListener('click', function () {
      const campo = document.getElementById(botao.dataset.alternarSenha);
      if (campo.type === 'password') {
        campo.type = 'text';
        botao.innerHTML = '<i class="bi bi-eye"></i>';
        botao.setAttribute('aria-label', 'Ocultar senha');
      } else {
        campo.type = 'password';
        botao.innerHTML = '<i class="bi bi-eye-slash"></i>';
        botao.setAttribute('aria-label', 'Exibir senha');
      }
    });
  }
}

/* ---------- DataTables ---------- */

const TRADUCAO_DATATABLES = {
  emptyTable: 'Nenhum registro encontrado',
  info: 'Mostrando _START_ a _END_ de _TOTAL_ registros',
  infoEmpty: 'Mostrando 0 a 0 de 0 registros',
  infoFiltered: '(filtrado de _MAX_ registros)',
  lengthMenu: 'Exibir _MENU_ por página',
  loadingRecords: 'Carregando...',
  search: 'Pesquisar:',
  zeroRecords: 'Nenhum registro encontrado',
  paginate: { first: '«', last: '»', next: '›', previous: '‹' }
};

const tabelasMontadas = {};

// Coloca as linhas na tabela e ativa o DataTables (pesquisa, ordenação e paginação).
// Se a tabela já tinha DataTables, ele é recriado com as linhas novas.
function montarDataTable(idDaTabela, linhasHtml, colunaParaOrdenar, ordem, colunaDeAcoes) {
  const seletor = '#' + idDaTabela;
  if (tabelasMontadas[idDaTabela]) {
    tabelasMontadas[idDaTabela].destroy();
  }

  document.querySelector(seletor + ' tbody').innerHTML = linhasHtml;

  const colunasSemOrdenacao = [];
  if (colunaDeAcoes !== undefined) {
    colunasSemOrdenacao.push({ targets: colunaDeAcoes, orderable: false, searchable: false });
  }

  tabelasMontadas[idDaTabela] = new DataTable(seletor, {
    language: TRADUCAO_DATATABLES,
    order: [[colunaParaOrdenar, ordem]],
    columnDefs: colunasSemOrdenacao
  });
}
