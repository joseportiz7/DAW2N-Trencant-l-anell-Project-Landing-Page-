// Guió del joc "El chat que no deberías ignorar" (versió en CASTELLÀ).
// És la mateixa estructura que xat-data.js (el de català): els noms de les
// variables són iguals perquè xat.js funcioni amb qualsevol dels dos.
// Per canviar textos o afegir escenes només cal tocar aquest fitxer.

// Pantalla d'inici: context del joc (cada element és un paràgraf)
// i un avís final.
var XAT_INTRO = {
  paragrafs: [
    "Este es un juego interactivo sobre el matrimonio forzado. Hay dos historias y cada personaje vive una distinta.",
    "Elige tu personaje y toma decisiones a lo largo de las escenas. Cada respuesta te hará avanzar hasta descubrir cómo se puede pedir ayuda de forma segura.",
  ],
  avis: "Si en algún momento quieres salir, pulsa Esc o el botón Esc de la cabecera.",
};

// Textos fixos del joc (progrés i botons). xat.js els fa servir.
var XAT_TEXTOS = {
  escena: "Escena",
  de: "de",
  continua: "Continuar",
  tornarAJugar: "Volver a empezar",
};

// Història de la Hanna (en primera persona: la protagonista eres tú)
var XAT_ESCENES_HANNA = [
  {
    titol: "Mi futuro",
    context: "Todo empieza en casa...",
    text: "Estoy en casa y oigo que mis padres hablan de mi futuro. Dicen que, cuando acabe el curso, las cosas cambiarán. Cuando les pregunto qué quieren decir, me responden que ya lo entenderé.",
    pregunta: "¿Qué hago?",
    opcions: [
      {
        lletra: "A",
        text: "No le doy demasiada importancia. Quizá solo están organizando el futuro.",
        resultat:
          "Todavía no sé qué pasará, pero decido esperar. Mis padres siguen hablando del tema y cada vez me siento más intranquila.",
      },
      {
        lletra: "B",
        text: "Les pregunto directamente qué tienen pensado para mí.",
        resultat:
          "Les pregunto qué quieren decir, pero me contestan que ya me lo explicarán más adelante. Me quedo con más preguntas que respuestas.",
      },
      {
        lletra: "C",
        text: "Me quedo con la duda, pero decido hablarlo con alguien de confianza.",
        resultat:
          "Le cuento mis dudas a una amiga. Me siento un poco más tranquila, pero todavía no sé qué pasará.",
      },
    ],
    nota: "Respuesta más adecuada: C. Hablarlo con alguien de confianza me ayuda a no quedarme sola con las dudas y a poner palabras a lo que siento. Esperar sin hacer nada no resuelve la inquietud.",
  },
  {
    titol: "Los planes de verano",
    context: "Una noticia inesperada. La historia continúa...",
    text: "Hoy mis padres me han dicho que este verano nos iremos unas semanas a visitar a la familia. Cuando pregunto cuándo volveremos, me dicen que ya veremos y que no me preocupe por los estudios.",
    pregunta: "¿Qué hago?",
    opcions: [
      {
        lletra: "A",
        text: "Intento hablar con mis padres.",
        resultat:
          "Mis padres evitan darme una fecha de vuelta. Me preocupa que haya algo más que no me están contando.",
      },
      {
        lletra: "B",
        text: "Se lo comento a una amiga.",
        resultat:
          "Mi amiga me escucha y me ayuda a poner palabras a lo que siento. Me doy cuenta de que no debería ignorar mis dudas.",
      },
      {
        lletra: "C",
        text: "Espero a saber más.",
        resultat:
          "El tiempo pasa y en casa siguen hablando del viaje sin concretar cuándo volveremos. Cada vez tengo más preguntas.",
      },
    ],
    nota: "Respuesta más adecuada: B. Compartir lo que siento con una amiga me ayuda a poner palabras a las dudas y a no ignorarlas. No hay una única manera de reaccionar, pero es importante no quedarte sola con las preocupaciones.",
  },
  {
    titol: "Me han presentado a alguien",
    context: "¿Una persona especial? La historia continúa...",
    text: "Este fin de semana, mi familia me ha presentado a un chico que consideran ideal para mí. Todos parecen contentos y hablan de nosotros como si tuviéramos que estar juntos. Yo apenas lo conozco y no sé qué pensar.",
    pregunta: "¿Qué hago?",
    opcions: [
      {
        lletra: "A",
        text: "Intento conocerlo mejor.",
        resultat:
          "Hablo un rato con él, pero sigo sintiendo que mi familia espera que acabemos juntos. Conocerlo no significa que yo tenga que estar de acuerdo.",
      },
      {
        lletra: "B",
        text: "Cuento mis dudas a alguien de confianza.",
        resultat:
          "La persona con la que hablo me escucha y me pregunta qué quiero yo. Me doy cuenta de que mis sentimientos también cuentan.",
      },
      {
        lletra: "C",
        text: "Pregunto a mi familia qué esperan de mí.",
        resultat:
          "Mi familia me dice que cree que es lo mejor para mí, pero no me deja claro si aceptaría que yo dijera que no.",
      },
    ],
    nota: "Respuesta más adecuada: B. Hablarlo con alguien de confianza me hace darme cuenta de que mis sentimientos también cuentan. Recuerda: conocer a alguien no te obliga a tener una relación con esa persona ni a casarte con ella.",
  },
  {
    titol: "No quiero casarme",
    context: "Una decisión que no es mía. La historia continúa...",
    text: "Hoy he oído a mis padres hablar de mi boda como si ya estuviera decidida. Yo no quiero casarme con este chico, pero me da miedo decirlo porque no sé cómo reaccionarán.",
    pregunta: "¿Qué hago?",
    opcions: [
      {
        lletra: "A",
        text: "Intento hablar con mi familia.",
        resultat:
          "Intento explicar lo que siento, pero mi familia insiste en que ya lo tiene todo decidido. Me preocupa que la situación empeore y pienso que necesito apoyo antes de volver a hablar del tema.",
      },
      {
        lletra: "B",
        text: "Pido ayuda a alguien de confianza.",
        resultat:
          "Cuento lo que está pasando a alguien de confianza. Me escucha sin juzgarme y me ayuda a pensar cómo buscar orientación especializada de forma segura.",
      },
      {
        lletra: "C",
        text: "Espero antes de tomar una decisión.",
        resultat:
          "Decido esperar un poco, pero sigo angustiada porque los preparativos continúan. Entiendo que necesito información y apoyo para saber qué opciones tengo.",
      },
    ],
    nota: "Respuesta más adecuada: B. Pedir ayuda a alguien de confianza me permite buscar orientación especializada de forma segura, sin enfrentarme sola a una familia que ya lo tiene todo decidido.",
  },
  {
    titol: "Necesito ayuda",
    context: "Decido dar el paso. Último reto.",
    text: "Después de todo lo que ha pasado, he decidido que no quiero afrontar esta situación sola. Necesito hablar con alguien que me escuche y me ayude a encontrar una salida segura.",
    pregunta: "¿A qué servicio debería pedir ayuda?",
    correcta: "D",
    opcions: [
      {
        lletra: "A",
        text: "Oficina Joven.",
        resultat:
          "La Oficina Joven puede ofrecer apoyo en distintas situaciones. Aun así, la Fundación Valentes i Acompanyades está especializada en matrimonios forzados y es la opción más adecuada para mi caso.",
      },
      {
        lletra: "B",
        text: "Servicios Sociales.",
        resultat:
          "Los Servicios Sociales pueden ofrecer apoyo en distintas situaciones. Aun así, la Fundación Valentes i Acompanyades está especializada en matrimonios forzados y es la opción más adecuada para mi caso.",
      },
      {
        lletra: "C",
        text: "Cáritas.",
        resultat:
          "Cáritas puede ofrecer apoyo en distintas situaciones. Aun así, la Fundación Valentes i Acompanyades está especializada en matrimonios forzados y es la opción más adecuada para mi caso.",
      },
      {
        lletra: "D",
        text: "Fundación Valentes i Acompanyades.",
        resultat: "¡Correcto! ¡Has encontrado el servicio!",
      },
    ],
    explicacio:
      "Respuesta más adecuada: D. La Fundación Valentes i Acompanyades, situada en Salt, está especializada en la prevención y el acompañamiento ante los matrimonios forzados. Puede orientarme para que pueda buscar ayuda de forma segura.",
    aprenentatge:
      "He aprendido que no tengo que pasar por esto sola y que tengo derecho a decidir sobre mi futuro.",
    fi: "Fin del juego: pedir ayuda puede ser el primer paso para recuperar la confianza y decidir sobre tu propio futuro.",
  },
];

