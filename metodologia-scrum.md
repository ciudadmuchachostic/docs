# 8. Metodología de Trabajo: Scrum en nuestro Club

Para construir software en equipo sin improvisar, perder el rumbo ni dejar todo para el último día, aplicamos una **metodología ágil llamada Scrum**, adaptada al ritmo de nuestro club en **Ciudad Muchachos TIC**.

---

##  ¿Qué es una metodología de desarrollo?

Una **metodología** es el conjunto de reglas, pasos y acuerdos que sigue un equipo para planificar, construir, revisar y entregar un proyecto de software de forma ordenada.

Sin metodología, cada quien programa por su cuenta, se duplican esfuerzos, nadie sabe qué falta por terminar y al juntar los archivos nada encaja. Con metodología, todos sabemos **qué toca hacer**, **quién lo hace**, **para cuándo debe estar listo** y **cómo se revisa**.

---

##  ¿Qué es Scrum?

**Scrum** es un marco de trabajo ágil que divide un proyecto grande en ciclos cortos y manejables llamados **Sprints** (por ejemplo, de **1 o 2 semanas**).

En lugar de esperar meses para ver el portal terminado, en cada **Sprint** elegimos un grupo pequeño de tareas concretas (como la portada, el menú de navegación o el módulo de noticias), las construimos, las probamos y entregamos una parte funcional del sistema.

---

##  ¿Por qué usaremos Scrum en `portal-public`?

* **Avances visibles rápido:** Al final de cada Sprint tenemos algo real funcionando en el navegador, no solo promesas o código suelto.
* **Adaptación sin trauma:** Si algo no queda bien o surge una mejor idea para el portal escolar, lo ajustamos en el siguiente Sprint sin botar todo el trabajo previo.
* **Aprendizaje profesional:** Scrum es el estándar en la industria del desarrollo de software; practicarlo desde ahora te prepara para trabajar en equipos reales.
* **Reparto claro de responsabilidades:** Cada miembro sabe exactamente qué Issue tiene asignado y cómo su rama aporta al objetivo del equipo.

---

##  Roles en Scrum (y cómo aplican en nuestro equipo)

Scrum define **3 roles principales** sin jerarquías innecesarias, cada uno con una responsabilidad clara:

| Rol en Scrum | ¿Qué hace en teoría? | ¿Cómo aplica en Ciudad Muchachos TIC? |
| :--- | :--- | :--- |
| **Product Owner (Dueño del Producto)** | Define **qué** se va a construir y en qué orden de prioridad, asegurando que el portal resuelva lo que la institución necesita. | **Coordinación / Mentor:** Define las secciones del portal, redacta y prioriza los **Issues** y valida que el resultado cumpla lo esperado. |
| **Scrum Master** | Cuida que se cumpla el flujo de trabajo, elimina bloqueos técnicos o de herramientas y ayuda al equipo a organizarse. | **Mentor / Líder técnico:** Mantiene operativo el servidor, GitHub y las guías, responde dudas en **Discussions** y revisa los **Pull Requests**. |
| **Developers (Equipo de Desarrollo)** | Construyen, prueban y entregan las funcionalidades acordadas en cada Sprint. | **Los chamos del club:** Toman sus **Issues** asignados, trabajan en su **Fork** y rama (`feat/...`), prueban en local y envían su **PR**. |

---

##  ¿Cómo funciona Scrum en la práctica? (Paso a paso)

El ciclo de trabajo se apoya en **3 herramientas (artefactos)** y **4 reuniones cortas (ceremonias)** que llevamos directamente en GitHub y en nuestras sesiones:

### Las herramientas (Artefactos)
1. **Product Backlog (Lista general de pendientes):** Es el listado completo de todas las ideas, mejoras y tareas que necesita el portal (registradas en **Issues** y **Ideas y Propuestas**).
2. **Sprint Backlog (Tareas del ciclo actual):** Son los **Issues** específicos que el equipo se compromete a completar durante el Sprint en curso, asignados por nombre en GitHub.
3. **Incremento (Entrega funcional):** Es la suma de todos los **Pull Requests** aprobados y unidos a `main` al cerrar el Sprint, listos para verse en el portal.

