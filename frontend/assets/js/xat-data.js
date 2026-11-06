var XAT_ESCENES = [
  {
    titol: "El meu futur",
    context: "Tot comença a casa...",
    text: "Estic a casa i sento que els meus pares parlen del meu futur...",
    pregunta: "Què faig?",
    opcions: [
      {
        lletra: "A",
        text: "No hi dono gaire importància...",
        resultat: "Encara no sé què passarà...",
      },
      {
        lletra: "B",
        text: "Els pregunto directament...",
        resultat: "Els pregunto què volen dir...",
      },
      {
        lletra: "C",
        text: "Em quedo amb el dubte...",
        resultat: "Explico els meus dubtes a una amiga...",
      },
    ],
    // opcional: nota: "..."   → missatge que surt després de respondre
  },
  // ... escenes 2, 3 i 4 amb el mateix format
  {
    titol: "Necessito ajuda",
    // ...
    correcta: "D", // només l'escena final
    opcions: [
      /* A, B, C, D */
    ],
    explicacio: "La Fundació Valentes i Acompanyades està especialitzada...",
    aprenentatge: "He après que no he de passar per això sola...",
    fi: "Fi del joc: demanar ajuda pot ser el primer pas...",
  },
];
