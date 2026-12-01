// Lançamento de KM da reserva (e edição do KM já lançado, para perfis BMW e PORSCHE)

const usuario = montarLayout('agenda');

const idParam = new URLSearchParams(window.location.search).get('id');
const selectReserva = document.getElementById('reserva');
let reserva = null;

function nomeUsuario(id) { const u = buscarPorId('usuarios', id); return u ? u.nome : '(removido)'; }

function selecionarReserva(r) {
  reserva = r;
  const detalhes = document.getElementById('detalhes-reserva');
  const campoInicial = document.getElementById('km-inicial');
  const campoFinal = document.getElementById('km-final');
  if (!r) {
    detalhes.classList.add('d-none');
    campoInicial.value = '';
    campoFinal.value = '';
    return;
  }
  const carro = buscarPorId('carros', r.carroId);
  detalhes.classList.remove('d-none');
  detalhes.innerHTML =
    '<strong>' + escaparHtml(carro.nome + ' (' + carro.placa + ')') + ' – ' + escaparHtml(nomeUsuario(r.usuarioId)) + '</strong><br>' +
    'Saída: ' + formatarDataHora(r.inicio) + ' · Retorno: ' + formatarDataHora(r.fim) + '<br>Destino: ' + escaparHtml(r.destino);
  campoInicial.value = r.kmInicial ?? carro.km;
  campoFinal.value = r.kmFinal ?? '';
  atualizarPercorrido();
}

function atualizarPercorrido() {
  const inicial = Number(document.getElementById('km-inicial').value);
  const final = Number(document.getElementById('km-final').value);
  document.getElementById('km-percorrido').textContent = final > inicial ? 'Percorrido: ' + formatarKm(final - inicial) : '';
}

document.getElementById('km-final').addEventListener('input', atualizarPercorrido);

if (idParam) {
  // Veio de um link da agenda: reserva já definida
  const r = buscarPorId('reservas', idParam);
  if (!r || !pode.lancarKm(usuario, r)) {
    mensagemNaProximaPagina('Você não tem permissão para lançar o KM dessa reserva.', 'danger');
    window.location.replace('agenda.html');
  } else {
    document.getElementById('grupo-selecao').classList.add('d-none');
    if (r.kmFinal != null) document.getElementById('titulo-km').textContent = 'Editar KM lançado';
    selecionarReserva(r);
  }
} else {
  // Lista as reservas que já começaram e aguardam KM, conforme a permissão
  const disponiveis = db.reservas.filter(r => r.kmFinal == null && pode.lancarKm(usuario, r))
    .sort((a, b) => a.inicio.localeCompare(b.inicio));
  selectReserva.innerHTML = '<option value="">' + (disponiveis.length ? 'Selecione...' : 'Nenhuma reserva aguardando KM') + '</option>' +
    disponiveis.map(r => '<option value="' + r.id + '">' + escaparHtml(descricaoReserva(r) + ' – ' + nomeUsuario(r.usuarioId) + (kmPendente(r) ? ' (pendente)' : '')) + '</option>').join('');
  selectReserva.addEventListener('change', () => selecionarReserva(buscarPorId('reservas', selectReserva.value)));
}

document.getElementById('form-km').addEventListener('submit', evento => {
  evento.preventDefault();
  limparErroFormulario();
  if (!reserva) {
    mostrarErroFormulario('Selecione uma reserva.');
    return;
  }
  const inicial = Number(document.getElementById('km-inicial').value);
  const textoFinal = document.getElementById('km-final').value;
  const final = Number(textoFinal);
  if (!textoFinal || final <= inicial) {
    mostrarErroFormulario('O KM final deve ser maior que o KM inicial (' + formatarKm(inicial) + ').');
    return;
  }

  const editando = reserva.kmFinal != null;
  reserva.kmInicial = inicial;
  reserva.kmFinal = final;
  const carro = buscarPorId('carros', reserva.carroId);
  carro.km = Math.max(carro.km, final);
  salvarBanco(db);

  registrarLog(editando ? 'EDITAR' : 'CRIAR', 'KM', descricaoReserva(reserva) + ': ' + formatarKm(inicial) + ' → ' + formatarKm(final));
  if (!editando) {
    notificar(reserva.usuarioId, 'concluida', 'Reserva concluída: ' + descricaoReserva(reserva) + ' – ' + formatarKm(final - inicial) + ' percorridos.');
  }
  mensagemNaProximaPagina(editando ? 'KM atualizado com sucesso!' : 'KM lançado com sucesso! Reserva concluída.');
  window.location.href = 'agenda.html';
});
