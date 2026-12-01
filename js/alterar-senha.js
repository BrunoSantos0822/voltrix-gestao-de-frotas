// Alterar a senha do usuário logado

const usuario = montarLayout('configuracoes');

document.getElementById('form-senha').addEventListener('submit', evento => {
  evento.preventDefault();
  limparErroFormulario();

  const atual = document.getElementById('senha-atual').value;
  const nova = document.getElementById('senha-nova').value;
  const confirmacao = document.getElementById('senha-confirmacao').value;

  if (!atual || !nova || !confirmacao) return mostrarErroFormulario('Preencha todos os campos.');
  if (atual !== usuario.senha) return mostrarErroFormulario('A senha atual está incorreta.');
  if (nova.length < 6) return mostrarErroFormulario('A nova senha deve ter no mínimo 6 caracteres.');
  if (nova !== confirmacao) return mostrarErroFormulario('A confirmação não confere com a nova senha.');

  usuario.senha = nova;
  salvarBanco(db);
  registrarLog('EDITAR', 'Usuário', 'Alterou a própria senha');
  mensagemNaProximaPagina('Senha alterada com sucesso!');
  window.location.href = 'configuracoes.html';
});
