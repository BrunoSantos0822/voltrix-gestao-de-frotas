// Tela de notificações: as notificações de exemplo estão no HTML

document.getElementById('marcar-lidas').addEventListener('click', function () {
  for (const item of document.querySelectorAll('.nao-lida')) {
    item.classList.remove('nao-lida');
  }
  document.getElementById('contador-notificacoes').classList.add('d-none');
  mostrarMensagem('Notificações marcadas como lidas.');
});
