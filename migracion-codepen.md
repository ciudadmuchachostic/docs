# 4. Guía Práctica: Pasar tu Prototipo de CodePen al Proyecto

> **Nota:** CodePen nos sirvió al inicio para bocetar ideas rápido, pero **no forma parte del proyecto final**. Esta guía te explica paso a paso cómo repartir ese código inicial dentro de las carpetas oficiales de `portal-public`.

## Paso 1: Separa los estilos (`CSS`)
* Copia todo el código CSS que tenías en CodePen y pégalo dentro de **`public/css/styles.css`**.
* Evita dejar etiquetas `<style>` o atributos `style="..."` regados dentro del HTML.

## Paso 2: Separa la interactividad (`JS`)
* Copia el código JavaScript que controla botones, menús móviles o animaciones y pégalo dentro de **`public/js/app.js`**.
* **Importante:** No dejes noticias escritas a mano dentro de `app.js`. Más adelante las noticias vendrán desde MySQL y PHP.

## Paso 3: Divide el HTML en marco común y portada
En lugar de tener un solo archivo gigante, divídelo en dos partes dentro de `views/`:

1. **En `views/layout.php` (lo que se repite en toda la web):**
   * La etiqueta `<!DOCTYPE html>`, `<head>`, título y los enlaces a `css/styles.css` y `js/app.js`.
   * La barra superior de navegación (menú) y los enlaces a los otros portales.
   * El pie de página (`<footer>`).

2. **En `views/home.php` (el contenido único de la portada):**
   * Copia aquí solo el contenido central de la página de inicio (bienvenida, tarjetas informativas, bloques didácticos).

## Paso 4: Revisa rutas de imágenes y enlaces
* Guarda las imágenes del diseño en **`public/img/`**.
* Como Apache apunta a `public/`, dentro de tu HTML y CSS las rutas se escriben partiendo desde ahí (por ejemplo: `css/styles.css`, `js/app.js` o `img/logo.png`).

## Paso 5: Prueba en tu navegador antes de subir
1. Abre tu sitio local en el navegador.
2. Presiona **`F12`** y revisa la pestaña **Consola** y **Red** para asegurarte de que no haya ningún archivo marcado en rojo (error `404`).
3. Sube tus cambios usando una rama y un **Pull Request**, tal como explica la guía **2. Git y Flujo de Ramas**.
