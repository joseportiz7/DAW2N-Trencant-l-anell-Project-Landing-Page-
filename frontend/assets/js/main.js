// Fa que qualsevol botó amb data-href naveguï a aquesta pàgina en clicar-lo
// Petit fix per a que el boto de la web principal funcioni bé.
document.querySelectorAll("[data-href]").forEach(function (boto) {
  boto.addEventListener("click", function () {
    window.location.href = boto.dataset.href;
  });
});

// Botons amb data-scroll="id-de-la-secció"
document.querySelectorAll("[data-scroll]").forEach(function (boto) {
  boto.addEventListener("click", function () {
    scrollASeccio(boto.dataset.scroll);
  });
});

// Fem la crida al mètode per al botó d'exit de la web
initSortidaRapida();

// Selector d'idioma: de moment només és una base.
// Quan hi hagi traduccions, aquí es redirigirà a /ca/, /es/, /en/ o es carregaran textos.

// Desplaça la pàgina fins a la secció amb aquest id.
// La capçalera és fixa i en mòbil fa més alçada (salta de fila), així que
// es calcula el marge de dalt a cada clic perquè no tapi el títol de la secció.
function scrollASeccio(id) {
  var seccio = document.getElementById(id);
  if (!seccio) return; // si la secció encara no existeix, no fem res

  var capcalera = document.querySelector("header");
  document.documentElement.style.scrollPaddingTop =
    capcalera.offsetHeight + 12 + "px";

  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  seccio.scrollIntoView({
    behavior: reduit ? "auto" : "smooth",
    block: "start",
  });

  // Mou el focus a la secció perquè el teclat i els lectors de pantalla hi vagin
  seccio.setAttribute("tabindex", "-1");
  seccio.focus({ preventScroll: true });
}

// Desplegable "Sobre nosaltres": va a la secció triada i es reinicia
// perquè es pugui tornar a triar la mateixa opció.
var desplegable = document.getElementById("desp-header-sobrenos");
if (desplegable) {
  desplegable.addEventListener("change", function () {
    scrollASeccio(desplegable.value);
    desplegable.value = "";
  });
}

// Selector d'idioma: de moment només és una base.
// Quan hi hagi traduccions, aquí es redirigirà a /ca/, /es/, /en/ o es carregaran textos.
