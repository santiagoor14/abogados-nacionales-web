/* Abogados Nacionales — interacciones V2. Sin dependencias. */
(function () {
  "use strict";

  // PENDIENTE: número real de WhatsApp (formato internacional, sin +). Debe coincidir con _fuente/build.py
  var WHATSAPP = "573000000000";
  function waLink(text) { return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text); }
  function openWA(text) { window.open(waLink(text), "_blank", "noopener"); }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Cabecera y botón flotante ---------- */
  var header = $(".site-header");
  var fab = $(".fab");
  var footer = $(".site-footer");
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 16);
    if (fab) {
      var nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight * 0.9 : false;
      fab.classList.toggle("is-visible", y > 560 && !nearFooter);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Parallax suave (lema gigante del hero) ---------- */
  var para = $$("[data-parallax]");
  if (para.length && !reduced) {
    var pTick = false;
    var runPara = function () {
      para.forEach(function (el) {
        var f = parseFloat(el.getAttribute("data-parallax")) || 0.1;
        el.style.transform = "translate3d(" + (-window.scrollY * f) + "px, " + (window.scrollY * f * 0.6) + "px, 0)";
      });
      pTick = false;
    };
    window.addEventListener("scroll", function () { if (!pTick) { pTick = true; requestAnimationFrame(runPara); } }, { passive: true });
    runPara();
  }

  /* ---------- Revelados y contadores ---------- */
  var items = $$(".reveal, [data-count]");
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    if (isNaN(target)) return;
    var out = $("[data-count-value]", el) || el;
    if (reduced) { out.textContent = target; return; }
    var start = null;
    function frame(ts) {
      if (!start) start = ts;
      var t = Math.min(1, (ts - start) / 1400);
      out.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        if (e.target.hasAttribute("data-count")) countUp(e.target);
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Menú móvil ---------- */
  var toggle = $(".menu-toggle");
  var menu = $("#mobile-menu");
  var lastFocus = null;
  function openMenu() {
    lastFocus = document.activeElement;
    menu.classList.add("is-open"); menu.removeAttribute("inert"); menu.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden";
    var first = $("a, button", menu); if (first) first.focus();
  }
  function closeMenu() {
    menu.classList.remove("is-open"); menu.setAttribute("inert", ""); menu.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false"); document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  if (toggle && menu) {
    toggle.addEventListener("click", openMenu);
    $$("[data-close-menu]", menu).forEach(function (b) { b.addEventListener("click", closeMenu); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { if (menu.classList.contains("is-open")) closeMenu(); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu(); });
  }

  /* ---------- Diálogo de emergencia 24/7 ---------- */
  var sos = $("#sos-dialog");
  if (sos && typeof sos.showModal === "function") {
    $$("[data-sos]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (menu && menu.classList.contains("is-open")) closeMenu();
        sos.showModal();
      });
    });
    $$("[data-close-dialog]", sos).forEach(function (b) { b.addEventListener("click", function () { sos.close(); }); });
    sos.addEventListener("click", function (e) { if (e.target === sos) sos.close(); });
  }

  /* ---------- Pestañas accesibles (también el stepper) ---------- */
  $$("[data-tabs]").forEach(function (root) {
    var tabs = $$('[role="tab"]', root);
    var prog = $(".stepper__progress", root);
    var prev = $("[data-step-prev]", root);
    var next = $("[data-step-next]", root);
    var current = 0;
    function select(i, focus) {
      current = i;
      tabs.forEach(function (t, j) {
        var on = j === i;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (prog) prog.style.setProperty("--p", ((i + 1) / tabs.length * 100) + "%");
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === tabs.length - 1;
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i, false); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowRight") n = (i + 1) % tabs.length;
        if (k === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
        if (k === "Home") n = 0;
        if (k === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(n, true); }
      });
    });
    $$("[data-step-prev]", root).forEach(function (b) { b.addEventListener("click", function () { if (current > 0) select(current - 1, false); }); });
    $$("[data-step-next]", root).forEach(function (b) { b.addEventListener("click", function () { if (current < tabs.length - 1) select(current + 1, false); }); });
    select(0, false);
  });

  /* ---------- Tarjeta de orientación del hero ---------- */
  var triage = $("#triage");
  if (triage) {
    triage.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = triage.elements;
      openWA([
        "Hola, Abogados Nacionales. Necesito orientación.",
        "Soy: " + f.perfil.value,
        "Caso: " + f.caso.value,
        "Departamento: " + f.depto.value,
        "Cuándo: " + f.cuando.value
      ].join("\n"));
    });
  }

  /* ---------- Calculadora de capacidad (modelo 1:10) ---------- */
  var calc = $("#calc");
  if (calc) {
    var range = $("input[type=range]", calc);
    var outN = $("[data-out=n]", calc);
    var outLaw = $("[data-out=abogados]", calc);
    var outVic = $("[data-out=victimas]", calc);
    var cta = $("[data-out=cta]", calc);
    var update = function () {
      var n = parseInt(range.value, 10);
      var min = parseInt(range.min, 10), max = parseInt(range.max, 10);
      range.style.setProperty("--fill", ((n - min) / (max - min) * 100) + "%");
      var law = Math.ceil(n / 10);
      outN.textContent = n;
      outLaw.textContent = law;
      outVic.textContent = Math.round(n / 2);
      range.setAttribute("aria-valuetext", n + " siniestros activos");
      cta.href = waLink("Hola, Abogados Nacionales. Represento a una aseguradora con cerca de " + n + " siniestros activos. Quisiera una propuesta de gestión (" + law + " abogados según el modelo 1:10).");
    };
    range.addEventListener("input", update);
    update();
  }

  /* ---------- Checklist tras un accidente ---------- */
  var checklist = $("#checklist");
  if (checklist) {
    var boxes = $$("input[type=checkbox]", checklist);
    var bar = $(".ring__bar");
    var label = $(".ring__label");
    var msg = $("[data-check-msg]");
    var KEY = "an-checklist";
    try { (JSON.parse(sessionStorage.getItem(KEY)) || []).forEach(function (i) { if (boxes[i]) boxes[i].checked = true; }); } catch (err) { /* sin almacenamiento */ }
    var render = function () {
      var done = boxes.filter(function (b) { return b.checked; }).length;
      var pct = done / boxes.length;
      if (bar) bar.style.strokeDashoffset = String(402 * (1 - pct));
      if (label) label.textContent = done + "/" + boxes.length;
      if (msg) msg.textContent = done === boxes.length
        ? "Completó los pasos. Ahora hable con un abogado para definir su defensa."
        : done === 0 ? "Marque cada paso a medida que lo cumpla." : "Va bien. Le faltan " + (boxes.length - done) + " pasos.";
      try { sessionStorage.setItem(KEY, JSON.stringify(boxes.map(function (b, i) { return b.checked ? i : -1; }).filter(function (i) { return i >= 0; }))); } catch (err) { /* sin almacenamiento */ }
    };
    boxes.forEach(function (b) { b.addEventListener("change", render); });
    var reset = $("[data-check-reset]");
    if (reset) reset.addEventListener("click", function () { boxes.forEach(function (b) { b.checked = false; }); render(); });
    render();
  }

  /* ---------- Selector de cobertura ---------- */
  var coverage = $("#coverage");
  if (coverage) {
    var chips = $$(".chip", coverage);
    var covRoot = coverage.closest(".coverage-tool") || document;
    var title = $("[data-cov=title]", covRoot);
    var text = $("[data-cov=text]", covRoot);
    var link = $("[data-cov=cta]", covRoot);
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        chips.forEach(function (x) { x.setAttribute("aria-pressed", x === c ? "true" : "false"); });
        var d = c.getAttribute("data-depto");
        var hq = d === "Atlántico";
        title.textContent = hq ? "Atlántico: nuestra sede" : "Sí, cubrimos " + d;
        text.textContent = hq
          ? "Atendemos desde el Prado Office Center, en Barranquilla."
          : "Un abogado de la firma se desplaza a " + d + " cuando el caso lo requiere.";
        link.href = waLink("Hola, Abogados Nacionales. Tengo un caso en " + d + ".");
      });
    });
  }

  /* ---------- Filtro del equipo ---------- */
  var teamFilter = $("#team-filter");
  if (teamFilter) {
    var fchips = $$(".chip", teamFilter);
    var members = $$(".member");
    fchips.forEach(function (c) {
      c.addEventListener("click", function () {
        var g = c.getAttribute("data-filter");
        fchips.forEach(function (x) { x.setAttribute("aria-pressed", x === c ? "true" : "false"); });
        members.forEach(function (m) { m.hidden = !(g === "todos" || m.getAttribute("data-group") === g); });
      });
    });
  }

  /* ---------- Formulario por pasos → WhatsApp ---------- */
  var form = $("#form-contacto");
  if (form) {
    var steps = $$(".form-step", form);
    var bars = $$(".form-steps span", form);
    var count = $(".form-step-count", form);
    var back = $("[data-form-back]", form);
    var fwd = $("[data-form-next]", form);
    var send = $("[data-form-send]", form);
    var status = $("#form-status");
    var step = 0;
    var msgs = {
      perfil: "Seleccione una opción para continuar.",
      nombre: "Escriba su nombre completo.",
      telefono: "Escriba un teléfono de contacto (mínimo 7 dígitos).",
      correo: "Revise el correo: debe tener el formato nombre@dominio.com.",
      mensaje: "Cuéntenos brevemente su caso (mínimo 10 caracteres).",
      consentimiento: "Para enviar, autorice el tratamiento de sus datos personales."
    };
    var check = function (name) {
      var field = $('[data-field="' + name + '"]', form);
      var el = form.elements[name];
      var ok;
      if (name === "perfil") ok = !!$('input[name="perfil"]:checked', form);
      else if (name === "consentimiento") ok = el.checked;
      else if (name === "telefono") ok = el.value.replace(/\D/g, "").length >= 7;
      else if (name === "correo") ok = el.value.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());
      else if (name === "mensaje") ok = el.value.trim().length >= 10;
      else ok = el.value.trim().length > 1;
      if (field) {
        field.classList.toggle("is-invalid", !ok);
        var err = $(".field__error", field);
        if (err) err.textContent = ok ? "" : msgs[name];
      }
      if (el && el.setAttribute && name !== "perfil") el.setAttribute("aria-invalid", ok ? "false" : "true");
      return ok;
    };
    var stepFields = [["perfil"], ["nombre", "telefono", "correo"], ["mensaje", "consentimiento"]];
    var show = function (i) {
      step = i;
      steps.forEach(function (s, j) { s.hidden = j !== i; });
      bars.forEach(function (b, j) { b.classList.toggle("is-on", j <= i); });
      if (count) count.textContent = "Paso " + (i + 1) + " de " + steps.length;
      back.hidden = i === 0;
      fwd.hidden = i === steps.length - 1;
      send.hidden = i !== steps.length - 1;
    };
    var validStep = function (i) {
      var bad = null;
      stepFields[i].forEach(function (n) { if (!check(n) && !bad) bad = n; });
      if (bad) {
        var t = bad === "perfil" ? $('input[name="perfil"]', form) : form.elements[bad];
        if (t) t.focus();
        return false;
      }
      return true;
    };
    fwd.addEventListener("click", function () {
      if (validStep(step)) { show(step + 1); var first = $("input, textarea, select", steps[step]); if (first) first.focus(); }
    });
    back.addEventListener("click", function () { show(step - 1); });
    $$('input[name="perfil"]', form).forEach(function (r) { r.addEventListener("change", function () { check("perfil"); }); });
    ["nombre", "telefono", "correo", "mensaje"].forEach(function (n) {
      var el = form.elements[n];
      if (el) el.addEventListener("blur", function () { if (el.value.trim() !== "") check(n); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (step !== steps.length - 1) { fwd.click(); return; }
      if (!validStep(step)) return;
      var v = function (n) { return form.elements[n].value.trim(); };
      openWA([
        "Hola, Abogados Nacionales. Quisiera hablar con un abogado.",
        "",
        "Perfil: " + $('input[name="perfil"]:checked', form).value,
        "Nombre: " + v("nombre"),
        "Teléfono: " + v("telefono"),
        v("correo") ? "Correo: " + v("correo") : null,
        "Motivo: " + v("motivo"),
        "",
        v("mensaje")
      ].filter(function (l) { return l !== null; }).join("\n"));
      if (status) { status.hidden = false; status.textContent = "Abrimos WhatsApp con su mensaje listo. Si no se abrió, escríbanos directamente al número de la firma."; }
    });
    show(0);
  }

  /* ---------- Año del pie ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
