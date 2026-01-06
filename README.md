# ✨ Skincare To-Do List

Una aplicación web sencilla y elegante diseñada para gestionar tu rutina de cuidado de la piel diaria (AM/PM). Construida con **React 19** y **Vite**, enfocada en una arquitectura de componentes limpia y persistencia de datos.

## 🚀 Características

* **Gestión de Rutina:** Agrega pasos personalizados a tu rutina (ej: "Limpiador", "Serum", "Protector Solar").
* **Clasificación AM/PM:** Etiquetado visual automático para diferenciar rutinas de día (☀️) y de noche (🌙).
* **Estado de Tareas:** Marca los pasos como completados (efecto tachado) o pendientes.
* **Persistencia de Datos:** Utiliza `localStorage` para guardar tu rutina automáticamente. Si cierras el navegador, tus datos no se pierden.
* **Diseño Responsive:** Interfaz "Aesthetic" y amigable para móviles y escritorio.

## 🛠️ Tecnologías Utilizadas

* [React](https://react.dev/) (v19) - Librería de UI.
* [Vite](https://vitejs.dev/) - Entorno de desarrollo ultrarrápido.
* [CSS3](https://developer.mozilla.org/es/docs/Web/CSS) - Estilos personalizados y variables CSS.
* **LocalStorage API** - Para almacenamiento en el navegador.

## 📂 Estructura del Proyecto

El proyecto sigue una arquitectura basada en componentes para facilitar la escalabilidad y el mantenimiento:

```text
todolistskincare/
├── public/              # Archivos estáticos
├── src/
│   ├── components/      # Componentes reutilizables de la UI
│   │   ├── Formulario.jsx  # Input y select para nuevos pasos
│   │   └── ItemRutina.jsx  # Renderizado individual de cada tarea
│   ├── styles/          # Archivos de estilo
│   │   └── App.css         # Estilos globales y de componentes
│   ├── App.jsx          # Lógica principal y gestión de estado (State)
│   └── main.jsx         # Punto de entrada de React al DOM
├── index.html           # Archivo HTML principal
├── package.json         # Dependencias y scripts
└── vite.config.js       # Configuración de Vite
