// Tela de lançar KM (e editar o KM já lançado, para BMW e PORSCHE)

const usuarioLogado = verificarLogin();
let reservaEscolhida = null;

function mostrarReserva(reserva) {
  reservaEscolhida = reserva;
  const detalhes = document.getElementById('detalhes-reserva');

  if (!reserva) {
    detalhes.classList.add('d-none');
    document.getElementById('km-inicial').value = '';
    document.getElementById('km-final').value = '';
    return;
  }

  const carro = buscarPorId('carros', reserva.carroId);
  detalhes.classList.remove('d-none');
  detalhes.innerHTML = `
    <strong>${escaparHtml(carro.nome)} (${escaparHtml(carro.placa)}) – ${escaparHtml(nomeDoUsuario(reserva.usuarioId))}</strong><br>
    Saída: ${formatarDataHora(reserva.inicio)} · Retorno: ${formatarDataHora(reserva.fim)}<br>
    Destino: ${escaparHtml(reserva.destino)}`;

  // Se o KM ainda não foi lançado, o KM inicial é o KM atual do carro
  if (reserva.kmInicial !== null) {
    document.getElementById('km-inicial').value = reserva.kmInicial;
  } else {
    document.getElementById('km-inicial').value = carro.km;
  }
  if (reserva.kmFinal !== null) {
    document.getElementById('km-final').value = reserva.kmFinal;
  } else {
    document.getElementById('km-final').value = '';
  }
  mostrarKmPercorrido();
}

function mostrarKmPercorrido() {
  const kmInicial = Number(document.getElementById('km-inicial').value);
  const kmFinal = Number(document.getElementById('km-final').value);
  let texto = '';
  if (kmFinal > kmInicial) {
    texto = 'Percorrido: ' + formatarKm(kmFinal - kmInicial);
  }
  document.getElementById('km-percorrido').textContent = texto;
}

// Sem reserva no endereço: mostra a lista das reservas que aguardam KM
function preencherListaDeReservas() {
  let opcoes = '';
  for (const reserva of banco.reservas) {
    if (reserva.kmFinal === null && podeLancarKm(usuarioLogado, reserva)) {
      let pendente = '';
      if (temKmPendente(reserva)) {
        pendente = ' (pendente)';
      }
      opcoes += `<option value="${reserva.id}">${escaparHtml(descreverReserva(reserva))} – ${escaparHtml(nomeDoUsuario(reserva.usuarioId))}${pendente}</option>`;
    }
  }

  if (opcoes === '') {
    opcoes = '<option value="">Nenhuma reserva aguardando KM</option>';
  } else {
    opcoes = '<option value="">Selecione...</option>' + opcoes;
  }
  document.getElementById('reserva').innerHTML = opcoes;
}

function abrirReservaDoEndereco(id) {
  const reserva = buscarPorId('reservas', id);
  if (!reserva || !podeLancarKm(usuarioLogado, reserva)) {
    guardarMensagemParaProximaPagina('Você não tem permissão para lançar o KM dessa reserva.', 'danger');
    window.location.replace('agenda.html');
    return;
  }
  document.getElementById('grupo-selecao').classList.add('d-none');
  if (reserva.kmFinal !== null) {
    document.getElementById('titulo-km').textContent = 'Editar KM lançado';
  }
  mostrarReserva(reserva);
}

function salvarKm(evento) {
  evento.preventDefault();
  limparErroNoFormulario();

  if (!reservaEscolhida) {
    mostrarErroNoFormulario('Selecione uma reserva.');
    return;
  }

  const kmInicial = Number(document.getElementById('km-inicial').value);
  const kmFinal = Number(document.getElementById('km-final').value);
  if (kmFinal <= kmInicial) {
    mostrarErroNoFormulario(`O KM final deve ser maior que o KM inicial (${formatarKm(kmInicial)}).`);
    return;
  }

  const estaEditando = reservaEscolhida.kmFinal !== null;
  reservaEscolhida.kmInicial = kmInicial;
  reservaEscolhida.kmFinal = kmFinal;

  const carro = buscarPorId('carros', reservaEscolhida.carroId);
  if (kmFinal > carro.km) {
    carro.km = kmFinal;
  }
  salvarBanco();

  const detalhe = `${descreverReserva(reservaEscolhida)}: ${formatarKm(kmInicial)} → ${formatarKm(kmFinal)}`;
  if (estaEditando) {
    registrarLog('EDITAR', 'KM', detalhe);
    guardarMensagemParaProximaPagina('KM atualizado com sucesso!');
  } else {
    registrarLog('CRIAR', 'KM', detalhe);
    notificar(reservaEscolhida.usuarioId, 'concluida', `Reserva concluída: ${descreverReserva(reservaEscolhida)} – ${formatarKm(kmFinal - kmInicial)} percorridos.`);
    guardarMensagemParaProximaPagina('KM lançado com sucesso! Reserva concluída.');
  }
  window.location.href = 'agenda.html';
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);

  const idDaReserva = new URLSearchParams(window.location.search).get('id');
  if (idDaReserva) {
    abrirReservaDoEndereco(idDaReserva);
  } else {
    preencherListaDeReservas();
  }

  document.getElementById('reserva').addEventListener('change', function () {
    mostrarReserva(buscarPorId('reservas', this.value));
  });
  document.getElementById('km-final').addEventListener('input', mostrarKmPercorrido);
  document.getElementById('form-km').addEventListener('submit', salvarKm);
}

if (usuarioLogado) {
  iniciarTela();
}
