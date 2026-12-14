# Mi primera aplicación en React

## Descripción del proyecto

Esta aplicación corresponde a mi primer proyecto desarrollado utilizando React y Vite.

Consiste en una interfaz sencilla que permite cambiar entre un modo claro y un modo oscuro mediante un botón interactivo. También incorpora una tarjeta con una ilustración de una golondrina y un texto de bienvenida.

El objetivo del proyecto es aplicar los conocimientos iniciales de React, especialmente el uso de componentes, el manejo del estado y la interacción con el usuario.

## Tecnologías utilizadas

- **React:** biblioteca de JavaScript utilizada para construir la interfaz mediante componentes.
- **Vite:** herramienta utilizada para crear y ejecutar el proyecto durante el desarrollo.
- **JavaScript (JSX):** utilizado para definir la estructura y el comportamiento de los componentes.
- **HTML:** estructura semántica de la aplicación.
- **CSS:** estilos propios para personalizar la presentación y los temas claro y oscuro.
- **SVG:** utilizado para los íconos de sol y luna que acompañan el botón de cambio de tema.

## Componentes principales

El proyecto está organizado mediante dos componentes principales:

- **App.jsx:** contiene la estructura principal de la aplicación, administra el estado con `useState` y controla el cambio entre los temas claro y oscuro.
- **Card.jsx:** contiene la tarjeta que presenta la imagen de la golondrina, el título y el texto de bienvenida.

## Funcionamiento

La aplicación inicia en modo claro.

Al presionar el botón, se activa el modo oscuro y cambian los colores de fondo y texto. El ícono y el mensaje del botón también se actualizan según el tema seleccionado.

Para implementar esta funcionalidad se utiliza el hook `useState` de React, que permite mantener y actualizar el estado de la aplicación.

## Diseño

Se utilizaron colores en tonos lavanda y morado para mantener una presentación sencilla, agradable y ordenada.

Elegí incorporar una golondrina porque me gustan mucho las aves y quería agregar un elemento visual que hiciera más atractiva la aplicación, que no se viera tan plana. Para ello, utilicé Gemini para generar la imagen. También incorporé íconos SVG, transiciones visuales y estilos adaptables a pantallas pequeñas.

Por otra parte, separé la tarjeta en un componente llamado Card.jsx para mantener el código organizado y diferenciar la presentación del contenido de la lógica principal de la aplicación.

## Instalación y ejecución

Antes de comenzar, se necesita tener instalado Node.js.

Para ejecutar el proyecto localmente, se deben seguir estos pasos:

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir una terminal en la carpeta principal.
4. Instalar las dependencias:

   ```bash
   npm install
   ```

5. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

6. Abrir en el navegador la dirección local que entrega Vite, generalmente `http://localhost:5173/`.

## Autora

**Macarena Mora Veloso**

Estudiante de Técnico de Nivel Superior en Programación  
Instituto Profesional IPG.

Proyecto desarrollado como parte del aprendizaje del curso Front End y React.