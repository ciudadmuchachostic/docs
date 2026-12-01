# 2. Git y Flujo de Ramas

Para trabajar en equipo sin pisar el código de nadie ni dañar el proyecto principal, usamos **ramas** y **Pull Requests (PR)**.

## ¿Qué significa esto en palabras sencillas?
* **La rama `main`:** Es la versión limpia y oficial del proyecto. Nadie sube cambios directos ahí sin revisión.
* **Tu rama (`feat/...`):** Es como tu hoja de trabajo aparte. Ahí haces tus pruebas y cambios sin afectar a los demás.
* **Pull Request (PR):** Es la solicitud para que revisen tu trabajo y, cuando esté listo, lo unan a `main`.

## ¿Cuándo usar Discussions, Issues o Pull Requests?

**En GitHub hay tres espacios distintos para colaborar; úsalos según lo que necesites hacer:**

* **Discussions (Foro de la organización):** *"Tengo una duda, no entiendo cómo hacer algo o quiero proponer una idea."* Ideal para pedir ayuda en **Dudas y Ayuda (Q&A)**, compartir avances en **Mostrar y contar** o debatir en **Ideas y Propuestas**.
* **Issues (Tareas y fallos):** *"Encontré un error concreto en el portal o tengo asignada una tarea pendiente."* Sirve para registrar pendientes o fallos específicos que hay que resolver.
* **Pull Requests (Entregas de código):** *"Ya terminé mi cambio en mi rama y lo envío para que lo revisen y lo unan a `main`."* Es el paso final de tu trabajo en Git antes de integrarlo al proyecto.

---

## Cómo escribir buenos mensajes de commit

Evita mensajes vagos como `"cambios"`, `"arreglado"` o `"final2"`. En nuestro proyecto usamos **prefijos estándar** (en inglés y minúsculas) seguidos de una descripción corta de lo que hiciste:

| Prefijo | Qué significa | Cuándo usarlo | Ejemplo |
| :--- | :--- | :--- | :--- |
| **`feat:`** | Nueva función (*feature*) | Cuando agregas una vista, un formulario o una sección nueva | `feat: add home page layout` |
| **`fix:`** | Corrección (*bugfix*) | Cuando arreglas un enlace roto, un fallo visual o un error en PHP | `fix: repair broken css path` |
| **`style:`** | Estilos o formato | Cuando ajustas colores, márgenes o diseño sin cambiar lógica | `style: adjust navbar spacing` |
| **`docs:`** | Documentación | Cuando escribes o actualizas guías o el `README.md` | `docs: update setup instructions` |
| **`chore:`** | Mantenimiento o preparación | Cuando ordenas carpetas, archivos base o configuración inicial | `chore: create initial folder structure` |

> **Tip:** El mismo prefijo te sirve para nombrar tu rama (por ejemplo: `feat/home-layout` o `fix/navbar-menu`).

---

## Estructura completa de un commit (Autoría + Cuerpo detallado)

Cuando hagas un cambio grande o varios ajustes relacionados en distintas carpetas, no lo resumas en una sola línea. Usa nuestro formato completo en **3 partes**:

1. **Título (primera línea):** Tu identificador de desarrollador + guion + prefijo + resumen corto (máximo 50 caracteres). Ejemplo: `TuUsuario - feat(portal): segmentar vistas y estilos base`.
2. **Línea en blanco:** Obligatoria para separar el título del detalle.
3. **Cuerpo (descripción agrupada):** Agrupa los cambios por carpetas o capas del proyecto (`[Public]`, `[Views]`, `[App]`, `[Database]`) usando viñetas cortas (`-` y `*`) que expliquen **qué cambió** y **para qué**, sin pasar de 72 caracteres por línea.

### Ejemplo real aplicado a `portal-public`

```text
Jberrot - feat(portal): segmentar portada y modulo de noticias

- Capa Pública y Recursos ([Public]):
  * Configura public/index.php como punto único de entrada web.
  * Separa reglas visuales del prototipo en public/css/styles.css.
  * Mueve interactividad del menú móvil a public/js/app.js.

- Plantillas Visuales ([Views]):
  * Extrae encabezado, navegación y pie a views/layout.php.
  * Crea portada principal limpia en views/home.php.
  * Agrega listado de noticias y formulario en views/news.php.

- Lógica PHP y Base de Datos ([App] y [Database]):
  * Implementa funciones de consulta y carga en app/news.php.
  * Centraliza conexión MySQL en config/db.php.
  * Define estructura de tabla de noticias en sql/news.sql.
```

### ¿Cómo escribir un mensaje largo en la terminal?

* **Opción 1 (con dos `-m`):** El primer `-m` es el título y el segundo `-m` es el cuerpo:

```bash
git commit -m "TuUsuario - feat(portal): segmentar vistas base" -m "- Separa CSS en public/css/styles.css y JS en public/js/app.js."
```

* **Opción 2 (editor completo):** Escribe solo `git commit` (sin `-m`), redacta el título, deja una línea en blanco, escribe las viñetas y guarda/cierra el editor.

---

## Pasos para trabajar con Fork y subir tu entrega (PR)

Como el repositorio oficial (`ciudadmuchachostic/portal-public`) está protegido para evitar cambios accidentales en `main`, cada estudiante trabaja sobre su propia copia (**Fork**) y envía sus cambios mediante un **Pull Request (PR)**.

### Paso 0: Preparación inicial (se hace una sola vez)

1. **Crea tu Fork en GitHub:**
   * Entra a `github.com/ciudadmuchachostic/portal-public`.
   * Haz clic en el botón **Fork** (arriba a la derecha) → **Create fork**. Ahora tendrás tu propia copia en `github.com/TU-USUARIO/portal-public`.
2. **Clona tu Fork en tu computadora y enlaza el repositorio oficial (`upstream`):**

```bash
git clone [https://github.com/TU-USUARIO/portal-public.git](https://github.com/TU-USUARIO/portal-public.git)
cd portal-public
git remote add upstream [https://github.com/ciudadmuchachostic/portal-public.git](https://github.com/ciudadmuchachostic/portal-public.git)
```

**Nota:** origin apunta a tu Fork en GitHub; upstream apunta al repositorio oficial de la organización.

### Flujo diario por cada tarea asignada

1. **Actualiza tu `main` con lo último del proyecto oficial antes de empezar:**

```bash
git checkout main
git fetch upstream
git merge upstream/main
git push origin main
```

2. **Crea tu rama de trabajo (usa un nombre corto en inglés y minúsculas):**
```bash
git checkout -b feat/nombre-de-tu-tarea
```

**Ejemplos: feat/home-layout, feat/news-list o fix/navbar-link.**

3. **Haz tus cambios, pruébalos en el navegador y revisa el estado:**
```bash
git status
```

4. **Guarda y sube tu rama a tu Fork (origin):**
```bash
git add .
git commit -m "TuUsuario - feat: add home page structure"
git push -u origin feat/nombre-de-tu-tarea
```

5. **Abre el Pull Request hacia el repositorio oficial:**
* Entra en GitHub a tu fork (github.com/TU-USUARIO/portal-public) y haz clic en **Compare & pull request.**

* Verifica arriba que el destino (base repository) sea ciudadmuchachostic/portal-public en la rama main, y el origen (head repository) sea tu fork con tu rama.

* Escribe en dos o tres líneas qué hiciste y qué probaste, y haz clic en **Create pull request.**

* Si te piden correcciones en la revisión, haz los ajustes en tu misma rama local y ejecuta:

```bash
git add .
git commit -m "TuUsuario - fix: apply review feedback"
git push
```
**El Pull Request se actualizará automáticamente.**
