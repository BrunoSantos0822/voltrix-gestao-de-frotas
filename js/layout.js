/*
 * Padrão de interface de todas as telas internas: cabeçalho, menu lateral,
 * área de conteúdo e rodapé. Também concentra as mensagens de sucesso/erro.
 */

const MENU = [
  { pagina: 'analytics', titulo: 'Analytics', icone: 'bi-bar-chart-line', href: 'analytics.html' },
  { pagina: 'agenda', titulo: 'Agenda', icone: 'bi-calendar3', href: 'agenda.html' },
  { pagina: 'carros', titulo: 'Carros', icone: 'bi-car-front', href: 'carros.html' },
  { pagina: 'configuracoes', titulo: 'Configurações', icone: 'bi-gear', href: 'configuracoes.html' },
  { pagina: 'notificacoes', titulo: 'Notificações', icone: 'bi-bell', href: 'notificacoes.html' }
];

// Evita que textos digitados pelo usuário sejam interpretados como HTML
function escaparHtml(texto) {
  return String(texto ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- mensagens (toasts do Bootstrap) ---------- */

function mostrarMensagem(texto, tipo = 'success') {
  let area = document.getElementById('area-mensagens');
  if (!area) {
    area = document.createElement('div');
    area.id = 'area-mensagens';
    area.className = 'toast-container position-fixed top-0 end-0 p-3';
    document.body.appendChild(area);
  }
  const icones = { success: 'bi-check-circle-fill', danger: 'bi-x-octagon-fill', warning: 'bi-exclamation-triangle-fill', info: 'bi-info-circle-fill' };
  const toast = document.createElement('div');
  toast.className = 'toast align-items-center border-0 text-bg-' + tipo;
  toast.setAttribute('role', tipo === 'danger' ? 'alert' : 'status');
  toast.innerHTML =
    '<div class="d-flex"><div class="toast-body"><i class="bi ' + icones[tipo] + ' me-2"></i>' + escaparHtml(texto) + '</div>' +
    '<button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Fechar"></button></div>';
  area.appendChild(toast);
  new bootstrap.Toast(toast, { delay: 5000 }).show();
  toast.addEventListener('hidden.bs.toast', () => toast.remove());
}

// Mensagem que aparece depois de mudar de página (ex.: "Carro salvo" ao voltar para a lista)
function mensagemNaProximaPagina(texto, tipo = 'success') {
  sessionStorage.setItem('voltrix-mensagem', JSON.stringify({ texto, tipo }));
}

function exibirMensagemPendente() {
  const salva = sessionStorage.getItem('voltrix-mensagem');
  if (salva) {
    sessionStorage.removeItem('voltrix-mensagem');
    const { texto, tipo } = JSON.parse(salva);
    mostrarMensagem(texto, tipo);
  }
}

// Erro exibido dentro do formulário, logo acima dos botões
function mostrarErroFormulario(texto) {
  const area = document.getElementById('erro-formulario');
  if (!area) return mostrarMensagem(texto, 'danger');
  area.innerHTML = '<div class="alert alert-danger d-flex align-items-center" role="alert"><i class="bi bi-exclamation-triangle-fill me-2"></i><div>' + escaparHtml(texto) + '</div></div>';
  area.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function limparErroFormulario() {
  const area = document.getElementById('erro-formulario');
  if (area) area.innerHTML = '';
}

/* ---------- confirmação de exclusão ---------- */

function confirmar(texto, aoConfirmar) {
  let modal = document.getElementById('modal-confirmacao');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modal-confirmacao';
    modal.className = 'modal fade';
    modal.tabIndex = -1;
    modal.innerHTML =
      '<div class="modal-dialog modal-dialog-centered"><div class="modal-content">' +
      '<div class="modal-header"><h2 class="modal-title fs-5"><i class="bi bi-trash3 text-danger me-2"></i>Confirmar exclusão</h2>' +
      '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button></div>' +
      '<div class="modal-body"></div>' +
      '<div class="modal-footer"><button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Cancelar</button>' +
      '<button type="button" class="btn btn-danger" id="botao-confirmar">Excluir</button></div></div></div>';
    document.body.appendChild(modal);
  }
  modal.querySelector('.modal-body').textContent = texto;
  const instancia = bootstrap.Modal.getOrCreateInstance(modal);
  modal.querySelector('#botao-confirmar').onclick = () => { instancia.hide(); aoConfirmar(); };
  instancia.show();
}

/* ---------- mostrar/ocultar senha ---------- */

function ativarBotoesSenha() {
  document.querySelectorAll('[data-alternar-senha]').forEach(botao => {
    botao.addEventListener('click', () => {
      const campo = document.getElementById(botao.dataset.alternarSenha);
      const mostrar = campo.type === 'password';
      campo.type = mostrar ? 'text' : 'password';
      botao.innerHTML = mostrar ? '<i class="bi bi-eye"></i>' : '<i class="bi bi-eye-slash"></i>';
      botao.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Exibir senha');
    });
  });
}

/* ---------- montagem da página ---------- */

function quantidadeNaoLidas(u) {
  return notificacoesDoUsuario(u).filter(n => !n.lida).length + alertasDoUsuario(u).length;
}

// Chamado no início de cada tela interna. Retorna o usuário logado.
function montarLayout(paginaAtiva) {
  const u = usuarioLogado();
  if (!u) {
    window.location.replace('index.html');
    throw new Error('Usuário não autenticado');
  }

  const naoLidas = quantidadeNaoLidas(u);
  document.getElementById('cabecalho').innerHTML =
    '<a href="analytics.html" class="logo-cabecalho" title="Página inicial"><img src="img/logo-cliente-unisenai.png" alt="Logo do cliente: UniSENAI"></a>' +
    '<p class="titulo-sistema mb-0">SISTEMA DE CONTROLE DE FROTA</p>' +
    '<div class="caixa-usuario">' +
    '  <span class="avatar"><i class="bi bi-person-fill"></i></span>' +
    '  <span class="d-flex flex-column lh-sm"><strong>' + escaparHtml(u.nome) + '</strong><small class="text-body-secondary">Perfil ' + u.perfil + '</small></span>' +
    '  <a href="notificacoes.html" class="sino position-relative" aria-label="Notificações: ' + naoLidas + ' não lidas"><i class="bi bi-bell-fill"></i>' +
    (naoLidas ? '<span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">' + naoLidas + '</span>' : '') +
    '  </a>' +
    '</div>';

  document.getElementById('menu').innerHTML =
    '<nav aria-label="Menu principal"><ul class="menu-lista">' +
    MENU.map(item =>
      '<li><a href="' + item.href + '" class="' + (item.pagina === paginaAtiva ? 'ativo' : '') + '"' +
      (item.pagina === paginaAtiva ? ' aria-current="page"' : '') + '><i class="bi ' + item.icone + '"></i>' + item.titulo + '</a></li>'
    ).join('') +
    '</ul></nav>' +
    '<img src="img/logo-voltrix.png" alt="Voltrix – Gestão de Frotas" class="logo-menu">';

  document.getElementById('rodape').innerHTML =
    '<span>Voltrix Gestão de Frotas © ' + new Date().getFullYear() + '</span>';

  exibirMensagemPendente();
  ativarBotoesSenha();
  return u;
}

// Bloqueia telas que o perfil do usuário não pode acessar
function exigirPermissao(permitido) {
  if (!permitido) {
    mensagemNaProximaPagina('Seu perfil não tem permissão para acessar essa tela.', 'danger');
    window.location.replace('analytics.html');
    throw new Error('Sem permissão');
  }
}

function sair() {
  registrarLog('LOGOUT', 'Sessão', 'Saiu do sistema');
  try { localStorage.removeItem(CHAVE_SESSAO); } catch (e) { /* ignora */ }
  window.location.href = 'index.html';
}
