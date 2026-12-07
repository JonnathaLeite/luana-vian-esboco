/* Dra. Luana Vian — comportamento do site (sem dependências) */
(function () {
  'use strict';

  var cabecalho = document.querySelector('.cabecalho');

  // Cabeçalho ganha fundo depois que a página rola.
  if (cabecalho) {
    var atualizar = function () {
      cabecalho.classList.toggle('rolou', window.scrollY > 24);
    };
    atualizar();
    window.addEventListener('scroll', atualizar, { passive: true });
  }

  // Menu do celular: recolhe a navegação atrás do botão "Menu".
  var botao = cabecalho && cabecalho.querySelector('.menu-botao');
  var menu = cabecalho && cabecalho.querySelector('.menu');

  if (botao && menu) {
    cabecalho.classList.add('menu-recolhivel');

    var alternar = function (abrir) {
      botao.setAttribute('aria-expanded', String(abrir));
      cabecalho.classList.toggle('menu-aberto', abrir);
    };

    botao.addEventListener('click', function () {
      alternar(botao.getAttribute('aria-expanded') !== 'true');
    });

    // Fecha ao escolher um item, ao apertar Esc ou ao tocar fora do menu.
    menu.addEventListener('click', function (evento) {
      if (evento.target.closest('a')) alternar(false);
    });

    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape' && cabecalho.classList.contains('menu-aberto')) {
        alternar(false);
        botao.focus();
      }
    });

    document.addEventListener('click', function (evento) {
      if (!cabecalho.contains(evento.target)) alternar(false);
    });

    // Ao passar para a tela grande, o painel volta a ser a barra normal.
    window.matchMedia('(min-width: 960px)').addEventListener('change', function (m) {
      if (m.matches) alternar(false);
    });
  }

  // Destaca no menu a seção que está na tela.
  if (menu && 'IntersectionObserver' in window) {
    var links = menu.querySelectorAll('a[href^="#"]');
    var secoes = [];
    for (var k = 0; k < links.length; k++) {
      var secao = document.querySelector(links[k].getAttribute('href'));
      if (secao) secoes.push(secao);
    }

    var marcar = function (id) {
      for (var n = 0; n < links.length; n++) {
        if (links[n].getAttribute('href') === '#' + id) {
          links[n].setAttribute('aria-current', 'true');
        } else {
          links[n].removeAttribute('aria-current');
        }
      }
    };

    var visiveis = {};
    var observador = new IntersectionObserver(
      function (entradas) {
        for (var e = 0; e < entradas.length; e++) {
          visiveis[entradas[e].target.id] = entradas[e].isIntersecting;
        }
        var atual = '';
        for (var s = 0; s < secoes.length; s++) {
          if (visiveis[secoes[s].id]) atual = secoes[s].id;
        }
        marcar(atual);
      },
      // Conta como "na tela" a seção que cruza a faixa central da janela.
      { rootMargin: '-40% 0px -55% 0px' }
    );
    for (var q = 0; q < secoes.length; q++) observador.observe(secoes[q]);
  }

  // Ano atual no rodapé.
  var anos = document.querySelectorAll('[data-ano]');
  for (var i = 0; i < anos.length; i++) {
    anos[i].textContent = String(new Date().getFullYear());
  }
})();
