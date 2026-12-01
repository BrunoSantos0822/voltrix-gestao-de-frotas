// Agenda: calendário mensal (com feriados da BrasilAPI), lista de reservas (DataTables) e carros em uso

const usuario = montarLayout('agenda');

const NOMES_MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const DIAS_SEMANA = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];

let mesAtual = new Date();
mesAtual.setDate(1);
let feriados = {}; // { "2026-12-25": "Natal" }
let tabela = null;

function nomeCarro(id) { const c = buscarPorId('carros', id); return c ? c.nome : '(removido)'; }
function nomeUsuario(id) { const u = buscarPorId('usuarios', id); return u ? u.nome : '(removido)'; }

/* ---------- API grátis: feriados nacionais (BrasilAPI) ---------- */

async function carregarFeriados(ano) {
  const chave = 'voltrix-feriados-' + ano;
  const emCache = sessionStorage.getItem(chave);
  if (emCache) return JSON.parse(emCache);

  const resposta = await fetch(CONFIG.BRASIL_API_FERIADOS_URL + ano);
  if (!resposta.ok) throw new Error('HTTP ' + resposta.status);
  const lista = await resposta.json();
  const mapa = {};
  lista.forEach(f => { mapa[f.date] = f.name; });
  sessionStorage.setItem(chave, JSON.stringify(mapa));
  return mapa;
}

async function atualizarFeriados() {
  const aviso = document.getElementById('aviso-feriados');
  try {
    feriados = await carregarFeriados(mesAtual.getFullYear());
    aviso.innerHTML = '';
  } catch (erro) {
    feriados = {};
    aviso.innerHTML = '<div class="alert alert-warning py-2 small"><i class="bi bi-exclamation-triangle me-1"></i>Não foi possível carregar os feriados da BrasilAPI. A agenda continua funcionando normalmente.</div>';
  }
  desenharCalendario();
}

/* ---------- calendário mensal ---------- */

function reservaCombinaComPesquisa(r) {
  const texto = document.getElementById('pesquisa-texto').value.trim().toLowerCase();
  if (!texto) return true;
  const campo = document.getElementById('pesquisa-campo').value;
  const valor = campo === 'carro' ? nomeCarro(r.carroId) : campo === 'usuario' ? nomeUsuario(r.usuarioId) : r.destino;
  return valor.toLowerCase().includes(texto);
}

function classeEvento(r) {
  const s = situacaoReserva(r).texto;
  return { 'Concluída': 'concluida', 'KM pendente': 'pendente', 'Em uso': 'em-uso' }[s] || '';
}

function desenharCalendario() {
  const ano = mesAtual.getFullYear();
  const mes = mesAtual.getMonth();
  document.getElementById('titulo-mes').textContent = NOMES_MESES[mes] + ' - ' + ano;

  const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();
  const hoje = dataISO(new Date());
  const reservas = db.reservas.filter(reservaCombinaComPesquisa);

  let html = DIAS_SEMANA.map(d => '<div class="dia-semana">' + d + '</div>').join('');
  for (let i = 0; i < primeiroDiaSemana; i++) html += '<div class="dia fora-do-mes"></div>';

  for (let dia = 1; dia <= diasNoMes; dia++) {
    const data = new Date(ano, mes, dia);
    const iso = dataISO(data);
    const fimDoDia = new Date(ano, mes, dia, 23, 59);
    const doDia = reservas.filter(r => lerData(r.inicio) <= fimDoDia && lerData(r.fim) >= data);

    html += '<div class="dia' + (iso === hoje ? ' hoje' : '') + '" data-data="' + iso + '">' +
      '<span class="numero">' + dia + '</span>' +
      (feriados[iso] ? '<span class="evento feriado" title="Feriado: ' + escaparHtml(feriados[iso]) + '">' + escaparHtml(feriados[iso]) + '</span>' : '') +
      doDia.map(r =>
        '<span class="evento ' + classeEvento(r) + '" title="' + escaparHtml(nomeCarro(r.carroId) + ' - ' + nomeUsuario(r.usuarioId) + ' | ' +
          formatarDataHora(r.inicio) + ' a ' + formatarDataHora(r.fim) + ' | ' + r.destino) + '">' +
        escaparHtml(nomeCarro(r.carroId) + ' - ' + nomeUsuario(r.usuarioId)) + '</span>'
      ).join('') +
      '</div>';
  }

  const total = primeiroDiaSemana + diasNoMes;
  for (let i = total; i % 7 !== 0; i++) html += '<div class="dia fora-do-mes"></div>';

  document.getElementById('calendario').innerHTML = html;
}

// Clique em um dia abre o agendamento com a data preenchida
document.getElementById('calendario').addEventListener('click', evento => {
  const dia = evento.target.closest('.dia[data-data]');
  if (!dia) return;
  if (dia.dataset.data < dataISO(new Date())) {
    mostrarMensagem('Não é possível agendar em uma data que já passou.', 'warning');
    return;
  }
  window.location.href = 'agendar.html?data=' + dia.dataset.data;
});

