/*
 * Camada de dados do Voltrix.
 * Como o trabalho usa apenas HTML, CSS e JavaScript, os dados ficam salvos no
 * localStorage do navegador. Na primeira visita é criada uma base de demonstração.
 */

const CHAVE_BANCO = 'voltrix-banco';
const CHAVE_SESSAO = 'voltrix-sessao';

// Perfis de permissão definidos nas anotações (do menor para o maior)
const PERFIS = {
  UNO: { nivel: 1, descricao: 'Lança e exclui a própria reserva futura, vê a agenda e lança o próprio KM' },
  ONIX: { nivel: 2, descricao: 'UNO + agenda e exclui reservas futuras de outros usuários' },
  CIVIC: { nivel: 3, descricao: 'UNO + ONIX + lança o KM de outros usuários' },
  BMW: { nivel: 4, descricao: 'UNO + ONIX + CIVIC + exclui reservas já efetuadas e edita KMs lançados' },
  PORSCHE: { nivel: 5, descricao: 'Usuário master: faz tudo dos demais + cadastra usuários e carros' }
};

/* ---------- utilidades de data ---------- */

function doisDigitos(n) { return String(n).padStart(2, '0'); }

// Date -> "2026-12-01"
function dataISO(d) {
  return d.getFullYear() + '-' + doisDigitos(d.getMonth() + 1) + '-' + doisDigitos(d.getDate());
}

// Date -> "2026-12-01T08:00" (formato do input datetime-local)
function dataHoraISO(d) {
  return dataISO(d) + 'T' + doisDigitos(d.getHours()) + ':' + doisDigitos(d.getMinutes());
}

// "2026-12-01" ou "2026-12-01T08:00" -> Date local
function lerData(texto) {
  if (!texto) return null;
  const [data, hora] = texto.split('T');
  const [a, m, d] = data.split('-').map(Number);
  const [h, min] = (hora || '00:00').split(':').map(Number);
  return new Date(a, m - 1, d, h, min);
}

function formatarData(texto) {
  const d = lerData(texto);
  return d ? doisDigitos(d.getDate()) + '/' + doisDigitos(d.getMonth() + 1) + '/' + d.getFullYear() : '';
}

function formatarDataHora(texto) {
  const d = lerData(texto);
  return d ? formatarData(texto) + ' ' + doisDigitos(d.getHours()) + ':' + doisDigitos(d.getMinutes()) : '';
}

function formatarKm(n) {
  return Number(n).toLocaleString('pt-BR') + ' km';
}

function somarDias(d, dias) {
  const r = new Date(d);
  r.setDate(r.getDate() + dias);
  return r;
}

/* ---------- base de demonstração ---------- */

