// Tela de Analytics: gráficos de barras feitos com HTML e CSS

const usuarioLogado = verificarLogin();

const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const MESES_POR_EXTENSO = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const anoAtual = new Date().getFullYear();

function reservasDoAno() {
  const lista = [];
  for (const reserva of banco.reservas) {
    if (textoParaData(reserva.inicio).getFullYear() === anoAtual) {
      lista.push(reserva);
    }
  }
  return lista;
}

function reservasDoMes(reservas, mes) {
  const lista = [];
  for (const reserva of reservas) {
    if (textoParaData(reserva.inicio).getMonth() === mes) {
      lista.push(reserva);
    }
  }
  return lista;
}

// rotulos: ['Jan', 'Fev', ...]  valores: [2, 5, ...]
function desenharGraficoDeBarras(idDoGrafico, rotulos, valores) {
  const grafico = document.getElementById(idDoGrafico);
  let maiorValor = 0;
  for (const valor of valores) {
    if (valor > maiorValor) {
      maiorValor = valor;
    }
  }

  if (maiorValor === 0) {
    grafico.innerHTML = '<p class="text-body-secondary text-center py-5 mb-0">Sem dados no período.</p>';
    return;
  }

  let colunas = '';
  let legendas = '';
  for (let i = 0; i < valores.length; i++) {
    const altura = (valores[i] / maiorValor) * 85;
    colunas += `
      <div class="coluna" title="${escaparHtml(rotulos[i])}: ${valores[i]}">
        <span class="valor">${valores[i] || ''}</span>
        <div class="barra" style="height: ${altura}%"></div>
      </div>`;
    legendas += `<span>${escaparHtml(rotulos[i])}</span>`;
  }

  grafico.innerHTML = `
    <div class="grafico-barras">${colunas}</div>
    <div class="rotulos-eixo">${legendas}</div>`;
}

function desenharUsoPorMes(reservas) {
  const valores = [];
  for (let mes = 0; mes < 12; mes++) {
    valores.push(reservasDoMes(reservas, mes).length);
  }
  desenharGraficoDeBarras('grafico-uso', MESES, valores);
}

function desenharKmPorMes(reservas) {
  const valores = [];
  for (let mes = 0; mes < 12; mes++) {
    let totalKm = 0;
    for (const reserva of reservasDoMes(reservas, mes)) {
      if (reserva.kmFinal !== null) {
        totalKm += reserva.kmFinal - reserva.kmInicial;
      }
    }
    valores.push(totalKm);
  }
  desenharGraficoDeBarras('grafico-km', MESES, valores);
}

function desenharCarrosMaisUsados(reservas) {
  const nomes = [];
  const totais = [];
  for (const carro of banco.carros) {
    let total = 0;
    for (const reserva of reservas) {
      if (reserva.carroId === carro.id) {
        total++;
      }
    }
    nomes.push(carro.nome);
    totais.push(total);
  }
  desenharGraficoDeBarras('grafico-carros', nomes, totais);
}

function desenharUsuariosQueMaisAgendam(reservas) {
  const nomes = [];
  const totais = [];
  for (const usuario of banco.usuarios) {
    let total = 0;
    for (const reserva of reservas) {
      if (reserva.usuarioId === usuario.id) {
        total++;
      }
    }
    nomes.push(usuario.nome);
    totais.push(total);
  }
  desenharGraficoDeBarras('grafico-usuarios', nomes, totais);
}

// O filtro de mês vale para "carros mais usados" e "usuários que mais agendam"
function atualizarGraficosDoMes() {
  const mesEscolhido = document.getElementById('filtro-mes').value;
  let reservas = reservasDoAno();
  let rotulo = '(ano todo)';

  if (mesEscolhido !== '') {
    reservas = reservasDoMes(reservas, Number(mesEscolhido));
    rotulo = `(${MESES_POR_EXTENSO[mesEscolhido]})`;
  }

  for (const elemento of document.querySelectorAll('.rotulo-mes')) {
    elemento.textContent = rotulo;
  }
  desenharCarrosMaisUsados(reservas);
  desenharUsuariosQueMaisAgendam(reservas);
}

function preencherFiltroDeMes() {
  let opcoes = '<option value="">Ano todo</option>';
  for (let mes = 0; mes < 12; mes++) {
    opcoes += `<option value="${mes}">${MESES_POR_EXTENSO[mes]}</option>`;
  }
  document.getElementById('filtro-mes').innerHTML = opcoes;
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  mostrarMensagemGuardada();

  document.getElementById('ano-atual').textContent = anoAtual;
  preencherFiltroDeMes();
  desenharUsoPorMes(reservasDoAno());
  desenharKmPorMes(reservasDoAno());
  atualizarGraficosDoMes();

  document.getElementById('filtro-mes').addEventListener('change', atualizarGraficosDoMes);
}

if (usuarioLogado) {
  iniciarTela();
}
