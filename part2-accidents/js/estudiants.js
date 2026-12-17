/*
  Treballa amb la variable global obj, que conté un array d'objectes amb els
  accidents carregats. No modifiquis el contingut de js/script.js.

  Després de completar una funció, crea l'esdeveniment corresponent sobre
  l'enllaç del menú. Aquesta connexió també forma part de l'exercici.

  Equip: Daniel Tormo Martín, Gerard Rios Gomez, Joan German Pomes.
*/

// Ordre natural dels dies de la setmana tal com apareixen al CSV (en català).
const DIES_SETMANA = [
  "Dilluns",
  "Dimarts",
  "Dimecres",
  "Dijous",
  "Divendres",
  "Dissabte",
  "Diumenge"
];

/* ---------- Funcions auxiliars ---------- */

// Formata un número amb separador de milers (p. ex. 8072 -> "8.072").
function formataNumero(numero) {
  return numero.toLocaleString("ca-ES");
}

// Buida la zona de resultats i hi afegeix un títol. Retorna el contenidor.
function preparaResultats(titol) {
  const resultats = document.getElementById("resultats");
  resultats.replaceChildren();

  const encapcalament = document.createElement("h3");
  encapcalament.className = "resultat-titol";
  encapcalament.textContent = titol;
  resultats.appendChild(encapcalament);

  return resultats;
}

// Comprova que hi ha dades carregades. Si no n'hi ha, mostra un avís i retorna false.
function hiHaDades(resultats) {
  if (Array.isArray(obj) && obj.length > 0) {
    return true;
  }
  const avis = document.createElement("p");
  avis.className = "resultat-avis";
  avis.textContent = "Encara no hi ha dades. Carrega primer el fitxer CSV de 2025.";
  resultats.appendChild(avis);
  return false;
}

/* ---------- Exercici 2.1 · Nombre total de registres ---------- */
function exercici01() {
  const resultats = preparaResultats("Exercici 01 · Nombre total d'accidents");
  if (!hiHaDades(resultats)) {
    return;
  }

  const total = obj.length;

  const xifra = document.createElement("p");
  xifra.className = "resultat-xifra";
  xifra.textContent = formataNumero(total);

  const explicacio = document.createElement("p");
  explicacio.className = "resultat-explicacio";
  explicacio.textContent =
    "registres d'accident carregats (cada registre és una causa atribuïda al conductor).";

  resultats.append(xifra, explicacio);
}

/* ---------- Exercici 2.2 · Dia de la setmana amb més accidents ----------
   Compta els registres de cada dia, busca el màxim i mostra també el
   recompte de tots els dies en una taula per poder comprovar el resultat. */
function exercici02() {
  const resultats = preparaResultats("Exercici 02 · Dia de la setmana amb més accidents");
  if (!hiHaDades(resultats)) {
    return;
  }

  // 1. Recompte per dia: objecte { Dilluns: n, Dimarts: n, ... }
  const recompte = {};
  for (const accident of obj) {
    const dia = accident.diaSet || "Sense dia";
    if (recompte[dia] === undefined) {
      recompte[dia] = 0;
    }
    recompte[dia] += 1;
  }

  // 2. Cerca del dia amb el valor màxim (es contemplen possibles empats).
  let maxim = 0;
  let diesMaxims = [];
  for (const dia in recompte) {
    if (recompte[dia] > maxim) {
      maxim = recompte[dia];
      diesMaxims = [dia];
    } else if (recompte[dia] === maxim) {
      diesMaxims.push(dia);
    }
  }

  // 3. Resposta destacada.
  const resposta = document.createElement("p");
  resposta.className = "resultat-destacat";
  resposta.innerHTML =
    `El dia amb més accidents és <strong>${diesMaxims.join(" i ")}</strong>, ` +
    `amb <strong>${formataNumero(maxim)}</strong> registres ` +
    `(${((maxim / obj.length) * 100).toFixed(1)} % del total).`;
  resultats.appendChild(resposta);

  // 4. Taula amb el recompte de tots els dies, en l'ordre de la setmana.
  const taula = document.createElement("table");
  taula.className = "taula-resultats";
  taula.innerHTML =
    "<caption>Registres per dia de la setmana</caption>" +
    "<thead><tr><th scope=\"col\">Dia</th><th scope=\"col\">Accidents</th>" +
    "<th scope=\"col\">Comparació</th></tr></thead>";

  const cos = document.createElement("tbody");
  const ordreDies = DIES_SETMANA.concat(
    Object.keys(recompte).filter((dia) => !DIES_SETMANA.includes(dia))
  );

  for (const dia of ordreDies) {
    if (recompte[dia] === undefined) {
      continue;
    }
    const fila = document.createElement("tr");
    if (diesMaxims.includes(dia)) {
      fila.className = "fila-maxim";
    }
    const amplada = (recompte[dia] / maxim) * 100;
    fila.innerHTML =
      `<th scope="row">${dia}</th>` +
      `<td>${formataNumero(recompte[dia])}</td>` +
      `<td><span class="barra" style="width:${amplada.toFixed(1)}%"></span></td>`;
    cos.appendChild(fila);
  }

  taula.appendChild(cos);
  resultats.appendChild(taula);
}

