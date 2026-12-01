# 1. Herramientas y Entorno

Para trabajar con orden y evitar que el proyecto falle al pasar a un entorno con **Apache, PHP y MySQL**, todos usamos las mismas herramientas (versión base indicada o superior):

| Herramienta | Opción única y versión base | Para qué sirve | Por qué se usa |
| :--- | :--- | :--- | :--- |
| **Editor de código** | **Visual Studio Code** (versión base o superior) | Escribir y organizar código | Ligero, claro, con terminal integrada y buen soporte de Git. |
| **Control de versiones** | **Git** (versión base o superior) + **GitHub** | Guardar historial y colaborar en equipo | Evita perder cambios y ordena las entregas. |
| **Servidor web** | **Apache** (versión base o superior) | Servir el sitio en local y en hosting | Es el servidor más común en alojamientos web donde luego se publica. |
| **Lenguaje backend** | **PHP** (`8.3` o superior) | Procesar lógica y conectar con la base de datos | Práctico para estructurar sin complicarse y muy habitual en servidores. |
| **Base de datos** | **MySQL** (`8.0` o superior) | Guardar noticias y datos del portal | Estándar único para todo el equipo; evitamos mezclar motores. |
| **Navegador web** | **Opcional** (el que prefieras) | Ver el sitio e inspeccionar con `F12` | Cada quien puede usar el suyo sin afectar el proyecto. |

## Requerimientos mínimos del equipo

Antes de instalar nada, revisa que tu computadora cumpla con lo básico para trabajar cómodo:
* **Arquitectura:** 64 bits.
* **Memoria RAM:** mínimo **4 GB** (recomendado **8 GB** o más).
* **Almacenamiento:** al menos **5 GB libres** en disco.
* **Sistema operativo:** **Windows** (10/11) o **Linux** (Debian / Ubuntu o derivados).
* **Conexión a internet:** para descargar herramientas y sincronizar con GitHub.

> **Tip si tu PC tiene poca RAM:** cierra pestañas y aplicaciones que no estés usando al programar; así VS Code, el navegador y los servicios locales corren más fluidos.

---

## Cómo instalar todo en Windows

1. **Visual Studio Code:**
   * Descarga el instalador oficial de **Visual Studio Code** para Windows e instálalo con las opciones por defecto.
2. **Git para Windows:**
   * Descarga e instala **Git for Windows**. Durante la instalación puedes dejar las opciones recomendadas (incluyendo Git Bash y agregar Git al `PATH`).
3. **Apache, PHP (8.3+) y MySQL (8.0+):**
   * Instala un entorno local que incluya **Apache**, **PHP 8.3+** y **MySQL 8.0+** (o instala cada componente verificando que las versiones cumplan el mínimo indicado).
   * Abre el panel o administrador de servicios y asegúrate de iniciar **Apache** y **MySQL**.
4. **Verifica en tu terminal (PowerShell o CMD):**
   ```bash
   git --version
   php -v

## Cómo instalar todo en Linux (Debian / Ubuntu)

1. **Abre una terminal y actualiza el índice de paquetes:**
   ```bash
   sudo apt update

2. **Instalar Git:**
    ```bash
    sudo apt install -y git

3. **Instalar Apache y PHP (8.3+):**
    ```bash
    sudo apt install -y apache2 php libapache2-mod-php php-mysql
    sudo systemctl enable --now apache2

* (Si tu repositorio del sistema ofrece una versión anterior a PHP 8.3, revisa las fuentes oficiales de PHP para tu distribución o habilita el repositorio correspondiente antes de instalar).

4. **Instalar MySQL (8.0+):**
    ```bash
    sudo apt install -y mysql-server
    sudo systemctl enable --now mysql

5. **Instalar Visual Studio Code:**
    *-Descarga el paquete .deb oficial de Visual Studio Code desde su web e instálalo desde la terminal:
    ```bash
    sudo apt install -y ./code_*.deb

6. **Verifica la instalación:**
    ```bash
    git --version
    php -v
    apache2 -v
    mysql --version

## Pasos iniciales en tu equipo

Sigue estos pasos con calma antes de empezar a modificar código:

1. **Configura tu nombre y correo en Git (solo se hace una vez en tu computadora):**
   * Cambia "Tu Nombre" y "tu-correo@ejemplo.com" por tus datos reales.
   ```bash
   git config --global user.name "Tu Nombre"
   git config --global user.email "tu-correo@ejemplo.com"

2. **Crea tu cuenta en GitHub:**
   * Regístrate en GitHub y avisa al encargado para que te agregue a la organización ciudadmuchachostic.

3. **Descarga el proyecto a tu computadora ("clonar") y prepara Apache:**
   * Descarga (clona) en tu carpeta de trabajo el repositorio que te toque (por ejemplo, portal-public).

   * Configura Apache para que la carpeta principal del sitio apunte a la carpeta public/ del proyecto (ahí entra el visitante cuando abre la página).

4. **Abre tu página en el navegador y revisa con F12:**

    * Visita tu dirección local en el navegador.

    * Presiona la tecla F12 para abrir las herramientas del navegador: ahí podrás ver cómo está armada la página (Elementos), si hay algún error de código (Consola) o cómo cargan los archivos (Red).