function criarBaseDemonstracao() {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  // data relativa a hoje + hora, ex.: em(3, '08:00')
  const em = (dias, hora) => dataISO(somarDias(hoje, dias)) + 'T' + hora;

  const usuarios = [
    { id: 1, nome: 'Airan Arine', login: 'airan', senha: '123456', email: 'airan@consultoria.com.br', perfil: 'PORSCHE' },
    { id: 2, nome: 'Bruno', login: 'bruno', senha: '123456', email: 'bruno@consultoria.com.br', perfil: 'BMW' },
    { id: 3, nome: 'Alexandre', login: 'alexandre', senha: '123456', email: 'alexandre@consultoria.com.br', perfil: 'CIVIC' },
    { id: 4, nome: 'Maria', login: 'maria', senha: '123456', email: 'maria@consultoria.com.br', perfil: 'ONIX' },
    { id: 5, nome: 'João', login: 'joao', senha: '123456', email: 'joao@consultoria.com.br', perfil: 'UNO' }
  ];

  const carros = [
    { id: 1, nome: 'Gol', marca: 'Volkswagen', modelo: 'Gol 1.0', ano: 2005, km: 182340, placa: 'ABC1D23', cor: 'Prata',
      seguro: dataISO(somarDias(hoje, 380)), revisao: dataISO(somarDias(hoje, -21)), obs: 'Veículo bom, mas dá problema às vezes!' },
    { id: 2, nome: 'Onix', marca: 'Chevrolet', modelo: 'Onix LT', ano: 2021, km: 64210, placa: 'BRA2E19', cor: 'Branco',
      seguro: dataISO(somarDias(hoje, 12)), revisao: dataISO(somarDias(hoje, -160)), obs: '' },
    { id: 3, nome: 'Corolla', marca: 'Toyota', modelo: 'Corolla XEi', ano: 2022, km: 41870, placa: 'QWE4R56', cor: 'Preto',
      seguro: dataISO(somarDias(hoje, 210)), revisao: dataISO(somarDias(hoje, -350)), obs: 'Uso preferencial em viagens longas.' },
    { id: 4, nome: 'Civic', marca: 'Honda', modelo: 'Civic EXL', ano: 2020, km: 78950, placa: 'HND7C88', cor: 'Cinza',
      seguro: dataISO(somarDias(hoje, 95)), revisao: dataISO(somarDias(hoje, -90)), obs: '' }
  ];

  // Histórico do ano: reservas concluídas (com KM lançado) para alimentar o Analytics
  const reservas = [];
  let id = 1;
  const destinos = ['Curitiba', 'Joinville', 'Blumenau', 'Florianópolis', 'Itajaí', 'Jaraguá do Sul'];
  for (let mes = 0; mes < hoje.getMonth(); mes++) {
    const quantidade = 2 + ((mes * 7) % 4);
    for (let i = 0; i < quantidade; i++) {
      const carro = carros[(mes + i) % carros.length];
      const usuario = usuarios[(mes * 3 + i) % usuarios.length];
      const inicio = new Date(hoje.getFullYear(), mes, 3 + i * 6, 8, 0);
      const fim = new Date(hoje.getFullYear(), mes, 4 + i * 6, 18, 0);
      const percorrido = 120 + ((mes * 53 + i * 97) % 480);
      reservas.push({
        id: id++, carroId: carro.id, usuarioId: usuario.id,
        inicio: dataHoraISO(inicio), fim: dataHoraISO(fim),
        destino: destinos[(mes + i) % destinos.length], obs: '',
        kmInicial: 10000, kmFinal: 10000 + percorrido
      });
    }
  }

  // Reserva passada sem KM lançado (pendência do João)
  reservas.push({ id: id++, carroId: 2, usuarioId: 5,
    inicio: em(-3, '08:00'),
    fim: em(-2, '17:00'),
    destino: 'Joinville', obs: 'Visita técnica', kmInicial: null, kmFinal: null });

  // Carro em uso hoje
  reservas.push({ id: id++, carroId: 3, usuarioId: 2,
    inicio: em(0, '07:30'),
    fim: em(1, '19:00'),
    destino: 'Florianópolis', obs: 'Implantação no cliente', kmInicial: null, kmFinal: null });

  // Reservas futuras (como no protótipo da Agenda)
  reservas.push({ id: id++, carroId: 1, usuarioId: 3,
    inicio: em(10, '08:00'),
    fim: em(14, '18:00'),
    destino: 'Curitiba', obs: 'Venda para cliente', kmInicial: null, kmFinal: null });
  reservas.push({ id: id++, carroId: 1, usuarioId: 2,
    inicio: em(15, '10:00'),
    fim: em(15, '15:00'),
    destino: 'Curitiba', obs: '', kmInicial: null, kmFinal: null });
  reservas.push({ id: id++, carroId: 4, usuarioId: 4,
    inicio: em(1, '09:00'),
    fim: em(1, '16:00'),
    destino: 'Blumenau', obs: 'Treinamento', kmInicial: null, kmFinal: null });

  return {
    usuarios, carros, reservas,
    notificacoes: [],
    logs: [{ id: 1, data: dataHoraISO(new Date()), usuario: 'Sistema', acao: 'CRIAR', entidade: 'Base', detalhe: 'Base de demonstração criada' }],
    proximoId: { usuarios: 6, carros: 5, reservas: id, notificacoes: 1, logs: 2 }
  };
}

/* ---------- leitura e gravação ---------- */

function carregarBanco() {
  try {
    const texto = localStorage.getItem(CHAVE_BANCO);
    if (texto) return JSON.parse(texto);
  } catch (e) { /* localStorage indisponível: usa base em memória */ }
  const banco = criarBaseDemonstracao();
  salvarBanco(banco);
  return banco;
}

function salvarBanco(banco) {
  try { localStorage.setItem(CHAVE_BANCO, JSON.stringify(banco)); } catch (e) { /* ignora */ }
}

const db = carregarBanco();

function novoId(colecao) {
  return db.proximoId[colecao]++;
}

function buscarPorId(colecao, id) {
  return db[colecao].find(item => item.id === Number(id));
}

/* ---------- sessão e permissões ---------- */

function usuarioLogado() {
  let id = null;
  try { id = localStorage.getItem(CHAVE_SESSAO); } catch (e) { /* ignora */ }
  return id ? buscarPorId('usuarios', id) : null;
}

function nivel(usuario) {
  return usuario ? PERFIS[usuario.perfil].nivel : 0;
}

function reservaJaOcorreu(reserva) {
  return lerData(reserva.inicio) <= new Date();
}

function kmPendente(reserva) {
  return lerData(reserva.fim) < new Date() && reserva.kmFinal == null;
}

function situacaoReserva(reserva) {
  const agora = new Date();
  if (reserva.kmFinal != null) return { texto: 'Concluída', cor: 'success' };
  if (kmPendente(reserva)) return { texto: 'KM pendente', cor: 'danger' };
  if (lerData(reserva.inicio) <= agora) return { texto: 'Em uso', cor: 'warning' };
  return { texto: 'Agendada', cor: 'primary' };
}

