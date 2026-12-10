/* Abogados Nacionales — interacciones (V1). Sin dependencias. */
(function () {
  "use strict";

  // PENDIENTE: reemplazar por el número real de WhatsApp (formato internacional sin +).
  var WHATSAPP = "573000000000";

  var doc = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Cabecera: estado al hacer scroll ---------- */
  var header = document.querySelector(".site-header");
  var fab = document.querySelector(".fab");
  var hero = document.querySelector(".hero");

  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (fab) {
      var limit = hero ? hero.offsetHeight * 0.6 : 400;
      var footer = document.querySelector(".site-footer");
      var nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight * 0.85 : false;
      fab.classList.toggle("is-visible", y > limit && !nearFooter);
    }
    updateThread();
  }

  /* ---------- Hilo de oro ---------- */
  var thread = document.querySelector(".thread");
  var main = document.querySelector("main");
  var ticking = false;

  function updateThread() {
    if (!thread || !main || reduced) return;
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var rect = main.getBoundingClientRect();
      var progress = (window.innerHeight * 0.55 - rect.top) / rect.height;
      progress = Math.max(0, Math.min(1, progress));
      thread.style.setProperty("--progress", progress.toFixed(4));
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateThread, { passive: true });
  onScroll();

  /* ---------- Revelados al entrar en pantalla ---------- */
  var revealables = document.querySelectorAll(".reveal, .media-reveal, .timeline, [data-count]");
  if ("IntersectionObserver" in window && !reduced) {
    // Los elementos con clip-path se observan a través de su contenedor:
    // un elemento recortado al 100% no cuenta como visible para el observer.
    var proxies = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = proxies.get(entry.target) || entry.target;
        el.classList.add("is-in");
        if (el.hasAttribute("data-count")) countUp(el);
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    revealables.forEach(function (el) {
      var watch = el;
      if (el.classList.contains("media-reveal") && el.parentElement) {
        watch = el.parentElement;
        proxies.set(watch, el);
      }
      io.observe(watch);
    });
  } else {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  }

  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    var start = null;
    var duration = 1600;
    var out = el.querySelector("[data-count-value]") || el;
    function frame(ts) {
      if (!start) start = ts;
      var t = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      out.textContent = Math.round(target * eased);
      if (t < 1) requestAnimationFrame(frame);
    }
    out.textContent = "0";
    requestAnimationFrame(frame);
  }

  /* ---------- Menú móvil ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  var lastFocus = null;

  function openMenu() {
    lastFocus = document.activeElement;
    menu.classList.add("is-open");
    menu.removeAttribute("inert");
    menu.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    var first = menu.querySelector("a, button");
    if (first) first.focus();
  }
  function closeMenu() {
    menu.classList.remove("is-open");
    menu.setAttribute("inert", "");
    menu.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  if (toggle && menu) {
    toggle.addEventListener("click", openMenu);
    menu.querySelectorAll("[data-close-menu]").forEach(function (b) { b.addEventListener("click", closeMenu); });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { if (menu.classList.contains("is-open")) closeMenu(); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
    });
  }

  /* ---------- Pestañas accesibles ---------- */
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  });

  /* ---------- Formulario → WhatsApp ---------- */
  var form = document.getElementById("form-contacto");
  if (form) {
    var messages = {
      nombre: "Escriba su nombre completo.",
      telefono: "Escriba un teléfono de contacto (mínimo 7 dígitos).",
      correo: "Revise el correo: debe tener el formato nombre@dominio.com.",
      perfil: "Seleccione el perfil que mejor lo describe.",
      mensaje: "Cuéntenos brevemente su caso (mínimo 10 caracteres).",
      consentimiento: "Para continuar, autorice el tratamiento de sus datos personales."
    };

    function validateField(name) {
      var field = form.querySelector('[data-field="' + name + '"]');
      if (!field) return true;
      var input = form.elements[name];
      var ok = true;
      if (name === "perfil") ok = !!form.querySelector('input[name="perfil"]:checked');
      else if (name === "consentimiento") ok = input.checked;
      else if (name === "telefono") ok = input.value.replace(/\D/g, "").length >= 7;
      else if (name === "correo") ok = input.value.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      else if (name === "mensaje") ok = input.value.trim().length >= 10;
      else ok = input.value.trim().length > 1;
      field.classList.toggle("is-invalid", !ok);
      var err = field.querySelector(".field__error");
      if (err) err.textContent = ok ? "" : messages[name];
      var target = name === "perfil" ? null : input;
      if (target) target.setAttribute("aria-invalid", ok ? "false" : "true");
      return ok;
    }

    ["nombre", "telefono", "correo", "mensaje"].forEach(function (n) {
      var el = form.elements[n];
      if (el) el.addEventListener("blur", function () { if (el.value.trim() !== "" || el.dataset.touched) validateField(n); el.dataset.touched = "1"; });
    });
    form.querySelectorAll('input[name="perfil"]').forEach(function (r) { r.addEventListener("change", function () { validateField("perfil"); }); });
    if (form.elements.consentimiento) form.elements.consentimiento.addEventListener("change", function () { validateField("consentimiento"); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var names = ["nombre", "telefono", "correo", "perfil", "mensaje", "consentimiento"];
      var firstBad = null;
      names.forEach(function (n) { if (!validateField(n) && !firstBad) firstBad = n; });
      if (firstBad) {
        var target = firstBad === "perfil" ? form.querySelector('input[name="perfil"]') : form.elements[firstBad];
        if (target) target.focus();
        return;
      }
      var perfil = form.querySelector('input[name="perfil"]:checked').value;
      var motivo = form.elements.motivo ? form.elements.motivo.value : "";
      var text = [
        "Hola, Abogados Nacionales. Quisiera hablar con un abogado.",
        "",
        "Nombre: " + form.elements.nombre.value.trim(),
        "Teléfono: " + form.elements.telefono.value.trim(),
        form.elements.correo.value.trim() ? "Correo: " + form.elements.correo.value.trim() : null,
        "Perfil: " + perfil,
        motivo ? "Motivo: " + motivo : null,
        "",
        form.elements.mensaje.value.trim()
      ].filter(function (l) { return l !== null; }).join("\n");
      var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
      var status = document.getElementById("form-status");
      if (status) {
        status.hidden = false;
        status.textContent = "Abrimos WhatsApp con su mensaje listo. Si no se abrió, escríbanos directamente al número de la firma.";
      }
      window.open(url, "_blank", "noopener");
    });
  }

  /* ---------- Año del pie ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  doc.classList.add("is-ready");
})();
