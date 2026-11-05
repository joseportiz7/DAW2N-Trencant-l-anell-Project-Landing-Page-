// Fa que qualsevol botó amb data-href naveguï a aquesta pàgina en clicar-lo
// Petit fix per a que el boto de la web principal funcioni bé.
document.querySelectorAll('[data-href]').forEach(function (boto) {
    boto.addEventListener('click', function () {
        window.location.href = boto.dataset.href;
    });
});

let exiting = false; // evita que s'executi més d'un cop (p. ex. si es manté premuda la tecla Esc)
const EXIT_URL = "https://www.eltiempo.es"; // canvia-ho per la pàgina neutra que prefereixis

document.getElementById("quick-exit").addEventListener("click", quickExit);

function quickExit() {
  if (exiting) return;
  exiting = true;
  // Buida la pàgina al moment, per si la càrrega de la nova triga
  document.body.innerHTML = "";
  document.title = "";
  // Només substituïm la pestanya actual: NO s'obre cap finestra nova.
  window.location.replace(EXIT_URL);
}

document.getElementById("quick-exit").addEventListener("click", quickExit);

// Llegim la tecla i sortim de la web
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") quickExit();
});

// Selector d'idioma: de moment només és una base.
// Quan hi hagi traduccions, aquí es redirigirà a /ca/, /es/, /en/ o es carregaran textos.