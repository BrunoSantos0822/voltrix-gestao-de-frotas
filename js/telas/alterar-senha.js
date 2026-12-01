// Tela de alterar senha. É uma simulação: confere os campos e mostra a
// mensagem de sucesso, mas a senha de acesso continua a mesma.

const usuarioLogado = verificarLogin();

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
  if (novaSenha.length < 6) {
    mostrarErroNoFormulario('A nova senha deve ter no mínimo 6 caracteres.');
    return;
  }
  if (novaSenha !== confirmacao) {
    mostrarErroNoFormulario('A confirmação não confere com a nova senha.');
    return;
  }

  guardarMensagemParaProximaPagina('Senha alterada com sucesso!');
  window.location.href = 'configuracoes.html';
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  ativarBotoesDeSenha();
  document.getElementById('form-senha').addEventListener('submit', salvarNovaSenha);
}

if (usuarioLogado) {
  iniciarTela();
}
