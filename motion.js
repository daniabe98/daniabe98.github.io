// matchMedia consulta la preferencia del sistema que también usa el CSS.
// Al respetarla aquí evito activar AOS cuando el usuario pide menos movimiento.
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const portrait = document.querySelector(".retrato");

// Si la imagen aún se descarga, quito la clase que pone en marcha Animate.css
// y la recupero en el evento load. Así el fundido empieza con la foto disponible.
// once indica que el navegador escucha este evento una sola vez.
if (!prefersReducedMotion && !portrait.complete) {
  portrait.classList.remove("animate__animated");
  portrait.addEventListener("load", () => {
    portrait.classList.add("animate__animated");
  }, { once: true });
}

// El HTML solo identifica qué elementos pueden animarse. Añadir data-aos desde
// JavaScript permite que queden visibles si la librería no llega a cargarse.
if (window.AOS && !prefersReducedMotion) {
  document.querySelectorAll("[data-reveal]").forEach((section) => {
    section.dataset.aos = "fade-up";
    // Los bloques generales usan fade-up. En proyectos uso un efecto propio del CSS
    // y center-bottom activa cada fila al pasar su centro por el borde inferior
    // de la ventana. Así la fila ya tiene sitio en pantalla al empezar.
    if (section.dataset.reveal === "proyecto") {
      section.dataset.aos = "project-rise";
      section.dataset.aosAnchorPlacement = "center-bottom";
    }
  });

  // Configuro un evento de inicio para que la primera fila espere al scroll.
// once mantiene visibles las filas que ya entraron aunque se vuelva hacia arriba.
  const startEvent = "portfolio:scroll-start";
  window.AOS.init({ startEvent, duration: 600, offset: 48, once: true, easing: "ease-out" });

  // Uso una misma señal para las escuchas de scroll y resize. Al arrancar AOS
  // cancelo las dos escuchas de activación, porque AOS ya sigue el scroll por su cuenta.
  const activation = new AbortController();
  const startScrollAnimations = () => {
    activation.abort();
    document.dispatchEvent(new Event(startEvent));
  };
  // También arranco si se abre la página ya desplazada a un ancla o si la página
  // completa cabe en la ventana. En esos casos esperar al scroll podría dejar
  // ocultas filas que el visitante ya tiene delante.
  const startIfScrollIsUnnecessary = () => {
    if (activation.signal.aborted) return;
    if (window.scrollY > 0 || document.documentElement.scrollHeight <= window.innerHeight) {
      startScrollAnimations();
    }
  };

  window.addEventListener("scroll", startScrollAnimations, { passive: true, signal: activation.signal });
  window.addEventListener("resize", startIfScrollIsUnnecessary, { signal: activation.signal });
  startIfScrollIsUnnecessary();
  // Las fuentes pueden cambiar la altura de los textos cuando sustituyen a las
  // de respaldo. Vuelvo a medir el espacio y pido a AOS que actualice posiciones.
  document.fonts.ready.then(() => {
    startIfScrollIsUnnecessary();
    window.AOS.refresh();
  });
}
