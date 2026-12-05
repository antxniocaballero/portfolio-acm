# Portfolio personal — Antonio José Caballero Muñoz

Web personal donde recopilo mis proyectos de desarrollo multiplataforma y web, mi stack técnico y mi recorrido como estudiante de 2º de DAM en Murcia.

El objetivo al diseñarla era tener un espacio propio, limpio y rápido donde enseñar lo que sé hacer más allá del currículum en PDF, cuidando tanto la estructura del código como el diseño visual (modo claro/oscuro, animaciones ligeras y navegación directa).

## Tecnologías utilizadas

* **React + Vite:** Para estructurar la interfaz por componentes reutilizables (`Inicio`, `Proyectos`, `Stack`, `SobreMi`, `Contacto`, `Navbar` y `Footer`) y tener un entorno de desarrollo y compilación rápido.
* **Tailwind CSS:** Para toda la maquetación responsive, el sistema de espaciado, la paleta de colores y el cambio entre tema claro y oscuro.
* **JavaScript (ES6+):** Toda la información del portfolio (proyectos, tecnologías, formación, bitácora técnica y entorno de trabajo) está centralizada en `src/data.js` para poder actualizar el contenido sin tocar la lógica de los componentes.
* **Lucide React:** Para la iconografía de la interfaz y las tarjetas técnicas.
* **Git, GitHub y Vercel:** Control de versiones y despliegue continuo en producción.

## Cómo está organizado el proyecto

* `public/`: Capturas de los proyectos y recursos estáticos servidos desde la raíz.
* `src/data.js`: Archivo central con todos los datos del portfolio (perfil, proyectos, stack, bitácora de decisiones técnicas y enlaces).
* `src/components/`: Componentes individuales de cada sección de la web, incluyendo el fondo animado (`FondoOndas.jsx`), el selector de tema (`ThemeToggle.jsx`) y la página de error (`NotFound.jsx`).

## Ejecutar en local

Si quieres clonar el repositorio y arrancarlo en tu equipo:

```bash
git clone [https://github.com/antxniocaballero/portfolio-acm.git](https://github.com/antxniocaballero/portfolio-acm.git)
cd portfolio-acm
npm install
npm run dev
