"""Genera las páginas estáticas V2: inserta cabecera, menú, diálogo 24/7, pie e iconos.
Uso (desde la carpeta abogados-nacionales):  python3 _fuente/build.py .
"""
import re, sys, pathlib

SRC = pathlib.Path(__file__).parent / "src"
OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")

# PENDIENTE: datos reales de contacto (el número de WhatsApp también está en js/main.js)
WA = "https://wa.me/573000000000"
TEL = "tel:+576050000000"
TEL_TXT = "[+57 (605) 000 0000]"
WA_TXT = "[+57 300 000 0000]"
MAIL = "mailto:contacto@dominio.com"
MAIL_TXT = "[contacto@dominio.com]"

ICONS = {
  "arrow": '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  "arrow-left": '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
  "whatsapp": '<path d="M3.5 20.5 5 16.3A8.5 8.5 0 1 1 8 19.2Z"/><path d="M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.6 1 1.4 1.8 2.5 2.4.2.1.4.1.5 0l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .9-.6 1.8-1.6 2-.9.2-2.2 0-4-1.1-1.9-1.2-3-2.9-3.3-3.6-.5-1-.5-2.3.3-3.2Z"/>',
  "phone": '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  "pin": '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  "shield": '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6Z"/><path d="m9 12 2 2 4-4"/>',
  "building": '<path d="M4 21V5l8-3 8 3v16"/><path d="M2 21h20"/><path d="M9 21v-4h6v4"/><path d="M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01"/>',
  "car": '<path d="M5 17h14v-5l-2-5H7l-2 5Z"/><path d="M3 12h18"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/>',
  "truck": '<path d="M2 6h12v10H2z"/><path d="M14 10h4l4 3v3h-8"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
  "user": '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  "check": '<path d="m5 12 5 5L20 7"/>',
  "scale": '<path d="M12 3v18"/><path d="M7 21h10"/><path d="M4 7h16"/><path d="m4 7-2.5 6a3 3 0 0 0 5 0Z"/><path d="m20 7-2.5 6a3 3 0 0 0 5 0Z"/>',
  "file": '<path d="M14 3H6v18h12V7Z"/><path d="M14 3v4h4"/><path d="M9 13h6M9 17h6M9 9h2"/>',
  "chart": '<path d="M3 3v18h18"/><path d="M7 15v2M11 11v6M15 7v10M19 12v5"/>',
  "users": '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
  "heart": '<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10Z"/>',
  "handshake": '<path d="m11 17 2 2a1.4 1.4 0 0 0 2-2"/><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3-3"/><path d="m21 3-4 2-5-1-4.5 4.5a1.4 1.4 0 0 0 2 2L12 8.5"/><path d="M3 4l4 2"/><path d="m3 13 5 5a1.4 1.4 0 0 0 2-2"/><path d="m18.5 12.5 2.5-2.5V3"/><path d="M3 4v9"/>',
  "calendar": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  "plus": '<path d="M12 5v14M5 12h14"/>',
  "x": '<path d="M6 6l12 12M18 6 6 18"/>',
  "lock": '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  "search": '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  "camera": '<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>',
  "siren": '<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M5 21h14v-3H5z"/><path d="M12 3v2M4.2 6.2l1.4 1.4M19.8 6.2l-1.4 1.4"/>',
  "pen": '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
  "refresh": '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/>',
  "layers": '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
}

def icon(name, cls=""):
    return f'<svg class="icon{(" " + cls) if cls else ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{ICONS[name]}</svg>'

def img(pid, alt, sizes="100vw", eager=False):
    base = f"https://images.unsplash.com/photo-{pid}?auto=format&fit=crop&q=80"
    srcset = ", ".join(f"{base}&w={w} {w}w" for w in (480, 800, 1200, 1800))
    load = 'fetchpriority="high"' if eager else 'loading="lazy" decoding="async"'
    return f'<img src="{base}&w=1200" srcset="{srcset}" sizes="{sizes}" alt="{alt}" {load}>'

PAGES = [
  ("index.html", "Inicio"),
  ("aseguradoras.html", "Aseguradoras"),
  ("asistencia.html", "Asistencia 24/7"),
  ("firma.html", "La firma"),
  ("contacto.html", "Contacto"),
]

