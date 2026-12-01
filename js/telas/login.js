// Tela de login. Os usuários são de exemplo (senha 123456 para todos).

const USUARIOS = [
  { login: 'airan', senha: '123456', nome: 'Airan Arine', perfil: 'PORSCHE' },
  { login: 'bruno', senha: '123456', nome: 'Bruno', perfil: 'BMW' },
  { login: 'alexandre', senha: '123456', nome: 'Alexandre', perfil: 'CIVIC' },
  { login: 'maria', senha: '123456', nome: 'Maria', perfil: 'ONIX' },
  { login: 'joao', senha: '123456', nome: 'João', perfil: 'UNO' }
];

function entrar(evento) {
  evento.preventDefault();
  limparErroNoFormulario();

  const login = document.getElementById('usuario').value.trim().toLowerCase();
  const senha = document.getElementById('senha').value;

  for (const usuario of USUARIOS) {
    if (usuario.login === login && usuario.senha === senha) {
      localStorage.setItem('voltrix-usuario', JSON.stringify({ nome: usuario.nome, perfil: usuario.perfil }));
      guardarMensagemParaProximaPagina(`Bem-vindo(a), ${usuario.nome}!`);
      window.location.href = 'analytics.html';
      return;
    }
  }
  mostrarErroNoFormulario('Usuário ou senha inválidos.');
}

document.getElementById('form-login').addEventListener('submit', entrar);
