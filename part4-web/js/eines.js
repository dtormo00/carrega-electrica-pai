/*
  Càrrega Elèctrica · Pàgina «Eines».
  1) Simulador del temps de càrrega amb una bateria animada.
  2) Calculadora d'estalvi anual d'un cotxe elèctric respecte a un de gasolina.

  Tot es fa amb esdeveniments i manipulació del DOM, sense llibreries.
*/

/* ============================================================
   Funcions comunes
   ============================================================ */

// Llegeix un camp numèric. Accepta la coma decimal (p. ex. "0,18").
function llegeixNumero(id) {
  const text = document.getElementById(id).value.trim().split(",").join(".");
  return text === "" ? NaN : Number(text);
}

// Comprova que el valor d'un camp és un número dins dels límits min/max de l'input.
// Mostra o esborra el missatge d'error i retorna el número (o null si no és vàlid).
function validaCampNumeric(id, nomCamp) {
  const input = document.getElementById(id);
  const error = document.getElementById(`error-${id}`);
  const valor = llegeixNumero(id);
  const minim = Number(input.min);
  const maxim = Number(input.max);

  let missatge = "";
  if (Number.isNaN(valor)) {
    missatge = "Aquest camp ha de ser un número.";
  } else if (valor < minim || valor > maxim) {
    missatge = `${nomCamp} ha d'estar entre ${formataDecimal(minim)} i ${formataDecimal(maxim)}.`;
  }

  error.textContent = missatge;
  input.classList.toggle("camp-erroni", missatge !== "");
  input.setAttribute("aria-invalid", missatge !== "" ? "true" : "false");
  return missatge === "" ? valor : null;
}

function formataDecimal(numero, decimals = 2) {
  return numero.toLocaleString("ca-ES", { maximumFractionDigits: decimals });
}

