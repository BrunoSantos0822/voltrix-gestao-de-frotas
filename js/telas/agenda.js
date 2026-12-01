// Tela da Agenda: calendário do mês (montado aqui), feriados da BrasilAPI,
// lista de reservas (no HTML, com DataTables) e carros em uso hoje (no HTML).

// Reservas de exemplo mostradas no calendário. situacao: '' (agendada), 'em-uso', 'concluida' ou 'pendente'
const RESERVAS = [
  { carro: 'Civic', usuario: 'Alexandre', inicio: '2026-11-20', fim: '2026-11-21', situacao: 'concluida' },
  { carro: 'Onix', usuario: 'João', inicio: '2026-11-28', fim: '2026-11-29', situacao: 'pendente' },
  { carro: 'Corolla', usuario: 'Bruno', inicio: '2026-12-01', fim: '2026-12-02', situacao: 'em-uso' },
  { carro: 'Civic', usuario: 'Maria', inicio: '2026-12-02', fim: '2026-12-02', situacao: '' },
  { carro: 'Gol', usuario: 'Alexandre', inicio: '2026-12-11', fim: '2026-12-15', situacao: '' },
  { carro: 'Gol', usuario: 'Bruno', inicio: '2026-12-16', fim: '2026-12-16', situacao: '' }
];

const NOMES_DOS_MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const DIAS_DA_SEMANA = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];

const hoje = new Date();
let ano = hoje.getFullYear();
let mes = hoje.getMonth(); // 0 = janeiro ... 11 = dezembro
let feriados = {}; // ex.: { "2026-12-25": "Natal" }

// Monta o texto "2026-12-05", no mesmo formato das datas das reservas
function textoDaData(anoDaData, mesDaData, dia) {
  return `${anoDaData}-${String(mesDaData + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
}

/* ---------- feriados (BrasilAPI) ---------- */

async function carregarFeriados() {
  feriados = {};
  try {
    const resposta = await fetch(CONFIG.BRASIL_API_FERIADOS_URL + ano);
    const lista = await resposta.json();
    for (const feriado of lista) {
      feriados[feriado.date] = feriado.name;
    }
  } catch (erro) {
    mostrarMensagem('Não foi possível carregar os feriados da BrasilAPI.', 'warning');
  }
  desenharCalendario();
}

/* ---------- calendário ---------- */

function montarDia(dia) {
  const data = textoDaData(ano, mes, dia);
  let classes = 'dia';
  if (data === textoDaData(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())) {
    classes += ' hoje';
  }

  let eventos = '';
  if (feriados[data]) {
    eventos += `<span class="evento feriado">${feriados[data]}</span>`;
  }
  // as datas são texto "aaaa-mm-dd", então dá para comparar direto
  for (const reserva of RESERVAS) {
    if (reserva.inicio <= data && data <= reserva.fim) {
      eventos += `<span class="evento ${reserva.situacao}">${reserva.carro} - ${reserva.usuario}</span>`;
    }
  }

  return `<div class="${classes}" data-data="${data}"><span class="numero">${dia}</span>${eventos}</div>`;
}

function desenharCalendario() {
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
    html += montarDia(dia);
  }
  // completa a última semana com espaços vazios
  for (let casa = diaDaSemanaDoDia1 + diasNoMes; casa % 7 !== 0; casa++) {
    html += '<div class="dia fora-do-mes"></div>';
  }

  document.getElementById('calendario').innerHTML = html;
}

function mudarMes(quantidade) {
  mes = mes + quantidade;
  if (mes < 0) {
    mes = 11;
    ano--;
    carregarFeriados();
  } else if (mes > 11) {
    mes = 0;
    ano++;
    carregarFeriados();
  } else {
    desenharCalendario();
  }
}

// Clicar num dia abre o agendamento com a data preenchida
document.getElementById('calendario').addEventListener('click', function (evento) {
  const dia = evento.target.closest('[data-data]');
  if (dia) {
    window.location.href = 'agendar.html?data=' + dia.dataset.data;
  }
});

document.getElementById('mes-anterior').addEventListener('click', function () { mudarMes(-1); });
document.getElementById('mes-seguinte').addEventListener('click', function () { mudarMes(1); });

/* ---------- troca entre calendário e lista ---------- */

document.getElementById('modo').addEventListener('change', function () {
  const mostrarLista = this.value === 'lista';
  document.getElementById('painel-mensal').classList.toggle('d-none', mostrarLista);
  document.getElementById('navegacao-mes').classList.toggle('d-none', mostrarLista);
  document.getElementById('painel-lista').classList.toggle('d-none', !mostrarLista);
});

ativarTabela('tabela-reservas');
carregarFeriados();
