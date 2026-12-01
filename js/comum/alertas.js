// Notificações gravadas (reserva efetuada, cancelada, concluída) e
// alertas calculados na hora (reserva próxima, KM pendente, seguro e revisão).
// O envio por e-mail é apenas simulado, porque o site não tem servidor.

function notificar(usuarioId, tipo, texto) {
  banco.notificacoes.push({
    id: gerarNovoId('notificacoes'),
    usuarioId: usuarioId,
    tipo: tipo,
    texto: texto,
    data: dataHoraParaTexto(new Date()),
    lida: false
  });
  salvarBanco();
}

function notificacoesDoUsuario(usuario) {
  const lista = [];
  for (const notificacao of banco.notificacoes) {
    if (notificacao.usuarioId === usuario.id) {
      lista.push(notificacao);
    }
  }
  return lista.reverse(); // mais recentes primeiro
}

function alertasDeReservas(usuario) {
  const alertas = [];
  const agora = new Date();
  const amanha = somarDias(agora, 1);

  for (const reserva of banco.reservas) {
    if (reserva.usuarioId !== usuario.id) {
      continue;
    }
    const inicio = textoParaData(reserva.inicio);
    if (inicio > agora && inicio <= amanha) {
      alertas.push({ tipo: 'proxima', texto: `Reserva próxima: ${descreverReserva(reserva)} (destino ${reserva.destino}).` });
    }
    if (temKmPendente(reserva)) {
      alertas.push({ tipo: 'pendencia', texto: `Pendência de lançamento de KM: ${descreverReserva(reserva)}.`, link: `lancar-km.html?id=${reserva.id}` });
    }
  }
  return alertas;
}

// A próxima revisão é considerada 12 meses depois da última
function alertasDeCarros() {
  const alertas = [];
  const daquiA30Dias = somarDias(new Date(), 30);

  for (const carro of banco.carros) {
    if (textoParaData(carro.seguro) <= daquiA30Dias) {
      alertas.push({ tipo: 'seguro', texto: `Seguro do ${carro.nome} (${carro.placa}) vence em ${formatarData(carro.seguro)}.` });
    }

    const proximaRevisao = textoParaData(carro.revisao);
    proximaRevisao.setFullYear(proximaRevisao.getFullYear() + 1);
    if (proximaRevisao <= daquiA30Dias) {
      alertas.push({ tipo: 'revisao', texto: `Revisão do ${carro.nome} (${carro.placa}) prevista para ${formatarData(dataParaTexto(proximaRevisao))}.` });
    }
  }
  return alertas;
}

function alertasDoUsuario(usuario) {
  let alertas = alertasDeReservas(usuario);
  if (recebeAlertasDeAdministrador(usuario)) {
    alertas = alertas.concat(alertasDeCarros());
  }
  return alertas;
}

function contarNotificacoesNaoLidas(usuario) {
  let total = alertasDoUsuario(usuario).length;
  for (const notificacao of notificacoesDoUsuario(usuario)) {
    if (!notificacao.lida) {
      total++;
    }
  }
  return total;
}
