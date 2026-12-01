// Perfis das anotações do projeto. Nesta versão (MVP) a única regra aplicada
// é que somente o perfil master (PORSCHE) vê as telas de Usuários e Logs.
const PERFIS = {
  UNO: 'Lança e exclui a própria reserva futura, vê a agenda e lança o próprio KM',
  ONIX: 'UNO + agenda e exclui reservas futuras de outros usuários',
  CIVIC: 'UNO + ONIX + lança o KM de outros usuários',
  BMW: 'UNO + ONIX + CIVIC + exclui reservas já efetuadas e edita KMs lançados',
  PORSCHE: 'Usuário master: faz tudo dos demais + cadastra usuários'
};

function ehAdministrador(usuario) {
  return usuario.perfil === 'PORSCHE';
}
