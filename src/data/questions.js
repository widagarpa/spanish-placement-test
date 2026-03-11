export const questions = [
  {
    id: 1,
    level: "Survival",
    topic: "Greetings",
    question: "You're meeting someone for the first time. How do you say 'Hello, my name is Carlos' in Spanish?",
    options: [
      "Hola, mi nombre es Carlos.",
      "Hola, yo soy nombre Carlos.",
      "Buenas, me llaman Carlos yo.",
      "Hola, Carlos es mi.",
    ],
    correct: 0,
    explain:
      "'Mi nombre es' means 'my name is'. The structure is: Hola + mi nombre es + [name]. Simple and natural!",
  },
  {
    id: 2,
    level: "Survival",
    topic: "Requests",
    question:
      "You're at a café in Bogotá. How do you say 'I want a coffee, please' in Spanish?",
    options: [
      "Quiero café, por favor.",
      "Yo querer café, por favor.",
      "Quiero un café, please.",
      "Me gusta café, por favor.",
    ],
    correct: 0,
    explain:
      "'Quiero' means 'I want' — it's the correct form of the verb 'querer' when talking about yourself. 'Querer' is the base form (like 'to want'), but you must change it to 'quiero' for 'I'.",
  },
  {
    id: 3,
    level: "Survival",
    topic: "Basic vocabulary",
    question: "Your coworker says: 'No puedo ir, estoy muy ocupado.' What does 'ocupado' mean?",
    options: ["Tired", "Bored", "Busy", "Happy"],
    correct: 2,
    explain:
      "'Ocupado' means 'busy'. Your coworker is saying: 'I can't go, I'm very busy.' The '/a' ending (ocupada) is used when the speaker is female.",
  },
  {
    id: 4,
    level: "Survival",
    topic: "Everyday phrases",
    question: "You're shopping at a market and want to ask 'How much does it cost?' What do you say?",
    options: [
      "¿Dónde está el precio?",
      "¿Cuánto cuesta?",
      "¿Qué es el dinero?",
      "¿Cómo es el costo?",
    ],
    correct: 1,
    explain:
      "'¿Cuánto cuesta?' literally means 'How much does it cost?' — 'cuánto' = how much, 'cuesta' = it costs. This is the most natural way to ask for a price in any Spanish-speaking country.",
  },
  {
    id: 5,
    level: "Social",
    topic: "Formal vs Informal",
    question: "You want to ask a friend for help. Which phrase sounds INFORMAL and casual?",
    options: [
      "Agradecería su asistencia.",
      "¿Podría ayudarme con este asunto?",
      "Oye, ¿me haces un favor?",
      "Le solicito amablemente su apoyo.",
    ],
    correct: 2,
    explain:
      "'Oye' means 'Hey' — it's casual and friendly. 'Me haces un favor?' = 'Can you do me a favor?' The other options use polite/distant words like 'agradecería' (I would appreciate), 'podría' (could you), and 'solicito' (I request) — these are formal and used in professional settings.",
  },
  {
    id: 6,
    level: "Social",
    topic: "Grammar — gerund",
    question: "Your colleague says how long she's been at her job. Complete: 'Llevo tres años _____ en esta empresa.'",
    options: ["trabajo", "trabajando", "trabajé", "trabajar"],
    correct: 1,
    explain:
      "The '-ando' ending turns 'trabajar' (to work) into 'trabajando' (working) — it shows an ongoing activity. Think of it like English: 'I've been working here for three years.' The '-ando' = '-ing'.",
  },
  {
    id: 7,
    level: "Social",
    topic: "Business vocabulary",
    question: "Your boss writes you an email: 'Por favor, da seguimiento al caso del cliente.' What is she asking you to do?",
    options: [
      "To follow someone on social media",
      "To follow up on a pending matter",
      "To follow instructions strictly",
      "To upload a file",
    ],
    correct: 1,
    explain:
      "'Dar seguimiento' means 'to follow up'. Your boss is asking you to check on the client's case and make sure it's being handled. Very common in Latin American workplaces!",
  },
  {
    id: 8,
    level: "Social",
    topic: "Formal communication",
    question: "You're in a business meeting and disagree with a proposal. Which response sounds MOST professional and respectful?",
    options: [
      "No, eso está mal.",
      "No lo creo.",
      "Con todo respeto, yo lo veo diferente.",
      "Eso no tiene ningún sentido.",
    ],
    correct: 2,
    explain:
      "'Con todo respeto' means 'With all due respect', and 'yo lo veo diferente' means 'I see it differently'. This is polite and professional. The other options are too blunt or dismissive for a business meeting.",
  },
  {
    id: 9,
    level: "Pro",
    topic: "Conditionals",
    question:
      "Someone is imagining a hypothetical situation: 'If I had more time, I would study more.' Complete: 'Si yo _____ más tiempo, estudiaría más.'",
    options: [
      "tengo (present)",
      "tuviera (past subjunctive)",
      "tendré (future)",
      "tendría (conditional)",
    ],
    correct: 1,
    explain:
      "When imagining unreal or hypothetical situations ('If I had...'), Spanish uses 'tuviera' (past subjunctive). It works like English: 'If I had → Si yo tuviera' + 'I would study → estudiaría'. This is the second conditional pattern.",
  },
  {
    id: 10,
    level: "Pro",
    topic: "Business expressions",
    question:
      "You're in a team meeting in Colombia. A colleague whispers to you: 'Hablemos de esto por fuera.' What does she mean?",
    options: [
      "Let's go outside right now",
      "Let's discuss this privately after the meeting",
      "Let's leave the video call",
      "Let's save this offline",
    ],
    correct: 1,
    explain:
      "'Por fuera' literally means 'on the outside', but in Colombian business culture it means 'privately, outside of this meeting.' She's suggesting you talk about it later, one-on-one — not in front of everyone.",
  },
  {
    id: 11,
    level: "Pro",
    topic: "Professional writing",
    question:
      "You're writing a formal email to a potential client you've never met. Which opening line is the most professional?",
    options: [
      "¡Hola! Espero que estés bien.",
      "Buenas, chequeando por aquí.",
      "Espero que este mensaje le encuentre bien.",
      "¿Qué más? Solo le escribo para...",
    ],
    correct: 2,
    explain:
      "'Espero que este mensaje le encuentre bien' = 'I hope this message finds you well.' It uses 'le' (formal 'you') instead of 'te' (casual 'you'). Option A uses casual 'estés', B is slang ('chequeando'), and D is very informal ('¿Qué más?' = 'What's up?').",
  },
  {
    id: 12,
    level: "Pro",
    topic: "Passive voice",
    question:
      "A project manager writes in a report: 'The report was completed by the team before the deadline.' Complete: 'El informe _____ por el equipo antes de la fecha límite.'",
    options: [
      "fue completado",
      "completó",
      "ha completar",
      "está completando",
    ],
    correct: 0,
    explain:
      "'Fue completado' = 'was completed'. In Spanish, passive voice works like English: 'was' = 'fue' + past participle 'completado' (completed). Think: 'The report was completed' → 'El informe fue completado.'",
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
