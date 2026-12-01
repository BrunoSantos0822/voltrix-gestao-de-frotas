// Tela de alterar a senha do usuário logado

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
  if (senhaAtual !== usuarioLogado.senha) {
    mostrarErroNoFormulario('A senha atual está incorreta.');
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

  usuarioLogado.senha = novaSenha;
  salvarBanco();
  registrarLog('EDITAR', 'Usuário', 'Alterou a própria senha');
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
