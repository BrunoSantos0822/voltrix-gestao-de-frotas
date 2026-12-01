// Lista de usuários (somente perfil PORSCHE) com DataTables

const usuario = montarLayout('configuracoes');
exigirPermissao(pode.gerenciarUsuarios(usuario));
let tabela = null;

function montarTabela() {
  if (tabela) tabela.destroy();
  document.querySelector('#tabela-usuarios tbody').innerHTML = db.usuarios.map(u =>
    '<tr>' +
    '<td>' + escaparHtml(u.nome) + '</td>' +
    '<td>' + escaparHtml(u.login) + '</td>' +
    '<td>' + escaparHtml(u.email) + '</td>' +
    '<td data-order="' + PERFIS[u.perfil].nivel + '"><span class="badge text-bg-primary">' + u.perfil + '</span></td>' +
    '<td class="text-nowrap">' +
    '<a href="usuario-form.html?id=' + u.id + '" class="btn btn-sm btn-outline-primary me-1" title="Editar"><i class="bi bi-pencil"></i></a>' +
    '<button type="button" class="btn btn-sm btn-outline-danger" data-excluir="' + u.id + '" title="Excluir"><i class="bi bi-trash3"></i></button>' +
    '</td></tr>'
  ).join('');

  tabela = new DataTable('#tabela-usuarios', {
    language: DATATABLES_PT_BR,
    order: [[0, 'asc']],
    columnDefs: [{ targets: 4, orderable: false, searchable: false }]
  });
}

document.getElementById('tabela-usuarios').addEventListener('click', evento => {
  const botao = evento.target.closest('[data-excluir]');
  if (!botao) return;
  const alvo = buscarPorId('usuarios', botao.dataset.excluir);

  if (alvo.id === usuario.id) {
    mostrarMensagem('Você não pode excluir o próprio usuário.', 'danger');
    return;
  }

  confirmar('Deseja excluir o usuário ' + alvo.nome + '?', () => {
    db.usuarios = db.usuarios.filter(u => u.id !== alvo.id);
    salvarBanco(db);
    registrarLog('EXCLUIR', 'Usuário', alvo.nome + ' (' + alvo.login + ')');
    mostrarMensagem('Usuário ' + alvo.nome + ' excluído.', 'danger');
    montarTabela();
  });
});

montarTabela();
