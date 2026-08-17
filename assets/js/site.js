/* ============================================================
   Conectividade Terceirizações — script do site
   ============================================================ */
(function () {
  "use strict";

  var ENDPOINT = "https://www.goftig.net/mail/conectividade.php";

  /* ---------- Header dinâmico ---------- */
  function initHeader() {
    var header = document.getElementById("header");
    var logoLight = document.getElementById("logo-light");
    var logoDark = document.getElementById("logo-dark");
    var links = document.querySelectorAll(".nav-link, #menu-toggle");

    function onScroll() {
      var solido = window.scrollY > 40;
      header.classList.toggle("bg-white", solido);
      header.classList.toggle("shadow-md", solido);
      header.classList.toggle("py-0", solido);
      if (logoLight) logoLight.classList.toggle("hidden", solido);
      if (logoDark) logoDark.classList.toggle("hidden", !solido);
      document.querySelectorAll(".nav-link").forEach(function (l) {
        l.classList.toggle("text-white/90", !solido);
        l.classList.toggle("hover:text-white", !solido);
        l.classList.toggle("text-slate-700", solido);
        l.classList.toggle("hover:text-brand", solido);
      });
      var toggle = document.getElementById("menu-toggle");
      if (toggle) {
        toggle.classList.toggle("text-white", !solido);
        toggle.classList.toggle("text-slate-800", solido);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Menu mobile ---------- */
  function initMenuMobile() {
    var toggle = document.getElementById("menu-toggle");
    var menu = document.getElementById("mobile-menu");
    var iOpen = document.getElementById("icon-open");
    var iClose = document.getElementById("icon-close");
    if (!toggle || !menu) return;

    function fechar() {
      menu.classList.add("hidden");
      iOpen.classList.remove("hidden");
      iClose.classList.add("hidden");
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", function () {
      var aberto = !menu.classList.contains("hidden");
      menu.classList.toggle("hidden");
      iOpen.classList.toggle("hidden", !aberto);
      iClose.classList.toggle("hidden", aberto);
      toggle.setAttribute("aria-expanded", String(!aberto));
    });
    menu.querySelectorAll("a, button").forEach(function (el) {
      el.addEventListener("click", fechar);
    });
  }

  /* ---------- Revelação no scroll ---------- */
  var observer;
  function observarReveal() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-visible"); observer.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
    }
    document.querySelectorAll(".reveal:not(.is-visible)").forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Modal Trabalhe Conosco ---------- */
  function initModal() {
    var modal = document.getElementById("modal-cv");
    if (!modal) return;
    function abrir() { modal.classList.remove("hidden"); document.body.style.overflow = "hidden"; }
    function fechar() { modal.classList.add("hidden"); document.body.style.overflow = ""; }
    document.querySelectorAll("[data-modal-open]").forEach(function (b) { b.addEventListener("click", abrir); });
    document.querySelectorAll("[data-modal-close]").forEach(function (b) { b.addEventListener("click", fechar); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") fechar(); });
  }

  /* ---------- Envio de formulários ---------- */
  function definirStatus(form, tipo, msg) {
    var el = form.querySelector(".form-status");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden", "bg-green-100", "text-green-700", "bg-red-100", "text-red-700");
    if (tipo === "ok") { el.classList.add("bg-green-100", "text-green-700"); }
    else { el.classList.add("bg-red-100", "text-red-700"); }
  }

  function carregando(form, ativo) {
    var btn = form.querySelector('button[type="submit"]');
    if (!btn) return;
    btn.disabled = ativo;
    btn.querySelector(".btn-spinner").classList.toggle("hidden", !ativo);
    btn.querySelector(".btn-label").classList.toggle("opacity-0", false);
  }

  function initForm(id, sucessoMsg) {
    var form = document.getElementById(id);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var statusEl = form.querySelector(".form-status");
      if (statusEl) statusEl.classList.add("hidden");
      carregando(form, true);

      fetch(ENDPOINT, { method: "POST", body: new FormData(form) })
        .then(function (r) { return r.text(); })
        .then(function (txt) {
          txt = (txt || "").trim();
          if (txt === "OK" || txt === "encv:OK") {
            definirStatus(form, "ok", sucessoMsg);
            form.reset();
          } else {
            definirStatus(form, "erro", txt.replace("encv:", "") || "Não foi possível enviar. Tente novamente.");
          }
        })
        .catch(function () {
          definirStatus(form, "erro", "Erro de conexão. Verifique sua internet e tente novamente.");
        })
        .finally(function () { carregando(form, false); });
    });
  }

  /* ---------- Diversos ---------- */
  function initDiversos() {
    var ano = document.getElementById("ano");
    if (ano) ano.textContent = new Date().getFullYear();
    var anosExp = document.getElementById("anos-exp");
    if (anosExp) anosExp.textContent = "+" + (new Date().getFullYear() - 2006);
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initHeader();
    initMenuMobile();
    initModal();
    observarReveal();
    initDiversos();
    initForm("contato-form", "Sua mensagem foi enviada com sucesso. Obrigado!");
    initForm("cv-form", "Seu currículo foi enviado. Obrigado!");
  });
})();
