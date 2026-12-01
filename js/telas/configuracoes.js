// Tela de configurações: tema escuro, atalhos do administrador e sair

const usuarioLogado = verificarLogin();

function trocarTema() {
  const temaEscuroLigado = document.getElementById('alternar-tema').checked;
  if (temaEscuroLigado) {
    aplicarTema('dark');
    mostrarMensagem('Modo escuro ativado.', 'info');
  } else {
    aplicarTema('light');
    mostrarMensagem('Modo claro ativado.', 'info');
  }
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  mostrarMensagemGuardada();

  document.getElementById('alternar-tema').checked = buscarTemaSalvo() === 'dark';

  // Cadastrar usuários e logs aparecem só para o PORSCHE
  if (!podeGerenciarUsuarios(usuarioLogado)) {
    for (const opcao of document.querySelectorAll('.somente-master')) {
      opcao.classList.add('d-none');
    }
  }

  document.getElementById('alternar-tema').addEventListener('change', trocarTema);
  document.getElementById('botao-sair').addEventListener('click', sair);
}

if (usuarioLogado) {
  iniciarTela();
}
