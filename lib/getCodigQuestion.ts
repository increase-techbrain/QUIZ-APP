import { Question } from "@/app/type/quiz";
import { codingQuestions } from "./codingQuestion";


export function getCodingQuestion(
  amount: number,
  difficulty: "easy" | "medium" | "hard",

): Question []{
  const filteredQuestions = codingQuestions.filter((question)=>question.difficulty === difficulty );

  const shuffledQuestions = [...filteredQuestions].sort(
    () => Math.random() -0.5,
  );

  return shuffledQuestions.slice (0,amount);



}