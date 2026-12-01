// Tela de Analytics: gráficos de barras feitos com HTML e CSS.
// Os números são de exemplo, para mostrar como os relatórios ficariam.

const usuarioLogado = verificarLogin();

const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

const RESERVAS_POR_MES = [2, 3, 2, 2, 2, 3, 2, 2, 1, 3, 3, 4];
const KM_POR_MES = [500, 780, 540, 690, 350, 890, 400, 560, 420, 770, 420, 350];
const CARROS_MAIS_USADOS = { nomes: ['Gol', 'Onix', 'Corolla', 'Civic'], totais: [9, 10, 5, 5] };
const USUARIOS_QUE_MAIS_AGENDAM = { nomes: ['Airan Arine', 'Bruno', 'Alexandre', 'Maria', 'João'], totais: [3, 7, 7, 6, 6] };

// rotulos: ['Jan', 'Fev', ...]  valores: [2, 5, ...]
function desenharGraficoDeBarras(idDoGrafico, rotulos, valores) {
  let maiorValor = 0;
  for (const valor of valores) {
    if (valor > maiorValor) {
      maiorValor = valor;
    }
  }

  let colunas = '';
  let legendas = '';
  for (let i = 0; i < valores.length; i++) {
    const altura = (valores[i] / maiorValor) * 85;
    colunas += `
      <div class="coluna" title="${rotulos[i]}: ${valores[i]}">
        <span class="valor">${valores[i]}</span>
        <div class="barra" style="height: ${altura}%"></div>
      </div>`;
    legendas += `<span>${rotulos[i]}</span>`;
  }

  document.getElementById(idDoGrafico).innerHTML = `
    <div class="grafico-barras">${colunas}</div>
    <div class="rotulos-eixo">${legendas}</div>`;
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  mostrarMensagemGuardada();

  document.getElementById('ano-atual').textContent = new Date().getFullYear();
  desenharGraficoDeBarras('grafico-uso', MESES, RESERVAS_POR_MES);
  desenharGraficoDeBarras('grafico-km', MESES, KM_POR_MES);
  desenharGraficoDeBarras('grafico-carros', CARROS_MAIS_USADOS.nomes, CARROS_MAIS_USADOS.totais);
  desenharGraficoDeBarras('grafico-usuarios', USUARIOS_QUE_MAIS_AGENDAM.nomes, USUARIOS_QUE_MAIS_AGENDAM.totais);
}

if (usuarioLogado) {
  iniciarTela();
}
