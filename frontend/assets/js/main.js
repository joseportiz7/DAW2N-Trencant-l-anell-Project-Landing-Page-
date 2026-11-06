// Fa que qualsevol botó amb data-href naveguï a aquesta pàgina en clicar-lo
// Petit fix per a que el boto de la web principal funcioni bé.
document.querySelectorAll("[data-href]").forEach(function (boto) {
  boto.addEventListener("click", function () {
    window.location.href = boto.dataset.href;
  });
});

initSortidaRapida();

// Selector d'idioma: de moment només és una base.
// Quan hi hagi traduccions, aquí es redirigirà a /ca/, /es/, /en/ o es carregaran textos.
