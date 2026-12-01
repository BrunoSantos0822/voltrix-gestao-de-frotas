// Analytics: gráficos simples feitos com Flexbox (barras) e SVG (linha), sem bibliotecas

montarLayout('analytics');

const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const MESES_EXTENSO = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const ano = new Date().getFullYear();
const reservasDoAno = db.reservas.filter(r => lerData(r.inicio).getFullYear() === ano);

document.getElementById('ano-atual').textContent = ano;

function graficoBarras(elemento, rotulos, valores) {
  const maximo = Math.max(...valores, 1);
  if (valores.every(v => v === 0)) {
    elemento.innerHTML = '<p class="text-body-secondary text-center py-5 mb-0">Sem dados no período.</p>';
    return;
  }
  elemento.innerHTML =
    '<div class="grafico-barras">' +
    valores.map((v, i) =>
      '<div class="coluna" title="' + escaparHtml(rotulos[i]) + ': ' + v + '">' +
      '<span class="valor">' + (v || '') + '</span>' +
      '<div class="barra" style="height:' + (v / maximo * 85) + '%"></div></div>'
    ).join('') +
    '</div>' +
    '<div class="rotulos-eixo">' + rotulos.map(r => '<span>' + escaparHtml(r) + '</span>').join('') + '</div>';
}

function graficoLinha(elemento, rotulos, valores) {
  const largura = 600, altura = 220, margem = 30;
  const maximo = Math.max(...valores, 1);
  const passo = (largura - margem * 2) / (valores.length - 1);
  const pontos = valores.map((v, i) => [margem + i * passo, altura - margem - (v / maximo) * (altura - margem * 2)]);
  const linha = pontos.map(p => p.join(',')).join(' ');
  const area = margem + ',' + (altura - margem) + ' ' + linha + ' ' + (largura - margem) + ',' + (altura - margem);

  elemento.innerHTML =
    '<svg viewBox="0 0 ' + largura + ' ' + altura + '" role="img" aria-label="KM lançados por mês">' +
    '<line class="eixo" x1="' + margem + '" y1="' + (altura - margem) + '" x2="' + (largura - margem) + '" y2="' + (altura - margem) + '"/>' +
    '<polygon class="area" points="' + area + '"/>' +
    '<polyline class="linha" points="' + linha + '"/>' +
    pontos.map((p, i) =>
      '<circle class="ponto" cx="' + p[0] + '" cy="' + p[1] + '" r="4"><title>' + rotulos[i] + ': ' + formatarKm(valores[i]) + '</title></circle>' +
      '<text x="' + p[0] + '" y="' + (altura - 10) + '" text-anchor="middle">' + rotulos[i] + '</text>'
    ).join('') +
    '</svg>';
}

// Gráficos do ano inteiro
const usoPorMes = MESES.map((_, m) => reservasDoAno.filter(r => lerData(r.inicio).getMonth() === m).length);
graficoBarras(document.getElementById('grafico-uso'), MESES, usoPorMes);

const kmPorMes = MESES.map((_, m) => reservasDoAno
  .filter(r => r.kmFinal != null && lerData(r.inicio).getMonth() === m)
  .reduce((soma, r) => soma + (r.kmFinal - r.kmInicial), 0));
graficoLinha(document.getElementById('grafico-km'), MESES, kmPorMes);

// Gráficos que podem ser filtrados por mês
const filtroMes = document.getElementById('filtro-mes');
filtroMes.innerHTML = '<option value="">Ano todo</option>' + MESES_EXTENSO.map((m, i) => '<option value="' + i + '">' + m + '</option>').join('');

function atualizarRankings() {
  const mes = filtroMes.value;
  const reservas = mes === '' ? reservasDoAno : reservasDoAno.filter(r => lerData(r.inicio).getMonth() === Number(mes));
  document.querySelectorAll('.rotulo-mes').forEach(el => { el.textContent = mes === '' ? '(ano todo)' : '(' + MESES_EXTENSO[mes] + ')'; });

  const porCarro = db.carros.map(c => ({ nome: c.nome, total: reservas.filter(r => r.carroId === c.id).length }))
    .sort((a, b) => b.total - a.total);
  graficoBarras(document.getElementById('grafico-carros'), porCarro.map(c => c.nome), porCarro.map(c => c.total));

  const porUsuario = db.usuarios.map(u => ({ nome: u.nome, total: reservas.filter(r => r.usuarioId === u.id).length }))
    .sort((a, b) => b.total - a.total).slice(0, 6);
  graficoBarras(document.getElementById('grafico-usuarios'), porUsuario.map(u => u.nome), porUsuario.map(u => u.total));
}

filtroMes.addEventListener('change', atualizarRankings);
atualizarRankings();
