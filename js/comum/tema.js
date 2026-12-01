// Carregado no <head> para aplicar o tema salvo antes da página aparecer
const CHAVE_TEMA = 'voltrix-tema';

function buscarTemaSalvo() {
  const tema = localStorage.getItem(CHAVE_TEMA);
  if (tema) {
    return tema;
  }
  return 'light';
}

function aplicarTema(tema) {
  document.documentElement.setAttribute('data-bs-theme', tema);
  localStorage.setItem(CHAVE_TEMA, tema);
}

document.documentElement.setAttribute('data-bs-theme', buscarTemaSalvo());
