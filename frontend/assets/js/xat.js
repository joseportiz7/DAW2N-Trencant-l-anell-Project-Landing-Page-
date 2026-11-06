// Inici del joc

// Aquest fitxer és la mecànica principal feta servir a la pagina del joc, fem servir el fitxer xat-data.js
// per indexar el contingut de la historia a partir de la informació de l'array que ens proporciona

(function () {
  "use strict";

  // Variables del context
  var escenes = XAT_ESCENES;
  var fil = document.getElementById("xat-fil");
  var opcions = document.getElementById("xat-opcions");
  var progresText = document.getElementById("xat-progres-text");
  var barra = document.getElementById("xat-barra");
  var index = 0;

  // Funcionament del joc en general
  function afegir(text, tipus) {
    var p = document.createElement("p");
    p.className = "xat-bombolla xat-" + tipus;
    p.textContent = text; // textContent: mai innerHTML amb textos
    fil.appendChild(p);
    fil.scrollTop = fil.scrollHeight;
  }

  function crearBoto(text, classe, alClicar) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = classe;
    b.textContent = text;
    b.addEventListener("click", alClicar);
    return b;
  }

  function mostrarEscena(i) {
    var e = escenes[i];
    index = i;
    fil.textContent = "";
    opcions.textContent = "";

    progresText.textContent = "Escena " + (i + 1) + " de " + escenes.length;
    barra.style.width = ((i + 1) / escenes.length) * 100 + "%";

    afegir(e.titol, "titol");
    afegir(e.context, "context");
    afegir(e.text, "narracio");
    afegir(e.pregunta, "pregunta");

    e.opcions.forEach(function (o) {
      var b = crearBoto(
        o.lletra + ". " + o.text,
        "joc-resposta xat-opcio",
        function () {
          triar(e, o, b);
        },
      );
      opcions.appendChild(b);
    });
  }

  function triar(e, o, boto) {
    afegir(o.lletra + ". " + o.text, "jo");
    afegir(o.resultat, "resultat");

    // Escena final: només avança amb la resposta correcta
    if (e.correcta) {
      if (o.lletra === e.correcta) {
        boto.classList.add("correcte");
        acabar(e);
      } else {
        boto.classList.add("incorrecte");
        boto.disabled = true; // pot provar les altres
      }
      return;
    }

    // Escenes normals: bloqueja opcions i mostra "Continua"
    Array.prototype.forEach.call(opcions.children, function (b) {
      b.disabled = true;
    });
    boto.classList.add("seleccionada");
    if (e.nota) afegir(e.nota, "nota");

    opcions.textContent = "";
    var seguent = crearBoto("Continua", "btn btn-primary", function () {
      mostrarEscena(index + 1);
    });
    opcions.appendChild(seguent);
    seguent.focus();
  }

  // Acabar per a sortir del joc
  function acabar(e) {
    afegir(e.explicacio, "nota");
    afegir(e.aprenentatge, "resultat");
    afegir(e.fi, "nota");

    opcions.textContent = "";
    var reinicia = crearBoto("Tornar a jugar", "btn btn-primary", function () {
      mostrarEscena(0);
    });
    opcions.appendChild(reinicia);
    reinicia.focus();
  }

  initSortidaRapida();
  mostrarEscena(0);
})();
