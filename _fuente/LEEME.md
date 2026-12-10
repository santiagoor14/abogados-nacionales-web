# Fuente de las páginas

La cabecera, el menú, el pie y los iconos se escriben una sola vez en `build.py`. El contenido de cada página está en `src/`.

Para regenerar los .html de la carpeta superior:

    python3 _fuente/build.py .

(ejecútelo desde la carpeta `abogados-nacionales`). Los .html generados son estáticos y no necesitan este script para funcionar.
