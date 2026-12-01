// Tela de lançar KM. Cada reserva da lista guarda o KM inicial no "value" da opção.

const campoReserva = document.getElementById('reserva');
const campoKmInicial = document.getElementById('km-inicial');
const campoKmFinal = document.getElementById('km-final');

// vindo da agenda, a reserva já chega escolhida (lancar-km.html?km=64210)
const kmDaAgenda = new URLSearchParams(window.location.search).get('km');
if (kmDaAgenda) {
  campoReserva.value = kmDaAgenda;
  campoKmInicial.value = kmDaAgenda;
}

campoReserva.addEventListener('change', function () {
  campoKmInicial.value = campoReserva.value;
});

function salvarKm(evento) {
  evento.preventDefault();
  limparErroNoFormulario();

  if (campoReserva.value === '') {
    mostrarErroNoFormulario('Selecione uma reserva.');
    return;
  }
  if (Number(campoKmFinal.value) <= Number(campoKmInicial.value)) {
    mostrarErroNoFormulario(`O KM final deve ser maior que o KM inicial (${campoKmInicial.value} km).`);
    return;
  }

  guardarMensagemParaProximaPagina('KM lançado com sucesso! Reserva concluída.');
  window.location.href = 'agenda.html';
}

document.getElementById('form-km').addEventListener('submit', salvarKm);
