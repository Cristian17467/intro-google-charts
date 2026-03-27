# 📊 Dashboard Premium - POO

Una aplicación web interactiva de "Alta Gama" diseñada para visualizar y analizar los niveles de motivación y energía a lo largo del día. Este proyecto destaca por su interfaz de usuario con estilo *Glassmorphism Premium* (tonos medianoche, azul oscuro y dorado/cobre) y su arquitectura modular orientada a objetos (POO) en JavaScript.

## ✨ Características Principales

* **Gráfica Interactiva (Google Charts):** Visualización de datos dinámicos en un gráfico de columnas que incluye líneas de tendencia polinomiales (Azul para motivación, Roja para energía).
* **Generación de Datos Dinámicos:** Un control deslizante (slider) permite al usuario definir la cantidad de mediciones (entre 5 y 20) que desea simular en el día.
* **Panel de Resumen Inteligente:** Cálculo en tiempo real de promedios, picos máximos y mínimos, y rendimiento global basado en las mediciones generadas. Todas las tarjetas de resumen mantienen una proporción perfecta usando Flexbox.
* **Detalles al Hacer Clic:** Al interactuar con las barras de la gráfica, se despliega un panel informativo con los datos exactos de esa hora específica.
* **Navegación tipo SPA (Single Page Application):** Menú interactivo fluido que permite cambiar entre secciones (Inicio, Reportes, Configuración) sin recargar la página.
* **Diseño Responsivo y Elegante:** Interfaz adaptable a cualquier dispositivo móvil, tablet o escritorio, implementando utilidades de Bootstrap 5 y CSS personalizado.

## 🛠️ Tecnologías Utilizadas

* **HTML5 & CSS3:** Estructuración semántica y estilos avanzados (Glassmorphism, gradientes radiales, animaciones de pulso).
* **JavaScript (ES6+):** Lógica del lado del cliente utilizando Módulos (`import`/`export`) y Programación Orientada a Objetos (POO).
* **Bootstrap 5:** Framework CSS para un sistema de cuadrícula responsivo y componentes de UI rápidos.
* **Google Charts API:** Librería para la renderización matemática y visual de la gráfica de rendimiento y las líneas de tendencia (`timeofday` axis).
* **Google Fonts & Bootstrap Icons:** Tipografías elegantes (*Cinzel*, *Montserrat*) e iconografía vectorial.

## 📂 Estructura del Proyecto

El proyecto sigue una arquitectura limpia y modularizada:

```text
📁 tu-proyecto/
├── 📄 index.html              # Estructura principal de la aplicación web
├── 📄 README.md               # Documentación del proyecto
└── 📁 assest/
    ├── 📁 css/
    │   └── 📄 styles.css      # Estilos personalizados (Glassmorphism, colores premium)
    └── 📁 js/
        ├── 📄 main.js         # Controlador principal e inicialización de la app
        ├── 📄 datos.js        # Clase encargada de la generación lógica y matemática de datos
        └── 📄 opciones.js     # Clase para la configuración visual de la gráfica (Google Charts)

🚀 Cómo ejecutar el proyecto
Este proyecto no requiere de instalación de dependencias pesadas ni compilación. Funciona directamente en el navegador.

Clona o descarga este repositorio/carpeta en tu computadora.

Abre la carpeta del proyecto en tu editor de código favorito (por ejemplo, Visual Studio Code).

Ejecuta la aplicación:

Puedes simplemente hacer doble clic en el archivo index.html para abrirlo en tu navegador predeterminado.

(Recomendado) Utiliza una extensión como Live Server en VS Code para tener recarga automática y evitar problemas con políticas de CORS al usar módulos JS (<script type="module">).

👨‍💻 Autor
Desarrollado con ❤️ por [Cristian Oliver Cortez / Cristian17467] - 2026.