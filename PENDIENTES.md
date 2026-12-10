# Abogados Nacionales: pendientes para publicar la V1

En el sitio, los textos pendientes aparecen entre [corchetes], subrayados con puntos dorados o en notas en cursiva.

## 1. Datos de contacto (bloqueantes)
| Dato | Valor actual en el sitio | Dónde cambiarlo |
|---|---|---|
| WhatsApp | `573000000000` / [+57 300 000 0000] | `_fuente/build.py` (WA, WA_TXT) y `js/main.js` (constante WHATSAPP) |
| PBX | `+576050000000` / [+57 (605) 000 0000] | `_fuente/build.py` (TEL, TEL_TXT) |
| Correo | [contacto@dominio.com] | `_fuente/build.py` (MAIL, MAIL_TXT) |
| Horario de consultas generales | [horario por confirmar] | `_fuente/src/contacto.html` |
| Dominio del sitio | — | Al publicar |

## 2. Cifras y afirmaciones para verificar
- +700 procesos penales atendidos
- +20 años en atención de siniestros
- 10 departamentos de cobertura
- 1:10, un abogado por cada 10 siniestros
- 100 % de la información registrada en las plataformas de la aseguradora
- Atención 24/7 y desplazamiento al lugar de los hechos
- Uso de Iberosam, FollowUp y Power BI: confirmar que pueden mencionarse públicamente

## 3. Contenido de la firma
- Cita de la Dra. Quiñonez (Inicio y La Firma): es un borrador redactado por nosotros y debe aprobarse o reemplazarse.
- Historia de la firma: año de fundación y reseña.
- Perfil de la Dra. Quiñonez: formación, especializaciones y trayectoria (la foto ya está incluida).
- Equipo: fotografías, cargos definitivos, y los psicólogos, investigadores y peritos.
- Logos de clientes, con autorización escrita de cada aseguradora (6 espacios).
- Honorarios: cómo responder "¿Cuánto cuesta la asesoría?" en las preguntas frecuentes.
- Política de tratamiento de datos completa (Ley 1581 de 2012).
- Enlace de agenda (Calendly, Google Calendar u otro) para "Agendar una reunión".

## 4. Marca (V3)
- **Paleta (ajustada).** Base del manual de marca con dos ajustes corporativos: Oliva Laurel oscurecido a `#857D35` (antes `#A09746`) y un tono nuevo, **Oliva Noche `#2E3024`**, que reemplaza al Negro Toga en fondos oscuros, botones y titulares. El Negro Toga `#050404` queda solo para el texto sobre botones oliva. Se mantienen Oliva Claro `#B0A863`, Crema Pergamino `#E8E4BF`, Madera Mazo `#79553B`, Madera Oscura `#4F3419` y Fondo `#FBFAF4`. El manual debe actualizarse con estos valores.
- **Logo.** Se usa el logo nuevo (serif verde y laurel dorado) sin modificarlo. Sus letras verdes no forman parte de la paleta del manual: conviene que la firma confirme cuál es el logo oficial y actualice el manual.
- **Diferencias con el manual.** La V3 vuelve a esquinas pequeñas (2 a 8 px) y filetes finos, cerca del manual. Los únicos degradados son velos oscuros sobre fotografías, para que el texto se lea.
- **Tipografía (V3).** Marcellus para titulares (capitales romanas, en la línea del logo) y Jost para textos y etiquetas, ambas de Google Fonts con licencia libre (OFL). Sustituyen a Oswald y Montserrat del manual, que debería actualizarse.
- **Logo en negativo provisional.** `assets/brand/logo-negativo.png` (pie de página) se obtuvo recoloreando las letras del original a marfil. Requiere aprobación de la firma.
- **Favicon provisional.** `assets/brand/favicon.png` es un recorte del laurel. Requiere aprobación.
- **Logo en vector.** Pedir el logo en SVG o PDF vectorial.

## 5. Fotografías (de stock, para reemplazar)
Imágenes de Unsplash, de uso libre según su licencia, cargadas desde su CDN. Lo ideal es reemplazarlas por una sesión de fotos propia: equipo, oficina en el Prado Office Center y audiencias.

| Uso | ID de Unsplash |
|---|---|
| Reunión de trabajo | `photo-1517048676732-d65bc937f952` |
| Firma de un acuerdo | `photo-1564846824194-346b7871b855` |
| Ciudad de noche | `photo-1642854436838-e439e2ec396e` |
| Biblioteca jurídica | `photo-1619771699034-fec6b1aabde3` |

**Fotografía real incluida:** el retrato de la Dra. Yecenia Yaneth Quiñonez David, recortado sin fondo (`assets/img/dra-yecenia-recorte-*.webp`), se usa en el inicio y en La firma; su rostro (`dra-yecenia-quinonez-avatar.webp`) en su tarjeta del equipo y junto a la cita. Faltan las fotos del resto del equipo.

## 6. Técnico
- **Funciones interactivas (V2).** Tarjeta de orientación del inicio, diálogo de emergencia 24/7, calculadora de abogados (modelo 1:10), recorrido del método, guía interactiva tras un accidente, selector de cobertura, filtro del equipo y formulario de 3 pasos. Todas abren WhatsApp con el mensaje armado; ninguna guarda datos.
- **Formulario.** Hoy arma un mensaje de WhatsApp con los datos. Si se quiere guardar cada consulta, conectarlo a un servicio (Formspree, Netlify Forms o un CRM).
- **Antes de publicar:**
  - descargar las fotos y servirlas desde el propio dominio, en WebP;
  - añadir analítica, si se desea, con banner de cookies;
  - crear el sitemap y las metaetiquetas Open Graph.
