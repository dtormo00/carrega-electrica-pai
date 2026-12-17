# Càrrega Elèctrica · Projecte final PAI 2026-2027

Projecte final de **Programació d'Aplicacions a Internet** (UAB, Grau de Gestió de Ciutats Intel·ligents i Sostenibles).

**Equip:** Daniel Tormo Martín · Gerard Rios Gomez · Joan German Pomes

**Temàtica (parts 3 i 4):** *Càrrega Elèctrica — Guia per passar-se a la mobilitat elèctrica a la ciutat*.

## Enllaços

| Què | Enllaç |
|---|---|
| Repositori | https://github.com/dtormo00/carrega-electrica-pai |
| Part 3 · Web WordPress.com | https://carregaelectricapai.wordpress.com |
| Part 4 · Web HTML/CSS/JS publicada | https://dtormo00.github.io/carrega-electrica-pai/part4-web/ |
| Part 1 · Formulari publicat | https://dtormo00.github.io/carrega-electrica-pai/part1-formulari/ |
| Part 2 · Anàlisi d'accidents publicada | https://dtormo00.github.io/carrega-electrica-pai/part2-accidents/ |

## Com s'executa

No cal servidor ni instal·lar res: n'hi ha prou d'obrir els fitxers al navegador.

| Carpeta | Part | Com s'executa |
|---|---|---|
| `part1-formulari/` | 1 · Formulari i validacions | Obre `index.html` |
| `part2-accidents/` | 2 · Dades obertes d'accidents | Obre `index.html` i selecciona el CSV de 2025 (vegeu més avall) |
| — | 3 · Web a WordPress.com | No té codi al repositori: és a l'enllaç de dalt |
| `part4-web/` | 4 · Web HTML/CSS/JS | Obre `index.html` |
| `docs/` | Enunciat del projecte (PDF) | — |

## Fitxers de cada part

**Part 1 · Formulari**
- `index.html`: estructura del formulari.
- `css/formulari.css`: estils.
- `js/formulari.js`: validació progressiva de tots els camps (sense expressions regulars), mostrar/ocultar contrasenya, Esborrar i Enviar amb resum.

**Part 2 · Accidents**
- `js/estudiants.js`: exercicis 2.1, 2.2, 2.3 i 2.4 i la connexió amb el menú.
- `css/estudiants.css`: estils propis dels resultats (2.5).
- `index.html`, `js/script.js`, `css/style.css` i `dades/README.md`: fitxers del professorat, sense modificar.

**Part 4 · Web**
- `index.html` i `html/`: les 5 pàgines (Inici, Com funciona, On carregar, Ajudes i ZBE, Calculadora).
- `css/`: `estils.css` (comú a totes les pàgines i responsive), `contingut.css`, `mapa.css` i `eines.css`.
- `js/`: `menu.js` (menú mòbil), `pestanyes.js` (connectors), `faq.js` (mites desplegables), `mapa.js` i `dades-punts-recarrega.js` (mapa), `eines.js` (simulador i calculadora).
- `img/`: logotip i il·lustració (SVG).

## Estat (lliurament final)

**Part 1:** completa. Tots els camps de l'enunciat amb validació mentre s'escriu i en enviar; els camps es desbloquegen en ordre quan l'anterior és correcte; nom en majúscules, mostrar/ocultar les dues contrasenyes, Esborrar i resum final sense contrasenyes. No es fa servir cap expressió regular.

**Part 2:** completa. 2.1 (total de registres), 2.2 (dia de la setmana amb més accidents, amb taula de tots els dies), 2.3 (llista HTML d'accidents per districte, de més a menys, que tracta el codi −1 com a districte desconegut), 2.4 (selector de `creaFormulari()` amb un `eventListener` que mostra el total del districte triat) i 2.5 (estils propis a `estudiants.css`).

**Part 3:** lloc publicat a WordPress.com (pla gratuït, tema Twenty Twenty-Five) amb títol i lema personalitzats, 5 pàgines al menú (Inici, Com funciona?, On es carrega?, Ajudes i ZBE i Notícies), 2 categories pròpies (Recàrrega, Ajudes i normativa) i 3 entrades amb text i imatges d'Openverse amb llicència lliure.

**Part 4:** completa. 5 pàgines amb el mateix menú responsive (menú hamburguesa en mòbil):

- **Inici:** presentació i targetes cap a cada secció.
- **Com funciona:** peces del cotxe elèctric, autonomia, taula de tipus de càrrega, connectors en pestanyes interactives (clic i fletxes del teclat) i comparativa amb la combustió.
- **On carregar:** mapa interactiu de Barcelona amb els 134 punts de recàrrega públics d'Endolla Barcelona, filtres per tipus de càrrega, ubicació i adreça, un comptador i un llistat que centra el mapa en el punt triat.
- **Ajudes i ZBE:** etiqueta 0, ZBE Rondes, ajudes i bonificacions, opcions per a qui no té garatge i mites en preguntes desplegables fetes amb JavaScript.
- **Calculadora:** simulador del temps de càrrega amb bateria animada (en càrrega ràpida, la potència baixa a partir del 80 %) i calculadora d'estalvi elèctric vs. gasolina amb validació dels camps, cost anual, barres comparatives i estalvi al mes, en 5 anys i per 100 km.

> El mapa necessita connexió a internet per carregar Leaflet i el fons cartogràfic. Si no n'hi ha, els filtres i el llistat continuen funcionant.

## Origen del codi de la part 2

Els fitxers `index.html`, `js/script.js`, `css/style.css` i `dades/README.md` provenen del repositori del professorat [MarcEsteve/projecte-final-pai](https://github.com/MarcEsteve/projecte-final-pai) (commit `bb299cb`) i no s'han modificat. El codi propi de l'equip és a `js/estudiants.js` i `css/estudiants.css`.

Dades: [Open Data BCN · Accidents segons causa conductor](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/accidents_causa_conductor_gu_bcn), fitxer de 2025. El CSV no s'inclou al repositori: s'ha de descarregar del portal i seleccionar-lo a la pàgina.

## Recursos externs de la part 4

- [Leaflet 1.9.4](https://leafletjs.com) (llicència BSD-2), llibreria de mapes carregada des d'unpkg amb comprovació d'integritat.
- Mapa de fons topogràfic de l'[Institut Cartogràfic i Geològic de Catalunya](https://www.icgc.cat/).
- Punts de recàrrega: [Open Data BCN · Informació ampliada dels punts de recàrrega](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/informacio-punts-recarrega-electric), fitxer del 3r trimestre de 2026 (CC BY 4.0). Està simplificat a `part4-web/js/dades-punts-recarrega.js` i es desa com a `.js` perquè funcioni obrint la web en local.

## Ús d'IA

S'ha utilitzat Claude (Anthropic) com a eina de suport per generar i revisar codi i textos. L'equip ha revisat, provat i entén el codi lliurat.
