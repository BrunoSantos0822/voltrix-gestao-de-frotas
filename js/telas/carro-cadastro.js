// Tela de cadastro de carro, com a ficha técnica da API Ninjas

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
        <td>${traduzir(modelo.year)}</td>
        <td>${traduzir(modelo.fuel_type)}</td>
        <td>${traduzir(modelo.transmission)}</td>
        <td>${traduzir(modelo.drive)}</td>
        <td>${traduzir(modelo.cylinders)}</td>
        <td>${traduzir(modelo.displacement)}</td>
        <td>${traduzir(modelo.class)}</td>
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
    areaDaFicha.innerHTML = '<div class="alert alert-warning small mb-0">A chave da API Ninjas não foi configurada em <code>js/comum.js</code>.</div>';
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
      areaDaFicha.innerHTML = `<div class="alert alert-info small mb-0">Nenhuma ficha técnica encontrada para ${marca} ${nome}. A API Ninjas cobre principalmente modelos vendidos nos EUA (ex.: Toyota Corolla, Honda Civic).</div>`;
      return;
    }
    areaDaFicha.innerHTML = montarTabelaDaFicha(lista);
    mostrarMensagem('Ficha técnica carregada da API Ninjas.');
  } catch (erro) {
    areaDaFicha.innerHTML = `<div class="alert alert-danger small mb-0">Não foi possível consultar a API Ninjas (${erro.message}). Verifique a chave e a conexão.</div>`;
  }
}

/* ---------- salvar (simulação: confere os campos e mostra a mensagem de sucesso) ---------- */

function salvarCarro(evento) {
  evento.preventDefault();
  limparErroNoFormulario();

  const formulario = document.getElementById('form-carro');
  formulario.classList.add('was-validated');
  if (!formulario.checkValidity()) {
    mostrarErroNoFormulario('Verifique os campos destacados.');
    return;
  }

  guardarMensagemParaProximaPagina('Carro salvo com sucesso!');
  window.location.href = 'carros.html';
}

document.getElementById('botao-ficha').addEventListener('click', consultarFichaTecnica);
document.getElementById('form-carro').addEventListener('submit', salvarCarro);
