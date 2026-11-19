// Guió del joc "El xat que no hauries d'ignorar".
// Per canviar textos o afegir escenes només cal tocar aquest fitxer.

// Pantalla d'inici: context del joc (cada element és un paràgraf)
// i un avís final.
var XAT_INTRO = {
  paragrafs: [
    "Aquest és un joc interactiu sobre el matrimoni forçat. Hi ha dues històries i cada personatge en viu una de diferent.",
    "Tria el teu personatge i pren decisions al llarg de les escenes. Cada resposta et farà avançar fins a descobrir com es pot demanar ajuda de manera segura.",
  ],
  avis: "Si en algun moment vols sortir, prem Esc o el botó Esc de la capçalera.",
};

// Textos fixos del joc (progrés i botons). xat.js els fa servir.
var XAT_TEXTOS = {
  escena: "Escena",
  de: "de",
  continua: "Continua",
  tornarAJugar: "Tornar a començar",
};

// Història de la Hanna (en primera persona: la protagonista ets tu)
var XAT_ESCENES_HANNA = [
  {
    titol: "El meu futur",
    context: "Tot comença a casa...",
    text: "Estic a casa i sento que els meus pares parlen del meu futur. Diuen que, quan acabi el curs, les coses canviaran. Quan els pregunto què volen dir, em responen que ja ho entendré.",
    pregunta: "Què faig?",
    opcions: [
      {
        lletra: "A",
        text: "No hi dono gaire importància. Potser només estan organitzant el futur.",
        resultat:
          "Encara no sé què passarà, però decideixo esperar. Els meus pares continuen parlant del tema i cada vegada em sento més intranquil·la.",
      },
      {
        lletra: "B",
        text: "Els pregunto directament què tenen pensat per a mi.",
        resultat:
          "Els pregunto què volen dir, però em contesten que ja m'ho explicaran més endavant. Em quedo amb més preguntes que respostes.",
      },
      {
        lletra: "C",
        text: "Em quedo amb el dubte, però decideixo parlar-ne amb algú de confiança.",
        resultat:
          "Explico els meus dubtes a una amiga. Em sento una mica més tranquil·la, però encara no sé què passarà.",
      },
    ],
    nota: "Resposta més adequada: C. Parlar-ne amb algú de confiança m'ajuda a no quedar-me sola amb els dubtes i a posar paraules al que sento. Esperar sense fer res no resol la inquietud.",
  },
  {
    titol: "Els plans d'estiu",
    context: "Una notícia inesperada. La història continua...",
    text: "Avui, els meus pares m'han dit que aquest estiu marxarem unes setmanes per visitar la família. Quan pregunto quan tornarem, em diuen que ja ho veurem i que no em preocupi pels estudis.",
    pregunta: "Què faig?",
    opcions: [
      {
        lletra: "A",
        text: "Intento parlar amb els meus pares.",
        resultat:
          "Els meus pares eviten donar-me una data de tornada. Em preocupa que hi hagi alguna cosa més que no m'estiguin explicant.",
      },
      {
        lletra: "B",
        text: "Ho comento amb una amiga.",
        resultat:
          "La meva amiga m'escolta i m'ajuda a posar paraules al que sento. M'adono que no hauria d'ignorar els meus dubtes.",
      },
      {
        lletra: "C",
        text: "Espero a saber-ne més.",
        resultat:
          "Passa el temps i a casa continuen parlant del viatge sense concretar quan tornarem. Cada vegada tinc més preguntes.",
      },
    ],
    nota: "Resposta més adequada: B. Compartir el que sento amb una amiga m'ajuda a posar paraules als dubtes i a no ignorar-los. No hi ha una única manera de reaccionar, però és important no quedar-te sola amb les preocupacions.",
  },
  {
    titol: "M'han presentat algú",
    context: "Una persona especial? La història continua...",
    text: "Aquest cap de setmana, la meva família m'ha presentat un noi que consideren ideal per a mi. Tothom sembla content i parlen de nosaltres com si haguéssim d'estar junts. Jo gairebé no el conec i no sé què pensar.",
    pregunta: "Què faig?",
    opcions: [
      {
        lletra: "A",
        text: "Intento conèixer-lo millor.",
        resultat:
          "Parlo una estona amb ell, però continuo sentint que la meva família espera que acabem junts. Conèixer-lo no vol dir que jo hi hagi d'estar d'acord.",
      },
      {
        lletra: "B",
        text: "Explico els meus dubtes a algú de confiança.",
        resultat:
          "La persona amb qui parlo m'escolta i em pregunta què vull jo. M'adono que els meus sentiments també han de comptar.",
      },
      {
        lletra: "C",
        text: "Pregunto a la meva família què esperen de mi.",
        resultat:
          "La meva família em diu que creu que és el millor per a mi, però no em deixa clar si acceptaria que jo digués que no.",
      },
    ],
    nota: "Resposta més adequada: B. Parlar-ne amb algú de confiança em fa adonar-me que els meus sentiments també han de comptar. Recorda: conèixer algú no t'obliga a tenir-hi una relació ni a casar-t'hi.",
  },
  {
    titol: "No vull casar-me",
    context: "Una decisió que no és meva. La història continua...",
    text: "Avui he sentit els meus pares parlant del meu casament com si ja estigués decidit. Jo no em vull casar amb aquest noi, però em fa por dir-ho perquè no sé com reaccionaran.",
    pregunta: "Què faig?",
    opcions: [
      {
        lletra: "A",
        text: "Intento parlar amb la meva família.",
        resultat:
          "Intento explicar el que sento, però la meva família insisteix que ja ho té tot decidit. Em preocupa que la situació empitjori i penso que necessito suport abans de tornar-ne a parlar.",
      },
      {
        lletra: "B",
        text: "Demano ajuda a algú de confiança.",
        resultat:
          "Explico què està passant a algú de confiança. M'escolta sense jutjar-me i m'ajuda a pensar com buscar orientació especialitzada de manera segura.",
      },
      {
        lletra: "C",
        text: "Espero abans de prendre una decisió.",
        resultat:
          "Decideixo esperar una mica, però continuo angoixada perquè els preparatius segueixen endavant. Entenc que necessito informació i suport per saber quines opcions tinc.",
      },
    ],
    nota: "Resposta més adequada: B. Demanar ajuda a algú de confiança em permet buscar orientació especialitzada de manera segura, sense enfrontar-me sola a una família que ja ho té tot decidit.",
  },
  {
    titol: "Necessito ajuda",
    context: "Decideixo fer el pas. Últim repte.",
    text: "Després de tot el que ha passat, he decidit que no vull afrontar aquesta situació sola. Necessito parlar amb algú que m'escolti i m'ajudi a trobar una sortida segura.",
    pregunta: "A quin servei hauria de demanar ajuda?",
    correcta: "D",
    opcions: [
      {
        lletra: "A",
        text: "Oficina Jove.",
        resultat:
          "L'Oficina Jove pot oferir suport en diferents situacions. Tot i això, la Fundació Valentes i Acompanyades està especialitzada en matrimonis forçats i és l'opció més adequada per al meu cas.",
      },
      {
        lletra: "B",
        text: "Serveis Socials.",
        resultat:
          "Serveis Socials poden oferir suport en diferents situacions. Tot i això, la Fundació Valentes i Acompanyades està especialitzada en matrimonis forçats i és l'opció més adequada per al meu cas.",
      },
      {
        lletra: "C",
        text: "Càritas.",
        resultat:
          "Càritas pot oferir suport en diferents situacions. Tot i això, la Fundació Valentes i Acompanyades està especialitzada en matrimonis forçats i és l'opció més adequada per al meu cas.",
      },
      {
        lletra: "D",
        text: "Fundació Valentes i Acompanyades.",
        resultat: "Correcte! Has trobat el servei!",
      },
    ],
    explicacio:
      "Resposta més adequada: D. La Fundació Valentes i Acompanyades, situada a Salt, està especialitzada en la prevenció i l'acompanyament davant dels matrimonis forçats. Pot orientar-me perquè pugui buscar ajuda de manera segura.",
    aprenentatge:
      "He après que no he de passar per això sola i que tinc dret a decidir sobre el meu futur.",
    fi: "Fi del joc: demanar ajuda pot ser el primer pas per recuperar la confiança i decidir sobre el teu propi futur.",
  },
];

