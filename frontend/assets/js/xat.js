// Inici del joc

// Aquest fitxer és la mecànica principal feta servir a la pagina del joc, fem servir el fitxer xat-data.js
// per indexar el contingut de la historia a partir de la informació de l'array que ens proporciona

(function () {
  "use strict";

  // Variables del context
  var escenes = []; // les escenes del personatge triat (es omplen en començar)
  var fil = document.getElementById("xat-fil");
  var opcions = document.getElementById("xat-opcions");
  var progresText = document.getElementById("xat-progres-text");
  var barra = document.getElementById("xat-barra");
  var index = 0;

  // Variables de la pantalla d'inici
  var inici = document.getElementById("joc-inici");
  var partida = document.getElementById("joc-partida");
  var intro = document.getElementById("joc-intro");
  var avis = document.getElementById("joc-avis");
  var llistaPersonatges = document.getElementById("joc-personatges");
  var botoComencar = document.getElementById("joc-comencar");
  var personatge = null; // el personatge triat (null = encara no n'hi ha cap)

  // Funcionament del joc en general
  function afegir(text, tipus) {
    var p = document.createElement("p");
    p.className = "xat-bombolla xat-" + tipus;
    p.textContent = text; // textContent: mai innerHTML amb textos
    // A les nostres respostes hi posem el nom que toca (nomJo, a xat-data.js)
    if (tipus === "jo") p.setAttribute("data-nom", personatge.nomJo);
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

    progresText.textContent =
      personatge.nom +
      " · " +
      XAT_TEXTOS.escena +
      " " +
      (i + 1) +
      " " +
      XAT_TEXTOS.de +
      " " +
      escenes.length;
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

    // Escena final: només avança amb una resposta correcta
    // (e.correcta pot tenir més d'una lletra, per exemple "BDE")
    if (e.correcta) {
      if (e.correcta.indexOf(o.lletra) !== -1) {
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
    var seguent = crearBoto(XAT_TEXTOS.continua, "btn btn-primary", function () {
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
    var reinicia = crearBoto(XAT_TEXTOS.tornarAJugar, "btn btn-primary", function () {
      mostrarInici(); // tornem a la pantalla d'inici per triar personatge
    });
    opcions.appendChild(reinicia);
    reinicia.focus();
  }

  // Pantalla d'inici
  // Crea un <span> amb un text i una classe (per no repetir codi)
  function crearSpan(text, classe) {
    var s = document.createElement("span");
    s.className = classe;
    s.textContent = text;
    return s;
  }

  // Treu la marca de "seleccionat" a totes les cartes de personatge
  function desseleccionarCartes() {
    for (var i = 0; i < llistaPersonatges.children.length; i++) {
      llistaPersonatges.children[i].classList.remove("seleccionat");
      llistaPersonatges.children[i].setAttribute("aria-pressed", "false");
    }
  }

  function triarPersonatge(pers, carta) {
    desseleccionarCartes();
    carta.classList.add("seleccionat");
    carta.setAttribute("aria-pressed", "true");
    personatge = pers;
    botoComencar.disabled = false;
  }

  function construirInici() {
    // Paràgrafs de la introducció (vénen de xat-data.js)
    XAT_INTRO.paragrafs.forEach(function (text) {
      var p = document.createElement("p");
      p.textContent = text;
      intro.appendChild(p);
    });
    avis.textContent = XAT_INTRO.avis;

    // Una carta (botó) per cada personatge
    XAT_PERSONATGES.forEach(function (pers) {
      var carta = document.createElement("button");
      carta.type = "button";
      carta.className = "joc-personatge";
      carta.setAttribute("aria-pressed", "false");

      var avatar = crearSpan(pers.nom.charAt(0), "joc-avatar");
      avatar.style.background = pers.color;
      avatar.setAttribute("aria-hidden", "true");

      var text = document.createElement("span");
      text.className = "joc-personatge-text";
      text.appendChild(crearSpan(pers.nom, "joc-personatge-nom"));
      text.appendChild(crearSpan(pers.resum, "joc-personatge-resum"));

      carta.appendChild(avatar);
      carta.appendChild(text);
      carta.addEventListener("click", function () {
        triarPersonatge(pers, carta);
      });
      llistaPersonatges.appendChild(carta);
    });

    // En clicar "Comença", agafem les escenes del personatge i arrenquem
    botoComencar.addEventListener("click", function () {
      if (personatge === null) return;
      escenes = personatge.escenes;
      inici.hidden = true;
      partida.hidden = false;
      mostrarEscena(0);
    });
  }

  function mostrarInici() {
    personatge = null;
    desseleccionarCartes();
    botoComencar.disabled = true;
    partida.hidden = true;
    inici.hidden = false;
  }

  initSortidaRapida();
  initSelectorIdioma();
  construirInici();
})();
