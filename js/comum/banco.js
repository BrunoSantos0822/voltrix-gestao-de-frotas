// Dados do sistema. Ficam guardados no localStorage, uma memória do próprio
// navegador: o que um usuário cadastra aparece só no navegador dele.
// No primeiro acesso os dados de exemplo abaixo são copiados para lá.

const CHAVE_DADOS = 'voltrix-dados';
const CHAVE_SESSAO = 'voltrix-sessao';

// Data a partir de hoje, ex.: diasAPartirDeHoje(3, '08:00') = daqui a 3 dias às 8h
function diasAPartirDeHoje(dias, hora) {
  return dataParaTexto(somarDias(new Date(), dias)) + 'T' + hora;
}

function criarDadosDeExemplo() {
  return {
    usuarios: [
      { id: 1, nome: 'Airan Arine', login: 'airan', senha: '123456', email: 'airan@consultoria.com.br', perfil: 'PORSCHE' },
      { id: 2, nome: 'Bruno', login: 'bruno', senha: '123456', email: 'bruno@consultoria.com.br', perfil: 'BMW' },
      { id: 3, nome: 'Alexandre', login: 'alexandre', senha: '123456', email: 'alexandre@consultoria.com.br', perfil: 'CIVIC' },
      { id: 4, nome: 'Maria', login: 'maria', senha: '123456', email: 'maria@consultoria.com.br', perfil: 'ONIX' },
      { id: 5, nome: 'João', login: 'joao', senha: '123456', email: 'joao@consultoria.com.br', perfil: 'UNO' }
    ],

    carros: [
      { id: 1, nome: 'Gol', marca: 'Volkswagen', modelo: 'Gol 1.0', ano: 2005, km: 182340, placa: 'ABC1D23', cor: 'Prata',
        seguro: '2027-12-16', revisao: '2026-11-10', observacao: 'Veículo bom, mas dá problema às vezes!' },
      { id: 2, nome: 'Onix', marca: 'Chevrolet', modelo: 'Onix LT', ano: 2021, km: 64210, placa: 'BRA2E19', cor: 'Branco',
        seguro: '2026-12-13', revisao: '2026-06-24', observacao: '' },
      { id: 3, nome: 'Corolla', marca: 'Toyota', modelo: 'Corolla XEi', ano: 2022, km: 41870, placa: 'QWE4R56', cor: 'Preto',
        seguro: '2027-06-29', revisao: '2025-12-16', observacao: 'Uso preferencial em viagens longas.' },
      { id: 4, nome: 'Civic', marca: 'Honda', modelo: 'Civic EXL', ano: 2020, km: 78950, placa: 'HND7C88', cor: 'Cinza',
        seguro: '2027-03-06', revisao: '2026-09-02', observacao: '' }
    ],

    // As datas são contadas a partir de hoje para a agenda sempre ter exemplos
    reservas: [
      { id: 1, carroId: 4, usuarioId: 3, inicio: diasAPartirDeHoje(-10, '08:00'), fim: diasAPartirDeHoje(-9, '18:00'),
        destino: 'Curitiba', observacao: '', kmInicial: 78600, kmFinal: 78950 },
      { id: 2, carroId: 2, usuarioId: 5, inicio: diasAPartirDeHoje(-3, '08:00'), fim: diasAPartirDeHoje(-2, '17:00'),
        destino: 'Joinville', observacao: 'Visita técnica', kmInicial: null, kmFinal: null },
      { id: 3, carroId: 3, usuarioId: 2, inicio: diasAPartirDeHoje(0, '07:30'), fim: diasAPartirDeHoje(1, '19:00'),
        destino: 'Florianópolis', observacao: 'Implantação no cliente', kmInicial: null, kmFinal: null },
      { id: 4, carroId: 4, usuarioId: 4, inicio: diasAPartirDeHoje(1, '09:00'), fim: diasAPartirDeHoje(1, '16:00'),
        destino: 'Blumenau', observacao: 'Treinamento', kmInicial: null, kmFinal: null },
      { id: 5, carroId: 1, usuarioId: 3, inicio: diasAPartirDeHoje(10, '08:00'), fim: diasAPartirDeHoje(14, '18:00'),
        destino: 'Curitiba', observacao: 'Venda para cliente', kmInicial: null, kmFinal: null },
      { id: 6, carroId: 1, usuarioId: 2, inicio: diasAPartirDeHoje(15, '10:00'), fim: diasAPartirDeHoje(15, '15:00'),
        destino: 'Curitiba', observacao: '', kmInicial: null, kmFinal: null }
    ]
  };
}

// Notificações de exemplo. São fixas: mostram como os alertas apareceriam
// no sistema (o envio por e-mail também é só simulado).
const NOTIFICACOES_DE_EXEMPLO = [
  { tipo: 'proxima', texto: 'Reserva próxima: Civic amanhã às 09:00 (destino Blumenau).', data: diasAPartirDeHoje(0, '08:00'), lida: false },
  { tipo: 'pendencia', texto: 'Pendência de lançamento de KM: Onix da viagem para Joinville.', data: diasAPartirDeHoje(-1, '18:00'), lida: false, link: 'lancar-km.html' },
  { tipo: 'efetuada', texto: 'Reserva efetuada: Gol para Curitiba.', data: diasAPartirDeHoje(-2, '10:15'), lida: true },
  { tipo: 'cancelada', texto: 'Reserva cancelada: Onix para Itajaí.', data: diasAPartirDeHoje(-4, '14:40'), lida: true },
  { tipo: 'concluida', texto: 'Reserva concluída: Civic – 350 km percorridos.', data: diasAPartirDeHoje(-9, '18:30'), lida: true },
  { tipo: 'seguro', texto: 'Seguro do Onix (BRA2E19) vence em 13/12/2026.', data: diasAPartirDeHoje(0, '07:00'), lida: false, somenteAdministrador: true },
  { tipo: 'revisao', texto: 'Revisão do Corolla (QWE4R56) prevista para 16/12/2026.', data: diasAPartirDeHoje(0, '07:00'), lida: false, somenteAdministrador: true }
];

// Os alertas de seguro e revisão aparecem só para o administrador
function notificacoesDoUsuario(usuario) {
  const lista = [];
  for (const notificacao of NOTIFICACOES_DE_EXEMPLO) {
    if (!notificacao.somenteAdministrador || ehAdministrador(usuario)) {
      lista.push(notificacao);
    }
  }
  return lista;
}

/* ---------- carregar e salvar ---------- */

function carregarDados() {
  const textoSalvo = localStorage.getItem(CHAVE_DADOS);
  if (textoSalvo) {
    return JSON.parse(textoSalvo);
  }
  return criarDadosDeExemplo();
}

const banco = carregarDados();

function salvarBanco() {
  localStorage.setItem(CHAVE_DADOS, JSON.stringify(banco));
}

/* ---------- buscar, criar id e remover ---------- */

function buscarPorId(lista, id) {
  for (const registro of banco[lista]) {
    if (registro.id === Number(id)) {
      return registro;
    }
  }
  return null;
}

// O novo id é o maior id da lista + 1
function gerarNovoId(lista) {
  let maiorId = 0;
  for (const registro of banco[lista]) {
    if (registro.id > maiorId) {
      maiorId = registro.id;
    }
  }
  return maiorId + 1;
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

/* ---------- sessão (quem está logado) ---------- */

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