// Història de la Zuri (xat: la Zuri t'escriu missatges i tu els respons)
// A les escenes 1, 2 i 3 no hi ha cap resposta que bloquegi el joc:
// es veu el resultat de la resposta i una nota amb la resposta més adequada.
var XAT_ESCENES_ZURI = [
  {
    titol: "Tria com respondre",
    context: "Missatge rebut de la Zuri",
    text: "Zuri: «A casa ja tenen pensat què faré quan acabi el curs. Jo no ho tinc tan clar...»",
    pregunta: "Què respons?",
    opcions: [
      {
        lletra: "A",
        text: "«Potser volen ajudar-te a organitzar el futur. Els has preguntat per què ho tenen tan decidit?»",
        resultat:
          "Dones per fet que la família només vol ajudar-la. La Zuri no t'ha dit això i potser necessita que li preguntis què en pensa ella.",
      },
      {
        lletra: "B",
        text: "«I tu què voldries fer? Tens la sensació que pots decidir-ho?»",
        resultat:
          "Has posat al centre què vol ella i si se sent lliure per decidir. Així pot explicar-se sense sentir-se jutjada.",
      },
      {
        lletra: "C",
        text: "«No t'amoïnis encara. Potser quan arribi el moment ho veuràs diferent.»",
        resultat:
          "Li treus importància abans de saber què passa realment. La Zuri pot sentir que no l'has escoltada.",
      },
    ],
    nota: "Resposta més adequada: B. Obres la conversa i poses al centre la seva opinió i la seva llibertat per decidir.",
  },
  {
    titol: "«M'han presentat algú»",
    context: "Missatge rebut de la Zuri",
    text: "Zuri: «La meva família vol que conegui millor una persona. Parlen com si ja estigués tot decidit, però jo gairebé no la conec.»",
    pregunta: "Què li respons?",
    opcions: [
      {
        lletra: "A",
        text: "«Potser volen el millor per a tu. Els has preguntat per què tenen tanta pressa?»",
        resultat:
          "Intentes trobar una explicació per a la família, però la Zuri no t'ho ha demanat. Pot sentir que justifiques la pressió que rep.",
      },
      {
        lletra: "B",
        text: "«I tu com et sents amb tot això? Creus que pots decidir què vols?»",
        resultat:
          "Li preguntes com se sent i si creu que pot decidir. Així saps què pensa ella i com viu la situació.",
      },
      {
        lletra: "C",
        text: "«Potser quan el coneguis millor ho veuràs d'una altra manera.»",
        resultat:
          "La Zuri ja t'ha dit que se sent pressionada. Si li treus importància, pot ser que no vulgui tornar-ne a parlar.",
      },
    ],
    nota: "Resposta més adequada: B. Permet saber què pensa la Zuri i si sent que pot decidir lliurement, sense treure conclusions abans d'hora.",
  },
  {
    titol: "«No sé què fer»",
    context: "Missatge rebut de la Zuri",
    text: "Zuri: «No vull casar-me amb aquesta persona, però a casa em diuen que ja està decidit. Em fa por negar-m'hi.»",
    pregunta: "Què faries?",
    opcions: [
      {
        lletra: "A",
        text: "«Hauries de dir-los clarament que no hi estàs d'acord.»",
        resultat:
          "La Zuri té por. Enfrontar-se sola a la seva família podria posar-la en una situació perillosa.",
      },
      {
        lletra: "B",
        text: "«Potser és millor esperar una mica i veure com evolucionen les coses.»",
        resultat:
          "Esperar pot fer que la situació avanci sense que la Zuri tingui ni suport ni informació.",
      },
      {
        lletra: "C",
        text: "«Vols que busquem algú que et pugui orientar de manera segura?»",
        resultat:
          "Li ofereixes ajuda per trobar orientació, sense pressionar-la i sense exposar-la a més risc.",
      },
    ],
    nota: "Resposta més adequada: C. Li ofereixes suport professional sense pressionar-la ni posar-la en una situació que podria ser perillosa.",
  },
  {
    titol: "El final: on pot demanar ajuda?",
    context: "Zuri · 21:16",
    text: "Zuri: «No vull casar-me, però no sé a qui explicar-ho ni com demanar ajuda sense que la situació empitjori. Què puc fer?»",
    pregunta: "Quina opció li recomanes?",
    // Aquí hi ha més d'una resposta adequada (B, D i E).
    // Si es tria una de les adequades, el joc s'acaba.
    correcta: "BDE",
    opcions: [
      {
        lletra: "A",
        text: "Explicar-ho a les amistats i demanar-los que parlin amb la seva família.",
        resultat:
          "Que unes amistats parlin amb la família pot fer que la situació empitjori i posar la Zuri en risc. Millor buscar orientació abans.",
      },
      {
        lletra: "B",
        text: "Contactar amb un servei especialitzat en violències masclistes o matrimoni forçat perquè l'orientin de manera segura.",
        resultat:
          "Correcte! Un servei especialitzat pot orientar-la de manera segura.",
      },
      {
        lletra: "C",
        text: "Esperar fins que tingui més clar què vol fer abans de parlar amb ningú.",
        resultat:
          "Esperar sense parlar amb ningú deixa la Zuri sola amb la por, mentre la situació pot continuar avançant.",
      },
      {
        lletra: "D",
        text: "Demanar orientació a una professional de confiança del centre educatiu, explicant-li les seves pors.",
        resultat:
          "Resposta adequada, amb matisos: una professional de confiança pot ajudar-la a trobar orientació. Cal explicar els límits de la confidencialitat i valorar les mesures de protecció necessàries.",
      },
      {
        lletra: "E",
        text: "Buscar informació i suport a través de la Fundació Valentes i Acompanyades.",
        resultat:
          "Correcte! La Fundació Valentes i Acompanyades està especialitzada en l'acompanyament de joves en risc de matrimoni forçat.",
      },
    ],
    explicacio:
      "Respostes més adequades: B, D i E. Hi ha més d'una via adequada: un servei especialitzat, una professional de confiança del centre educatiu o la Fundació Valentes i Acompanyades. El més important és que la Zuri no es quedi sola i que demani ajuda de manera segura.",
    aprenentatge:
      "He après que, quan algú de confiança m'explica una situació així, he d'escoltar sense jutjar i ajudar a trobar suport especialitzat.",
    fi: "Fi del joc: acompanyar sense pressionar pot ser el primer pas perquè algú recuperi el control sobre el seu futur.",
  },
];

// Personatges que es poden triar a la pantalla d'inici.
// Cada personatge té el seu nom, el color de l'avatar, un resum de la seva
// història i les escenes que li toquen (els arrays de més amunt).
var XAT_PERSONATGES = [
  {
    nom: "Zuri",
    color: "#faa43f",
    // nomJo: el nom que surt damunt de les teves respostes al xat
    nomJo: "Tu",
    resum:
      "La Zuri t'escriu pel xat: la seva família parla del seu futur com si ja estigués tot decidit. Com l'acompanyaràs?",
    escenes: XAT_ESCENES_ZURI,
  },
  {
    nom: "Hanna",
    color: "#ff8760",
    nomJo: "Hanna",
    resum:
      "Tu ets la Hanna. Viuràs la història en primera persona: els teus pares parlen del teu futur i hauràs de decidir com reaccionar i a qui demanar ajuda.",
    escenes: XAT_ESCENES_HANNA,
  },
];
