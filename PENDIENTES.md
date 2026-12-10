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
- Perfil de la Dra. Quiñonez: formación, especializaciones y trayectoria.
- Equipo: fotografías, cargos definitivos, y los psicólogos, investigadores y peritos.
- Logos de clientes, con autorización escrita de cada aseguradora (6 espacios).
- Honorarios: cómo responder "¿Cuánto cuesta la asesoría?" en las preguntas frecuentes.
- Política de tratamiento de datos completa (Ley 1581 de 2012).
- Enlace de agenda (Calendly, Google Calendar u otro) para "Agendar una reunión".

## 4. Marca
- **El manual de marca está desactualizado.** Describe el logo anterior (letras negras condensadas, laurel oliva y mazo). El sitio usa el logo nuevo (serif verde y laurel dorado). Hay que actualizar el manual con la paleta nueva:
  - Marfil `#FCF6F0`
  - Papel `#FFFDF9`
  - Verde Laurel `#2B3E07`
  - Verde Noche `#151E06`
  - Oro Laurel `#B18D4B`
  - Oro Profundo `#7E5D1C`
  - Oro Claro `#D2B279`
  - Texto `#343A2A`
  - Línea `#E7DCC6`
- **Logo en negativo provisional.** `assets/brand/logo-negativo.png` se obtuvo recoloreando las letras del original a marfil; el laurel no se modificó. La firma debe aprobarlo o enviar la versión oficial.
- **Favicon provisional.** `assets/brand/favicon.png` es un recorte del laurel. Requiere aprobación.
- **Logo en vector.** Pedir el logo en SVG o PDF vectorial: el actual es una imagen de 2000 px.

## 5. Fotografías (de stock, para reemplazar)
Imágenes de Unsplash, de uso libre según su licencia, cargadas desde su CDN. Lo ideal es reemplazarlas por una sesión de fotos propia: equipo, oficina en el Prado Office Center y audiencias.

| Uso | ID de Unsplash |
|---|---|
| Retrato del inicio (persona de stock, no es de la firma) | `photo-1637589267610-6c66fc2a086b` |
| Reunión de trabajo | `photo-1517048676732-d65bc937f952` |
| Firma de un acuerdo | `photo-1564846824194-346b7871b855` |
| Ciudad de noche | `photo-1642854436838-e439e2ec396e` |
| Biblioteca jurídica | `photo-1619771699034-fec6b1aabde3` |

**Importante:** el retrato del inicio es una persona de stock. No debe presentarse como miembro de la firma; reemplácelo por una foto real antes de publicar.

## 6. Técnico
- **Formulario.** Hoy arma un mensaje de WhatsApp con los datos. Si se quiere guardar cada consulta, conectarlo a un servicio (Formspree, Netlify Forms o un CRM).
- **Antes de publicar:**
  - descargar las fotos y servirlas desde el propio dominio, en WebP;
  - añadir analítica, si se desea, con banner de cookies;
  - crear el sitemap y las metaetiquetas Open Graph.
