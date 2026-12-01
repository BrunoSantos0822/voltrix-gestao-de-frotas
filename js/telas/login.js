// Tela de login

function entrar(evento) {
  evento.preventDefault();
  limparErroNoFormulario();

  const login = document.getElementById('usuario').value.trim().toLowerCase();
  const senha = document.getElementById('senha').value;

  if (login === '' || senha === '') {
    mostrarErroNoFormulario('Informe usuário e senha.');
    return;
  }

  let usuarioEncontrado = null;
  for (const usuario of banco.usuarios) {
    if (usuario.login === login && usuario.senha === senha) {
      usuarioEncontrado = usuario;
    }
  }

  if (!usuarioEncontrado) {
    mostrarErroNoFormulario('Usuário ou senha inválidos.');
    return;
  }

  iniciarSessao(usuarioEncontrado);
  registrarLog('LOGIN', 'Sessão', 'Entrou no sistema');
  guardarMensagemParaProximaPagina(`Bem-vindo(a), ${usuarioEncontrado.nome}!`);
  window.location.href = 'analytics.html';
}

// Quem já está logado vai direto para o sistema
if (buscarUsuarioLogado()) {
  window.location.replace('analytics.html');
}

ativarBotoesDeSenha();
mostrarMensagemGuardada();
document.getElementById('form-login').addEventListener('submit', entrar);
