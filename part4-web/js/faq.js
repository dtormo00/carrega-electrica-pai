/*
  Càrrega Elèctrica · Preguntes freqüents desplegables (pàgina «Ajudes i ZBE»).
  Cada pregunta és un botó: en clicar-lo es mostra o s'amaga la resposta.
  Els botons «Obre-ho tot» i «Tanca-ho tot» actuen sobre totes alhora.
*/

// Obre o tanca una pregunta concreta.
function canviaPregunta(boto, obrir) {
  const resposta = document.getElementById(boto.getAttribute("aria-controls"));
  boto.setAttribute("aria-expanded", obrir ? "true" : "false");
  resposta.hidden = !obrir;
}

// En clicar una pregunta, inverteix-ne l'estat (oberta <-> tancada).
function enClicarPregunta(event) {
  const boto = event.currentTarget;
  const estaOberta = boto.getAttribute("aria-expanded") === "true";
  canviaPregunta(boto, !estaOberta);
}

// Aplica el mateix estat a totes les preguntes de l'acordió.
function canviaTotes(obrir) {
  for (const boto of document.querySelectorAll("#acordio-mites .acordio-boto")) {
    canviaPregunta(boto, obrir);
  }
}

function inicialitzaFaq() {
  for (const boto of document.querySelectorAll("#acordio-mites .acordio-boto")) {
    boto.addEventListener("click", enClicarPregunta);
  }
  document.getElementById("obre-tot").addEventListener("click", () => canviaTotes(true));
  document.getElementById("tanca-tot").addEventListener("click", () => canviaTotes(false));
}

document.addEventListener("DOMContentLoaded", inicialitzaFaq);
