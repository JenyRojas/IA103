# Portafolio Personal de Astrofísica

Un sitio web personal moderno y responsivo desarrollado con React y Vite, dedicado a compartir conocimiento e investigaciones en astrofísica.

## 🎯 Características

- **Diseño moderno y responsivo** - Adaptable a todos los dispositivos
- **Navegación intuitiva** - Sistema de rutas con React Router
- **Animaciones fluidas** - Transiciones con Framer Motion
- **Secciones especializadas**:
  - Investigación: Trabajos y estudios en astrofísica
  - Divulgación: Contenido educativo y accesible
  - Intereses: Áreas de especialización
  - Vida Cotidiana: Perspectiva personal
  - Contacto: Formulario para comunicarse

## 🚀 Tecnologías utilizadas

- **React 18** - Librería de interfaz de usuario
- **Vite** - Herramienta de construcción rápida
- **React Router v6** - Enrutamiento de aplicación
- **Framer Motion** - Animaciones avanzadas
- **React Icons** - Iconografía moderna
- **CSS Modules** - Estilos modulares y encapsulados

## 📁 Estructura del proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Header.jsx
│   ├── Navigation.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── ContactForm.jsx
│   └── SectionCard.jsx
├── pages/              # Páginas de la aplicación
│   ├── Home.jsx
│   ├── Investigacion.jsx
│   ├── Divulgacion.jsx
│   ├── Intereses.jsx
│   ├── VidaCotidiana.jsx
│   └── Contacto.jsx
├── styles/            # Estilos CSS
│   ├── global.css
│   ├── *.module.css
│   └── pages/
├── data/              # Datos constantes
│   └── constants.js
├── App.jsx           # Componente principal
└── main.jsx          # Punto de entrada
```

## 🛠️ Instalación y configuración

### Requisitos previos
- Node.js 14+ y npm/yarn instalados

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd AI-103
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```
   El sitio estará disponible en `http://localhost:5173`

## 📦 Scripts disponibles

| Comando | Descripción |
|---------|------------|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Construye la aplicación para producción |
| `npm run preview` | Vista previa de la build de producción |
| `npm run lint` | Valida el código con ESLint |

## 🎨 Personalización

### Estilos
- Los estilos globales están en `src/styles/global.css`
- Cada componente tiene su propio módulo CSS
- Las páginas tienen estilos específicos en `src/styles/pages/`

### Contenido
- Los datos constantes se encuentran en `src/data/constants.js`
- Modifica el contenido de las páginas en `src/pages/`

## 📋 Rutas disponibles

- `/` - Página de inicio
- `/investigacion` - Investigaciones y trabajos
- `/divulgacion` - Contenido de divulgación
- `/intereses` - Áreas de interés
- `/vida-cotidiana` - Sección personal
- `/contacto` - Formulario de contacto

## 🚀 Despliegue

### Opción 1: Vercel
```bash
npm run build
# Sube la carpeta 'dist/' a Vercel
```

### Opción 2: GitHub Pages
Configura en `vite.config.js`:
```javascript
export default {
  base: '/nombre-repo/'
}
```

## 📝 Licencia

Este proyecto está disponible bajo licencia MIT.

## 📧 Contacto

Para consultas o sugerencias, utiliza el formulario de contacto en la página web.

---

**Desarrollado con ❤️ usando React y Vite**
