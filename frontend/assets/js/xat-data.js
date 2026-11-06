// Guió del joc "El xat que no hauries d'ignorar".
// Per canviar textos o afegir escenes només cal tocar aquest fitxer.
var XAT_ESCENES = [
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
    nota: "No hi ha una única manera de reaccionar, però és important no quedar-te sola amb les preocupacions.",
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
    nota: "Recorda: conèixer algú no t'obliga a tenir-hi una relació ni a casar-t'hi.",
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
          "L'Oficina Jove, Serveis Socials i Càritas poden oferir suport en diferents situacions. Tot i això, la Fundació Valentes i Acompanyades està especialitzada en matrimonis forçats i és l'opció més adequada per al meu cas.",
      },
      {
        lletra: "B",
        text: "Serveis Socials.",
        resultat:
          "L'Oficina Jove, Serveis Socials i Càritas poden oferir suport en diferents situacions. Tot i això, la Fundació Valentes i Acompanyades està especialitzada en matrimonis forçats i és l'opció més adequada per al meu cas.",
      },
      {
        lletra: "C",
        text: "Càritas.",
        resultat:
          "L'Oficina Jove, Serveis Socials i Càritas poden oferir suport en diferents situacions. Tot i això, la Fundació Valentes i Acompanyades està especialitzada en matrimonis forçats i és l'opció més adequada per al meu cas.",
      },
      {
        lletra: "D",
        text: "Fundació Valentes i Acompanyades.",
        resultat: "Correcte! Has trobat el servei!",
      },
    ],
    explicacio:
      "La Fundació Valentes i Acompanyades està especialitzada en la prevenció i l'acompanyament davant dels matrimonis forçats. Pot orientar-me perquè pugui buscar ajuda de manera segura.",
    aprenentatge:
      "He après que no he de passar per això sola i que tinc dret a decidir sobre el meu futur.",
    fi: "Fi del joc: demanar ajuda pot ser el primer pas per recuperar la confiança i decidir sobre el teu propi futur.",
  },
];
