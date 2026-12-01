// Tela de alterar senha (simulação: confere os campos e mostra a mensagem de sucesso)

function salvarNovaSenha(evento) {
  evento.preventDefault();
  limparErroNoFormulario();

  const senhaAtual = document.getElementById('senha-atual').value;
  const novaSenha = document.getElementById('senha-nova').value;
  const confirmacao = document.getElementById('senha-confirmacao').value;

  if (senhaAtual === '' || novaSenha === '' || confirmacao === '') {
    mostrarErroNoFormulario('Preencha todos os campos.');
    return;
  }
  if (novaSenha !== confirmacao) {
    mostrarErroNoFormulario('A confirmação não confere com a nova senha.');
    return;
  }

  guardarMensagemParaProximaPagina('Senha alterada com sucesso!');
  window.location.href = 'configuracoes.html';
}

document.getElementById('form-senha').addEventListener('submit', salvarNovaSenha);
