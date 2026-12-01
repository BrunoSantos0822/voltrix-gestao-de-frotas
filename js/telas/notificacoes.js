// Tela de notificações: alertas do momento e histórico

const usuarioLogado = verificarLogin();

const ICONES_DAS_NOTIFICACOES = {
  efetuada: 'bi-calendar-check text-primary',
  cancelada: 'bi-calendar-x text-danger',
  concluida: 'bi-flag-fill text-success',
  proxima: 'bi-alarm text-primary',
  pendencia: 'bi-speedometer2 text-danger',
  seguro: 'bi-shield-exclamation text-warning',
  revisao: 'bi-tools text-warning'
};

function montarNotificacao(notificacao, naoLida) {
  let classe = 'item';
  if (naoLida) {
    classe += ' nao-lida';
  }
  let data = '';
  if (notificacao.data) {
    data = formatarDataHora(notificacao.data) + ' · ';
  }
  let link = '';
  if (notificacao.link) {
    link = `<div><a href="${notificacao.link}" class="small">Resolver agora</a></div>`;
  }

  return `
    <div class="${classe}">
      <i class="bi icone ${ICONES_DAS_NOTIFICACOES[notificacao.tipo]}"></i>
      <div class="flex-grow-1">
        <div>${escaparHtml(notificacao.texto)}</div>
        <small class="text-body-secondary">${data}<i class="bi bi-envelope"></i> e-mail enviado para ${escaparHtml(usuarioLogado.email)}</small>
        ${link}
      </div>
    </div>`;
}

function desenharNotificacoes() {
  let alertas = '';
  for (const alerta of alertasDoUsuario(usuarioLogado)) {
    alertas += montarNotificacao(alerta, true);
  }
  if (alertas === '') {
    alertas = '<p class="text-body-secondary px-3 pb-3 mb-0">Nenhum alerta no momento.</p>';
  }
  document.getElementById('lista-alertas').innerHTML = alertas;

  let historico = '';
  for (const notificacao of notificacoesDoUsuario(usuarioLogado)) {
    historico += montarNotificacao(notificacao, !notificacao.lida);
  }
  if (historico === '') {
    historico = '<p class="text-body-secondary px-3 pb-3 mb-0">Nenhuma notificação ainda.</p>';
  }
  document.getElementById('lista-historico').innerHTML = historico;
}

function marcarTodasComoLidas() {
  for (const notificacao of notificacoesDoUsuario(usuarioLogado)) {
    notificacao.lida = true;
  }
  salvarBanco();
  desenharNotificacoes();
  preencherCabecalho(usuarioLogado);
  mostrarMensagem('Notificações marcadas como lidas.');
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  desenharNotificacoes();
  document.getElementById('marcar-lidas').addEventListener('click', marcarTodasComoLidas);
}

if (usuarioLogado) {
  iniciarTela();
}