const pode = {
  agendarParaOutros: u => nivel(u) >= 2,
  excluirReserva(u, r) {
    if (reservaJaOcorreu(r)) return nivel(u) >= 4;
    return r.usuarioId === u.id || nivel(u) >= 2;
  },
  lancarKm(u, r) {
    if (!reservaJaOcorreu(r)) return false;
    if (r.kmFinal != null) return nivel(u) >= 4; // editar KM já lançado
    return r.usuarioId === u.id || nivel(u) >= 3;
  },
  gerenciarCarros: u => nivel(u) >= 5,
  gerenciarUsuarios: u => nivel(u) >= 5,
  verLogs: u => nivel(u) >= 5,
  receberAlertasAdmin: u => nivel(u) >= 5
};

/* ---------- logs e notificações ---------- */

function registrarLog(acao, entidade, detalhe) {
  const u = usuarioLogado();
  db.logs.push({ id: novoId('logs'), data: dataHoraISO(new Date()), usuario: u ? u.nome : 'Sistema', acao, entidade, detalhe });
  salvarBanco(db);
}

// Notificação gravada (o envio de e-mail é simulado, pois o site não tem servidor)
function notificar(usuarioId, tipo, texto) {
  db.notificacoes.push({ id: novoId('notificacoes'), usuarioId, tipo, texto, data: dataHoraISO(new Date()), lida: false });
  salvarBanco(db);
}

function descricaoReserva(r) {
  const carro = buscarPorId('carros', r.carroId);
  return (carro ? carro.nome : 'Carro') + ' em ' + formatarDataHora(r.inicio);
}

// Alertas calculados na hora: reserva próxima, KM pendente e, para administradores, seguro e revisão
function alertasDoUsuario(u) {
  const alertas = [];
  const agora = new Date();
  const amanha = somarDias(agora, 1);

  db.reservas.filter(r => r.usuarioId === u.id).forEach(r => {
    const inicio = lerData(r.inicio);
    if (inicio > agora && inicio <= amanha) {
      alertas.push({ tipo: 'proxima', texto: 'Reserva próxima: ' + descricaoReserva(r) + ' (destino ' + r.destino + ').' });
    }
    if (kmPendente(r)) {
      alertas.push({ tipo: 'pendencia', texto: 'Pendência de lançamento de KM: ' + descricaoReserva(r) + '.', link: 'km.html?id=' + r.id });
    }
  });

  if (pode.receberAlertasAdmin(u)) {
    const limite = somarDias(agora, 30);
    db.carros.forEach(c => {
      const seguro = lerData(c.seguro);
      if (seguro && seguro <= limite) {
        alertas.push({ tipo: 'seguro', texto: 'Seguro do ' + c.nome + ' (' + c.placa + ') vence em ' + formatarData(c.seguro) + '.' });
      }
      // próxima revisão considerada 12 meses após a última
      const revisao = lerData(c.revisao);
      if (revisao) {
        const proxima = new Date(revisao);
        proxima.setFullYear(proxima.getFullYear() + 1);
        if (proxima <= limite) {
          alertas.push({ tipo: 'revisao', texto: 'Revisão do ' + c.nome + ' (' + c.placa + ') prevista para ' + formatarData(dataISO(proxima)) + '.' });
        }
      }
    });
  }
  return alertas;
}

function notificacoesDoUsuario(u) {
  return db.notificacoes.filter(n => n.usuarioId === u.id).sort((a, b) => b.id - a.id);
}

/* ---------- regras de reserva ---------- */

// Retorna a mensagem de erro, ou null se a reserva puder ser gravada
function validarReserva(nova, idIgnorado) {
  const inicio = lerData(nova.inicio);
  const fim = lerData(nova.fim);
  if (!inicio || !fim) return 'Informe a data e hora de saída e de retorno.';
  if (inicio < new Date()) return 'A data de saída não pode estar no passado.';
  if (fim <= inicio) return 'O retorno deve ser depois da saída.';

  const conflito = db.reservas.find(r => r.id !== idIgnorado && r.carroId === nova.carroId &&
    lerData(r.inicio) < fim && inicio < lerData(r.fim));
  if (conflito) {
    const dono = buscarPorId('usuarios', conflito.usuarioId);
    return 'Este carro já está reservado nesse período (' + formatarDataHora(conflito.inicio) + ' a ' +
      formatarDataHora(conflito.fim) + ' – ' + (dono ? dono.nome : '') + ').';
  }

  const pendente = db.reservas.find(r => r.usuarioId === nova.usuarioId && kmPendente(r));
  if (pendente) {
    return 'Não é possível agendar: há KM pendente da reserva ' + descricaoReserva(pendente) + '. Lance o KM antes de agendar novas datas.';
  }
  return null;
}

/* ---------- tradução do DataTables ---------- */

const DATATABLES_PT_BR = {
  emptyTable: 'Nenhum registro encontrado',
  info: 'Mostrando _START_ a _END_ de _TOTAL_ registros',
  infoEmpty: 'Mostrando 0 a 0 de 0 registros',
  infoFiltered: '(filtrado de _MAX_ registros)',
  lengthMenu: 'Exibir _MENU_ por página',
  loadingRecords: 'Carregando...',
  search: 'Pesquisar:',
  zeroRecords: 'Nenhum registro encontrado',
  paginate: { first: '«', last: '»', next: '›', previous: '‹' }
};
