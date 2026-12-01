// Configurações: tema escuro persistente, atalhos de administração e sair

const usuario = montarLayout('configuracoes');

const chaveTema = document.getElementById('alternar-tema');
chaveTema.checked = temaSalvo() === 'dark';
chaveTema.addEventListener('change', () => {
  aplicarTema(chaveTema.checked ? 'dark' : 'light');
  mostrarMensagem(chaveTema.checked ? 'Modo escuro ativado.' : 'Modo claro ativado.', 'info');
});

if (!pode.gerenciarUsuarios(usuario)) {
  document.querySelectorAll('.somente-master').forEach(el => el.classList.add('d-none'));
}

document.getElementById('botao-sair').addEventListener('click', sair);
