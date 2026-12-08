
"use client";

import ProgressBar from "@/Component/ProgressBar";
import QuizCard from "@/Component/QuizCard";
import QuizSetup from "@/Component/QuizSetup";
import ResultScreen from "@/Component/ResultScreen";
import { Timer } from "@/Component/Timer";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { Question, QuizStatus, UserAnswer } from "../type/quiz";

import { getQuestion } from "@/lib/api";
import { getCodingQuestion } from "@/lib/getCodigQuestion";
import { saveQuizResult } from "@/lib/SavaQuizResult";
import { supabase } from "@/lib/supabase";

function shuffleAnswers(answers: string[]) {
  const shuffledAnswers = [...answers];

  for (let i = shuffledAnswers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledAnswers[i], shuffledAnswers[j]] = [
      shuffledAnswers[j],
      shuffledAnswers[i],
    ];
  }

  return shuffledAnswers;
}

export default function QuizPage() {
  const router = useRouter();

  // Authentication state
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [username, setUsername] = useState("");

  // Quiz state
  const [status, setStatus] = useState<QuizStatus>("idle");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isReviewingAnswer, setIsReviewingAnswer] = useState(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [timeLeft, setTimeLeft] = useState(15);

  // Loading and error state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savingResult, setSavingResult] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Prevent duplicate result saves
  const resultSaved = useRef(false);

  // Check authentication
  useEffect(() => {
    let active = true;

    async function checkAuth() {
      try {
        const { data, error: authError } = await supabase.auth.getUser();

        if (!active) return;

        if (authError || !data.user) {
          router.replace("/login");
          return;
        }

        const savedUsername = data.user.user_metadata?.username;

        setUsername(
          typeof savedUsername === "string" && savedUsername.trim()
            ? savedUsername.trim()
            : data.user.email ?? "Player",
        );

        setCheckingAuth(false);
      } catch (authError) {
        console.error("Authentication error:", authError);

        if (active) {
          router.replace("/login");
        }
      }
    }

    checkAuth();

    return () => {
      active = false;
    };
  }, [router]);

  // Start a new quiz
  async function handleStart(
    amount: number,
    category: number | "coding" | null,
    difficulty: "easy" | "medium" | "hard",
  ) {
    try {
      setLoading(true);
      setError(null);
      setSaveMessage(null);
      resultSaved.current = false;

      let data: Question[];

      if (category === "coding") {
        data = getCodingQuestion(amount, difficulty);
      } else {
        data = await getQuestion(
          amount,
          category ?? undefined,
          difficulty,
        );
      }

      if (data.length === 0) {
        throw new Error("No questions were returned. Please try again.");
      }

      setQuestions(
        data.map((question) => ({
          ...question,
          answer_options: shuffleAnswers([
            question.correct_answer,
            ...question.incorrect_answers,
          ]),
        })),
      );
      setCurrentQuestion(0);
      setSelectedAnswer(null);
      setIsReviewingAnswer(false);
      setUserAnswers([]);
      setTimeLeft(15);
      setStatus("playing");
    } catch (startError) {
      setError(
        startError instanceof Error
          ? startError.message
          : "Something went wrong while starting the quiz.",
      );
    } finally {
      setLoading(false);
    }
  }

  // Save the current answer and move to the next question
  const goToNextQuestion = useCallback(
    () => {
      const question = questions[currentQuestion];

      if (!question) return;

      const selected = selectedAnswer;

      const newAnswer: UserAnswer = {
        question: question.question,
        selectedAnswer: selected ?? "No answer",
        correctAnswer: question.correct_answer,
        isCorrect: selected === question.correct_answer,
      };

      setUserAnswers((previous) => {
        const updatedAnswers = [...previous];
        updatedAnswers[currentQuestion] = newAnswer;
        return updatedAnswers;
      });
      setIsReviewingAnswer(false);

      if (currentQuestion === questions.length - 1) {
        setStatus("finished");
      } else {
        setCurrentQuestion((previous) => previous + 1);
        setSelectedAnswer(null);
        setTimeLeft(15);
      }
    },
    [questions, currentQuestion, selectedAnswer],
  );

  function handlePreviousQuestion() {
    if (currentQuestion === 0) return;

    const previousAnswer = userAnswers[currentQuestion - 1];
    setCurrentQuestion((previous) => previous - 1);
    setSelectedAnswer(
      previousAnswer?.selectedAnswer === "No answer"
        ? null
        : previousAnswer?.selectedAnswer ?? null,
    );
    setIsReviewingAnswer(true);
    setTimeLeft(15);
  }

  // Handle selected answers
  function handleAnswer(answer: string) {
    if (selectedAnswer !== null && !isReviewingAnswer) return;

    setSelectedAnswer(answer);
    setIsReviewingAnswer(false);
  }

  // Handle timer reaching zero
  const handleTimeUp = useCallback(() => {
    goToNextQuestion();
  }, [goToNextQuestion]);

  // Reset the quiz for another attempt
  function handleRetry() {
    resultSaved.current = false;

    setStatus("idle");
    setQuestions([]);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsReviewingAnswer(false);
    setUserAnswers([]);
    setTimeLeft(15);
    setError(null);
    setSaveMessage(null);
  }

  // Save completed quiz result
  useEffect(() => {
    if (
      status !== "finished" ||
      resultSaved.current ||
      questions.length === 0
    ) {
      return;
    }

    // Prevent duplicate saves for this attempt
    resultSaved.current = true;

    async function saveResult() {
      const totalQuestions = questions.length;

      const correctAnswers = userAnswers.filter(
        (answer) => answer.isCorrect,
      ).length;

      const incorrectAnswers = totalQuestions - correctAnswers;

      const percentage =
        totalQuestions > 0
          ? Math.round((correctAnswers / totalQuestions) * 100)
          : 0;

      const score = correctAnswers * 100;

      try {
        setSavingResult(true);
        setSaveMessage("Saving your result...");

        // Get the currently authenticated user
        const { data, error: authError } = await supabase.auth.getUser();

        if (authError || !data.user) {
          throw new Error("Please log in again to save your quiz result.");
        }

        // Save the result with the owner's user ID
        await saveQuizResult({
          userId: data.user.id,
          playerName: username || "Player",
          score,
          totalQuestions,
          correctAnswers,
          incorrectAnswers,
          percentage,
        });

        setSaveMessage("Your result was saved successfully!");
        console.log("Quiz result saved successfully!");
      } catch (saveError: unknown) {
        if (
          saveError &&
          typeof saveError === "object" &&
          "message" in saveError
        ) {
          const dbError = saveError as {
            message: string;
            code?: string;
            details?: string;
            hint?: string;
          };

          console.error("Actual save error:", {
            message: dbError.message,
            code: dbError.code,
            details: dbError.details,
            hint: dbError.hint,
          });

          setSaveMessage(`Could not save result: ${dbError.message}`);
        } else {
          console.error("Actual save error:", saveError);
          setSaveMessage("Unable to save your quiz result.");
        }
      } finally {
        setSavingResult(false);
      }
    }

    saveResult();
  }, [status, questions, userAnswers, username]);

  // Authentication loading screen
  if (checkingAuth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050b14] text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-white/10 border-t-sky-400" />

          <p className="mt-4 text-sm text-slate-400">
            Checking your account...
          </p>
        </div>
      </main>
    );
  }

  // Quiz setup screen
  if (status === "idle") {
    return (
      <>
        <QuizSetup onStart={handleStart} />

        {loading && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050b14]/90 backdrop-blur-sm">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-white/10 border-t-sky-400" />

              <p className="mt-4 text-sm text-slate-400">
                Preparing your quiz...
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="fixed bottom-6 left-1/2 z-50 w-[90%] max-w-md -translate-x-1/2 rounded-2xl border border-red-400/20 bg-red-400/10 p-4 text-center text-sm text-red-400">
            {error}
          </div>
        )}
      </>
    );
  }

  // Results screen
  if (status === "finished") {
    return (
      <div>
        <ResultScreen
          userAnswers={userAnswers}
          onRetry={handleRetry}
          savingResult={savingResult}
          saveMessage={saveMessage}
        />
      </div>
    );
  }


  const question = questions[currentQuestion];

  return (
    <main className="min-h-screen bg-[#050b14] px-5 py-32 text-white lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-600">
              Quizly
            </p>

            <h1 className="mt-1 text-xl font-semibold">
              Knowledge Challenge
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Welcome, {username}
            </p>
          </div>

          <Timer
            timeLeft={timeLeft}
            setTimeLeft={setTimeLeft}
            onTimeUp={handleTimeUp}
          />
        </div>

        <div className="mb-8">
          <ProgressBar
            currentQuestion={currentQuestion + 1}
            totalQuestion={questions.length}
          />
        </div>

        {question && (
          <>
            <QuizCard
              question={question}
              selectedAnswer={selectedAnswer}
              allowAnswerChange={isReviewingAnswer}
              onAnswer={handleAnswer}
            />

            <div className="mt-5 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePreviousQuestion}
                disabled={currentQuestion === 0}
                className="rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-sky-400/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                 Previous
              </button>

              <button
                type="button"
                onClick={goToNextQuestion}
                className="rounded-xl bg-sky-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
              >
                {currentQuestion === questions.length - 1
                  ? "Finish quiz"
                  : "Next "}
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
