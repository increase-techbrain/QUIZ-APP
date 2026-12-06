
import { supabase } from "./supabase";

interface SaveQuizResultParams {
  userId: string;
  playerName: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  percentage: number;
}

export async function saveQuizResult({
  userId,         
  playerName,
  score,
  totalQuestions,
  correctAnswers,
  incorrectAnswers,
  percentage,
  
}: SaveQuizResultParams) {
  const { data, error } = await supabase.from("Quiz-Results").insert({
    user_id: userId,
      player_name: playerName,
      score,
      total_question: totalQuestions,
      correct_answers: correctAnswers,
      incorrect_answers: incorrectAnswers,
      percentage,   
    });
   

  if (error) {
  
    throw error;
  }
   
}
