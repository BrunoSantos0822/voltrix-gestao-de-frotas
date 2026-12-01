// Tela da Agenda: calendário do mês, lista de reservas (DataTables) e carros em uso hoje

const usuarioLogado = verificarLogin();

const NOMES_DOS_MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const DIAS_DA_SEMANA = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];

let mesExibido = new Date();
mesExibido.setDate(1);
let feriados = {}; // ex.: { "2026-12-25": "Natal" }

/* ---------- feriados (BrasilAPI) ---------- */

async function carregarFeriados() {
  const ano = mesExibido.getFullYear();
  const aviso = document.getElementById('aviso-feriados');

  try {
    const resposta = await fetch(CONFIG.BRASIL_API_FERIADOS_URL + ano);
    const lista = await resposta.json();
    feriados = {};
    for (const feriado of lista) {
      feriados[feriado.date] = feriado.name;
    }
    aviso.innerHTML = '';
  } catch (erro) {
    feriados = {};
    aviso.innerHTML = `
      <div class="alert alert-warning py-2 small">
        <i class="bi bi-exclamation-triangle me-1"></i>
        Não foi possível carregar os feriados da BrasilAPI. A agenda continua funcionando normalmente.
      </div>`;
  }
  desenharCalendario();
}

/* ---------- calendário ---------- */

function reservaAtendePesquisa(reserva) {
  const textoPesquisado = document.getElementById('pesquisa-texto').value.trim().toLowerCase();
  if (textoPesquisado === '') {
    return true;
  }

  const campo = document.getElementById('pesquisa-campo').value;
  let valor = reserva.destino;
  if (campo === 'carro') {
    valor = nomeDoCarro(reserva.carroId);
  }
  if (campo === 'usuario') {
    valor = nomeDoUsuario(reserva.usuarioId);
  }
  return valor.toLowerCase().includes(textoPesquisado);
}

function reservasDoDia(data) {
  const fimDoDia = new Date(data.getFullYear(), data.getMonth(), data.getDate(), 23, 59);
  const lista = [];
  for (const reserva of banco.reservas) {
    const comecouAteOFimDoDia = textoParaData(reserva.inicio) <= fimDoDia;
    const terminaDepoisDoInicioDoDia = textoParaData(reserva.fim) >= data;
    if (comecouAteOFimDoDia && terminaDepoisDoInicioDoDia && reservaAtendePesquisa(reserva)) {
      lista.push(reserva);
    }
  }
  return lista;
}

function montarDiaDoCalendario(dia) {
  const data = new Date(mesExibido.getFullYear(), mesExibido.getMonth(), dia);
  const dataTexto = dataParaTexto(data);
  let classes = 'dia';
  if (dataTexto === dataParaTexto(new Date())) {
    classes += ' hoje';
  }

  let eventos = '';
  if (feriados[dataTexto]) {
    eventos += `<span class="evento feriado" title="Feriado">${escaparHtml(feriados[dataTexto])}</span>`;
  }
  for (const reserva of reservasDoDia(data)) {
    const texto = `${nomeDoCarro(reserva.carroId)} - ${nomeDoUsuario(reserva.usuarioId)}`;
    const detalhes = `${texto} | ${formatarDataHora(reserva.inicio)} a ${formatarDataHora(reserva.fim)} | ${reserva.destino}`;
    eventos += `<span class="evento ${situacaoDaReserva(reserva).classe}" title="${escaparHtml(detalhes)}">${escaparHtml(texto)}</span>`;
  }

  return `
    <div class="${classes}" data-data="${dataTexto}">
      <span class="numero">${dia}</span>
      ${eventos}
    </div>`;
}

function desenharCalendario() {
  const ano = mesExibido.getFullYear();
  const mes = mesExibido.getMonth();
  document.getElementById('titulo-mes').textContent = `${NOMES_DOS_MESES[mes]} - ${ano}`;

  const diaDaSemanaDoDia1 = new Date(ano, mes, 1).getDay();
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();

  let html = '';
  for (const nomeDoDia of DIAS_DA_SEMANA) {
    html += `<div class="dia-semana">${nomeDoDia}</div>`;
  }
  // espaços vazios antes do dia 1
  for (let i = 0; i < diaDaSemanaDoDia1; i++) {
    html += '<div class="dia fora-do-mes"></div>';
  }
  for (let dia = 1; dia <= diasNoMes; dia++) {
    html += montarDiaDoCalendario(dia);
  }
  // completa a última semana
  let totalDeCasas = diaDaSemanaDoDia1 + diasNoMes;
  while (totalDeCasas % 7 !== 0) {
    html += '<div class="dia fora-do-mes"></div>';
    totalDeCasas++;
  }

  document.getElementById('calendario').innerHTML = html;
}

function clicarNoDia(evento) {
  const dia = evento.target.closest('.dia[data-data]');
  if (!dia) {
    return;
  }
  if (dia.dataset.data < dataParaTexto(new Date())) {
    mostrarMensagem('Não é possível agendar em uma data que já passou.', 'warning');
    return;
  }
  window.location.href = 'agendar.html?data=' + dia.dataset.data;
}

function mudarMes(quantidade) {
  const anoAntes = mesExibido.getFullYear();
  mesExibido.setMonth(mesExibido.getMonth() + quantidade);
  if (mesExibido.getFullYear() !== anoAntes) {
    carregarFeriados();
  } else {
    desenharCalendario();
  }
}

/* ---------- lista de reservas ---------- */

