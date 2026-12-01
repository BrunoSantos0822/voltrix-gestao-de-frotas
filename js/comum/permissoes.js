// Perfis das anotações do projeto. Cada perfil pode tudo o que o anterior pode.
const PERFIS = {
  UNO: { nivel: 1, descricao: 'Lança e exclui a própria reserva futura, vê a agenda e lança o próprio KM' },
  ONIX: { nivel: 2, descricao: 'UNO + agenda e exclui reservas futuras de outros usuários' },
  CIVIC: { nivel: 3, descricao: 'UNO + ONIX + lança o KM de outros usuários' },
  BMW: { nivel: 4, descricao: 'UNO + ONIX + CIVIC + exclui reservas já efetuadas e edita KMs lançados' },
  PORSCHE: { nivel: 5, descricao: 'Usuário master: faz tudo dos demais + cadastra usuários e carros' }
};

function nivelDoUsuario(usuario) {
  return PERFIS[usuario.perfil].nivel;
}

function podeAgendarParaOutros(usuario) {
  return nivelDoUsuario(usuario) >= 2;
}

function podeExcluirReserva(usuario, reserva) {
  if (reservaJaComecou(reserva)) {
    return nivelDoUsuario(usuario) >= 4;
  }
  if (reserva.usuarioId === usuario.id) {
    return true;
  }
  return nivelDoUsuario(usuario) >= 2;
}

function podeLancarKm(usuario, reserva) {
  if (!reservaJaComecou(reserva)) {
    return false;
  }
  // KM já lançado: só BMW e PORSCHE podem editar
  if (reserva.kmFinal !== null) {
    return nivelDoUsuario(usuario) >= 4;
  }
  if (reserva.usuarioId === usuario.id) {
    return true;
  }
  return nivelDoUsuario(usuario) >= 3;
}

function podeGerenciarCarros(usuario) {
  return nivelDoUsuario(usuario) === 5;
}

function podeGerenciarUsuarios(usuario) {
  return nivelDoUsuario(usuario) === 5;
}

function podeVerLogs(usuario) {
  return nivelDoUsuario(usuario) === 5;
}

function recebeAlertasDeAdministrador(usuario) {
  return nivelDoUsuario(usuario) === 5;
}
