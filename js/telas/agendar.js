// Tela de agendar carro (simulação: confere os campos e mostra a mensagem de sucesso)

// Vindo de um clique no calendário, a data já chega preenchida (agendar.html?data=2026-12-20)
const dataDoCalendario = new URLSearchParams(window.location.search).get('data');
if (dataDoCalendario) {
  document.getElementById('inicio').value = dataDoCalendario + 'T08:00';
  document.getElementById('fim').value = dataDoCalendario + 'T18:00';
}

function salvarReserva(evento) {
  evento.preventDefault();
  limparErroNoFormulario();

  const formulario = document.getElementById('form-reserva');
  formulario.classList.add('was-validated');
  if (!formulario.checkValidity()) {
    mostrarErroNoFormulario('Preencha todos os campos obrigatórios.');
    return;
  }

  // as datas vêm como texto "2026-12-20T08:00", que pode ser comparado direto
  const inicio = document.getElementById('inicio').value;
  const fim = document.getElementById('fim').value;
  if (fim <= inicio) {
    mostrarErroNoFormulario('O retorno deve ser depois da saída.');
    return;
  }

  guardarMensagemParaProximaPagina('Reserva salva com sucesso! O usuário foi avisado por e-mail.');
  window.location.href = 'agenda.html';
}

document.getElementById('form-reserva').addEventListener('submit', salvarReserva);
