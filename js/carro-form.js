// Cadastro e edição de carro + consulta de ficha técnica na API Ninjas (Cars API)

const usuario = montarLayout('carros');
exigirPermissao(pode.gerenciarCarros(usuario));

const CAMPOS = ['nome', 'marca', 'modelo', 'ano', 'km', 'placa', 'cor', 'seguro', 'revisao', 'obs'];
const idParam = new URLSearchParams(window.location.search).get('id');
const carroEditado = idParam ? buscarPorId('carros', idParam) : null;

document.getElementById('ano').max = new Date().getFullYear() + 1;

if (carroEditado) {
  document.getElementById('titulo-form').textContent = 'Editar carro';
  document.getElementById('migalha').textContent = 'Editar carro';
  CAMPOS.forEach(campo => { document.getElementById(campo).value = carroEditado[campo]; });
}

/* ---------- API Ninjas ---------- */

const TRADUCAO = {
  fuel_type: { gas: 'Gasolina', diesel: 'Diesel', electricity: 'Elétrico' },
  transmission: { a: 'Automático', m: 'Manual' },
  drive: { fwd: 'Dianteira', rwd: 'Traseira', awd: 'Integral', '4wd': '4x4' }
};

function traduzir(campo, valor) {
  if (valor == null || valor === '') return '—';
  if (typeof valor === 'string' && valor.toLowerCase().includes('premium')) return '—'; // campo restrito no plano grátis
  return (TRADUCAO[campo] && TRADUCAO[campo][valor]) || valor;
}

async function consultarFichaTecnica() {
  const area = document.getElementById('ficha-tecnica');
  const marca = document.getElementById('marca').value.trim();
  const nome = document.getElementById('nome').value.trim();

  if (!marca || !nome) {
    mostrarMensagem('Preencha Nome e Marca para consultar a ficha técnica.', 'warning');
    return;
  }
  if (!CONFIG.API_NINJAS_KEY) {
    area.innerHTML = '<div class="alert alert-warning small mb-0">A chave da API Ninjas não foi configurada em <code>js/config.js</code>.</div>';
    return;
  }

  area.innerHTML = '<div class="d-flex align-items-center gap-2 small"><div class="spinner-border spinner-border-sm text-primary"></div>Consultando API Ninjas...</div>';
  try {
    const url = CONFIG.API_NINJAS_URL + '?make=' + encodeURIComponent(marca) + '&model=' + encodeURIComponent(nome);
    const resposta = await fetch(url, { headers: { 'X-Api-Key': CONFIG.API_NINJAS_KEY } });
    if (!resposta.ok) throw new Error('HTTP ' + resposta.status);
    const lista = await resposta.json();

    if (!lista.length) {
      area.innerHTML = '<div class="alert alert-info small mb-0">Nenhuma ficha técnica encontrada para ' + escaparHtml(marca + ' ' + nome) +
        '. A base da API Ninjas cobre principalmente modelos vendidos nos EUA (ex.: Toyota Corolla, Honda Civic).</div>';
      return;
    }

    area.innerHTML =
      '<div class="table-responsive"><table class="table table-sm table-bordered small mb-0">' +
      '<caption class="caption-top">Ficha técnica – fonte: API Ninjas</caption>' +
      '<thead><tr><th>Ano</th><th>Combustível</th><th>Câmbio</th><th>Tração</th><th>Cilindros</th><th>Cilindrada</th><th>Categoria</th></tr></thead><tbody>' +
      lista.slice(0, 5).map(item =>
        '<tr><td>' + escaparHtml(traduzir('year', item.year)) + '</td><td>' + escaparHtml(traduzir('fuel_type', item.fuel_type)) + '</td>' +
        '<td>' + escaparHtml(traduzir('transmission', item.transmission)) + '</td><td>' + escaparHtml(traduzir('drive', item.drive)) + '</td>' +
        '<td>' + escaparHtml(traduzir('cylinders', item.cylinders)) + '</td><td>' + escaparHtml(traduzir('displacement', item.displacement)) + '</td>' +
        '<td>' + escaparHtml(traduzir('class', item.class)) + '</td></tr>'
      ).join('') +
      '</tbody></table></div>';
    mostrarMensagem('Ficha técnica carregada da API Ninjas.');
  } catch (erro) {
    area.innerHTML = '<div class="alert alert-danger small mb-0">Não foi possível consultar a API Ninjas (' + escaparHtml(erro.message) + '). Verifique a chave e a conexão.</div>';
  }
}

document.getElementById('botao-ficha').addEventListener('click', consultarFichaTecnica);

/* ---------- salvar ---------- */

const PLACA_VALIDA = /^[A-Z]{3}-?\d[A-Z0-9]\d{2}$/; // padrão antigo (ABC-1234) e Mercosul (ABC1D23)

document.getElementById('form-carro').addEventListener('submit', evento => {
  evento.preventDefault();
  const form = evento.target;
  limparErroFormulario();

  const campoPlaca = document.getElementById('placa');
  campoPlaca.value = campoPlaca.value.trim().toUpperCase();
  campoPlaca.setCustomValidity(PLACA_VALIDA.test(campoPlaca.value) ? '' : 'Placa inválida');

  form.classList.add('was-validated');
  if (!form.checkValidity()) {
    mostrarErroFormulario('Verifique os campos destacados.');
    return;
  }

  const dados = {};
  CAMPOS.forEach(campo => { dados[campo] = document.getElementById(campo).value.trim(); });
  dados.ano = Number(dados.ano);
  dados.km = Number(dados.km);

  const placaRepetida = db.carros.some(c => c.placa.replace('-', '') === dados.placa.replace('-', '') && (!carroEditado || c.id !== carroEditado.id));
  if (placaRepetida) {
    mostrarErroFormulario('Já existe um carro cadastrado com a placa ' + dados.placa + '.');
    return;
  }

  if (carroEditado) {
    Object.assign(carroEditado, dados);
    registrarLog('EDITAR', 'Carro', dados.nome + ' (' + dados.placa + ')');
  } else {
    dados.id = novoId('carros');
    db.carros.push(dados);
    registrarLog('CRIAR', 'Carro', dados.nome + ' (' + dados.placa + ')');
  }
  salvarBanco(db);

  mensagemNaProximaPagina('Carro ' + dados.nome + ' salvo com sucesso!');
  window.location.href = 'carros.html';
});
