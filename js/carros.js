// Lista de carros com DataTables (pesquisa, ordenação e paginação)

const usuario = montarLayout('carros');
const podeGerenciar = pode.gerenciarCarros(usuario);
let tabela = null;

if (!podeGerenciar) document.getElementById('botao-cadastrar').classList.add('d-none');

function montarTabela() {
  if (tabela) tabela.destroy();
  document.querySelector('#tabela-carros tbody').innerHTML = db.carros.map(c =>
    '<tr>' +
    '<td><strong>' + escaparHtml(c.nome) + '</strong></td>' +
    '<td>' + escaparHtml(c.marca) + '</td>' +
    '<td>' + escaparHtml(c.modelo) + '</td>' +
    '<td>' + c.ano + '</td>' +
    '<td>' + escaparHtml(c.placa) + '</td>' +
    '<td>' + escaparHtml(c.cor) + '</td>' +
    '<td class="text-nowrap" data-order="' + c.km + '">' + formatarKm(c.km) + '</td>' +
    '<td data-order="' + c.seguro + '">' + formatarData(c.seguro) + '</td>' +
    '<td data-order="' + c.revisao + '">' + formatarData(c.revisao) + '</td>' +
    '<td>' + escaparHtml(c.obs) + '</td>' +
    '<td class="text-nowrap">' + (podeGerenciar
      ? '<a href="carro-form.html?id=' + c.id + '" class="btn btn-sm btn-outline-primary me-1" title="Editar"><i class="bi bi-pencil"></i></a>' +
        '<button type="button" class="btn btn-sm btn-outline-danger" data-excluir="' + c.id + '" title="Excluir"><i class="bi bi-trash3"></i></button>'
      : '<span class="text-body-secondary small">—</span>') + '</td>' +
    '</tr>'
  ).join('');

  tabela = new DataTable('#tabela-carros', {
    language: DATATABLES_PT_BR,
    order: [[0, 'asc']],
    columnDefs: [{ targets: 10, orderable: false, searchable: false }]
  });
}

document.getElementById('tabela-carros').addEventListener('click', evento => {
  const botao = evento.target.closest('[data-excluir]');
  if (!botao) return;
  const carro = buscarPorId('carros', botao.dataset.excluir);

  const temReservaFutura = db.reservas.some(r => r.carroId === carro.id && lerData(r.fim) >= new Date());
  if (temReservaFutura) {
    mostrarMensagem('Não é possível excluir o ' + carro.nome + ': ele possui reservas em andamento ou futuras.', 'danger');
    return;
  }

  confirmar('Deseja excluir o carro ' + carro.nome + ' (' + carro.placa + ')?', () => {
    db.carros = db.carros.filter(c => c.id !== carro.id);
    salvarBanco(db);
    registrarLog('EXCLUIR', 'Carro', carro.nome + ' (' + carro.placa + ')');
    mostrarMensagem('Carro ' + carro.nome + ' excluído.', 'danger');
    montarTabela();
  });
});

montarTabela();
