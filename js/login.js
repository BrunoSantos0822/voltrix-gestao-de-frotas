// Tela de login: valida usuário e senha cadastrados e abre a sessão

if (usuarioLogado()) window.location.replace('analytics.html');

ativarBotoesSenha();
exibirMensagemPendente();

document.getElementById('form-login').addEventListener('submit', evento => {
  evento.preventDefault();
  limparErroFormulario();

  const login = document.getElementById('usuario').value.trim().toLowerCase();
  const senha = document.getElementById('senha').value;

  if (!login || !senha) {
    mostrarErroFormulario('Informe usuário e senha.');
    return;
  }

  const usuario = db.usuarios.find(u => u.login.toLowerCase() === login && u.senha === senha);
  if (!usuario) {
    mostrarErroFormulario('Usuário ou senha inválidos.');
    return;
  }

  localStorage.setItem(CHAVE_SESSAO, usuario.id);
  registrarLog('LOGIN', 'Sessão', 'Entrou no sistema');
  mensagemNaProximaPagina('Bem-vindo(a), ' + usuario.nome + '!');
  window.location.href = 'analytics.html';
});
