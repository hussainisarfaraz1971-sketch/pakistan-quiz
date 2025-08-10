export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the capital city of Pakistan?",
    options: ["Karachi", "Lahore", "Islamabad", "Peshawar"],
    correctAnswer: 2,
    explanation: "Islamabad is the capital city of Pakistan! It was built in the 1960s to be the new capital.",
    difficulty: "easy"
  },
  {
    id: 2,
    question: "What colors are on Pakistan's flag?",
    options: ["Red and White", "Green and White", "Blue and White", "Green and Red"],
    correctAnswer: 1,
    explanation: "Pakistan's flag has green and white colors! The green represents Islam and the white represents peace.",
    difficulty: "easy"
  },
  {
    id: 3,
    question: "Which famous mountain is in Pakistan?",
    options: ["Mount Everest", "K2", "Mount Kilimanjaro", "Mount Fuji"],
    correctAnswer: 1,
    explanation: "K2 is the second highest mountain in the world and it's in Pakistan! It's very famous for climbing.",
    difficulty: "medium"
  },
  {
    id: 4,
    question: "What is the national flower of Pakistan?",
    options: ["Rose", "Jasmine", "Tulip", "Sunflower"],
    correctAnswer: 1,
    explanation: "Jasmine is Pakistan's national flower! It's white and very fragrant.",
    difficulty: "medium"
  },
  {
    id: 5,
    question: "Which river is very important in Pakistan?",
    options: ["Nile River", "Indus River", "Amazon River", "Yangtze River"],
    correctAnswer: 1,
    explanation: "The Indus River is very important in Pakistan! It's one of the longest rivers in Asia.",
    difficulty: "medium"
  },
  {
    id: 6,
    question: "What is the national animal of Pakistan?",
    options: ["Lion", "Tiger", "Markhor", "Snow Leopard"],
    correctAnswer: 2,
    explanation: "The Markhor is Pakistan's national animal! It's a type of wild goat with curly horns.",
    difficulty: "hard"
  },
  {
    id: 7,
    question: "Which famous building is in Lahore?",
    options: ["Taj Mahal", "Badshahi Mosque", "Eiffel Tower", "Big Ben"],
    correctAnswer: 1,
    explanation: "The Badshahi Mosque is in Lahore! It's one of the largest mosques in the world.",
    difficulty: "medium"
  },
  {
    id: 8,
    question: "What is the national language of Pakistan?",
    options: ["English", "Arabic", "Urdu", "Hindi"],
    correctAnswer: 2,
    explanation: "Urdu is Pakistan's national language! It's written in beautiful Arabic script.",
    difficulty: "easy"
  },
  {
    id: 9,
    question: "Which sport is very popular in Pakistan?",
    options: ["Soccer", "Cricket", "Basketball", "Tennis"],
    correctAnswer: 1,
    explanation: "Cricket is very popular in Pakistan! Pakistan has won the Cricket World Cup.",
    difficulty: "easy"
  },
  {
    id: 10,
    question: "What is the national tree of Pakistan?",
    options: ["Oak", "Maple", "Deodar", "Pine"],
    correctAnswer: 2,
    explanation: "The Deodar tree is Pakistan's national tree! It's a type of cedar tree found in the mountains.",
    difficulty: "hard"
  },
  {
    id: 11,
    question: "Which city is known as the 'City of Gardens'?",
    options: ["Karachi", "Lahore", "Islamabad", "Faisalabad"],
    correctAnswer: 1,
    explanation: "Lahore is called the 'City of Gardens'! It has many beautiful parks and gardens.",
    difficulty: "medium"
  },
  {
    id: 12,
    question: "What is the national bird of Pakistan?",
    options: ["Eagle", "Peacock", "Chukar", "Sparrow"],
    correctAnswer: 2,
    explanation: "The Chukar is Pakistan's national bird! It's a type of partridge found in the mountains.",
    difficulty: "hard"
  },
  {
    id: 13,
    question: "Which famous valley is in Pakistan?",
    options: ["Grand Canyon", "Hunza Valley", "Death Valley", "Yosemite Valley"],
    correctAnswer: 1,
    explanation: "Hunza Valley is very famous in Pakistan! It's known for its beautiful mountains and fruit orchards.",
    difficulty: "medium"
  },
  {
    id: 14,
    question: "What is the national fruit of Pakistan?",
    options: ["Apple", "Mango", "Orange", "Banana"],
    correctAnswer: 1,
    explanation: "Mango is Pakistan's national fruit! Pakistan grows some of the best mangoes in the world.",
    difficulty: "easy"
  },
  {
    id: 15,
    question: "Which ocean is near Pakistan?",
    options: ["Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Arctic Ocean"],
    correctAnswer: 2,
    explanation: "The Indian Ocean is near Pakistan! Pakistan has a long coastline along the Arabian Sea.",
    difficulty: "medium"
  }
];
