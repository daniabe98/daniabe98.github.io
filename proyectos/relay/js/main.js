"use strict";

// Uso una lista de pares para preparar la terminal y el flujo de despliegue
// con el mismo código. Al recorrerla, la desestructuración separa component,
// que localiza el panel, de action, que forma los nombres de Ejecutar y
// Reiniciar en data-action. Cada clic añade o quita is-running en ese panel.
// CSS usa la clase para decidir cuándo aparece cada línea o cambia cada fase.
for (const [component, action] of [[".terminal-demo", "terminal"], [".deployment", "pipeline"]]) {
    const demo = document.querySelector(component);
    if (!demo) continue;

    // data-action enlaza cada botón con su pareja sin depender del texto visible.
    const run = demo.querySelector(`[data-action="run-${action}"]`);
    const reset = demo.querySelector(`[data-action="reset-${action}"]`);
    run.addEventListener("click", () => demo.classList.add("is-running"));
    reset.addEventListener("click", () => demo.classList.remove("is-running"));
}

// El HTML muestra un ejemplo completo por defecto. Esta clase habilita
// los controles y el estado inicial de las demos al terminar su preparación.
document.documentElement.classList.add("has-js");

// Para conseguir un efecto de entrada al hacer scroll, parecido al de AOS,
// utilizo IntersectionObserver. Cada aviso trae una lista de entries con los
// elementos observados. intersectionRatio indica qué proporción del bloque
// está visible. Cuando llega al 15 %, añado is-revealed y CSS arranca los
// fotogramas que cambian su opacidad y posición. Luego unobserve deja de
// vigilar ese bloque, de modo que no vuelve a animarse al pasar por él.
// Si el navegador no dispone de la API, el contenido sigue visible.
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (entry.intersectionRatio < 0.15) continue;
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
        }
    }, { threshold: 0.15 });

    for (const group of document.querySelectorAll("[data-reveal]")) observer.observe(group);
}
