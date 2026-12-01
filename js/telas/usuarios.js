// Tela de usuários (somente perfil PORSCHE): lista com DataTables

const usuarioLogado = verificarLogin();

function montarListaDeUsuarios() {
  let linhas = '';
  for (const usuario of banco.usuarios) {
    linhas += `
      <tr>
        <td>${escaparHtml(usuario.nome)}</td>
        <td>${escaparHtml(usuario.login)}</td>
        <td>${escaparHtml(usuario.email)}</td>
        <td data-order="${PERFIS[usuario.perfil].nivel}"><span class="badge text-bg-primary">${usuario.perfil}</span></td>
        <td class="text-nowrap">
          <a href="usuario-cadastro.html?id=${usuario.id}" class="btn btn-sm btn-outline-primary me-1" title="Editar"><i class="bi bi-pencil"></i></a>
          <button type="button" class="btn btn-sm btn-outline-danger" data-excluir="${usuario.id}" title="Excluir"><i class="bi bi-trash3"></i></button>
        </td>
      </tr>`;
  }
  montarDataTable('tabela-usuarios', linhas, 0, 'asc', 4);
}

function clicarNaListaDeUsuarios(evento) {
  const botao = evento.target.closest('[data-excluir]');
  if (!botao) {
    return;
  }
  const usuario = buscarPorId('usuarios', botao.dataset.excluir);

  if (usuario.id === usuarioLogado.id) {
    mostrarMensagem('Você não pode excluir o próprio usuário.', 'danger');
    return;
  }

  confirmarExclusao(`Deseja excluir o usuário ${usuario.nome}?`, function () {
    removerPorId('usuarios', usuario.id);
    registrarLog('EXCLUIR', 'Usuário', `${usuario.nome} (${usuario.login})`);
    mostrarMensagem(`Usuário ${usuario.nome} excluído.`, 'danger');
    montarListaDeUsuarios();
  });
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  mostrarMensagemGuardada();
  montarListaDeUsuarios();
  document.getElementById('tabela-usuarios').addEventListener('click', clicarNaListaDeUsuarios);
}

if (usuarioLogado && verificarPermissao(podeGerenciarUsuarios(usuarioLogado))) {
  iniciarTela();
}
