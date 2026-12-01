// Agendar carro: valida duplicidade (mesmo carro, dia e horário) e KM pendente

const usuario = montarLayout('agenda');

const selectCarro = document.getElementById('carro');
const selectUsuario = document.getElementById('usuario');

selectCarro.innerHTML = '<option value="">Selecione...</option>' +
  db.carros.map(c => '<option value="' + c.id + '">' + escaparHtml(c.nome + ' – ' + c.placa) + '</option>').join('');

// UNO só agenda para si; a partir de ONIX pode agendar para outros usuários
const usuariosPermitidos = pode.agendarParaOutros(usuario) ? db.usuarios : [usuario];
selectUsuario.innerHTML = usuariosPermitidos.map(u =>
  '<option value="' + u.id + '"' + (u.id === usuario.id ? ' selected' : '') + '>' + escaparHtml(u.nome) + '</option>').join('');
if (!pode.agendarParaOutros(usuario)) {
  selectUsuario.disabled = true;
  document.getElementById('ajuda-usuario').textContent = 'Seu perfil (' + usuario.perfil + ') permite agendar somente para você.';
}

// Data vinda do clique no calendário
const dataParam = new URLSearchParams(window.location.search).get('data');
if (dataParam) {
  document.getElementById('inicio').value = dataParam + 'T08:00';
  document.getElementById('fim').value = dataParam + 'T18:00';
}

document.getElementById('form-reserva').addEventListener('submit', evento => {
  evento.preventDefault();
  const form = evento.target;
  limparErroFormulario();
  form.classList.add('was-validated');
  if (!form.checkValidity()) {
    mostrarErroFormulario('Preencha todos os campos obrigatórios.');
    return;
  }

  const reserva = {
    carroId: Number(selectCarro.value),
    usuarioId: Number(selectUsuario.value),
    inicio: document.getElementById('inicio').value,
    fim: document.getElementById('fim').value,
    destino: document.getElementById('destino').value.trim(),
    obs: document.getElementById('obs').value.trim(),
    kmInicial: null,
    kmFinal: null
  };

  const erro = validarReserva(reserva);
  if (erro) {
    mostrarErroFormulario(erro);
    return;
  }

  reserva.id = novoId('reservas');
  db.reservas.push(reserva);
  salvarBanco(db);
  const dono = buscarPorId('usuarios', reserva.usuarioId);
  registrarLog('CRIAR', 'Reserva', descricaoReserva(reserva) + ' para ' + dono.nome);
  notificar(reserva.usuarioId, 'efetuada', 'Reserva efetuada: ' + descricaoReserva(reserva) + ' (destino ' + reserva.destino + ').');

  mensagemNaProximaPagina('Reserva salva com sucesso! ' + descricaoReserva(reserva) + '.');
  window.location.href = 'agenda.html';
});
