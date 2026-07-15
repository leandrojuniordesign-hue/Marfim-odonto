/* =========================================================
   MARFIM.OFICIO — script.js
   Vanilla JS. Sem dependências.
   ========================================================= */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     CONFIGURAÇÃO — edite aqui
     --------------------------------------------------------- */
  var CONFIG = {
    // TODO: substitua pelo número real, formato internacional sem símbolos.
    // Exemplo: 55 (Brasil) + DDD + número => "5511999998888"
    WHATSAPP_NUMBER: "5500000000000"
  };

  /* ---------------------------------------------------------
     Links de WhatsApp — gera o href a partir do CONFIG
     --------------------------------------------------------- */
  function setupWhatsappLinks() {
    var links = document.querySelectorAll(".js-whatsapp");
    links.forEach(function (link) {
      var msg = link.getAttribute("data-msg") || "Olá! Vi a página da MARFIM.OFICIO e quero saber mais.";
      var url = "https://wa.me/" + CONFIG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
      link.setAttribute("href", url);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");
    });
  }

  /* ---------------------------------------------------------
     Header — sombra/fundo sólido ao rolar
     --------------------------------------------------------- */
  function setupStickyHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 12) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------------------------------------------------
     Reveal on scroll — fade + slide sutil ao entrar na tela
     --------------------------------------------------------- */
  function setupScrollReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------------------------------------------------------
     FAQ — accordion acessível (um item aberto por vez)
     --------------------------------------------------------- */
  function setupAccordion() {
    var triggers = document.querySelectorAll(".accordion-trigger");
    if (!triggers.length) return;

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var item = trigger.closest(".accordion-item");
        var isOpen = item.classList.contains("is-open");

        // fecha os outros itens do mesmo grupo
        var group = item.closest(".accordion");
        if (group) {
          group.querySelectorAll(".accordion-item.is-open").forEach(function (openItem) {
            if (openItem !== item) {
              openItem.classList.remove("is-open");
              openItem.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
            }
          });
        }

        item.classList.toggle("is-open", !isOpen);
        trigger.setAttribute("aria-expanded", String(!isOpen));
      });
    });
  }

  /* ---------------------------------------------------------
     Rodapé — ano corrente
     --------------------------------------------------------- */
  function setupYear() {
    var el = document.getElementById("ano");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------------
     Init
     --------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    setupWhatsappLinks();
    setupStickyHeader();
    setupScrollReveal();
    setupAccordion();
    setupYear();
  });
})();
