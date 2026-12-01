// Tela de carros: lista com DataTables

const usuarioLogado = verificarLogin();

function botoesDoCarro(carro) {
  return `
    <a href="carro-cadastro.html?id=${carro.id}" class="btn btn-sm btn-outline-primary me-1" title="Editar"><i class="bi bi-pencil"></i></a>
    <button type="button" class="btn btn-sm btn-outline-danger" data-excluir="${carro.id}" title="Excluir"><i class="bi bi-trash3"></i></button>`;
}

function montarListaDeCarros() {
  let linhas = '';
  for (const carro of banco.carros) {
    linhas += `
      <tr>
        <td><strong>${escaparHtml(carro.nome)}</strong></td>
        <td>${escaparHtml(carro.marca)}</td>
        <td>${escaparHtml(carro.modelo)}</td>
        <td>${carro.ano}</td>
        <td>${escaparHtml(carro.placa)}</td>
        <td>${escaparHtml(carro.cor)}</td>
        <td class="text-nowrap" data-order="${carro.km}">${formatarKm(carro.km)}</td>
        <td data-order="${carro.seguro}">${formatarData(carro.seguro)}</td>
        <td data-order="${carro.revisao}">${formatarData(carro.revisao)}</td>
        <td>${escaparHtml(carro.observacao)}</td>
        <td class="text-nowrap">${botoesDoCarro(carro)}</td>
      </tr>`;
  }
  montarDataTable('tabela-carros', linhas, 0, 'asc', 10);
}

function clicarNaListaDeCarros(evento) {
  const botao = evento.target.closest('[data-excluir]');
  if (!botao) {
    return;
  }
  const carro = buscarPorId('carros', botao.dataset.excluir);

  confirmarExclusao(`Deseja excluir o carro ${carro.nome} (${carro.placa})?`, function () {
    removerPorId('carros', carro.id);
    mostrarMensagem(`Carro ${carro.nome} excluído.`, 'danger');
    montarListaDeCarros();
  });
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  mostrarMensagemGuardada();
  montarListaDeCarros();
  document.getElementById('tabela-carros').addEventListener('click', clicarNaListaDeCarros);
}

if (usuarioLogado) {
  iniciarTela();
}
