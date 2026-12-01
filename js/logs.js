// Logs de todas as operações (CRUD, login e logout) com DataTables

const usuario = montarLayout('configuracoes');
exigirPermissao(pode.verLogs(usuario));

const CORES_ACAO = { CRIAR: 'success', EDITAR: 'primary', EXCLUIR: 'danger', LOGIN: 'secondary', LOGOUT: 'secondary' };

document.querySelector('#tabela-logs tbody').innerHTML = db.logs.map(l =>
  '<tr>' +
  '<td data-order="' + l.data + '-' + String(l.id).padStart(6, '0') + '">' + formatarDataHora(l.data) + '</td>' +
  '<td>' + escaparHtml(l.usuario) + '</td>' +
  '<td><span class="badge text-bg-' + (CORES_ACAO[l.acao] || 'secondary') + '">' + l.acao + '</span></td>' +
  '<td>' + escaparHtml(l.entidade) + '</td>' +
  '<td>' + escaparHtml(l.detalhe) + '</td>' +
  '</tr>'
).join('');

new DataTable('#tabela-logs', {
  language: DATATABLES_PT_BR,
  order: [[0, 'desc']]
});