function formataEuros(numero) {
  return numero.toLocaleString("ca-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
}

// Converteix hores decimals en un text llegible (p. ex. 1,75 h -> "1 h 45 min").
function formataTemps(hores) {
  const minutsTotals = Math.round(hores * 60);
  const h = Math.floor(minutsTotals / 60);
  const min = minutsTotals % 60;
  if (h === 0) return `${min} min`;
  if (min === 0) return `${h} h`;
  return `${h} h ${min} min`;
}

/* ============================================================
   1) Simulador del temps de càrrega
   ============================================================ */

const EFICIENCIA = 0.9;            // Un 10 % de l'energia es perd en la càrrega
const CONSUM_REFERENCIA = 17;      // kWh/100 km, per estimar l'autonomia guanyada
const LIMIT_CARREGA_RAPIDA = 80;   // % a partir del qual la càrrega ràpida s'alenteix
const DURADA_ANIMACIO = 4000;      // ms que dura l'animació, sigui quin sigui el temps real

let animacioEnCurs = null;         // identificador de requestAnimationFrame

/*
  Divideix la càrrega en trams amb una potència constant.
  - Carregadors de corrent altern (fins a 22 kW): un sol tram.
  - Càrrega ràpida (50 kW o més): fins al 80 % a tota potència i,
    a partir d'aquí, a un terç (la bateria es protegeix limitant la potència).
  Cada tram indica el % inicial, el % final i les hores que triga.
*/
function calculaTrams(capacitat, inicial, final, potencia) {
  const limit = potencia >= 50 ? LIMIT_CARREGA_RAPIDA : 100;
  const trams = [];

  function afegeixTram(desDe, fins, potenciaTram) {
    if (fins <= desDe) return;
    const energia = capacitat * (fins - desDe) / 100;
    trams.push({ desDe, fins, energia, hores: energia / (potenciaTram * EFICIENCIA) });
  }

  afegeixTram(inicial, Math.min(final, limit), potencia);
  afegeixTram(Math.max(inicial, limit), final, potencia / 3);
  return trams;
}

// Retorna el % de bateria quan han passat «hores» de càrrega.
function percentatgeEnElTemps(trams, hores) {
  let horesRestants = hores;
  for (const tram of trams) {
    if (horesRestants <= tram.hores) {
      return tram.desDe + (tram.fins - tram.desDe) * (horesRestants / tram.hores);
    }
    horesRestants -= tram.hores;
  }
  return trams[trams.length - 1].fins;
}

// Dibuixa la bateria amb un % concret: amplada, text i color.
function pintaBateria(percentatge) {
  const nivell = document.getElementById("bateria-nivell");
  const arrodonit = Math.round(percentatge);
  nivell.style.width = `${percentatge}%`;
  nivell.classList.toggle("nivell-baix", percentatge < 20);
  nivell.classList.toggle("nivell-mitja", percentatge >= 20 && percentatge < 50);
  document.getElementById("bateria-percent").textContent = `${arrodonit} %`;
  document.getElementById("text-bateria").textContent = `Bateria al ${arrodonit} %`;
}

// Llegeix i valida el formulari del simulador. Retorna les dades o null.
function llegeixSimulador() {
  const capacitat = validaCampNumeric("capacitat", "La capacitat");
  const inicial = Number(document.getElementById("percent-inicial").value);
  const final = Number(document.getElementById("percent-final").value);
  const potencia = Number(document.getElementById("potencia").value);

  const errorPercent = document.getElementById("error-percentatges");
  const percentatgesValids = final > inicial;
  errorPercent.textContent = percentatgesValids
    ? ""
    : "La càrrega final ha de ser més alta que la inicial.";

  document.getElementById("boto-simula").disabled = capacitat === null || !percentatgesValids;
  if (capacitat === null || !percentatgesValids) return null;
  return { capacitat, inicial, final, potencia };
}

// Atura l'animació si n'hi ha una en marxa.
function aturaAnimacio() {
  if (animacioEnCurs !== null) {
    cancelAnimationFrame(animacioEnCurs);
    animacioEnCurs = null;
  }
  document.getElementById("simulador").classList.remove("carregant");
}

// Torna la bateria al % inicial i buida els resultats.
function reiniciaSimulador() {
  aturaAnimacio();
  const inicial = Number(document.getElementById("percent-inicial").value);
  pintaBateria(inicial);
  document.getElementById("temps-simulat").textContent = "0 min";
  for (const id of ["res-energia", "res-temps", "res-km"]) {
    document.getElementById(id).textContent = "—";
  }
}

// Quan es mouen els controls lliscants: actualitza els valors i la bateria.
function enCanviarSimulador() {
  document.getElementById("valor-inicial").textContent = document.getElementById("percent-inicial").value;
  document.getElementById("valor-final").textContent = document.getElementById("percent-final").value;
  llegeixSimulador();
  reiniciaSimulador();
}

// Botó «Simula la càrrega»: calcula el temps, mostra els resultats i anima la bateria.
function simulaCarrega(event) {
  event.preventDefault();
  const dades = llegeixSimulador();
  if (dades === null) return;

  aturaAnimacio();
  const trams = calculaTrams(dades.capacitat, dades.inicial, dades.final, dades.potencia);
  let energiaTotal = 0;
  let horesTotals = 0;
  for (const tram of trams) {
    energiaTotal += tram.energia;
    horesTotals += tram.hores;
  }

  document.getElementById("res-energia").textContent = `${formataDecimal(energiaTotal, 1)} kWh`;
  document.getElementById("res-temps").textContent = formataTemps(horesTotals);
  document.getElementById("res-km").textContent = `${Math.round(energiaTotal / CONSUM_REFERENCIA * 100)} km`;

  // Animació: en 4 segons reals es recorre tot el temps de càrrega simulat.
  document.getElementById("simulador").classList.add("carregant");
  const inici = performance.now();

  function pas(ara) {
    const fraccio = Math.min((ara - inici) / DURADA_ANIMACIO, 1);
    const horesSimulades = horesTotals * fraccio;
    pintaBateria(percentatgeEnElTemps(trams, horesSimulades));
    document.getElementById("temps-simulat").textContent = formataTemps(horesSimulades);

    if (fraccio < 1) {
      animacioEnCurs = requestAnimationFrame(pas);
    } else {
      animacioEnCurs = null;
      document.getElementById("simulador").classList.remove("carregant");
    }
  }
  animacioEnCurs = requestAnimationFrame(pas);
}

function inicialitzaSimulador() {
  const formulari = document.getElementById("form-simulador");
  formulari.addEventListener("submit", simulaCarrega);
  document.getElementById("percent-inicial").addEventListener("input", enCanviarSimulador);
  document.getElementById("percent-final").addEventListener("input", enCanviarSimulador);
  document.getElementById("capacitat").addEventListener("input", enCanviarSimulador);
  document.getElementById("potencia").addEventListener("change", reiniciaSimulador);
  document.getElementById("boto-reinicia").addEventListener("click", reiniciaSimulador);
  enCanviarSimulador();
}

/* ============================================================
   2) Calculadora d'estalvi: elèctric vs. gasolina
   Cost anual = km/any × consum/100 × preu de l'energia.
   ============================================================ */

// Camps de la calculadora: id de l'input i nom que surt als missatges d'error.
const CAMPS_CALCULADORA = [
  { id: "km-any", nom: "El nombre de quilòmetres anuals" },
  { id: "consum-electric", nom: "El consum elèctric" },
  { id: "preu-kwh", nom: "El preu del kWh" },
  { id: "consum-gasolina", nom: "El consum de gasolina" },
  { id: "preu-litre", nom: "El preu del litre" }
];

// Valors inicials de cada camp (els que hi ha a l'HTML), per al botó «Valors per defecte».
const VALORS_PER_DEFECTE = {};

// Valida tots els camps. Retorna un objecte amb els números o null si n'hi ha cap d'erroni.
function llegeixCalculadora() {
  const dades = {};
  let totsValids = true;
  for (const camp of CAMPS_CALCULADORA) {
    const valor = validaCampNumeric(camp.id, camp.nom);
    if (valor === null) {
      totsValids = false;
    }
    dades[camp.id] = valor;
  }
  document.getElementById("boto-calcula").disabled = !totsValids;
  return totsValids ? dades : null;
}

// Fa els càlculs a partir de les dades validades.
function calculaEstalvi(dades) {
  const km = dades["km-any"];
  const costElectric = km * dades["consum-electric"] / 100 * dades["preu-kwh"];
  const costGasolina = km * dades["consum-gasolina"] / 100 * dades["preu-litre"];
  return {
    costElectric,
    costGasolina,
    estalvi: costGasolina - costElectric,
    cost100Electric: dades["consum-electric"] * dades["preu-kwh"],
    cost100Gasolina: dades["consum-gasolina"] * dades["preu-litre"]
  };
}

// Escriu els resultats a la pàgina i ajusta l'amplada de les barres.
function mostraEstalvi(resultat) {
  document.getElementById("cost-electric").textContent = formataEuros(resultat.costElectric);
  document.getElementById("cost-gasolina").textContent = formataEuros(resultat.costGasolina);

  // La barra més llarga ocupa el 100 % i l'altra és proporcional.
  const maxim = Math.max(resultat.costElectric, resultat.costGasolina);
  document.getElementById("barra-electric").style.width = `${(resultat.costElectric / maxim) * 100}%`;
  document.getElementById("barra-gasolina").style.width = `${(resultat.costGasolina / maxim) * 100}%`;

  const textEstalvi = document.getElementById("text-estalvi");
  const estalviAbsolut = Math.abs(resultat.estalvi);
  textEstalvi.classList.toggle("estalvi-negatiu", resultat.estalvi < 0);

  if (Math.round(resultat.estalvi) === 0) {
    textEstalvi.textContent = "Amb aquests valors, els dos cotxes costen pràcticament el mateix.";
  } else if (resultat.estalvi > 0) {
    const percentatge = (resultat.estalvi / resultat.costGasolina) * 100;
    textEstalvi.innerHTML =
      `Amb el cotxe elèctric t'estalvies <strong>${formataEuros(estalviAbsolut)} l'any</strong> ` +
      `(un ${formataDecimal(percentatge, 0)} % menys).`;
  } else {
    textEstalvi.innerHTML =
      `Amb aquests preus, el cotxe elèctric et costa <strong>${formataEuros(estalviAbsolut)} més l'any</strong>. ` +
      `Prova amb una tarifa nocturna o carregant a casa.`;
  }

  // Si l'elèctric surt més car, l'«estalvi» es mostra amb signe negatiu.
  const signe = resultat.estalvi < 0 ? "−" : "";
  document.getElementById("estalvi-mes").textContent = signe + formataEuros(estalviAbsolut / 12);
  document.getElementById("estalvi-5anys").textContent = signe + formataEuros(estalviAbsolut * 5);
  document.getElementById("cost-100km").textContent =
    `${formataDecimal(resultat.cost100Electric)} € vs. ${formataDecimal(resultat.cost100Gasolina)} €`;
}

// Buida els resultats (quan hi ha algun camp erroni).
function buidaEstalvi() {
  for (const id of ["cost-electric", "cost-gasolina", "estalvi-mes", "estalvi-5anys", "cost-100km"]) {
    document.getElementById(id).textContent = "—";
  }
  document.getElementById("barra-electric").style.width = "0";
  document.getElementById("barra-gasolina").style.width = "0";
  const textEstalvi = document.getElementById("text-estalvi");
  textEstalvi.classList.remove("estalvi-negatiu");
  textEstalvi.textContent = "Corregeix els camps marcats en vermell per veure el resultat.";
}

// Botó «Calcula l'estalvi» i canvis en qualsevol camp: es recalcula al moment.
function actualitzaCalculadora(event) {
  if (event) {
    event.preventDefault();
  }
  const dades = llegeixCalculadora();
  if (dades === null) {
    buidaEstalvi();
    return;
  }
  mostraEstalvi(calculaEstalvi(dades));
}

// Botó «Valors per defecte»: torna a posar els valors inicials i recalcula.
function restauraCalculadora() {
  for (const camp of CAMPS_CALCULADORA) {
    document.getElementById(camp.id).value = VALORS_PER_DEFECTE[camp.id];
  }
  actualitzaCalculadora();
}

function inicialitzaCalculadora() {
  for (const camp of CAMPS_CALCULADORA) {
    const input = document.getElementById(camp.id);
    VALORS_PER_DEFECTE[camp.id] = input.value;
    input.addEventListener("input", () => actualitzaCalculadora());
  }
  document.getElementById("form-calculadora").addEventListener("submit", actualitzaCalculadora);
  document.getElementById("boto-esborra").addEventListener("click", restauraCalculadora);
  actualitzaCalculadora();
}

/* ============================================================
   Inicialització
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  inicialitzaSimulador();
  inicialitzaCalculadora();
});
