// Regras das reservas: situação, KM pendente, duplicidade

function reservaJaComecou(reserva) {
  return textoParaData(reserva.inicio) <= new Date();
}

function temKmPendente(reserva) {
  const jaTerminou = textoParaData(reserva.fim) < new Date();
  return jaTerminou && reserva.kmFinal === null;
}

function situacaoDaReserva(reserva) {
  if (reserva.kmFinal !== null) {
    return { texto: 'Concluída', cor: 'success', classe: 'concluida' };
  }
  if (temKmPendente(reserva)) {
    return { texto: 'KM pendente', cor: 'danger', classe: 'pendente' };
  }
  if (reservaJaComecou(reserva)) {
    return { texto: 'Em uso', cor: 'warning', classe: 'em-uso' };
  }
  return { texto: 'Agendada', cor: 'primary', classe: '' };
}

function descreverReserva(reserva) {
  return `${nomeDoCarro(reserva.carroId)} em ${formatarDataHora(reserva.inicio)}`;
}

function periodosSeCruzam(inicioA, fimA, inicioB, fimB) {
  return inicioA < fimB && inicioB < fimA;
}

// Retorna a mensagem de erro, ou vazio se a reserva puder ser salva
function validarReserva(novaReserva) {
  const inicio = textoParaData(novaReserva.inicio);
  const fim = textoParaData(novaReserva.fim);

  if (!inicio || !fim) {
    return 'Informe a data e hora de saída e de retorno.';
  }
  if (inicio < new Date()) {
    return 'A data de saída não pode estar no passado.';
  }
  if (fim <= inicio) {
    return 'O retorno deve ser depois da saída.';
  }

  for (const reserva of banco.reservas) {
    const mesmoCarro = reserva.carroId === novaReserva.carroId;
    if (mesmoCarro && periodosSeCruzam(inicio, fim, textoParaData(reserva.inicio), textoParaData(reserva.fim))) {
      return `Este carro já está reservado nesse período (${formatarDataHora(reserva.inicio)} a ${formatarDataHora(reserva.fim)} – ${nomeDoUsuario(reserva.usuarioId)}).`;
    }
  }

  for (const reserva of banco.reservas) {
    if (reserva.usuarioId === novaReserva.usuarioId && temKmPendente(reserva)) {
      return `Não é possível agendar: há KM pendente da reserva ${descreverReserva(reserva)}. Lance o KM antes de agendar novas datas.`;
    }
  }

  return '';
}
