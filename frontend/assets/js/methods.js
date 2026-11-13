// Funcions compartides entre pàgines.
// Cada pàgina carrega aquest fitxer i crida només el que necessita.

var EXIT_URL = "https://www.eltiempo.es"; // canvia-ho per la pàgina neutra que prefereixis
var sortint = false; // evita que s'executi més d'un cop (p. ex. si es manté premuda la tecla Esc)

function quickExit() {
  if (sortint) return;
  sortint = true;
  // Buida la pàgina al moment, per si la càrrega de la nova triga
  document.body.innerHTML = "";
  document.title = "";
  // Només substituïm la pestanya actual: NO s'obre cap finestra nova.
  window.location.replace(EXIT_URL);
}

// Funció per a sortir del joc, li fem la crida desde xat.js
function initSortidaRapida() {
  var boto = document.getElementById("quick-exit");
  if (boto) boto.addEventListener("click", quickExit);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") quickExit();
  });
}

// Selector d'idioma: en canviar-lo, anem a la pàgina de l'altre idioma.
// Cada <option> té al value l'adreça de la seva pàgina (p. ex. main-es.html).
function initSelectorIdioma() {
  var desplegable = document.getElementById("desp-header-language");
  if (!desplegable) return;
  desplegable.addEventListener("change", function () {
    window.location.href = desplegable.value;
  });
}
