// Funções para trabalhar com datas no formato dos campos do formulário:
// "2026-12-01" (date) e "2026-12-01T08:00" (datetime-local)

function doisDigitos(numero) {
  return String(numero).padStart(2, '0');
}

function dataParaTexto(data) {
  return `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(data.getDate())}`;
}

function dataHoraParaTexto(data) {
  return `${dataParaTexto(data)}T${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}`;
}

function textoParaData(texto) {
  if (!texto) {
    return null;
  }
  const dataEHora = texto.split('T');
  const dia = dataEHora[0].split('-');
  const hora = (dataEHora[1] || '00:00').split(':');
  return new Date(Number(dia[0]), Number(dia[1]) - 1, Number(dia[2]), Number(hora[0]), Number(hora[1]));
}

function formatarData(texto) {
  const data = textoParaData(texto);
  if (!data) {
    return '';
  }
  return `${doisDigitos(data.getDate())}/${doisDigitos(data.getMonth() + 1)}/${data.getFullYear()}`;
}

function formatarDataHora(texto) {
  const data = textoParaData(texto);
  if (!data) {
    return '';
  }
  return `${formatarData(texto)} ${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}`;
}

function formatarKm(quilometros) {
  return Number(quilometros).toLocaleString('pt-BR') + ' km';
}

function somarDias(data, dias) {
  const novaData = new Date(data);
  novaData.setDate(novaData.getDate() + dias);
  return novaData;
}