/* ---------- Funció auxiliar per als exercicis 2.3 i 2.4 ---------- */

// Nom que es mostra per a un districte. El codi -1 és el districte desconegut.
function nomDistricte(codi, nom) {
  if (codi === -1) {
    return "Districte desconegut / no identificat";
  }
  return nom || `Districte ${codi}`;
}

/* ---------- Exercici 2.3 · Accidents per districte ----------
   Recorre obj, compta els registres de cada codi de districte (inclòs el -1)
   i genera una llista HTML ordenada de més a menys accidents. */
function exercici03() {
  const resultats = preparaResultats("Exercici 03 · Accidents per districte");
  if (!hiHaDades(resultats)) {
    return;
  }

  // 1. Recompte per codi: { 1: { nom: "Ciutat Vella", total: n }, ... }
  const recompte = {};
  for (const accident of obj) {
    const codi = accident.nDist;
    if (recompte[codi] === undefined) {
      recompte[codi] = { codi: codi, nom: accident.districte, total: 0 };
    }
    recompte[codi].total += 1;
  }

  // 2. Passem l'objecte a un array per poder-lo ordenar (de més a menys).
  const districtes = Object.values(recompte);
  districtes.sort((a, b) => b.total - a.total);
  const maxim = districtes[0].total;

  // 3. Frase resum.
  const resum = document.createElement("p");
  resum.className = "resultat-destacat";
  resum.innerHTML =
    `<strong>${formataNumero(obj.length)}</strong> accidents repartits en ` +
    `<strong>${districtes.length}</strong> districtes. El que en té més és ` +
    `<strong>${nomDistricte(districtes[0].codi, districtes[0].nom)}</strong>.`;
  resultats.appendChild(resum);

  // 4. Llista HTML generada dinàmicament: un <li> per districte.
  const llista = document.createElement("ol");
  llista.className = "llista-districtes";

  for (const districte of districtes) {
    const element = document.createElement("li");
    if (districte.codi === -1) {
      element.className = "districte-desconegut";
    }

    const nom = document.createElement("span");
    nom.className = "districte-nom";
    nom.textContent = nomDistricte(districte.codi, districte.nom);

    const total = document.createElement("span");
    total.className = "districte-total";
    const percentatge = (districte.total / obj.length) * 100;
    total.textContent =
      `${formataNumero(districte.total)} (${percentatge.toFixed(1)} %)`;

    const barra = document.createElement("span");
    barra.className = "barra";
    barra.style.width = `${((districte.total / maxim) * 100).toFixed(1)}%`;

    element.append(nom, total, barra);
    llista.appendChild(element);
  }

  resultats.appendChild(llista);
}

/* ---------- Exercici 2.4 · Accidents d'un districte seleccionat ----------
   creaFormulari() (de script.js) crea el <select id="districtes">. El value de
   cada opció és el NOM del districte. Amb un eventListener "change" comptem
   els registres d'aquest districte i mostrem el total. */
function exercici04() {
  creaFormulari();

  const resultats = document.getElementById("resultats");
  const selector = document.getElementById("districtes");

  // Si no hi ha dades, creaFormulari() ja ha mostrat l'avís i no hi ha selector.
  if (!selector) {
    return;
  }

  // Títol al principi de la zona de resultats (creaFormulari la buida).
  const encapcalament = document.createElement("h3");
  encapcalament.className = "resultat-titol";
  encapcalament.textContent = "Exercici 04 · Accidents d'un districte";
  resultats.prepend(encapcalament);

  // Contenidor on s'escriurà el resultat cada vegada que canviï el selector.
  const sortida = document.createElement("div");
  sortida.id = "resultat-districte";
  sortida.className = "resultat-districte";
  resultats.appendChild(sortida);

  // Calcula i mostra el total del districte triat.
  function mostraDistricte() {
    const nomTriat = selector.value;
    let total = 0;
    let codi = null;
    for (const accident of obj) {
      if (accident.districte === nomTriat) {
        total += 1;
        codi = accident.nDist;
      }
    }

    const percentatge = (total / obj.length) * 100;
    sortida.innerHTML =
      `<p class="districte-triat">${nomDistricte(codi, nomTriat)}</p>` +
      `<p class="resultat-xifra">${formataNumero(total)}</p>` +
      `<p class="resultat-explicacio">accidents registrats, el ` +
      `${percentatge.toFixed(1)} % del total de la ciutat ` +
      `(${formataNumero(obj.length)}).</p>`;
  }

  selector.addEventListener("change", mostraDistricte);

  // Evita que prémer Intro dins del formulari recarregui la pàgina.
  selector.form.addEventListener("submit", (event) => event.preventDefault());

  // Mostrem de seguida el districte que surt seleccionat per defecte.
  mostraDistricte();
}

/* ---------- Connexió del menú amb les funcions ---------- */
document.getElementById("exer01").addEventListener("click", exercici01);
document.getElementById("exer02").addEventListener("click", exercici02);
document.getElementById("exer03").addEventListener("click", exercici03);
document.getElementById("exer04").addEventListener("click", exercici04);
