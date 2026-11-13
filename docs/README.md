# Trencant L'anell

Web informativa i joc interactiu sobre els **matrimonis forçats**, pensada per a persones joves que puguin estar vivint una situació de pressió familiar, i per a les persones del seu entorn. La web explica què és un matrimoni forçat, com reconèixer els senyals de risc, què diu la llei i com demanar ajuda de manera segura. També inclou un joc, **«El xat que no hauries d'ignorar»**, per practicar com reaccionar i on buscar suport.

La web està disponible en **català** i en **castellà**.

> Projecte interdisciplinari. Autoria i curs: _(afegeix aquí els noms i el centre)_

---

## Contingut

1. [Com veure la web](#1-com-veure-la-web)
2. [Estructura del repositori](#2-estructura-del-repositori)
3. [Com funciona cada part](#3-com-funciona-cada-part)
4. [El joc, pas a pas](#4-el-joc-pas-a-pas)
5. [Com fer canvis habituals](#5-com-fer-canvis-habituals)
6. [Seguretat i privacitat](#6-seguretat-i-privacitat)
7. [Disseny i accessibilitat](#7-disseny-i-accessibilitat)
8. [Pendents i coses a tenir en compte](#8-pendents-i-coses-a-tenir-en-compte)

---

## 1. Com veure la web

No cal instal·lar res: és HTML, CSS i JavaScript pur, sense llibreries ni procés de compilació.

- **Opció ràpida:** obre `frontend/index.html` amb el navegador. Et redirigeix a la versió en català.
- **Amb servidor local (recomanat):** a VS Code, instal·la l'extensió _Live Server_ i fes clic dret a `frontend/index.html` → _Open with Live Server_.
- **Amb Python:** des de la carpeta `frontend`, executa `python -m http.server 8000` i obre `http://localhost:8000`.

> La tipografia (Afacad) es carrega des de Google Fonts, així que cal connexió a internet perquè es vegi igual. Sense connexió s'utilitza la lletra del sistema.

---

## 2. Estructura del repositori

```
projecte-interdisciplinar-landing-page/
├── docs/                      ← documentació del projecte
├── frontend/                  ← tota la web
│   ├── index.html             ← pàgina d'entrada: redirigeix a ca/main.html
│   ├── ca/                    ← versió en català
│   │   ├── main.html          ← pàgina principal (informació)
│   │   └── joc.html           ← pàgina del joc
│   ├── es/                    ← versió en castellà (mateixa estructura)
│   │   ├── main.html
│   │   └── joc.html
│   └── assets/                ← recursos compartits per als dos idiomes
│       ├── css/
│       │   ├── main.css       ← estils de la pàgina principal
│       │   ├── jocweb.css     ← estils base de la pàgina del joc
│       │   └── joc.css        ← estils del joc en si (xat, cartes, botons)
│       ├── img/
│       │   ├── logo.svg
│       │   ├── primerFons.png ← il·lustració de la portada
│       │   └── fonsJoc.png    ← fons de la capçalera del joc
│       └── js/
│           ├── methods.js     ← funcions compartides (sortida ràpida, idioma)
│           ├── main.js        ← lògica de la pàgina principal
│           ├── xat.js         ← mecànica del joc
│           └── data/
│               ├── xat-data-ca.js ← guió del joc en català
│               └── xat-data-es.js ← guió del joc en castellà
└── README.md
```

**Idea clau:** cada idioma té la seva carpeta amb els HTML (que contenen els textos), però **comparteixen el mateix CSS, imatges i JavaScript**. Així un canvi d'estil o de funcionament s'aplica als dos idiomes alhora, i només cal traduir els textos.

Per això els HTML de `ca/` i `es/` carreguen els recursos amb `../assets/...` (surten una carpeta cap amunt).

---

## 3. Com funciona cada part

### Pàgina principal (`main.html`)

És una _landing page_ d'una sola pàgina, dividida en seccions. Cada secció té un `id` que serveix per navegar-hi:

| id de la secció         | Contingut                      |
| ----------------------- | ------------------------------ |
| `que-es`                | Què és un matrimoni forçat     |
| `per-que-es-produeixen` | Causes                         |
| `video`                 | Vídeo informatiu               |
| `diferencia`            | Matrimoni concertat vs. forçat |
| `a-qui-afecta`          | A qui afecta                   |
| `situacio-de-risc`      | Senyals de risc                |
| `consequencies`         | Conseqüències                  |
| `llei`                  | Què diu la llei (Catalunya)    |
| `com-demanar-ajuda`     | Telèfons i serveis de suport   |
| `navega-amb-seguretat`  | Consells de privacitat         |

La capçalera és fixa (_sticky_) i conté: el logo, el desplegable **Sobre nosaltres** (porta a cada secció), el botó que porta al joc, el selector d'**idioma** i el botó **Esc** de sortida ràpida.

### `methods.js` — funcions compartides

Es carrega a totes les pàgines.

- `quickExit()` / `initSortidaRapida()`: **sortida ràpida**. En clicar el botó _Esc_ o prémer la tecla `Esc`, la pàgina es buida a l'instant i es redirigeix a una web neutra (`EXIT_URL`) amb `location.replace`, de manera que **no es pot tornar enrere** amb el navegador i no s'obre cap pestanya nova.
- `initSelectorIdioma()`: quan es canvia el desplegable d'idioma, navega a l'adreça que té l'`<option>` al seu `value` (p. ex. `../es/main.html`).

### `main.js` — pàgina principal

- Botons amb `data-href="..."`: porten a una altra pàgina (p. ex. el botó del joc).
- Botons amb `data-scroll="id-de-seccio"`: fan scroll suau fins a aquella secció (`scrollASeccio`). La funció calcula l'alçada real de la capçalera perquè no tapi el títol, i mou el focus a la secció per al teclat i els lectors de pantalla.
- Desplegable «Sobre nosaltres»: porta a la secció triada i es reinicia perquè es pugui tornar a triar la mateixa.

### CSS

| Fitxer       | S'aplica a  | Què fa                                                                                      |
| ------------ | ----------- | ------------------------------------------------------------------------------------------- |
| `main.css`   | `main.html` | Tot l'estil de la pàgina principal                                                          |
| `jocweb.css` | `joc.html`  | Base de la pàgina del joc (capçalera, botons, hero, peu) amb el mateix estil que `main.css` |
| `joc.css`    | `joc.html`  | Estil del joc en si. **S'ha de carregar després de `jocweb.css`**                           |

Paleta principal: crema `#fff7eb` / `#fdf3e3`, taronja `#faa43f`, corall `#ff8760` / `#f26659`, blau fosc `#1f2238` per al text i vermell `#c0283d` per al botó de sortida.

---

## 4. El joc, pas a pas

### Què veu la persona que juga

1. **Pantalla d'inici:** una introducció, un avís per sortir amb `Esc` i la tria de personatge. Hi ha **dos personatges, cadascun amb la seva història**:
   - **Zuri**: la Zuri t'escriu pel xat i tu li respons (4 escenes).
   - **Hanna**: història en primera persona, la protagonista ets tu (5 escenes).
2. **Escenes:** en cada una es llegeix el context, es tria una resposta i es mostra el resultat i una nota que explica **quina era la resposta més adequada i per què**.
3. **Escena final:** si es tria una resposta inadequada, es bloqueja aquella opció i es poden provar les altres. Quan se'n tria una d'adequada, surt l'explicació, l'aprenentatge i el missatge de final, i es pot **tornar a jugar** (torna a la pantalla d'inici per triar personatge).

El joc **no desa res**: ni respostes ni progrés. En recarregar la pàgina es torna a començar.

### Com està fet

El joc separa les **dades** (què diu la història) de la **mecànica** (com funciona):

- `data/xat-data-XX.js` conté només textos, en forma d'arrays i objectes.
- `xat.js` llegeix aquestes dades i construeix la pantalla amb JavaScript (`createElement` i `textContent`; mai `innerHTML` amb textos).

Per això es pot canviar o traduir el guió sense tocar la mecànica, i el mateix `xat.js` serveix per a tots els idiomes.

### Estructura de les dades (`xat-data-XX.js`)

| Variable            | Què conté                                                              |
| ------------------- | ---------------------------------------------------------------------- |
| `XAT_INTRO`         | Paràgrafs de la introducció (`paragrafs`) i l'avís de sortida (`avis`) |
| `XAT_TEXTOS`        | Textos fixos: «Escena», «de», «Continua», «Tornar a jugar»             |
| `XAT_ESCENES_HANNA` | Escenes de la història de la Hanna                                     |
| `XAT_ESCENES_ZURI`  | Escenes de la història de la Zuri                                      |
| `XAT_PERSONATGES`   | Llista de personatges triables: lliga cada un amb les seves escenes    |

Cada **escena** és un objecte així:

```js
{
  titol: "El meu futur",               // títol de l'escena
  context: "Tot comença a casa...",    // línia de context
  text: "Estic a casa i sento...",     // narració o missatge rebut
  pregunta: "Què faig?",
  opcions: [
    {
      lletra: "A",
      text: "No hi dono gaire importància.",
      resultat: "Encara no sé què passarà..."   // què passa si es tria aquesta
    },
    // ... més opcions
  ],
  nota: "Resposta més adequada: C. ..."          // opcional: explicació després de triar
}
```

L'**última escena** d'una història afegeix a més:

```js
  correcta: "BDE",          // lletres adequades (pot ser una sola: "D")
  explicacio: "...",        // per què són adequades
  aprenentatge: "...",      // frase d'aprenentatge
  fi: "Fi del joc: ..."     // missatge de tancament
```

> **Important:** l'existència de `correcta` és el que activa el mode «escena final» (es pot reintentar fins encertar). Només l'última escena de cada història l'ha de tenir.

Cada **personatge** a `XAT_PERSONATGES`:

```js
{
  nom: "Zuri",
  color: "#faa43f",        // color de l'avatar
  nomJo: "Tu",             // nom que surt damunt de les respostes del jugador
  resum: "Text de la carta...",
  escenes: XAT_ESCENES_ZURI
}
```

### Funcions de `xat.js`

| Funció                                         | Què fa                                                                                             |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `construirInici()`                             | Pinta la introducció i les cartes de personatge                                                    |
| `triarPersonatge()` / `desseleccionarCartes()` | Gestionen la carta triada                                                                          |
| `mostrarEscena(i)`                             | Pinta l'escena `i` i les seves opcions                                                             |
| `triar(e, o, boto)`                            | Reacciona a una resposta: mostra resultat i nota                                                   |
| `acabar(e)`                                    | Mostra el final i el botó de tornar a jugar                                                        |
| `mostrarInici()`                               | Torna a la pantalla d'inici                                                                        |
| `afegir(text, tipus)`                          | Afegeix una bombolla al xat (`titol`, `context`, `narracio`, `pregunta`, `jo`, `resultat`, `nota`) |
| `crearBoto()` / `crearSpan()`                  | Ajudes per crear elements                                                                          |

Cada tipus de bombolla té la seva classe CSS (`.xat-narracio`, `.xat-jo`, `.xat-nota`...) a `joc.css`.

---

## 5. Com fer canvis habituals

**Canviar un text de la web:** edita-lo al HTML de cada idioma (`ca/main.html` i `es/main.html`). Recorda fer el canvi als dos.

**Canviar un text o una resposta del joc:** edita `xat-data-ca.js` i `xat-data-es.js`.

**Afegir una escena:** afegeix un objecte nou a l'array de la història (abans de l'última escena, que és la que té `correcta`). La barra de progrés i el «Escena X de Y» s'actualitzen sols.

**Afegir un personatge:**

1. Escriu el seu array d'escenes (p. ex. `XAT_ESCENES_NOM`).
2. Afegeix-lo a `XAT_PERSONATGES` amb `nom`, `color`, `nomJo`, `resum` i `escenes`.
3. Fes-ho als fitxers de tots els idiomes.

**Canviar la web de sortida ràpida:** modifica `EXIT_URL` a `methods.js`.

**Afegir un idioma nou (p. ex. anglès):**

1. Copia la carpeta `es/` com `en/` i tradueix els textos dels HTML.
2. Copia `xat-data-es.js` com `xat-data-en.js`, tradueix'l i canvia el `<script>` de `en/joc.html` perquè el carregui.
3. Afegeix un `<option>` nou al desplegable d'idioma de **totes** les pàgines, amb el `value` apuntant a la pàgina corresponent (p. ex. `../en/main.html`).

**Actualitzar telèfons i serveis:** són a la secció `com-demanar-ajuda` de `main.html` (a cada idioma). Convé revisar-los de tant en tant.

---

## 6. Seguretat i privacitat

Com que el tema és sensible, la web està pensada perquè una persona pugui consultar-la amb discreció:

- **Sortida ràpida** (botó _Esc_ o tecla `Esc`) disponible a totes les pàgines.
- **No es desa res**: ni cookies, ni `localStorage`, ni progrés del joc.
- **Sense rastrejadors ni xarxes socials incrustades.**
- La secció _Navegar amb seguretat_ recomana usar finestra d'incògnit, esborrar l'historial i vigilar els dispositius compartits.
- Els textos del joc es pinten amb `textContent`, no amb `innerHTML`.

> La sortida ràpida no esborra l'historial del navegador: ho explica la mateixa web a la secció de seguretat.

---

## 7. Disseny i accessibilitat

- **Responsive:** adaptada a mòbil (la capçalera salta de fila i el hero canvia de disposició sota 800 px).
- **Teclat:** tots els botons i desplegables tenen un anell de focus doble visible; les cartes de personatge són botons amb `aria-pressed`.
- **Lectors de pantalla:** el xat té `role="log"` i `aria-live="polite"`; en navegar a una secció, el focus hi va.
- **Moviment reduït:** si el sistema ho demana (`prefers-reduced-motion`), el scroll no és animat.
- **Contrast:** el joc s'ha fet sobre fons blanc perquè les bombolles es distingeixin bé.

---

## 8. Pendents i coses a tenir en compte

- La secció **Vídeo informatiu** (`#video`) té text però encara no té cap vídeo incrustat.
- L'opció **Recursos** del desplegable «Sobre nosaltres» apunta a un `id="recursos"` que **encara no existeix** a la pàgina; ara mateix no fa res.
- **Google Fonts** es carrega des d'un servidor extern de Google. Si es vol garantir al 100 % que no hi hagi connexions a tercers (com diu el peu de pàgina), es pot descarregar la tipografia i servir-la des de `assets/`.
- Les adreces de la **Fundació Valentes i Acompanyades** apareixen com a Girona a la web i com a Salt al text del joc; convé unificar-ho.
- Cal revisar periòdicament que els **telèfons i serveis** continuïn vigents.
- Les traduccions al castellà s'han de mantenir en sincronia amb les catalanes quan es modifiqui qualsevol text.

---

## Si estàs en perill ara mateix

Truca al **112** (emergències) o al **088** (Mossos d'Esquadra). La **Línia d'atenció a les violències masclistes** és el **900 900 120** (gratuïta, confidencial i 24 h).