function botoesDaReserva(reserva) {
  let botoes = '';
  if (podeLancarKm(usuarioLogado, reserva)) {
    if (reserva.kmFinal !== null) {
      botoes += `<a href="lancar-km.html?id=${reserva.id}" class="btn btn-sm btn-outline-primary me-1" title="Editar KM"><i class="bi bi-pencil"></i></a>`;
    } else {
      botoes += `<a href="lancar-km.html?id=${reserva.id}" class="btn btn-sm btn-outline-primary me-1" title="Lançar KM"><i class="bi bi-speedometer2"></i></a>`;
    }
  }
  if (podeExcluirReserva(usuarioLogado, reserva)) {
    botoes += `<button type="button" class="btn btn-sm btn-outline-danger" data-excluir="${reserva.id}" title="Excluir reserva"><i class="bi bi-trash3"></i></button>`;
  }
  if (botoes === '') {
    return '<span class="text-body-secondary small">—</span>';
  }
  return botoes;
}

function montarListaDeReservas() {
  let linhas = '';
  for (const reserva of banco.reservas) {
    const situacao = situacaoDaReserva(reserva);
    linhas += `
      <tr>
        <td data-order="${reserva.inicio}">${formatarDataHora(reserva.inicio)}</td>
        <td data-order="${reserva.fim}">${formatarDataHora(reserva.fim)}</td>
        <td>${escaparHtml(nomeDoCarro(reserva.carroId))}</td>
        <td>${escaparHtml(nomeDoUsuario(reserva.usuarioId))}</td>
        <td>${escaparHtml(reserva.destino)}</td>
        <td><span class="badge text-bg-${situacao.cor}">${situacao.texto}</span></td>
        <td class="text-nowrap">${botoesDaReserva(reserva)}</td>
      </tr>`;
  }
  montarDataTable('tabela-reservas', linhas, 0, 'desc', 6);
}

function excluirReserva(reserva) {
  removerPorId('reservas', reserva.id);
  registrarLog('EXCLUIR', 'Reserva', `${descreverReserva(reserva)} de ${nomeDoUsuario(reserva.usuarioId)}`);
  notificar(reserva.usuarioId, 'cancelada', `Reserva cancelada: ${descreverReserva(reserva)} (destino ${reserva.destino}).`);
  mostrarMensagem('Reserva excluída. O usuário foi avisado do cancelamento.', 'danger');
  atualizarTela();
}

function clicarNaListaDeReservas(evento) {
  const botao = evento.target.closest('[data-excluir]');
  if (!botao) {
    return;
  }
  const reserva = buscarPorId('reservas', botao.dataset.excluir);
  confirmarExclusao(`Deseja excluir a reserva do ${descreverReserva(reserva)} (${nomeDoUsuario(reserva.usuarioId)})?`, function () {
    excluirReserva(reserva);
  });
}

/* ---------- carros em uso hoje ---------- */

function desenharCarrosEmUso() {
  const agora = new Date();
  let cartoes = '';

  for (const reserva of banco.reservas) {
    const estaEmUso = reserva.kmFinal === null && textoParaData(reserva.inicio) <= agora && textoParaData(reserva.fim) >= agora;
    if (!estaEmUso) {
      continue;
    }
    let observacao = '';
    if (reserva.observacao) {
      observacao = `<br>Observação: ${escaparHtml(reserva.observacao)}`;
    }
    cartoes += `
      <div class="cartao-reserva">
        <strong>${formatarDataHora(reserva.inicio)} horas - ${escaparHtml(nomeDoUsuario(reserva.usuarioId))} - ${escaparHtml(nomeDoCarro(reserva.carroId).toUpperCase())}</strong><br>
        Retorno: ${formatarDataHora(reserva.fim)} horas<br>
        Destino: ${escaparHtml(reserva.destino)}
        ${observacao}
      </div>`;
  }

  if (cartoes === '') {
    cartoes = '<p class="text-body-secondary mb-0">Nenhum carro em uso hoje.</p>';
  }
  document.getElementById('em-uso').innerHTML = cartoes;
}

/* ---------- troca entre calendário e lista ---------- */

function trocarModoDeVisualizacao() {
  const mostrarLista = document.getElementById('modo').value === 'lista';
  document.getElementById('painel-mensal').classList.toggle('d-none', mostrarLista);
  document.getElementById('painel-lista').classList.toggle('d-none', !mostrarLista);
  for (const elemento of document.querySelectorAll('.filtro-mensal')) {
    elemento.classList.toggle('d-none', mostrarLista);
  }
}

function atualizarTela() {
  preencherCabecalho(usuarioLogado);
  desenharCalendario();
  montarListaDeReservas();
  desenharCarrosEmUso();
}

function iniciarTela() {
  mostrarMensagemGuardada();
  atualizarTela();
  carregarFeriados();

  document.getElementById('calendario').addEventListener('click', clicarNoDia);
  document.getElementById('mes-anterior').addEventListener('click', function () { mudarMes(-1); });
  document.getElementById('mes-seguinte').addEventListener('click', function () { mudarMes(1); });
  document.getElementById('pesquisa-texto').addEventListener('input', desenharCalendario);
  document.getElementById('pesquisa-campo').addEventListener('change', desenharCalendario);
  document.getElementById('modo').addEventListener('change', trocarModoDeVisualizacao);
  document.getElementById('tabela-reservas').addEventListener('click', clicarNaListaDeReservas);
}

if (usuarioLogado) {
  iniciarTela();
}
