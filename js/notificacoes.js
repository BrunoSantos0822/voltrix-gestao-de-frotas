// Notificações: alertas atuais (reserva próxima, KM pendente, seguro e revisão) e histórico

const usuario = montarLayout('notificacoes');

const ICONES = {
  efetuada: 'bi-calendar-check text-primary',
  cancelada: 'bi-calendar-x text-danger',
  concluida: 'bi-flag-fill text-success',
  proxima: 'bi-alarm text-primary',
  pendencia: 'bi-speedometer2 text-danger',
  seguro: 'bi-shield-exclamation text-warning',
  revisao: 'bi-tools text-warning'
};

function itemNotificacao(n, naoLida) {
  return '<div class="item' + (naoLida ? ' nao-lida' : '') + '">' +
    '<i class="bi icone ' + (ICONES[n.tipo] || 'bi-bell') + '"></i>' +
    '<div class="flex-grow-1">' +
    '<div>' + escaparHtml(n.texto) + '</div>' +
    '<small class="text-body-secondary">' +
    (n.data ? formatarDataHora(n.data) + ' · ' : '') +
    '<i class="bi bi-envelope"></i> e-mail enviado para ' + escaparHtml(usuario.email) +
    '</small>' +
    (n.link ? '<div><a href="' + n.link + '" class="small">Resolver agora</a></div>' : '') +
    '</div></div>';
}

function desenhar() {
  const alertas = alertasDoUsuario(usuario);
  document.getElementById('lista-alertas').innerHTML = alertas.length
    ? alertas.map(a => itemNotificacao(a, true)).join('')
    : '<p class="text-body-secondary px-3 pb-3 mb-0">Nenhum alerta no momento.</p>';

  const historico = notificacoesDoUsuario(usuario);
  document.getElementById('lista-historico').innerHTML = historico.length
    ? historico.map(n => itemNotificacao(n, !n.lida)).join('')
    : '<p class="text-body-secondary px-3 pb-3 mb-0">Nenhuma notificação ainda.</p>';
}

document.getElementById('marcar-lidas').addEventListener('click', () => {
  notificacoesDoUsuario(usuario).forEach(n => { n.lida = true; });
  salvarBanco(db);
  desenhar();
  montarLayout('notificacoes'); // atualiza o contador do sino
  mostrarMensagem('Notificações marcadas como lidas.');
});

desenhar();
