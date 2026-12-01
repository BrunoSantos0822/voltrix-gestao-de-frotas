// Tela de cadastro de usuário (simulação: confere os campos e mostra a mensagem de sucesso)

function salvarUsuario(evento) {
  evento.preventDefault();
  limparErroNoFormulario();

  const formulario = document.getElementById('form-usuario');
  formulario.classList.add('was-validated');
  if (!formulario.checkValidity()) {
    mostrarErroNoFormulario('Verifique os campos destacados (senha com no mínimo 6 caracteres).');
    return;
  }

  guardarMensagemParaProximaPagina('Usuário salvo com sucesso!');
  window.location.href = 'usuarios.html';
}

document.getElementById('form-usuario').addEventListener('submit', salvarUsuario);
