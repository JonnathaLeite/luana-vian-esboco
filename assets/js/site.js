/* Dra. Luana Vian — comportamento do site (sem dependências) */
(function () {
  'use strict';

  // Cabeçalho ganha fundo depois que a página rola.
  var cabecalho = document.querySelector('.cabecalho');
  if (cabecalho) {
    var atualizar = function () {
      cabecalho.classList.toggle('rolou', window.scrollY > 24);
    };
    atualizar();
    window.addEventListener('scroll', atualizar, { passive: true });
  }

  // Ano atual no rodapé.
  var anos = document.querySelectorAll('[data-ano]');
  for (var i = 0; i < anos.length; i++) {
    anos[i].textContent = String(new Date().getFullYear());
  }
})();
