/*
 * Dark mode persistente: carregado no <head> de todas as páginas para aplicar
 * o tema salvo antes da página aparecer (evita "piscar" o tema claro).
 */
const CHAVE_TEMA = 'voltrix-tema';

function temaSalvo() {
  try { return localStorage.getItem(CHAVE_TEMA) || 'light'; } catch (e) { return 'light'; }
}

function aplicarTema(tema) {
  document.documentElement.setAttribute('data-bs-theme', tema);
  try { localStorage.setItem(CHAVE_TEMA, tema); } catch (e) { /* ignora */ }
}

document.documentElement.setAttribute('data-bs-theme', temaSalvo());
