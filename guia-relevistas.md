# 4. Manual de Relevistas

Esta guía está pensada para quienes reciben o continúan los proyectos de **Ciudad Muchachos TIC** en una nueva etapa o promoción, para que puedan retomar el trabajo con orden y sin perder contexto.

## Primeros pasos al recibir un proyecto
1. **Revisa la organización en GitHub (`ciudadmuchachostic`)**:
   * Ubica el repositorio del módulo o servicio correspondiente (por ejemplo, `portal-public`) y revisa su `README.md`.
2. **Consulta el historial y el estado actual**:
   * Revisa los últimos *commits*, ramas activas y *Pull Requests* abiertos o cerrados para entender qué ya está terminado y qué quedó en curso.
3. **Levanta el entorno local estándar**:
   * Prepara **Visual Studio Code**, **Git**, **Apache**, **PHP 8.3+** y **MySQL 8.0+**, apuntando Apache a la carpeta `public/` del proyecto.

## Reglas de continuidad que debes respetar
* **Mantén la separación por carpetas** (`public/`, `app/`, `views/`, `config/`, `sql/`) para no volver a mezclar todo en un solo archivo.
* **Conserva la convención de nombres en inglés** para carpetas, archivos, variables, funciones y base de datos, manteniendo textos visibles y documentación en español.
* **No subas credenciales ni archivos sensibles** al repositorio.
* **Trabaja siempre mediante ramas y Pull Requests**, revisando los cambios antes de fusionar a `main`.

## Cómo dejar el relevo listo para la siguiente etapa
* Documenta en el `README.md` del proyecto si se agregaron nuevas tablas, rutas o pasos de configuración.
* Actualiza estas guías en `docs` si cambian las herramientas, las reglas del equipo o el flujo de trabajo.
* Asegúrate de que la rama `main` quede limpia, funcional y sin cambios a medias sin documentar.
