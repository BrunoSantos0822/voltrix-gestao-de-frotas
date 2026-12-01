// Tela de cadastro e edição de usuário (somente perfil PORSCHE)

const usuarioLogado = verificarLogin();
let usuarioEmEdicao = null;

function preencherPerfis() {
  let opcoes = '';
  for (const perfil in PERFIS) {
    opcoes += `<option value="${perfil}">${perfil}</option>`;
  }
  document.getElementById('perfil').innerHTML = opcoes;
}

function mostrarDescricaoDoPerfil() {
  const perfil = document.getElementById('perfil').value;
  document.getElementById('descricao-perfil').textContent = PERFIS[perfil].descricao;
}

function preencherFormulario(usuario) {
  document.getElementById('titulo-form').textContent = 'Editar usuário';
  document.getElementById('migalha').textContent = 'Editar usuário';
  document.getElementById('nome').value = usuario.nome;
  document.getElementById('email').value = usuario.email;
  document.getElementById('login').value = usuario.login;
  document.getElementById('perfil').value = usuario.perfil;
  document.getElementById('ajuda-senha').textContent = 'Deixe em branco para manter a senha atual.';
}

function loginJaExiste(login) {
  for (const usuario of banco.usuarios) {
    const outroUsuario = !usuarioEmEdicao || usuario.id !== usuarioEmEdicao.id;
    if (outroUsuario && usuario.login === login) {
      return true;
    }
  }
  return false;
}

function salvarUsuario(evento) {
  evento.preventDefault();
  limparErroNoFormulario();

  const formulario = document.getElementById('form-usuario');
  formulario.classList.add('was-validated');
  if (!formulario.checkValidity()) {
    mostrarErroNoFormulario('Verifique os campos destacados (senha com no mínimo 6 caracteres).');
    return;
  }

  const login = document.getElementById('login').value.trim().toLowerCase();
  const perfil = document.getElementById('perfil').value;
  const senha = document.getElementById('senha').value;

  if (loginJaExiste(login)) {
    mostrarErroNoFormulario(`O usuário "${login}" já existe. Escolha outro login.`);
    return;
  }
  if (usuarioEmEdicao && usuarioEmEdicao.id === usuarioLogado.id && perfil !== 'PORSCHE') {
    mostrarErroNoFormulario('Você não pode retirar o perfil master do próprio usuário.');
    return;
  }

  let usuario = usuarioEmEdicao;
  if (!usuario) {
    usuario = { id: gerarNovoId('usuarios') };
    banco.usuarios.push(usuario);
  }
  usuario.nome = document.getElementById('nome').value.trim();
  usuario.email = document.getElementById('email').value.trim();
  usuario.login = login;
  usuario.perfil = perfil;
  if (senha !== '') {
    usuario.senha = senha;
  }
  salvarBanco();

  if (usuarioEmEdicao) {
    registrarLog('EDITAR', 'Usuário', `${usuario.nome} (${usuario.perfil})`);
  } else {
    registrarLog('CRIAR', 'Usuário', `${usuario.nome} (${usuario.perfil})`);
  }
  guardarMensagemParaProximaPagina(`Usuário ${usuario.nome} salvo com sucesso!`);
  window.location.href = 'usuarios.html';
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  ativarBotoesDeSenha();
  preencherPerfis();

  const idDoUsuario = new URLSearchParams(window.location.search).get('id');
  if (idDoUsuario) {
    usuarioEmEdicao = buscarPorId('usuarios', idDoUsuario);
    preencherFormulario(usuarioEmEdicao);
  } else {
    document.getElementById('perfil').value = 'UNO';
    document.getElementById('senha').required = true; // no cadastro novo a senha é obrigatória
  }
  mostrarDescricaoDoPerfil();

  document.getElementById('perfil').addEventListener('change', mostrarDescricaoDoPerfil);
  document.getElementById('form-usuario').addEventListener('submit', salvarUsuario);
}

if (usuarioLogado && verificarPermissao(podeGerenciarUsuarios(usuarioLogado))) {
  iniciarTela();
}
