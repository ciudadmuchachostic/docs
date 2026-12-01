# 7. Convenciones de Nombres y Buenas Prácticas

Para que cualquier compañero pueda leer, entender y mantener el código de `portal-public` sin adivinar qué hace cada archivo o variable, seguimos convenciones estándar adaptadas a **PHP, HTML, CSS, JavaScript y MySQL**.

---

## Idioma y reglas generales

* **Código en inglés, textos visuales en español:** Nombres de archivos, carpetas, variables, funciones, clases y tablas se escriben en **inglés** y sin tildes ni `ñ`. Los textos que ve el usuario final en pantalla van en **español**.
* **Sin espacios ni caracteres especiales:** Nunca uses espacios (`mi archivo.php`), acentos (`noticias_página.php`) ni símbolos raros. En servidores Linux (como nuestra Canaima), las mayúsculas y minúsculas importan: `Header.php` y `header.php` son archivos distintos.

---

## Nombres de archivos y carpetas

| Tipo de elemento | Convención | Ejemplo correcto | Evitar |
| :--- | :--- | :--- | :--- |
| **Carpetas del proyecto** | `kebab-case` o minúsculas simples | `public/`, `views/`, `user-profile/` | `Mis Vistas/`, `Views_Final/` |
| **Vistas y scripts PHP** | `kebab-case` o `snake_case` en minúsculas | `home.php`, `news-list.php`, `db.php` | `Home.php`, `lista noticias.php` |
| **Clases PHP (si se usan)** | `PascalCase` (coincidiendo con el archivo) | `NewsRepository.php` | `newsrepository.php` |
| **Estilos y Scripts (CSS/JS)** | `kebab-case` en minúsculas | `styles.css`, `mobile-menu.js` | `EstilosNuevos.css`, `app_v2.js` |
| **Imágenes y recursos** | `kebab-case` descriptivo | `logo-ciudad-muchachos.png`, `hero-banner.jpg` | `IMG_202601.jpg`, `foto final (1).png` |
| **Scripts SQL** | `kebab-case` o `snake_case` | `create_news_table.sql`, `seed-users.sql` | `BaseDatosFinal2.sql` |

---

## Variables, funciones y constantes (PHP y JavaScript)

* **Variables y funciones (`camelCase`):** Empiezan en minúscula y cada palabra nueva inicia con mayúscula. Deben describir qué guardan o qué acción realizan:
  * **PHP:** `$studentList`, `$newsTitle`, `getLatestNews()`, `saveContactMessage()`.
  * **JavaScript:** `const mobileMenuBtn`, `let isMenuOpen`, `function toggleNavbar()`.
  * **Evitar:** `$x`, `$data1`, `$cosa`, `$temp`, `hacerAlgo()`.
* **Booleanos (verdadero/falso):** Empiezan con prefijos como `is`, `has` o `can` (`$isActive`, `$hasErrors`, `isModalOpen`).
* **Constantes (`UPPER_SNAKE_CASE`):** Todo en mayúsculas separado por guiones bajos (`DB_HOST`, `DB_NAME`, `MAX_UPLOAD_SIZE`).
* **Clases e IDs en HTML/CSS (`kebab-case`):** Minúsculas separadas por guiones (`.news-card`, `.btn-primary`, `#main-navbar`).

---

## Base de datos (MySQL)

* **Tablas y columnas (`snake_case` en minúsculas):**
  * Tablas en plural o sustantivo claro: `users`, `news`, `contact_messages`.
  * Columnas descriptivas: `id`, `title`, `created_at`, `author_id`.
  * **Evitar:** `Tabla1`, `NombreCompleto`, `fecha-creacion`.

---

## Buenas prácticas rápidas antes de hacer commit

1. **Un archivo, una responsabilidad:** No mezcles consultas SQL dentro de las vistas HTML (`views/`); pon la lógica de datos en `app/` y la presentación en `views/`.
2. **Nada de código muerto:** Borra bloques comentados de prueba, `var_dump()` o `console.log()` antes de subir tu rama.
3. **Nunca subas credenciales:** Las claves reales de MySQL van en archivos locales ignorados por Git (`.gitignore`), nunca en el repositorio.
