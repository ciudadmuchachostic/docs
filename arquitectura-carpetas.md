# 3. Arquitectura y Carpetas

Imagina una casa bien ordenada: la ropa va en el clóset, los platos en la cocina y las herramientas en el taller. En programación hacemos lo mismo: **cada tipo de archivo vive en su propia carpeta** para que nadie se pierda y el proyecto sea fácil de mantener.

## Estructura del proyecto (`portal-public`)

```text
portal-public/
|-- public/              # Lo único visible desde internet (entrada web, estilos, JS e imágenes)
|   |-- index.php        # Puerta principal del sitio: recibe cada visita y decide qué mostrar
|   |-- css/             # Hojas de estilo (colores, fuentes, tamaños y diseño)
|   |   |-- styles.css
|   |-- js/              # Programación que corre en el navegador (menús, botones, efectos)
|   |   |-- app.js
|   |-- img/             # Imágenes del portal y de las noticias
|-- app/                 # Cerebro en PHP (funciones que buscan, guardan o editan datos)
|   |-- news.php         # Lógica para consultar, crear o editar noticias
|   |-- panel.php        # Lógica del formulario sencillo para cargar noticias
|-- views/               # Plantillas visuales en HTML (lo que el usuario ve en pantalla)
|   |-- layout.php       # Marco común que se repite (encabezado, menú y pie de página)
|   |-- home.php         # Contenido de la página de inicio
|   |-- news.php         # Diseño para mostrar el listado o el detalle de una noticia
|   |-- panel-form.php   # Formulario visual para publicar o editar noticias
|-- config/              # Configuraciones internas (como la conexión a MySQL)
|   |-- db.php           # Archivo único donde se configura cómo conectarse a la base de datos
|-- sql/                 # Archivos de base de datos
    |-- news.sql         # Instrucciones SQL para crear la tabla de noticias en MySQL
```

---

## ¿Qué va en cada carpeta y por qué?

1. **`public/` (La vitrina pública):**
   * **Qué es:** Es la única carpeta a la que apunta Apache. Todo lo que un visitante descarga en su navegador (CSS, JavaScript, imágenes y `index.php`) vive aquí.
   * **Por qué existe:** Por **seguridad y orden**. Así nadie desde internet puede entrar directamente a tus archivos de configuración (`config/db.php`) ni a tus consultas SQL.

2. **`views/` (Las pantallas o vistas):**
   * **Qué es:** Contiene las partes visuales de la página (`layout.php`, `home.php`, `news.php`, `panel-form.php`).
   * **Por qué existe:** Para **no repetir código**. Por ejemplo, el menú y el pie de página se escriben una sola vez en `layout.php` y se reutilizan en todas las páginas.

3. **`app/` (La lógica del negocio):**
   * **Qué es:** Contiene las funciones en PHP que hacen el trabajo detrás de escena (pedir las noticias a MySQL, validar datos del formulario, guardar cambios).
   * **Por qué existe:** Para mantener el HTML limpio. Las vistas (`views/`) solo muestran datos; `app/` se encarga de procesarlos.

4. **`config/` (La configuración):**
   * **Qué es:** Guarda los datos de conexión a la base de datos (`db.php`) y ajustes generales.
   * **Por qué existe:** Si mañana cambias de computadora o subes el proyecto a un hosting público, solo cambias los datos de conexión en un solo lugar.

5. **`sql/` (La estructura de la base de datos):**
   * **Qué es:** Guarda los scripts `.sql` con la definición de las tablas de MySQL.
   * **Por qué existe:** Permite que cualquier compañero o relevista cree exactamente la misma base de datos en su computadora en segundos.

---

## Convención de nombres

* **Carpetas, archivos, variables, funciones y tablas/columnas en inglés** (siempre en minúsculas, usando guion medio `-` en nombres de archivos y guion bajo `_` en variables o tablas).
* **Textos visibles para el usuario, comentarios explicativos y estas guías en español**, para que todo el equipo los entienda sin dificultad.
