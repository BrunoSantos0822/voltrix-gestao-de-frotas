// Tela de configurações: tema escuro e sair

const botaoTema = document.getElementById('alternar-tema');
botaoTema.checked = buscarTemaSalvo() === 'dark';

botaoTema.addEventListener('change', function () {
  if (botaoTema.checked) {
    aplicarTema('dark');
    mostrarMensagem('Modo escuro ativado.', 'info');
  } else {
    aplicarTema('light');
    mostrarMensagem('Modo claro ativado.', 'info');
  }
});

document.getElementById('botao-sair').addEventListener('click', sair);
