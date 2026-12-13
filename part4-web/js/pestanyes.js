/*
  Càrrega Elèctrica · Pestanyes (pàgina «Com funciona»).
  En clicar una pestanya es mostra el seu panell i s'amaguen els altres.
  També es pot navegar amb les fletxes esquerra/dreta del teclat.
*/

// Activa una pestanya dins del seu grup i mostra el panell corresponent.
function activaPestanya(pestanya) {
  const grup = pestanya.closest("[data-pestanyes]");
  for (const altra of grup.querySelectorAll('[role="tab"]')) {
    const activa = altra === pestanya;
    altra.setAttribute("aria-selected", activa ? "true" : "false");
    altra.tabIndex = activa ? 0 : -1;
    document.getElementById(altra.getAttribute("aria-controls")).hidden = !activa;
  }
}

// Fletxes del teclat: passa a la pestanya anterior o següent (i torna a començar).
function navegaAmbTeclat(event) {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  const pestanyes = [...event.currentTarget.querySelectorAll('[role="tab"]')];
  const actual = pestanyes.indexOf(document.activeElement);
  if (actual === -1) return;
  const pas = event.key === "ArrowRight" ? 1 : -1;
  const seguent = pestanyes[(actual + pas + pestanyes.length) % pestanyes.length];
  activaPestanya(seguent);
  seguent.focus();
}

function inicialitzaPestanyes() {
  for (const grup of document.querySelectorAll("[data-pestanyes]")) {
    for (const pestanya of grup.querySelectorAll('[role="tab"]')) {
      pestanya.addEventListener("click", () => activaPestanya(pestanya));
    }
    grup.querySelector('[role="tablist"]').addEventListener("keydown", navegaAmbTeclat);
  }
}

document.addEventListener("DOMContentLoaded", inicialitzaPestanyes);
