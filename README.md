# Càrrega Elèctrica · Projecte final PAI 2026-2027

Projecte final de **Programació d'Aplicacions a Internet** (UAB, Grau de Gestió de Ciutats Intel·ligents i Sostenibles).

**Equip:** Daniel Tormo Martín · Gerard Rios Gomez · Joan German Pomes

**Temàtica (parts 3 i 4):** *Càrrega Elèctrica — Guia per passar-se a la mobilitat elèctrica a la ciutat*.

## Estructura

| Carpeta | Part | Com s'executa |
|---|---|---|
| `part1-formulari/` | 1 · Formulari i validacions | Obre `index.html` al navegador |
| `part2-accidents/` | 2 · Dades obertes d'accidents | Obre `index.html` i carrega el CSV de 2025 |
| `part3-wordpress/` | 3 · Web a WordPress.com | URL: https://carregaelectricapai.wordpress.com |
| `part4-web/` | 4 · Web HTML/CSS/JS | Obre `index.html` al navegador |
| `docs/` | Enunciat del projecte (PDF) | — |

## Estat (Lliurament 2 · 04/12/2026)

**Part 1:** el formulari té tots els camps, la validació progressiva (els camps següents queden bloquejats fins que l'actual és correcte), mostrar/ocultar contrasenya, els botons Esborrar i Enviar i el resum sense contrasenyes. No es fa servir cap expressió regular. Pendent: més proves i retocs visuals.

**Part 2:** els quatre apartats funcionen: 2.1 (total de registres), 2.2 (dia de la setmana amb més accidents), 2.3 (llista HTML d'accidents per districte, ordenada de més a menys i amb el districte desconegut −1) i 2.4 (selector de `creaFormulari()` amb un `eventListener` que mostra el total del districte triat).

**Part 3:** lloc publicat a WordPress.com amb el tema Twenty Twenty-Five i títol personalitzat. Té 5 pàgines al menú (Inici, Com funciona?, On es carrega?, Ajudes i ZBE i Notícies), 2 categories pròpies (Recàrrega, Ajudes i normativa) i 3 entrades amb text i imatges d'Openverse amb llicència lliure.

**Part 4:** 5 pàgines amb el mateix menú responsive (menú hamburguesa en mòbil). Enllaços i vista en mòbil revisats.

- **Inici:** presentació i targetes cap a cada secció.
- **Com funciona:** peces del cotxe elèctric, autonomia, taula de tipus de càrrega, connectors en pestanyes interactives (clic i fletxes del teclat) i comparativa amb la combustió.
- **On carregar:** mapa interactiu de Barcelona amb els 134 punts de recàrrega públics d'Endolla Barcelona, filtres per tipus de càrrega, ubicació i adreça, un comptador i un llistat que centra el mapa en el punt triat.
- **Ajudes i ZBE:** etiqueta 0, ZBE Rondes, ajudes i bonificacions, opcions per a qui no té garatge i mites en preguntes desplegables fetes amb JavaScript.
- **Eines:** simulador del temps de càrrega (capacitat, % inicial i final, potència del carregador) amb bateria animada; en càrrega ràpida, la potència baixa a partir del 80 %. Calculadora d'estalvi elèctric vs. gasolina (km/any, kWh/100 km, €/kWh, l/100 km, €/litre) amb validació dels camps, cost anual de cada opció, barres comparatives i estalvi al mes, en 5 anys i per 100 km.

> El mapa necessita connexió a internet per carregar Leaflet i el fons cartogràfic. Si no n'hi ha, els filtres i el llistat continuen funcionant.

## Origen del codi de la part 2

Els fitxers `index.html`, `js/script.js`, `css/style.css` i `dades/README.md` provenen del repositori del professorat [MarcEsteve/projecte-final-pai](https://github.com/MarcEsteve/projecte-final-pai) (commit `bb299cb`) i no s'han modificat. El codi propi de l'equip és a `js/estudiants.js` i `css/estudiants.css`.

Dades: [Open Data BCN · Accidents segons causa conductor](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/accidents_causa_conductor_gu_bcn), fitxer de 2025. El CSV no s'inclou al repositori.

## Recursos externs de la part 4

- [Leaflet 1.9.4](https://leafletjs.com) (llicència BSD-2), llibreria de mapes carregada des d'unpkg amb comprovació d'integritat.
- Mapa de fons topogràfic de l'[Institut Cartogràfic i Geològic de Catalunya](https://www.icgc.cat/).
- Punts de recàrrega: [Open Data BCN · Informació ampliada dels punts de recàrrega](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/informacio-punts-recarrega-electric), fitxer del 3r trimestre de 2026 (CC BY 4.0). Està simplificat a `part4-web/js/dades-punts-recarrega.js` i es desa com a `.js` perquè funcioni obrint la web en local.

## Ús d'IA

S'ha utilitzat Claude Code com a eina de suport per generar i revisar codi. L'equip ha revisat i entén el codi lliurat.
