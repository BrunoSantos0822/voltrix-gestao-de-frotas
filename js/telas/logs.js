// Tela de logs (somente perfil PORSCHE): todas as operações registradas, com DataTables

const usuarioLogado = verificarLogin();

const CORES_DAS_ACOES = {
  CRIAR: 'success',
  EDITAR: 'primary',
  EXCLUIR: 'danger',
  LOGIN: 'secondary',
  LOGOUT: 'secondary'
};

function montarListaDeLogs() {
  let linhas = '';
  for (const log of banco.logs) {
    // o id no fim garante a ordem certa de logs no mesmo minuto
    const ordem = `${log.data}-${String(log.id).padStart(6, '0')}`;
    linhas += `
      <tr>
        <td data-order="${ordem}">${formatarDataHora(log.data)}</td>
        <td>${escaparHtml(log.usuario)}</td>
        <td><span class="badge text-bg-${CORES_DAS_ACOES[log.acao]}">${log.acao}</span></td>
        <td>${escaparHtml(log.item)}</td>
        <td>${escaparHtml(log.detalhe)}</td>
      </tr>`;
  }
  montarDataTable('tabela-logs', linhas, 0, 'desc');
}

function iniciarTela() {
  preencherCabecalho(usuarioLogado);
  montarListaDeLogs();
}

if (usuarioLogado && verificarPermissao(podeVerLogs(usuarioLogado))) {
  iniciarTela();
}
