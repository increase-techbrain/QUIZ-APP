
export interface Question {
  category: string
  difficulty: "easy" | "medium" | "hard";
  question: string;
  correct_answer: string;
  incorrect_answers: string []
  answer_options?: string[];
  
}

export interface UserAnswer {
  question:string;
  selectedAnswer:string;
  correctAnswer:string;
  isCorrect:boolean
}

export type QuizStatus = "idle" | "playing" |"finished"