# 5. Flujo Práctico: De un Issue a un Pull Request

Esta guía resume el recorrido completo de una tarea desde que se asigna en el tablero hasta que su código queda integrado en `main`.

---

## Paso 1: Toma la tarea asignada
* Revisa tu **Issue** asignado en el tablero **Portal Escolar - Sprint Board** (o en tu vista **My items**).
* Verifica que esté en **Todo** y muévelo a **En progreso** al comenzar (recuerda respetar el límite de tareas activas a la vez).

---

## Paso 2: Prepara tu rama actualizada
1. Sincroniza tu `main` local con `upstream/main` para tener los últimos cambios aprobados.
2. Crea una rama nueva con un nombre descriptivo en minúsculas, por ejemplo:
   * `feat/base-architecture`
   * `feat/migrate-views`
   * `fix/mobile-menu`

---

## Paso 3: Programa aplicando Just-in-Time (JIT)
* Haz cambios enfocados únicamente en lo que pide el Issue.
* Respeta las **Convenciones de Nombres y Buenas Prácticas** (archivos, carpetas, clases o variables).
* Prueba en tu navegador local y revisa que no haya errores visibles ni rutas rotas.

---

## Paso 4: Sube tu rama y abre el Pull Request
1. Haz commits claros y súbelos a tu **Fork** (`origin`).
2. Entra a `ciudadmuchachostic/portal-public` y abre un **Pull Request** desde tu rama hacia `main`.
3. En la descripción del PR, escribe `Closes #N` (reemplazando `N` por el número de tu Issue) para vincular ambos y facilitar el seguimiento.
4. Asegúrate de que el estado en el tablero pase a **En revisión** y espera la retroalimentación antes de seguir con otra tarea.