def head(title, desc):
    return f"""<!doctype html>
<html lang="es-CO">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#050404">
<link rel="icon" type="image/png" href="assets/brand/favicon.png">
<link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png">
<link rel="preconnect" href="https://api.fontshare.com">
<link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600&amp;f[]=satoshi@400,500,700&amp;display=swap">
<link rel="stylesheet" href="css/tokens.css?v=2">
<link rel="stylesheet" href="css/main.css?v=2">
<script>document.documentElement.classList.add('js')</script>
</head>"""

def header(active):
    nav = "\n".join(
        f'      <a class="nav__link" href="{f}"{" aria-current=\"page\"" if f == active else ""}>{n}</a>' for f, n in PAGES)
    mnav = "\n".join(
        f'    <a href="{f}"{" aria-current=\"page\"" if f == active else ""}>{n} {icon("arrow")}</a>' for f, n in PAGES)
    return f"""<body>
<a class="skip-link" href="#contenido">Saltar al contenido</a>
<header class="site-header">
  <div class="container site-header__inner">
    <a class="brand" href="index.html" aria-label="Abogados Nacionales — inicio"><img src="assets/brand/logo.png" alt="Abogados Nacionales — éticos y efectivos" width="720" height="210"></a>
    <nav class="nav" aria-label="Principal">
{nav}
    </nav>
    <div class="header-actions">
      <button class="sos" type="button" data-sos aria-haspopup="dialog"><span class="sos__dot" aria-hidden="true"></span><span class="sos__text">Emergencia 24/7</span><span class="visually-hidden">Abrir ayuda de emergencia</span></button>
      <a class="btn btn--sm header-cta" href="{WA}" target="_blank" rel="noopener">{icon("whatsapp")}Escríbanos</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Abrir menú"><span aria-hidden="true"></span></button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" aria-hidden="true" inert role="dialog" aria-label="Menú">
  <div class="mobile-menu__top">
    <img src="assets/brand/logo.png" alt="Abogados Nacionales" width="720" height="210">
    <button class="mobile-menu__close" type="button" data-close-menu aria-label="Cerrar menú">{icon("x")}</button>
  </div>
  <nav class="mobile-menu__nav" aria-label="Menú móvil">
{mnav}
  </nav>
  <div class="btn-row">
    <a class="btn btn--olive" href="{WA}" target="_blank" rel="noopener">{icon("whatsapp")}Escríbanos por WhatsApp</a>
    <button class="btn btn--ghost" type="button" data-sos>{icon("siren")}Tuve un accidente ahora</button>
  </div>
</div>
<main id="contenido">"""