document.getElementById('mes-anterior').addEventListener('click', () => { mesAtual.setMonth(mesAtual.getMonth() - 1); atualizarFeriados(); });
document.getElementById('mes-seguinte').addEventListener('click', () => { mesAtual.setMonth(mesAtual.getMonth() + 1); atualizarFeriados(); });
document.getElementById('pesquisa-texto').addEventListener('input', desenharCalendario);
document.getElementById('pesquisa-campo').addEventListener('change', desenharCalendario);

/* ---------- lista de reservas (DataTables) ---------- */

function botoesAcoes(r) {
  let html = '';
  if (pode.lancarKm(usuario, r)) {
    const editar = r.kmFinal != null;
    html += '<a href="km.html?id=' + r.id + '" class="btn btn-sm btn-outline-primary me-1" title="' + (editar ? 'Editar KM' : 'Lançar KM') + '">' +
      '<i class="bi ' + (editar ? 'bi-pencil' : 'bi-speedometer2') + '"></i></a>';
  }
  if (pode.excluirReserva(usuario, r)) {
    html += '<button type="button" class="btn btn-sm btn-outline-danger" data-excluir="' + r.id + '" title="Excluir reserva"><i class="bi bi-trash3"></i></button>';
  }
  return html || '<span class="text-body-secondary small">—</span>';
}

function montarTabela() {
  if (tabela) tabela.destroy();
  document.querySelector('#tabela-reservas tbody').innerHTML = db.reservas.map(r => {
    const s = situacaoReserva(r);
    return '<tr>' +
      '<td data-order="' + r.inicio + '">' + formatarDataHora(r.inicio) + '</td>' +
      '<td data-order="' + r.fim + '">' + formatarDataHora(r.fim) + '</td>' +
      '<td>' + escaparHtml(nomeCarro(r.carroId)) + '</td>' +
      '<td>' + escaparHtml(nomeUsuario(r.usuarioId)) + '</td>' +
      '<td>' + escaparHtml(r.destino) + '</td>' +
      '<td><span class="badge text-bg-' + s.cor + '">' + s.texto + '</span></td>' +
      '<td class="text-nowrap">' + botoesAcoes(r) + '</td>' +
      '</tr>';
  }).join('');
  tabela = new DataTable('#tabela-reservas', {
    language: DATATABLES_PT_BR,
    order: [[0, 'desc']],
    columnDefs: [{ targets: 6, orderable: false, searchable: false }]
  });
}

document.getElementById('tabela-reservas').addEventListener('click', evento => {
  const botao = evento.target.closest('[data-excluir]');
  if (!botao) return;
  const r = buscarPorId('reservas', botao.dataset.excluir);
  confirmar('Deseja excluir a reserva do ' + descricaoReserva(r) + ' (' + nomeUsuario(r.usuarioId) + ')?', () => {
    db.reservas = db.reservas.filter(item => item.id !== r.id);
    registrarLog('EXCLUIR', 'Reserva', descricaoReserva(r) + ' de ' + nomeUsuario(r.usuarioId));
    notificar(r.usuarioId, 'cancelada', 'Reserva cancelada: ' + descricaoReserva(r) + ' (destino ' + r.destino + ').');
    salvarBanco(db);
    mostrarMensagem('Reserva excluída. O usuário foi avisado do cancelamento.', 'danger');
    atualizarTudo();
  });
});

/* ---------- carros em uso hoje ---------- */

function desenharEmUso() {
  const agora = new Date();
  const emUso = db.reservas.filter(r => r.kmFinal == null && lerData(r.inicio) <= agora && lerData(r.fim) >= agora);
  const area = document.getElementById('em-uso');
  if (!emUso.length) {
    area.innerHTML = '<p class="text-body-secondary mb-0">Nenhum carro em uso hoje.</p>';
    return;
  }
  area.innerHTML = emUso.map(r =>
    '<div class="cartao-reserva">' +
    '<strong>' + formatarDataHora(r.inicio) + ' horas - ' + escaparHtml(nomeUsuario(r.usuarioId)) + ' - ' + escaparHtml(nomeCarro(r.carroId).toUpperCase()) + '</strong><br>' +
    'Retorno: ' + formatarDataHora(r.fim) + ' horas<br>' +
    'Destino: ' + escaparHtml(r.destino) +
    (r.obs ? '<br>Observação: ' + escaparHtml(r.obs) : '') +
    '</div>'
  ).join('');
}

/* ---------- alternar modo mensal / lista ---------- */

function atualizarTudo() {
  desenharCalendario();
  montarTabela();
  desenharEmUso();
}

document.getElementById('modo').addEventListener('change', evento => {
  const lista = evento.target.value === 'lista';
  document.getElementById('painel-mensal').classList.toggle('d-none', lista);
  document.getElementById('painel-lista').classList.toggle('d-none', !lista);
  document.querySelectorAll('.filtro-mensal').forEach(el => el.classList.toggle('d-none', lista));
  if (lista && tabela) tabela.columns.adjust();
});

atualizarTudo();
atualizarFeriados();
