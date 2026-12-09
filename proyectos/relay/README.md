# RELAY.

Práctica de animaciones CSS en una web de infraestructura en la nube.

RELAY reúne una terminal interactiva, un flujo de despliegue simulado y un panel de CPU con tres perfiles de carga. El sitio es estático y utiliza HTML, CSS, JavaScript y SVG.

## Abrir el sitio

Descarga el repositorio y abre `index.html` en el navegador. Desde Inicio puedes acceder a las otras tres páginas. En navegadores compatibles, el fundido entre páginas se activa cuando el sitio se sirve por HTTP o HTTPS.

| Página | Contenido |
| --- | --- |
| [Inicio](./index.html) | Diagrama de arquitectura y terminal interactiva |
| [Plataforma](./platform.html) | Despliegue, monitorización de CPU y perfiles de carga |
| [Movimiento](./movimiento.html#ejercicios) | Diez ejercicios con sus selectores, tiempos y disparadores |
| [Uso de la IA](./uso-ia.html) | Especificación, generación de la base y trabajo manual de animación |

## Diseño y animación

El Project Spec MD combinó el espacio en blanco y las alineaciones de Swiss Technology con las retículas y los módulos de Industrial Minimalism. Un agente de IA generó la base del sitio a partir de la especificación y las aclaraciones. El framework {ai} Engineering aportó las reglas y comprobaciones del trabajo con agentes. [Flujo de trabajo](./uso-ia.html#flujo)

Como parte de la práctica, investigué e implementé a mano las transiciones, los fotogramas clave y las variantes de movimiento reducido. El archivo [animaciones.css](./css/animaciones.css) reúne estos efectos. [main.js](./js/main.js) activa las demostraciones y las entradas de bloques al desplazarse.

## Comprobaciones

Las cuatro páginas se probaron en Chrome a 320, 360, 768 y 1280 px. La revisión de la página Uso de la IA incluyó navegación por teclado, tema oscuro, lectura sin JavaScript y movimiento reducido. Axe no detectó incidencias en las vistas evaluadas de esa página.

### Rendimiento de la versión animada

Medición de Inicio, Plataforma y Movimiento con Lighthouse 13.6.0 y Chrome 158, mediante HTTP local y con un perfil móvil simulado.

| Página | Rendimiento | Accesibilidad | LCP | CLS |
| --- | ---: | ---: | ---: | ---: |
| Inicio | 100/100 | 100/100 | 1,20 s | 0,0004 |
| Plataforma | 100/100 | 100/100 | 1,20 s | 0,0024 |
| Movimiento | 100/100 | 100/100 | 1,35 s | 0,0021 |

### Repintado durante las interacciones

Chrome Paint Flashing y una traza a 1280 × 900 permitieron observar tres efectos.

- **Diagrama.** En dos muestras de 1,25 s, la traza registró 416 eventos de pintura con el diagrama en marcha y cero en pausa.
- **Medidor.** Al pasar del 42 % al 85 %, se repintó la zona del arco y se actualizaron las marcas radiales.
- **Ventana técnica.** La traza de apertura y cierre con Escape registró 12 eventos de pintura.

## Créditos

- Space Grotesk variable, Fontsource 5.2.10. [Licencia OFL 1.1](./licenses/space-grotesk.txt)
- IBM Plex Mono, Fontsource 5.2.7. [Licencia OFL 1.1](./licenses/ibm-plex-mono.txt)
- Iconos Lucide 0.468.0, con atribución a Feather. [Licencias ISC y MIT](./licenses/lucide.txt)
