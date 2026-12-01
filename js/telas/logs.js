// Tela de logs (somente perfil PORSCHE). Os registros são de exemplo,
// para mostrar como ficaria o histórico de operações do sistema.

const usuarioLogado = verificarLogin();

const LOGS_DE_EXEMPLO = [
  { data: '2026-11-28T08:02', usuario: 'Airan Arine', acao: 'LOGIN', item: 'Sessão', detalhe: 'Entrou no sistema' },
  { data: '2026-11-28T08:10', usuario: 'Airan Arine', acao: 'CRIAR', item: 'Carro', detalhe: 'Civic (HND7C88)' },
  { data: '2026-11-28T08:15', usuario: 'Airan Arine', acao: 'CRIAR', item: 'Usuário', detalhe: 'João (UNO)' },
  { data: '2026-11-28T09:30', usuario: 'Alexandre', acao: 'CRIAR', item: 'Reserva', detalhe: 'Gol para Curitiba' },
  { data: '2026-11-29T14:05', usuario: 'Maria', acao: 'EXCLUIR', item: 'Reserva', detalhe: 'Onix para Itajaí' },
  { data: '2026-11-30T18:20', usuario: 'Alexandre', acao: 'CRIAR', item: 'KM', detalhe: 'Civic: 78.600 km → 78.950 km' },
  { data: '2026-11-30T18:45', usuario: 'Bruno', acao: 'EDITAR', item: 'KM', detalhe: 'Civic: 78.600 km → 78.950 km' },
  { data: '2026-12-01T07:55', usuario: 'Bruno', acao: 'EDITAR', item: 'Carro', detalhe: 'Corolla (QWE4R56)' },
  { data: '2026-12-01T08:00', usuario: 'Airan Arine', acao: 'LOGOUT', item: 'Sessão', detalhe: 'Saiu do sistema' }
];

const CORES_DAS_ACOES = {
  CRIAR: 'success',
  EDITAR: 'primary',
  EXCLUIR: 'danger',
  LOGIN: 'secondary',
  LOGOUT: 'secondary'
};

function montarListaDeLogs() {
  let linhas = '';
  for (const log of LOGS_DE_EXEMPLO) {
    linhas += `
      <tr>
        <td data-order="${log.data}">${formatarDataHora(log.data)}</td>
        <td>${log.usuario}</td>
        <td><span class="badge text-bg-${CORES_DAS_ACOES[log.acao]}">${log.acao}</span></td>
        <td>${log.item}</td>
        <td>${log.detalhe}</td>
      </tr>`;
  }
  montarDataTable('tabela-logs', linhas, 0, 'desc');
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  montarListaDeLogs();
}

if (usuarioLogado && verificarPermissao(ehAdministrador(usuarioLogado))) {
  iniciarTela();
}
