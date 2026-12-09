# JANUS Web

Demo interactiva para simular la preparación de equipos Windows desde el navegador.

JANUS Web recrea el flujo de **JANUS**, una herramienta de PowerShell que desarrollé para automatizar la puesta a punto de equipos. La versión web permite conocer el proceso con datos ficticios. Toda la simulación ocurre en el navegador y las operaciones sobre el equipo se representan en pantalla.

[**Probar JANUS Web**](https://daniabe98.github.io/proyectos/janus-web/)

## Qué puedes probar

- **Instalación completa.** Selecciona programas del catálogo, instaladores locales y certificados de ejemplo.
- **Programas en línea y locales.** Explora los catálogos por separado y elige qué elementos se incluirían.
- **Descargas a USB.** Prepara una selección de paquetes y elige un destino ficticio.
- **Actualización global.** Recorre una actualización general simulada.
- **Seguimiento.** Consulta el progreso y el registro en pantalla. Si cancelas, puedes revisar los resultados obtenidos hasta ese momento.

## Prueba un caso con un fallo recuperable

1. Selecciona **Instalación completa**.
2. Elige **Con un fallo recuperable** e inicia la instalación simulada.
3. En **Resultado parcial**, descarga el informe `.txt` o pulsa **Reintentar elemento fallido**. El reintento procesa únicamente el fallo de ejemplo de Google Chrome.

## Abrir en local

Descarga este repositorio, extrae la carpeta completa y abre [`index.html`](index.html) en el navegador. Los estilos, el JavaScript y los iconos se sirven desde [`assets/`](assets/). La demo funciona directamente desde el archivo, sin instalar dependencias ni levantar un servidor.

## Tecnologías

HTML, CSS y JavaScript. Con **Bootstrap** para la estructura y los componentes, **Bootstrap Icons** para los controles y **Animate.css** para las transiciones. El proyecto forma parte de mi entrega de Desarrollo de Interfaces del ciclo de Desarrollo de Aplicaciones Multiplataforma.

