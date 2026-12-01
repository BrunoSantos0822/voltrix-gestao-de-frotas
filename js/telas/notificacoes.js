// Tela de notificações: as não lidas aparecem em "Alertas" e as lidas no "Histórico"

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

function montarNotificacao(notificacao) {
  let classe = 'item';
  if (!notificacao.lida) {
    classe += ' nao-lida';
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
        <small class="text-body-secondary">${formatarDataHora(notificacao.data)} · <i class="bi bi-envelope"></i> e-mail enviado para ${escaparHtml(usuarioLogado.email)}</small>
        ${link}
      </div>
    </div>`;
}

function desenharNotificacoes() {
  let alertas = '';
  let historico = '';
  for (const notificacao of notificacoesDoUsuario(usuarioLogado)) {
    if (notificacao.lida) {
      historico += montarNotificacao(notificacao);
    } else {
      alertas += montarNotificacao(notificacao);
    }
  }

  if (alertas === '') {
    alertas = '<p class="text-body-secondary px-3 pb-3 mb-0">Nenhum alerta no momento.</p>';
  }
  if (historico === '') {
    historico = '<p class="text-body-secondary px-3 pb-3 mb-0">Nenhuma notificação ainda.</p>';
  }
  document.getElementById('lista-alertas').innerHTML = alertas;
  document.getElementById('lista-historico').innerHTML = historico;
}

// As notificações são de exemplo: marcar como lidas vale só até sair da tela
function marcarTodasComoLidas() {
  for (const notificacao of notificacoesDoUsuario(usuarioLogado)) {
    notificacao.lida = true;
  }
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