def footer():
    deptos = ["Atlántico", "Magdalena", "Bolívar", "Córdoba", "Sucre", "Cesar", "La Guajira", "San Andrés", "Norte de Santander", "Santander"]
    return f"""</main>
<footer class="site-footer">
  <div class="container footer-cta">
    <h2 class="hero-title reveal">Hable hoy con <em>un abogado.</em></h2>
    <div class="footer-cta__side reveal" style="--d:1">
      <p>Un abogado especializado le responde con reserva absoluta, todos los días.</p>
      <div class="btn-row">
        <a class="btn-pill" href="{WA}" target="_blank" rel="noopener">Escríbanos por WhatsApp<span class="btn-pill__circle">{icon("arrow")}</span></a>
        <a class="btn btn--ghost-dark" href="{TEL}">{icon("phone")}Llamar</a>
      </div>
    </div>
  </div>
  <div class="container footer-main">
    <div class="footer-brand">
      <img src="assets/brand/logo-negativo.png" alt="Abogados Nacionales — éticos y efectivos" width="720" height="210" loading="lazy">
      <p>Defensa penal y conciliación en siniestros de tránsito para aseguradoras, asegurados y empresas de transporte.</p>
    </div>
    <div>
      <h2>Navegación</h2>
      <ul>
        <li><a href="aseguradoras.html">Soluciones para aseguradoras</a></li>
        <li><a href="asistencia.html">Asistencia 24/7</a></li>
        <li><a href="firma.html">La firma y el equipo</a></li>
        <li><a href="contacto.html">Contacto</a></li>
      </ul>
    </div>
    <div>
      <h2>Contacto</h2>
      <ul>
        <li><a href="{TEL}">{TEL_TXT}</a></li>
        <li><a href="{WA}" target="_blank" rel="noopener">WhatsApp {WA_TXT}</a></li>
        <li><a href="{MAIL}">{MAIL_TXT}</a></li>
        <li>Cra 54 # 68-196, Of. 606<br>Prado Office Center, Barranquilla</li>
      </ul>
    </div>
    <div>
      <h2>Cobertura</h2>
      <p class="small">{" · ".join(deptos)}</p>
    </div>
  </div>
  <div class="container footer-bottom">
    <span>© <span data-year>2026</span> Abogados Nacionales S.A.S. · <a href="contacto.html#datos">Política de tratamiento de datos</a></span>
    <span>éticos &amp; efectivos</span>
  </div>
</footer>

<dialog class="sos-dialog" id="sos-dialog" aria-labelledby="sos-title">
  <div class="sos-dialog__head">
    <div>
      <h2 class="h3" id="sos-title">¿Tuvo un accidente ahora?</h2>
      <p class="small" style="margin:0">Mantenga la calma. Siga estos pasos y escríbanos.</p>
    </div>
    <button class="close-btn" type="button" data-close-dialog aria-label="Cerrar">{icon("x")}</button>
  </div>
  <div class="sos-dialog__body">
    <ol>
      <li><span>Si hay heridos, llame a la línea de emergencias <strong>123</strong>.</span></li>
      <li><span>No mueva los vehículos, salvo que la autoridad lo indique.</span></li>
      <li><span>No firme ni acepte responsabilidades antes de hablar con un abogado.</span></li>
      <li><span>Tome fotos del lugar, los vehículos y las señales.</span></li>
    </ol>
    <div class="btn-row">
      <a class="btn btn--olive" href="{WA}?text=Hola%2C%20acabo%20de%20tener%20un%20accidente%20y%20necesito%20un%20abogado." target="_blank" rel="noopener">{icon("whatsapp")}WhatsApp ahora</a>
      <a class="btn" href="{TEL}">{icon("phone")}Llamar 24/7</a>
    </div>
    <p class="nota" style="margin-top:14px">Orientación general. Cada caso requiere asesoría específica. <a href="asistencia.html">Ver la guía completa</a>.</p>
  </div>
</dialog>

<a class="fab" href="{WA}" target="_blank" rel="noopener" aria-label="Escríbanos por WhatsApp"><span class="fab__icon">{icon("whatsapp")}</span><span>WhatsApp<small>Respuesta inmediata</small></span></a>
<div class="dock" aria-label="Acciones rápidas">
  <a class="btn btn--olive" href="{WA}" target="_blank" rel="noopener">{icon("whatsapp")}WhatsApp</a>
  <button class="btn btn--cream" type="button" data-sos>{icon("siren")}Emergencia</button>
</div>
<script src="js/main.js?v=2" defer></script>
</body>
</html>
"""

def render(body):
    body = re.sub(r"\{\{icon:([\w-]+)(?:\|([\w\- ]+))?\}\}", lambda m: icon(m.group(1), m.group(2) or ""), body)
    def _img(m):
        p = m.group(2).split("|")
        return img(p[0], p[1], p[2] if len(p) > 2 else "100vw", m.group(1) == "imgeager")
    body = re.sub(r"\{\{(img|imgeager):([^}]+)\}\}", _img, body)
    for k, v in {"WA": WA, "TEL": TEL, "TEL_TXT": TEL_TXT, "WA_TXT": WA_TXT, "MAIL": MAIL, "MAIL_TXT": MAIL_TXT}.items():
        body = body.replace("{{" + k + "}}", v)
    return body

for fname, _ in PAGES:
    raw = (SRC / fname).read_text(encoding="utf-8")
    meta, body = raw.split("\n---\n", 1)
    m = dict(line.split(": ", 1) for line in meta.strip().splitlines())
    html = head(m["title"], m["description"]) + "\n" + header(fname) + "\n" + render(body) + footer()
    assert "{{" not in html, f"marcador sin resolver en {fname}: " + html[html.index("{{"):html.index("{{") + 40]
    (OUT / fname).write_text(html, encoding="utf-8")
    print("ok", fname, len(html))
