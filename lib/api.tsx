import { Question } from "@/app/type/quiz";


const API_URL = "https://opentdb.com/api.php";

export async function  getQuestion(
  amount: number = 50,
  category?: number, 
  difficulty?: "easy" | "medium" | "hard" ,         
): Promise <Question[]> {
  const params = new URLSearchParams ();

  params.set("amount", amount.toString());
  params.set("type", "multiple");

  if (category  !== undefined && category !== null){
    params.set("category", category.toString());
  }

  if (difficulty){
    params.set("difficulty" , difficulty);
  }

  const response = await fetch (`${API_URL}?${params.toString()}`);

  if (!response.ok){
    throw new Error("Failed to fetch quiz Questions");

  }

  const data = await response.json ();

  if (data.response_code !== 0) {
    throw new Error(
      "Not Enough question are available for this category and difficulty."
    );
  }

  return data.results;


}