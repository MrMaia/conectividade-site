/* ============================================================
   Conectividade Terceirizações — script do site
   ============================================================ */
(function () {
  "use strict";

  var ENDPOINT = "https://www.goftig.net/mail/conectividade.php";

  /* ---------- Serviços (dados) ---------- */
  var SERVICOS = [
    { img: "assets/images/sv/1.jpg",  titulo: "Conservação e Limpeza",
      texto: "Academias, escolas, shoppings, aeroportos, condomínios, indústrias e jardins são áreas de grande circulação que exigem cuidado redobrado com a limpeza e conservação." },
    { img: "assets/images/sv/2.jpg",  titulo: "Apoio Administrativo",
      texto: "Apoiamos a área administrativa na elaboração, execução e controle de projetos, suporte gerencial, gestão de contratos e atendimento de serviços de copa e recepção." },
    { img: "assets/images/sv/3.jpg",  titulo: "Recepção e Atendimento",
      texto: "Criamos um clima agradável de boas-vindas e um fluxo eficiente de pessoas, atuando em segmentos hospitalar, médico, empresarial, comercial, industrial e público." },
    { img: "assets/images/sv/4.jpg",  titulo: "Operação Portuária de Combustíveis",
      texto: "Através de terminais portuários, oferecemos serviços de suporte às operações portuárias e sistemas de comunicação para abastecimento de combustível a navios." },
    { img: "assets/images/sv/5.jpg",  titulo: "Cálculos em Folha de Pagamento",
      texto: "Realizamos o cálculo da folha de pagamento com precisão — afinal, o menor erro pode gerar transtornos na vida do colaborador e na situação financeira e legal da empresa." },
    { img: "assets/images/sv/6.jpg",  titulo: "Consultoria em processos de DP",
      texto: "Auditoria interna do departamento pessoal que examina procedimentos e avalia a eficiência do setor, identificando incorreções e pagamentos indevidos de verbas." },
    { img: "assets/images/sv/7.jpg",  titulo: "Diagnóstico em processos de DP",
      texto: "Exploramos e diagnosticamos problemas com precisão — como aumento do absenteísmo — por meio de pesquisa de clima e levantamento de dados por setor e colaborador." },
    { img: "assets/images/sv/11.jpg", titulo: "Segurança Desarmada",
      texto: "Vigilantes treinados e equipados com ferramentas de última geração, exercendo a vigilância das instalações conforme a necessidade do cliente e a legislação vigente." },
    { img: "assets/images/sv/8.jpg",  titulo: "DIRF / RAIS",
      texto: "Conferência e entrega da DIRF e da RAIS com os dados em comum corretamente declarados, evitando questionamentos ou autuações por parte da fiscalização." },
    { img: "assets/images/sv/9.jpg",  titulo: "Cálculo de Férias",
      texto: "A concessão de férias preserva a saúde do empregado e evita o cansaço. Cuidamos do cálculo correto para que tudo esteja em conformidade com a legislação." },
    { img: "assets/images/sv/10.jpg", titulo: "Admissão e Rescisão",
      texto: "Conduzimos os processos de admissão e rescisão de forma eficiente e adequada à legislação e aos objetivos da empresa — etapas decisivas para o sucesso do negócio." }
  ];

  function montarServicos() {
    var grid = document.getElementById("grid-servicos");
    if (!grid) return;
    grid.innerHTML = SERVICOS.map(function (s) {
      return '' +
        '<article class="reveal group overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">' +
          '<div class="relative h-48 overflow-hidden">' +
            '<img src="' + s.img + '" alt="' + s.titulo + '" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />' +
            '<div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>' +
          '</div>' +
          '<div class="flex flex-col flex-1 p-6">' +
            '<h3 class="text-lg font-semibold text-slate-900 group-hover:text-brand transition">' + s.titulo + '</h3>' +
            '<p class="mt-3 text-sm leading-relaxed flex-1">' + s.texto + '</p>' +
            '<a href="#contato" class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all">Solicitar orçamento' +
              '<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg></a>' +
          '</div>' +
        '</article>';
    }).join("");
    observarReveal();
  }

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
    montarServicos();
    initHeader();
    initMenuMobile();
    initModal();
    observarReveal();
    initDiversos();
    initForm("contato-form", "Sua mensagem foi enviada com sucesso. Obrigado!");
    initForm("cv-form", "Seu currículo foi enviado. Obrigado!");
  });
})();
