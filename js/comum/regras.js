// Regras das reservas: situação, KM pendente e reserva duplicada

function reservaJaComecou(reserva) {
  return textoParaData(reserva.inicio) <= new Date();
}

// Reserva que já terminou e ainda não teve o KM lançado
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

// Retorna a mensagem de erro, ou vazio se a reserva puder ser salva
function validarReserva(novaReserva) {
  const inicio = textoParaData(novaReserva.inicio);
  const fim = textoParaData(novaReserva.fim);

  if (fim <= inicio) {
    return 'O retorno deve ser depois da saída.';
  }

  for (const reserva of banco.reservas) {
    // mesmo carro com períodos que se cruzam
    const mesmoCarro = reserva.carroId === novaReserva.carroId;
    const periodoSeCruza = inicio < textoParaData(reserva.fim) && textoParaData(reserva.inicio) < fim;
    if (mesmoCarro && periodoSeCruza) {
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