// Història de la Zuri (xat: la Zuri t'escriu missatges i tu els respons)
// A les escenes 1, 2 i 3 no hi ha cap resposta que bloquegi el joc:
// es veu el resultat de la resposta i una nota amb la resposta més adequada.
var XAT_ESCENES_ZURI = [
  {
    titol: "Elige cómo responder",
    context: "Mensaje recibido de Zuri",
    text: "Zuri: «En casa ya tienen pensado lo que haré cuando acabe el curso. Yo no lo tengo tan claro...»",
    pregunta: "¿Qué respondes?",
    opcions: [
      {
        lletra: "A",
        text: "«Quizá quieren ayudarte a organizar el futuro. ¿Les has preguntado por qué lo tienen tan decidido?»",
        resultat:
          "Das por hecho que la familia solo quiere ayudarla. Zuri no te ha dicho eso y quizá necesita que le preguntes qué piensa ella.",
      },
      {
        lletra: "B",
        text: "«¿Y tú qué querrías hacer? ¿Tienes la sensación de que puedes decidirlo?»",
        resultat:
          "Has puesto en el centro lo que quiere ella y si se siente libre para decidir. Así puede explicarse sin sentirse juzgada.",
      },
      {
        lletra: "C",
        text: "«No te agobies todavía. Quizá cuando llegue el momento lo verás diferente.»",
        resultat:
          "Le quitas importancia antes de saber qué pasa realmente. Zuri puede sentir que no la has escuchado.",
      },
    ],
    nota: "Respuesta más adecuada: B. Abres la conversación y pones en el centro su opinión y su libertad para decidir.",
  },
  {
    titol: "«Me han presentado a alguien»",
    context: "Mensaje recibido de Zuri",
    text: "Zuri: «Mi familia quiere que conozca mejor a una persona. Hablan como si ya estuviera todo decidido, pero yo apenas la conozco.»",
    pregunta: "¿Qué le respondes?",
    opcions: [
      {
        lletra: "A",
        text: "«Quizá quieren lo mejor para ti. ¿Les has preguntado por qué tienen tanta prisa?»",
        resultat:
          "Intentas encontrar una explicación para la familia, pero Zuri no te lo ha pedido. Puede sentir que justificas la presión que recibe.",
      },
      {
        lletra: "B",
        text: "«¿Y tú cómo te sientes con todo esto? ¿Crees que puedes decidir lo que quieres?»",
        resultat:
          "Le preguntas cómo se siente y si cree que puede decidir. Así sabes qué piensa ella y cómo vive la situación.",
      },
      {
        lletra: "C",
        text: "«Quizá cuando la conozcas mejor lo verás de otra manera.»",
        resultat:
          "Zuri ya te ha dicho que se siente presionada. Si le quitas importancia, puede que no quiera volver a hablar del tema.",
      },
    ],
    nota: "Respuesta más adecuada: B. Permite saber qué piensa Zuri y si siente que puede decidir libremente, sin sacar conclusiones antes de tiempo.",
  },
  {
    titol: "«No sé qué hacer»",
    context: "Mensaje recibido de Zuri",
    text: "Zuri: «No quiero casarme con esa persona, pero en casa me dicen que ya está decidido. Me da miedo negarme.»",
    pregunta: "¿Qué harías?",
    opcions: [
      {
        lletra: "A",
        text: "«Deberías decirles claramente que no estás de acuerdo.»",
        resultat:
          "Zuri tiene miedo. Enfrentarse sola a su familia podría ponerla en una situación peligrosa.",
      },
      {
        lletra: "B",
        text: "«Quizá es mejor esperar un poco y ver cómo evolucionan las cosas.»",
        resultat:
          "Esperar puede hacer que la situación avance sin que Zuri tenga ni apoyo ni información.",
      },
      {
        lletra: "C",
        text: "«¿Quieres que busquemos a alguien que pueda orientarte de forma segura?»",
        resultat:
          "Le ofreces ayuda para encontrar orientación, sin presionarla y sin exponerla a más riesgo.",
      },
    ],
    nota: "Respuesta más adecuada: C. Le ofreces apoyo profesional sin presionarla ni ponerla en una situación que podría ser peligrosa.",
  },
  {
    titol: "El final: ¿dónde puede pedir ayuda?",
    context: "Zuri · 21:16",
    text: "Zuri: «No quiero casarme, pero no sé a quién contárselo ni cómo pedir ayuda sin que la situación empeore. ¿Qué puedo hacer?»",
    pregunta: "¿Qué opción le recomiendas?",
    // Aquí hi ha més d'una resposta adequada (B, D i E).
    // Si es tria una de les adequades, el joc s'acaba.
    correcta: "BDE",
    opcions: [
      {
        lletra: "A",
        text: "Contárselo a sus amistades y pedirles que hablen con su familia.",
        resultat:
          "Que unas amistades hablen con la familia puede hacer que la situación empeore y poner a Zuri en riesgo. Mejor buscar orientación antes.",
      },
      {
        lletra: "B",
        text: "Contactar con un servicio especializado en violencias machistas o matrimonio forzado para que la orienten de forma segura.",
        resultat:
          "¡Correcto! Un servicio especializado puede orientarla de forma segura.",
      },
      {
        lletra: "C",
        text: "Esperar hasta tener más claro qué quiere hacer antes de hablar con nadie.",
        resultat:
          "Esperar sin hablar con nadie deja a Zuri sola con el miedo, mientras la situación puede seguir avanzando.",
      },
      {
        lletra: "D",
        text: "Pedir orientación a una profesional de confianza del centro educativo, explicándole sus miedos.",
        resultat:
          "Respuesta adecuada, con matices: una profesional de confianza puede ayudarla a encontrar orientación. Hay que explicarle los límites de la confidencialidad y valorar las medidas de protección necesarias.",
      },
      {
        lletra: "E",
        text: "Buscar información y apoyo a través de la Fundación Valentes i Acompanyades.",
        resultat:
          "¡Correcto! La Fundación Valentes i Acompanyades está especializada en el acompañamiento de jóvenes en riesgo de matrimonio forzado.",
      },
    ],
    explicacio:
      "Respuestas más adecuadas: B, D y E. Hay más de una vía adecuada: un servicio especializado, una profesional de confianza del centro educativo o la Fundación Valentes i Acompanyades. Lo más importante es que Zuri no se quede sola y que pida ayuda de forma segura.",
    aprenentatge:
      "He aprendido que, cuando alguien de confianza me cuenta una situación así, debo escuchar sin juzgar y ayudar a encontrar apoyo especializado.",
    fi: "Fin del juego: acompañar sin presionar puede ser el primer paso para que alguien recupere el control sobre su futuro.",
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
    nomJo: "Tú",
    resum:
      "Zuri te escribe por el chat: su familia habla de su futuro como si ya estuviera todo decidido. ¿Cómo la acompañarás?",
    escenes: XAT_ESCENES_ZURI,
  },
  {
    nom: "Hanna",
    color: "#ff8760",
    nomJo: "Hanna",
    resum:
      "Tú eres Hanna. Vivirás la historia en primera persona: tus padres hablan de tu futuro y tendrás que decidir cómo reaccionar y a quién pedir ayuda.",
    escenes: XAT_ESCENES_HANNA,
  },
];
