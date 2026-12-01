// "Banco de dados" do sistema, salvo no localStorage do navegador.
// No primeiro acesso é criado um banco com dados de demonstração.

const CHAVE_BANCO = 'voltrix-banco-v2';
const CHAVE_SESSAO = 'voltrix-sessao';

/* ---------- dados de demonstração ---------- */

function criarReservaDoHistorico(id, mes, dia, carroId, usuarioId, destino, kmRodados) {
  const ano = new Date().getFullYear();
  const inicio = new Date(ano, mes - 1, dia, 8, 0);
  const fim = new Date(ano, mes - 1, dia + 1, 18, 0);
  return {
    id: id,
    carroId: carroId,
    usuarioId: usuarioId,
    inicio: dataHoraParaTexto(inicio),
    fim: dataHoraParaTexto(fim),
    destino: destino,
    observacao: '',
    kmInicial: 10000,
    kmFinal: 10000 + kmRodados
  };
}

// Data a partir de hoje, ex.: diasAPartirDeHoje(3, '08:00') = daqui a 3 dias às 8h
function diasAPartirDeHoje(dias, hora) {
  return dataParaTexto(somarDias(new Date(), dias)) + 'T' + hora;
}

function criarBancoDeDemonstracao() {
  const hoje = new Date();

  const usuarios = [
    { id: 1, nome: 'Airan Arine', login: 'airan', senha: '123456', email: 'airan@consultoria.com.br', perfil: 'PORSCHE' },
    { id: 2, nome: 'Bruno', login: 'bruno', senha: '123456', email: 'bruno@consultoria.com.br', perfil: 'BMW' },
    { id: 3, nome: 'Alexandre', login: 'alexandre', senha: '123456', email: 'alexandre@consultoria.com.br', perfil: 'CIVIC' },
    { id: 4, nome: 'Maria', login: 'maria', senha: '123456', email: 'maria@consultoria.com.br', perfil: 'ONIX' },
    { id: 5, nome: 'João', login: 'joao', senha: '123456', email: 'joao@consultoria.com.br', perfil: 'UNO' }
  ];

  // Seguro do Onix vencendo e revisão do Corolla próxima, para aparecerem nos alertas
  const carros = [
    { id: 1, nome: 'Gol', marca: 'Volkswagen', modelo: 'Gol 1.0', ano: 2005, km: 182340, placa: 'ABC1D23', cor: 'Prata',
      seguro: dataParaTexto(somarDias(hoje, 380)), revisao: dataParaTexto(somarDias(hoje, -21)), observacao: 'Veículo bom, mas dá problema às vezes!' },
    { id: 2, nome: 'Onix', marca: 'Chevrolet', modelo: 'Onix LT', ano: 2021, km: 64210, placa: 'BRA2E19', cor: 'Branco',
      seguro: dataParaTexto(somarDias(hoje, 12)), revisao: dataParaTexto(somarDias(hoje, -160)), observacao: '' },
    { id: 3, nome: 'Corolla', marca: 'Toyota', modelo: 'Corolla XEi', ano: 2022, km: 41870, placa: 'QWE4R56', cor: 'Preto',
      seguro: dataParaTexto(somarDias(hoje, 210)), revisao: dataParaTexto(somarDias(hoje, -350)), observacao: 'Uso preferencial em viagens longas.' },
    { id: 4, nome: 'Civic', marca: 'Honda', modelo: 'Civic EXL', ano: 2020, km: 78950, placa: 'HND7C88', cor: 'Cinza',
      seguro: dataParaTexto(somarDias(hoje, 95)), revisao: dataParaTexto(somarDias(hoje, -90)), observacao: '' }
  ];

  // Reservas já concluídas no ano (alimentam os gráficos do Analytics)
  // Campos: id, mês, dia, carro, usuário, destino, km rodados
  const historico = [
    criarReservaDoHistorico(1, 1, 6, 1, 3, 'Curitiba', 320),
    criarReservaDoHistorico(2, 1, 20, 2, 5, 'Joinville', 180),
    criarReservaDoHistorico(3, 2, 3, 3, 2, 'Florianópolis', 410),
    criarReservaDoHistorico(4, 2, 12, 1, 4, 'Blumenau', 150),
    criarReservaDoHistorico(5, 2, 24, 2, 3, 'Itajaí', 220),
    criarReservaDoHistorico(6, 3, 9, 4, 1, 'Curitiba', 350),
    criarReservaDoHistorico(7, 3, 23, 2, 5, 'Jaraguá do Sul', 190),
    criarReservaDoHistorico(8, 4, 7, 1, 2, 'Joinville', 260),
    criarReservaDoHistorico(9, 4, 21, 3, 3, 'Florianópolis', 430),
    criarReservaDoHistorico(10, 5, 5, 2, 4, 'Blumenau', 140),
    criarReservaDoHistorico(11, 5, 19, 4, 5, 'Itajaí', 210),
    criarReservaDoHistorico(12, 6, 2, 1, 3, 'Curitiba', 330),
    criarReservaDoHistorico(13, 6, 16, 2, 2, 'Joinville', 170),
    criarReservaDoHistorico(14, 6, 25, 3, 1, 'Florianópolis', 390),
    criarReservaDoHistorico(15, 7, 8, 2, 4, 'Blumenau', 160),
    criarReservaDoHistorico(16, 7, 22, 1, 5, 'Jaraguá do Sul', 240),
    criarReservaDoHistorico(17, 8, 4, 4, 3, 'Curitiba', 360),
    criarReservaDoHistorico(18, 8, 18, 2, 2, 'Itajaí', 200),
    criarReservaDoHistorico(19, 9, 9, 3, 4, 'Florianópolis', 420),
    criarReservaDoHistorico(20, 10, 6, 1, 3, 'Joinville', 280),
    criarReservaDoHistorico(21, 10, 20, 2, 5, 'Blumenau', 150),
    criarReservaDoHistorico(22, 10, 27, 4, 1, 'Curitiba', 340),
    criarReservaDoHistorico(23, 11, 4, 1, 2, 'Itajaí', 230),
    criarReservaDoHistorico(24, 11, 17, 2, 4, 'Joinville', 190)
  ];

  // Só entra no histórico o que já terminou
  const reservas = [];
  for (const reserva of historico) {
    if (textoParaData(reserva.fim) < hoje) {
      reservas.push(reserva);
    }
  }

  // Reserva que já passou sem KM lançado (pendência do João)
  reservas.push({ id: 25, carroId: 2, usuarioId: 5, inicio: diasAPartirDeHoje(-3, '08:00'), fim: diasAPartirDeHoje(-2, '17:00'),
    destino: 'Joinville', observacao: 'Visita técnica', kmInicial: null, kmFinal: null });

  // Carro em uso hoje
  reservas.push({ id: 26, carroId: 3, usuarioId: 2, inicio: diasAPartirDeHoje(0, '07:30'), fim: diasAPartirDeHoje(1, '19:00'),
    destino: 'Florianópolis', observacao: 'Implantação no cliente', kmInicial: null, kmFinal: null });

  // Reservas futuras
  reservas.push({ id: 27, carroId: 4, usuarioId: 4, inicio: diasAPartirDeHoje(1, '09:00'), fim: diasAPartirDeHoje(1, '16:00'),
    destino: 'Blumenau', observacao: 'Treinamento', kmInicial: null, kmFinal: null });
  reservas.push({ id: 28, carroId: 1, usuarioId: 3, inicio: diasAPartirDeHoje(10, '08:00'), fim: diasAPartirDeHoje(14, '18:00'),
    destino: 'Curitiba', observacao: 'Venda para cliente', kmInicial: null, kmFinal: null });
  reservas.push({ id: 29, carroId: 1, usuarioId: 2, inicio: diasAPartirDeHoje(15, '10:00'), fim: diasAPartirDeHoje(15, '15:00'),
    destino: 'Curitiba', observacao: '', kmInicial: null, kmFinal: null });

  const logs = [
    { id: 1, data: dataHoraParaTexto(hoje), usuario: 'Sistema', acao: 'CRIAR', item: 'Banco', detalhe: 'Banco de demonstração criado' }
  ];

  return {
    usuarios: usuarios,
    carros: carros,
    reservas: reservas,
    notificacoes: [],
    logs: logs,
    proximoId: { usuarios: 6, carros: 5, reservas: 30, notificacoes: 1, logs: 2 }
  };
}

