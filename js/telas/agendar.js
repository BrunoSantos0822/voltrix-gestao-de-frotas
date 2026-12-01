// Tela de agendar carro

const usuarioLogado = verificarLogin();

function preencherCarros() {
  let opcoes = '<option value="">Selecione...</option>';
  for (const carro of banco.carros) {
    opcoes += `<option value="${carro.id}">${escaparHtml(carro.nome)} – ${escaparHtml(carro.placa)}</option>`;
  }
  document.getElementById('carro').innerHTML = opcoes;
}

// UNO só agenda para si mesmo; a partir do ONIX pode agendar para outros
function preencherUsuarios() {
  const campoUsuario = document.getElementById('usuario');

  if (!podeAgendarParaOutros(usuarioLogado)) {
    campoUsuario.innerHTML = `<option value="${usuarioLogado.id}">${escaparHtml(usuarioLogado.nome)}</option>`;
    campoUsuario.disabled = true;
    document.getElementById('ajuda-usuario').textContent = `Seu perfil (${usuarioLogado.perfil}) permite agendar somente para você.`;
    return;
  }

  let opcoes = '';
  for (const usuario of banco.usuarios) {
    let selecionado = '';
    if (usuario.id === usuarioLogado.id) {
      selecionado = 'selected';
    }
    opcoes += `<option value="${usuario.id}" ${selecionado}>${escaparHtml(usuario.nome)}</option>`;
  }
  campoUsuario.innerHTML = opcoes;
}

// Quando vem de um clique no calendário, a data já chega preenchida
function preencherDataDoCalendario() {
  const data = new URLSearchParams(window.location.search).get('data');
  if (data) {
    document.getElementById('inicio').value = data + 'T08:00';
    document.getElementById('fim').value = data + 'T18:00';
  }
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

  const reserva = {
    id: 0,
    carroId: Number(document.getElementById('carro').value),
    usuarioId: Number(document.getElementById('usuario').value),
    inicio: document.getElementById('inicio').value,
    fim: document.getElementById('fim').value,
    destino: document.getElementById('destino').value.trim(),
    observacao: document.getElementById('observacao').value.trim(),
    kmInicial: null,
    kmFinal: null
  };

  const erro = validarReserva(reserva);
  if (erro !== '') {
    mostrarErroNoFormulario(erro);
    return;
  }

  reserva.id = gerarNovoId('reservas');
  banco.reservas.push(reserva);
  salvarBanco();

  registrarLog('CRIAR', 'Reserva', `${descreverReserva(reserva)} para ${nomeDoUsuario(reserva.usuarioId)}`);
  notificar(reserva.usuarioId, 'efetuada', `Reserva efetuada: ${descreverReserva(reserva)} (destino ${reserva.destino}).`);
  guardarMensagemParaProximaPagina(`Reserva salva com sucesso! ${descreverReserva(reserva)}.`);
  window.location.href = 'agenda.html';
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  preencherCarros();
  preencherUsuarios();
  preencherDataDoCalendario();
  document.getElementById('form-reserva').addEventListener('submit', salvarReserva);
}

if (usuarioLogado) {
  iniciarTela();
}
