// Tela de lançar o KM de uma reserva que já começou

const usuarioLogado = verificarLogin();
let reservaEscolhida = null;

// Lista as reservas que já começaram e ainda estão sem KM
function preencherListaDeReservas() {
  let opcoes = '<option value="">Selecione...</option>';
  for (const reserva of banco.reservas) {
    if (reservaJaComecou(reserva) && reserva.kmFinal === null) {
      let pendente = '';
      if (temKmPendente(reserva)) {
        pendente = ' (pendente)';
      }
      opcoes += `<option value="${reserva.id}">${escaparHtml(descreverReserva(reserva))} – ${escaparHtml(nomeDoUsuario(reserva.usuarioId))}${pendente}</option>`;
    }
  }
  document.getElementById('reserva').innerHTML = opcoes;
}

function mostrarReserva() {
  reservaEscolhida = buscarPorId('reservas', document.getElementById('reserva').value);
  const detalhes = document.getElementById('detalhes-reserva');
  document.getElementById('km-final').value = '';
  document.getElementById('km-percorrido').textContent = '';

  if (!reservaEscolhida) {
    detalhes.classList.add('d-none');
    document.getElementById('km-inicial').value = '';
    return;
  }

  // o KM inicial é o KM atual do carro
  const carro = buscarPorId('carros', reservaEscolhida.carroId);
  document.getElementById('km-inicial').value = carro.km;

  detalhes.classList.remove('d-none');
  detalhes.innerHTML = `
    <strong>${escaparHtml(carro.nome)} (${escaparHtml(carro.placa)}) – ${escaparHtml(nomeDoUsuario(reservaEscolhida.usuarioId))}</strong><br>
    Saída: ${formatarDataHora(reservaEscolhida.inicio)} · Retorno: ${formatarDataHora(reservaEscolhida.fim)}<br>
    Destino: ${escaparHtml(reservaEscolhida.destino)}`;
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

  reservaEscolhida.kmInicial = kmInicial;
  reservaEscolhida.kmFinal = kmFinal;
  buscarPorId('carros', reservaEscolhida.carroId).km = kmFinal;
  salvarBanco();

  guardarMensagemParaProximaPagina('KM lançado com sucesso! Reserva concluída.');
  window.location.href = 'agenda.html';
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  preencherListaDeReservas();

  // vindo da agenda, a reserva já chega escolhida (lancar-km.html?id=2)
  const idDaReserva = new URLSearchParams(window.location.search).get('id');
  if (idDaReserva) {
    document.getElementById('reserva').value = idDaReserva;
    mostrarReserva();
  }

  document.getElementById('reserva').addEventListener('change', mostrarReserva);
  document.getElementById('km-final').addEventListener('input', mostrarKmPercorrido);
  document.getElementById('form-km').addEventListener('submit', salvarKm);
}

if (usuarioLogado) {
  iniciarTela();
}