/* ---------- leitura e gravação ---------- */

function carregarBanco() {
  const textoSalvo = localStorage.getItem(CHAVE_BANCO);
  if (textoSalvo) {
    return JSON.parse(textoSalvo);
  }
  const bancoNovo = criarBancoDeDemonstracao();
  localStorage.setItem(CHAVE_BANCO, JSON.stringify(bancoNovo));
  return bancoNovo;
}

const banco = carregarBanco();

function salvarBanco() {
  localStorage.setItem(CHAVE_BANCO, JSON.stringify(banco));
}

function gerarNovoId(lista) {
  const id = banco.proximoId[lista];
  banco.proximoId[lista] = id + 1;
  return id;
}

function buscarPorId(lista, id) {
  for (const registro of banco[lista]) {
    if (registro.id === Number(id)) {
      return registro;
    }
  }
  return null;
}

function removerPorId(lista, id) {
  const registrosQueFicam = [];
  for (const registro of banco[lista]) {
    if (registro.id !== Number(id)) {
      registrosQueFicam.push(registro);
    }
  }
  banco[lista] = registrosQueFicam;
  salvarBanco();
}

function nomeDoCarro(carroId) {
  const carro = buscarPorId('carros', carroId);
  if (carro) {
    return carro.nome;
  }
  return '(removido)';
}

function nomeDoUsuario(usuarioId) {
  const usuario = buscarPorId('usuarios', usuarioId);
  if (usuario) {
    return usuario.nome;
  }
  return '(removido)';
}

/* ---------- sessão ---------- */

function buscarUsuarioLogado() {
  const id = localStorage.getItem(CHAVE_SESSAO);
  if (!id) {
    return null;
  }
  return buscarPorId('usuarios', id);
}

function iniciarSessao(usuario) {
  localStorage.setItem(CHAVE_SESSAO, usuario.id);
}

function encerrarSessao() {
  localStorage.removeItem(CHAVE_SESSAO);
}

/* ---------- logs ---------- */

function registrarLog(acao, item, detalhe) {
  const usuario = buscarUsuarioLogado();
  let nome = 'Sistema';
  if (usuario) {
    nome = usuario.nome;
  }
  banco.logs.push({
    id: gerarNovoId('logs'),
    data: dataHoraParaTexto(new Date()),
    usuario: nome,
    acao: acao,
    item: item,
    detalhe: detalhe
  });
  salvarBanco();
}
