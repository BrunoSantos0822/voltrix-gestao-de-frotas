// Tema claro/escuro. Carregado no <head> para aplicar o tema salvo antes da página aparecer.

function buscarTemaSalvo() {
  return localStorage.getItem('voltrix-tema') || 'light';
}

function aplicarTema(tema) {
  document.documentElement.setAttribute('data-bs-theme', tema);
  localStorage.setItem('voltrix-tema', tema);
}

document.documentElement.setAttribute('data-bs-theme', buscarTemaSalvo());
