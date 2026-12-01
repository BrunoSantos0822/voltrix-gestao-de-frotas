// Cadastro e edição de usuário com perfil de permissão (somente perfil PORSCHE)

const usuario = montarLayout('configuracoes');
exigirPermissao(pode.gerenciarUsuarios(usuario));

const idParam = new URLSearchParams(window.location.search).get('id');
const editado = idParam ? buscarPorId('usuarios', idParam) : null;
const selectPerfil = document.getElementById('perfil');
const campoSenha = document.getElementById('senha');

selectPerfil.innerHTML = Object.keys(PERFIS).map(p => '<option value="' + p + '">' + p + '</option>').join('');

function mostrarDescricaoPerfil() {
  document.getElementById('descricao-perfil').textContent = PERFIS[selectPerfil.value].descricao;
}
selectPerfil.addEventListener('change', mostrarDescricaoPerfil);

if (editado) {
  document.getElementById('titulo-form').textContent = 'Editar usuário';
  document.getElementById('migalha').textContent = 'Editar usuário';
  ['nome', 'email', 'login', 'perfil'].forEach(c => { document.getElementById(c).value = editado[c]; });
  document.getElementById('ajuda-senha').textContent = 'Deixe em branco para manter a senha atual.';
} else {
  selectPerfil.value = 'UNO';
  campoSenha.required = true;
}
mostrarDescricaoPerfil();

document.getElementById('form-usuario').addEventListener('submit', evento => {
  evento.preventDefault();
  const form = evento.target;
  limparErroFormulario();
  form.classList.add('was-validated');
  if (!form.checkValidity()) {
    mostrarErroFormulario('Verifique os campos destacados (senha com no mínimo 6 caracteres).');
    return;
  }

  const dados = {
    nome: document.getElementById('nome').value.trim(),
    email: document.getElementById('email').value.trim(),
    login: document.getElementById('login').value.trim().toLowerCase(),
    perfil: selectPerfil.value
  };
  if (campoSenha.value) dados.senha = campoSenha.value;

  if (db.usuarios.some(u => u.login === dados.login && (!editado || u.id !== editado.id))) {
    mostrarErroFormulario('O usuário "' + dados.login + '" já existe. Escolha outro login.');
    return;
  }
  if (editado && editado.id === usuario.id && dados.perfil !== 'PORSCHE') {
    mostrarErroFormulario('Você não pode retirar o perfil master do próprio usuário.');
    return;
  }

  if (editado) {
    Object.assign(editado, dados);
    registrarLog('EDITAR', 'Usuário', dados.nome + ' (' + dados.perfil + ')');
  } else {
    dados.id = novoId('usuarios');
    db.usuarios.push(dados);
    registrarLog('CRIAR', 'Usuário', dados.nome + ' (' + dados.perfil + ')');
  }
  salvarBanco(db);

  mensagemNaProximaPagina('Usuário ' + dados.nome + ' salvo com sucesso!');
  window.location.href = 'usuarios.html';
});
