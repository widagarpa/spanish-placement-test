export const questions = [
  {
    id: 1,
    level: "Survival",
    topic: "Greetings",
    question: "How do you say 'Hello, my name is Carlos' in Spanish?",
    options: [
      "Hola, mi nombre es Carlos.",
      "Hola, yo soy nombre Carlos.",
      "Buenas, me llaman Carlos yo.",
      "Hola, Carlos es mi.",
    ],
    correct: 0,
    explain:
      "'Hola, mi nombre es Carlos.' or 'Me llamo Carlos.' are both correct.",
  },
  {
    id: 2,
    level: "Survival",
    topic: "Requests",
    question:
      "Which sentence correctly says 'I want a coffee, please' in Spanish?",
    options: [
      "Quiero café, por favor.",
      "Yo querer café, por favor.",
      "Quiero un café, please.",
      "Me gusta café, por favor.",
    ],
    correct: 0,
    explain: "'Querer' conjugates as 'quiero' for 'I want'.",
  },
  {
    id: 3,
    level: "Survival",
    topic: "Basic vocabulary",
    question: "What does 'ocupado/a' mean in English?",
    options: ["Tired", "Bored", "Busy", "Happy"],
    correct: 2,
    explain: "'Ocupado/a' = Busy. Example: 'Estoy ocupado ahora.'",
  },
  {
    id: 4,
    level: "Survival",
    topic: "Everyday phrases",
    question: "How do you say 'How much does it cost?' in Spanish?",
    options: [
      "¿Dónde está el precio?",
      "¿Cuánto cuesta?",
      "¿Qué es el dinero?",
      "¿Cómo es el costo?",
    ],
    correct: 1,
    explain: "'¿Cuánto cuesta?' is the natural way to ask for a price.",
  },
  {
    id: 5,
    level: "Social",
    topic: "Formal vs Informal",
    question: "Which phrase is INFORMAL in Spanish?",
    options: [
      "Agradecería su asistencia.",
      "¿Podría ayudarme con este asunto?",
      "Oye, ¿me haces un favor?",
      "Le solicito amablemente su apoyo.",
    ],
    correct: 2,
    explain:
      "'Oye, ¿me haces un favor?' is informal. The others use 'usted' — formal register.",
  },
  {
    id: 6,
    level: "Social",
    topic: "Grammar — gerund",
    question: "Complete: 'Llevo tres años _____ en esta empresa.'",
    options: ["trabajo", "trabajando", "trabajé", "trabajar"],
    correct: 1,
    explain:
      "'Llevar + gerundio' expresses how long you've been doing something.",
  },
  {
    id: 7,
    level: "Social",
    topic: "Business vocabulary",
    question: "What does 'dar seguimiento' mean at work?",
    options: [
      "To follow someone on social media",
      "To follow up on a pending matter",
      "To follow instructions strictly",
      "To upload a file",
    ],
    correct: 1,
    explain:
      "'Dar seguimiento' = To follow up. 'Voy a dar seguimiento a tu solicitud.'",
  },
  {
    id: 8,
    level: "Social",
    topic: "Formal communication",
    question: "Which is the MOST FORMAL way to disagree in Spanish?",
    options: [
      "No, eso está mal.",
      "No lo creo.",
      "Con todo respeto, yo lo veo diferente.",
      "Eso no tiene ningún sentido.",
    ],
    correct: 2,
    explain: "Professional and respectful way to express disagreement.",
  },
  {
    id: 9,
    level: "Pro",
    topic: "Conditionals",
    question:
      "Choose the correct conditional: 'Si yo _____ más tiempo, estudiaría más.'",
    options: [
      "tengo (present)",
      "tuviera (past subjunctive)",
      "tendré (future)",
      "tendría (conditional)",
    ],
    correct: 1,
    explain:
      "Si + imperfecto subjuntivo + condicional. Classic second conditional in Spanish.",
  },
  {
    id: 10,
    level: "Pro",
    topic: "Business expressions",
    question:
      "In a meeting someone says: 'Hablemos de esto por fuera.' What does it mean?",
    options: [
      "Let's go outside right now",
      "Let's discuss this privately after the meeting",
      "Let's leave the video call",
      "Let's save this offline",
    ],
    correct: 1,
    explain: "Very common expression in Colombian business culture.",
  },
  {
    id: 11,
    level: "Pro",
    topic: "Professional writing",
    question:
      "Which is the best opening for a formal email in Spanish?",
    options: [
      "¡Hola! Espero que estés bien.",
      "Buenas, chequeando por aquí.",
      "Espero que este mensaje le encuentre bien.",
      "¿Qué más? Solo le escribo para...",
    ],
    correct: 2,
    explain: "Formal, uses 'usted', professional standard.",
  },
  {
    id: 12,
    level: "Pro",
    topic: "Passive voice",
    question:
      "Complete: 'El informe _____ por el equipo antes de la fecha límite.'",
    options: [
      "fue completado",
      "completó",
      "ha completar",
      "está completando",
    ],
    correct: 0,
    explain:
      "'Fue completado' = ser + participio pasado. Correct passive in Spanish.",
  },
];

export const levelColors = {
  Survival: "#4ade80",
  Social: "#facc15",
  Pro: "#60a5fa",
};

export function getResult(score) {
  if (score <= 3) {
    return {
      emoji: "🌱",
      label: "Beginner",
      description:
        "You know a few words — we'll build fast from the ground up!",
      start: "Level 1",
    };
  } else if (score <= 6) {
    return {
      emoji: "🚀",
      label: "Elementary",
      description:
        "Good vocabulary but grammar needs work. Great starting point!",
      start: "Level 1 → 2",
    };
  } else if (score <= 9) {
    return {
      emoji: "⚡",
      label: "Intermediate",
      description:
        "You can communicate! Let's make you sound natural and confident.",
      start: "Level 2",
    };
  } else {
    return {
      emoji: "🎯",
      label: "Upper-Intermediate",
      description:
        "Strong base! Let's focus on professional Spanish.",
      start: "Level 3",
    };
  }
}