### El ciclo de trabajo (Ceremonias)
1. **Sprint Planning (Planificación del Sprint):** Al inicio del ciclo revisamos los pendientes, elegimos qué tareas entran en el Sprint y asignamos cada **Issue** a un integrante.
2. **Daily / Seguimiento rápido:** Breve puesta al día (en reunión o por **Discussions**) respondiendo tres puntos: *¿Qué avancé?*, *¿Qué voy a hacer hoy?* y *¿Tengo algún bloqueo o error?*
3. **Sprint Review (Revisión de lo construido):** Al terminar el Sprint mostramos lo que ya está funcionando (los **PR** integrados en `main`) para verificar que todo se vea y opere bien.
4. **Sprint Retrospective (Retrospectiva de mejora):** Conversación corta al cierre para revisar qué salió bien, qué nos frenó y qué mejoramos en el siguiente Sprint.

---

##  Enfoque Just-in-Time (JIT) y Tablero Kanban en el Sprint

Para que el trabajo diario sea visual y no se desperdicie esfuerzo en tareas que aún no tocan, complementamos Scrum con dos prácticas clave:

### ¿Qué es Just-in-Time (JIT) en nuestro desarrollo?
**Just-in-Time (Justo a tiempo)** significa diseñar, programar y entregar **únicamente lo necesario para el Sprint actual**, justo cuando se necesita y sin adelantarse a construir funciones complejas que nadie ha pedido todavía.

* **Evita trabajo perdido:** No programamos módulos futuros ni inventamos pantallas extra que luego puedan cambiar.
* **Tareas pequeñas y terminables:** Cada miembro toma **una sola tarea a la vez**, la termina, la prueba y la entrega antes de agarrar la siguiente (*"deja de empezar cosas y empieza a terminarlas"*).
* **Sincronización con la rama `main`:** Actualizas tu Fork justo antes de iniciar tu tarea para trabajar siempre sobre la versión más reciente del proyecto.

### El Tablero Kanban (GitHub Projects)
El **Tablero Kanban** es el mapa visual donde todo el equipo ve en tiempo real en qué estado está cada **Issue** del Sprint, dividido en columnas claras:

| Columna | ¿Qué significa? | Regla para el estudiante |
| :--- | :--- | :--- |
| **Por hacer (`Todo`)** | Tareas aprobadas para el Sprint actual que aún no se han comenzado. | Tienen un responsable asignado, pero aún no se ha creado su rama. |
| **En progreso (`In Progress`)** | Tareas que se están programando activamente en una rama (`feat/...` o `fix/...`). | **Máximo 1 o 2 tareas por persona** al mismo tiempo para no trancarse. |
| **En revisión (`In Review`)** | Tareas terminadas en local que ya tienen un **Pull Request** abierto hacia `main`. | Esperan revisión y aprobación del mentor o de un compañero. |
| **Listo (`Done`)** | Tareas cuyo **Pull Request** ya fue aprobado e integrado en `main`. | La tarea está cerrada y funcionando en el proyecto oficial. |

---

##  Resumen de tu ciclo como desarrollador en un Sprint

1. Revisa el **Issue** que te asignaron en la columna **Por hacer (`Todo`)** del tablero Kanban.
2. Mueve tu tarjeta a **En progreso (`In Progress`)**, actualiza tu **Fork** (`upstream/main`) y crea tu rama (`feat/...` o `fix/...`).
3. Aplica **Just-in-Time**: enfócate solo en resolver lo que pide ese Issue, siguiendo las **Convenciones de Nombres** sin añadir extras fuera de alcance.
4. Si te trancas, pregunta a tiempo en **Dudas y Ayuda (Q&A)** sin quedarte bloqueado.
5. Al terminar y probar en local, abre tu **Pull Request** y pasa la tarjeta a **En revisión (`In Review`)** hasta que quede integrada en **Listo (`Done`)**.
