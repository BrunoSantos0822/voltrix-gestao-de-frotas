// Tela de cadastro e edição de carro, com a ficha técnica da API Ninjas

const usuarioLogado = verificarLogin();

const CAMPOS_DO_CARRO = ['nome', 'marca', 'modelo', 'ano', 'km', 'placa', 'cor', 'seguro', 'revisao', 'observacao'];
const PLACA_VALIDA = /^[A-Z]{3}-?\d[A-Z0-9]\d{2}$/; // ABC-1234 ou ABC1D23 (Mercosul)

let carroEmEdicao = null;

/* ---------- API Ninjas ---------- */

const TRADUCOES = {
  gas: 'Gasolina',
  diesel: 'Diesel',
  electricity: 'Elétrico',
  a: 'Automático',
  m: 'Manual',
  fwd: 'Dianteira',
  rwd: 'Traseira',
  awd: 'Integral',
  '4wd': '4x4'
};

function traduzir(valor) {
  if (valor === undefined || valor === null || valor === '') {
    return '—';
  }
  // no plano grátis alguns campos vêm como "premium subscribers only"
  if (String(valor).includes('premium')) {
    return '—';
  }
  if (TRADUCOES[valor]) {
    return TRADUCOES[valor];
  }
  return valor;
}

function montarTabelaDaFicha(lista) {
  let linhas = '';
  for (let i = 0; i < lista.length && i < 5; i++) {
    const modelo = lista[i];
    linhas += `
      <tr>
        <td>${escaparHtml(traduzir(modelo.year))}</td>
        <td>${escaparHtml(traduzir(modelo.fuel_type))}</td>
        <td>${escaparHtml(traduzir(modelo.transmission))}</td>
        <td>${escaparHtml(traduzir(modelo.drive))}</td>
        <td>${escaparHtml(traduzir(modelo.cylinders))}</td>
        <td>${escaparHtml(traduzir(modelo.displacement))}</td>
        <td>${escaparHtml(traduzir(modelo.class))}</td>
      </tr>`;
  }
  return `
    <div class="table-responsive">
      <table class="table table-sm table-bordered small mb-0">
        <caption class="caption-top">Ficha técnica – fonte: API Ninjas</caption>
        <thead>
          <tr><th>Ano</th><th>Combustível</th><th>Câmbio</th><th>Tração</th><th>Cilindros</th><th>Cilindrada</th><th>Categoria</th></tr>
        </thead>
        <tbody>${linhas}</tbody>
      </table>
    </div>`;
}

async function consultarFichaTecnica() {
  const areaDaFicha = document.getElementById('ficha-tecnica');
  const marca = document.getElementById('marca').value.trim();
  const nome = document.getElementById('nome').value.trim();

  if (marca === '' || nome === '') {
    mostrarMensagem('Preencha Nome e Marca para consultar a ficha técnica.', 'warning');
    return;
  }
  if (CONFIG.API_NINJAS_CHAVE === '') {
    areaDaFicha.innerHTML = '<div class="alert alert-warning small mb-0">A chave da API Ninjas não foi configurada em <code>js/comum/config.js</code>.</div>';
    return;
  }

  areaDaFicha.innerHTML = '<div class="small"><span class="spinner-border spinner-border-sm text-primary me-2"></span>Consultando API Ninjas...</div>';

  try {
    const endereco = `${CONFIG.API_NINJAS_URL}?make=${encodeURIComponent(marca)}&model=${encodeURIComponent(nome)}`;
    const resposta = await fetch(endereco, { headers: { 'X-Api-Key': CONFIG.API_NINJAS_CHAVE } });
    if (!resposta.ok) {
      throw new Error('erro ' + resposta.status);
    }
    const lista = await resposta.json();

    if (lista.length === 0) {
      areaDaFicha.innerHTML = `<div class="alert alert-info small mb-0">Nenhuma ficha técnica encontrada para ${escaparHtml(marca)} ${escaparHtml(nome)}. A API Ninjas cobre principalmente modelos vendidos nos EUA (ex.: Toyota Corolla, Honda Civic).</div>`;
      return;
    }
    areaDaFicha.innerHTML = montarTabelaDaFicha(lista);
    mostrarMensagem('Ficha técnica carregada da API Ninjas.');
  } catch (erro) {
    areaDaFicha.innerHTML = `<div class="alert alert-danger small mb-0">Não foi possível consultar a API Ninjas (${escaparHtml(erro.message)}). Verifique a chave e a conexão.</div>`;
  }
}

/* ---------- salvar ---------- */

function preencherFormulario(carro) {
  document.getElementById('titulo-form').textContent = 'Editar carro';
  document.getElementById('migalha').textContent = 'Editar carro';
  for (const campo of CAMPOS_DO_CARRO) {
    document.getElementById(campo).value = carro[campo];
  }
}

function placaJaCadastrada(placa) {
  const placaSemTraco = placa.replace('-', '');
  for (const carro of banco.carros) {
    const outroCarro = !carroEmEdicao || carro.id !== carroEmEdicao.id;
    if (outroCarro && carro.placa.replace('-', '') === placaSemTraco) {
      return true;
    }
  }
  return false;
}

function salvarCarro(evento) {
  evento.preventDefault();
  limparErroNoFormulario();

  const campoPlaca = document.getElementById('placa');
  campoPlaca.value = campoPlaca.value.trim().toUpperCase();
  if (PLACA_VALIDA.test(campoPlaca.value)) {
    campoPlaca.setCustomValidity('');
  } else {
    campoPlaca.setCustomValidity('Placa inválida');
  }

  const formulario = document.getElementById('form-carro');
  formulario.classList.add('was-validated');
  if (!formulario.checkValidity()) {
    mostrarErroNoFormulario('Verifique os campos destacados.');
    return;
  }

  if (placaJaCadastrada(campoPlaca.value)) {
    mostrarErroNoFormulario(`Já existe um carro cadastrado com a placa ${campoPlaca.value}.`);
    return;
  }

  let carro = carroEmEdicao;
  if (!carro) {
    carro = { id: gerarNovoId('carros') };
    banco.carros.push(carro);
  }
  for (const campo of CAMPOS_DO_CARRO) {
    carro[campo] = document.getElementById(campo).value.trim();
  }
  carro.ano = Number(carro.ano);
  carro.km = Number(carro.km);
  salvarBanco();

  if (carroEmEdicao) {
    registrarLog('EDITAR', 'Carro', `${carro.nome} (${carro.placa})`);
  } else {
    registrarLog('CRIAR', 'Carro', `${carro.nome} (${carro.placa})`);
  }
  guardarMensagemParaProximaPagina(`Carro ${carro.nome} salvo com sucesso!`);
  window.location.href = 'carros.html';
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  document.getElementById('ano').max = new Date().getFullYear() + 1;

  const idDoCarro = new URLSearchParams(window.location.search).get('id');
  if (idDoCarro) {
    carroEmEdicao = buscarPorId('carros', idDoCarro);
    preencherFormulario(carroEmEdicao);
  }

  document.getElementById('botao-ficha').addEventListener('click', consultarFichaTecnica);
  document.getElementById('form-carro').addEventListener('submit', salvarCarro);
}

if (usuarioLogado && verificarPermissao(podeGerenciarCarros(usuarioLogado))) {
  iniciarTela();
}
