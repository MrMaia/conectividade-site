jQuery(function ($) {
  "use strict";

  var preloaderRemovido = false;

  function removerPreloader() {
    if (preloaderRemovido) return;
    preloaderRemovido = true;
    if ($.holdReady) { $.holdReady(false); }
    var $p = $("#preloader");
    $p.removeClass("loading");
    setTimeout(function () { $p.remove(); }, 800);
  }

  // Caminho normal: remove quando as imagens (inclusive fundos) carregarem.
  try {
    if ($.fn.imagesLoaded) {
      $("body").imagesLoaded({ background: ".background-holder" }, removerPreloader);
    } else {
      removerPreloader();
    }
  } catch (e) {
    removerPreloader();
  }

  // Redes de segurança: garantem que o loader NUNCA fique infinito,
  // mesmo se alguma imagem/script falhar no servidor.
  $(window).on("load", removerPreloader);
  setTimeout(removerPreloader, 6000);

  // Animações de entrada (inertia) no load da janela.
  $(window).on("load", function () {
    $("*[data-inertia]").each(function () {
      try { $(this).inertia(); } catch (e) {}
    });
  });
});
