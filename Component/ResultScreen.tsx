
"use client";

import { UserAnswer } from "@/app/type/quiz";
import {
  CheckCircle2,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import Link from "next/link";

interface ResultScreenProps {
  userAnswers: UserAnswer[];
  onRetry: () => void;
  savingResult: boolean;
  saveMessage: string | null;
}

export default function ResultScreen({
  userAnswers,
  onRetry,
  savingResult,
  saveMessage,
}: ResultScreenProps) {
  const correctAnswers = userAnswers.filter(
    (answer) => answer.isCorrect,
  ).length;

  const totalQuestions = userAnswers.length;
  const incorrectAnswers = totalQuestions - correctAnswers;

  const percentage =
    totalQuestions > 0
      ? Math.round((correctAnswers / totalQuestions) * 100)
      : 0;

  const score = correctAnswers * 100;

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

          {savingResult && (
            <p className="mt-4 text-sm text-sky-400">
              Saving your quiz result...
            </p>
          )}

          {saveMessage && !savingResult && (
            <p
              role={
                saveMessage.includes("successfully") ? "status" : "alert"
              }
              className={`mt-4 text-sm ${
                saveMessage.includes("successfully")
                  ? "text-emerald-400"
                  : "text-red-400"
              }`}
            >
              {saveMessage}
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
