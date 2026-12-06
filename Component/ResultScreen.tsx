
"use client";

import { UserAnswer } from "@/app/type/quiz";
import { supabase } from "@/lib/supabase";
import {
  CheckCircle2,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface ResultScreenProps {
  userAnswers: UserAnswer[];
  onRetry: () => void;
}

export default function ResultScreen({
  userAnswers,
  onRetry,
}: ResultScreenProps) {
  const router = useRouter();

  const [saving, setSaving] = useState(true);
  const [saveError, setSaveError] = useState("");

  // Prevent saving the same result again during effect re-runs.
  const hasSaved = useRef(false);

  const correctAnswers = userAnswers.filter(
    (answer) => answer.isCorrect,
  ).length;

  const totalQuestions = userAnswers.length;
  const incorrectAnswers = totalQuestions - correctAnswers;

  const percentage =
    totalQuestions > 0
      ? Math.round((correctAnswers / totalQuestions) * 100)
      : 0;

  const score = correctAnswers * 2;

  useEffect(() => {
    async function saveQuizResult() {
      if (hasSaved.current) return;

      hasSaved.current = true;

      try {
        const { data, error: authError } =
          await supabase.auth.getUser();

        if (authError || !data.user) {
          router.replace("/login");
          return;
        }

        const user = data.user;

        const playerName =
          user.user_metadata?.full_name ||
          user.user_metadata?.name ||
          user.email ||
          "Quizly User";

        const { error: saveError } = await supabase
          .from("Quiz-Results")
          .insert({
            user_id: user.id,
            player_name: playerName,
            score: score,
            total_question: totalQuestions,
            correct_answers: correctAnswers,
            incorrect_answers: incorrectAnswers,
            percentage: percentage,
          });

        if (saveError) {
          console.error("Quiz result save error:", saveError);
          setSaveError(saveError.message);
          return;
        }

      } catch (err) {
        console.error("Unexpected error:", err);
        setSaveError("Something went wrong while saving your result.");
      } finally {
        setSaving(false);
      }
    }

    saveQuizResult();
  }, [
    router,
    score,
    totalQuestions,
    correctAnswers,
    incorrectAnswers,
    percentage,
  ]);

  return (
    <section className="min-h-screen bg-[#050b14] px-5 py-32 text-white lg:px-8">
      <div className="mx-auto max-w-3xl">

        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-400">
            <Trophy size={30} />
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
            Quiz Completed
          </p>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center">
            <h1 className="text-xl font-semibold">Your Results</h1>
          </div>

          <p className="mt-3 text-slate-500">
            Here&apos;s how you performed
          </p>

          {saving && (
            <p className="mt-4 text-sm text-sky-400">
              Saving your quiz result...
            </p>
          )}

          {!saving && !saveError && (
            <p className="mt-4 text-sm text-emerald-400">
              Your quiz result has been saved!
            </p>
          )}

          {saveError && (
            <p role="alert" className="mt-4 text-sm text-red-400">
              Could not save your result: {saveError}
            </p>
          )}
        </div>

        {/* Final Score */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <p className="text-sm uppercase tracking-widest text-slate-500">
            Final Score
          </p>

          <p className="mt-3 text-6xl font-bold text-sky-400">
            {score}
          </p>

          <p className="mt-3 text-slate-500">
            {percentage}% Correct
          </p>

          <p className="mt-2 text-sm text-slate-600">
            {correctAnswers} out of {totalQuestions} questions
          </p>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10">
                <CheckCircle2 size={20} className="text-emerald-400" />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Correct Answers
                </p>

                <p className="mt-1 text-2xl font-bold text-white">
                  {correctAnswers}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-400/10">
                <XCircle size={20} className="text-red-400" />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Incorrect Answers
                </p>
     
                <p className="mt-1 text-2xl font-bold text-white">
                  {incorrectAnswers}
                </p>
              </div>
            </div>
          </div>
        </div>
 
        <button
          type="button"
          onClick={onRetry}
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-sky-400 px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
        >
          <RotateCcw size={18} />
          Retry Quiz
        </button>

      
        <div className="mt-5">
          <Link
            href="/dashboard"
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-sky-400/30 bg-sky-400/10 px-6 py-4 text-sm font-bold text-sky-400 transition duration-300 hover:border-sky-400 hover:bg-sky-400 hover:text-slate-950"
          >
            Go to Dashboard →
          </Link>
        </div>

      </div>
    </section>
  );
}
