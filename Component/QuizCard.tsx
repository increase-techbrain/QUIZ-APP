"use client";

import { Question } from "@/app/type/quiz";
import { useEffect, useState } from "react";

interface QuizCardProps {
  question: Question;
  selectedAnswer: string | null;
  onAnswer: (answer: string) => void;
}

export default function QuizCard({
  question,
  selectedAnswer,
  onAnswer,
}: QuizCardProps) {
  const [answers, setAnswers] = useState<string[]>([]);

  useEffect(() => {
    const shuffledAnswers = [
      question.correct_answer,
      ...question.incorrect_answers,
    ];

    for (let i = shuffledAnswers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledAnswers[i], shuffledAnswers[j]] = [
        shuffledAnswers[j],
        shuffledAnswers[i],
      ];
    }

    setAnswers(shuffledAnswers);
  }, [question]);

  return (
    <div className="rounded-3xl border border-white/10  bg-white/[0.03] p-6 shadow-2xl sm:p-8 ">
      <div className="mb-8">
        <p className=" mb-3 text-sx font-semibold uppercase tracking-[0.2em] text-sky-400">
          {question.difficulty} Question
        </p>
        <h2 className="text-2xl font-semibold leading-relaxed tracking-tight text-white sm:text-3xl">
          {question.question}
        </h2>
      </div>

      <div className="space-y-3">
        {answers.map((answer, index) => {
          const isSelected = selectedAnswer === answer;
          return (
            <button
              key={answer}
              type="button"
              onClick={() => onAnswer(answer)}
              disabled={selectedAnswer !== null}
              className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 disabled:cursor-default ${isSelected ? "border-sky-400/50 bg-sky-400/10" : "border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"}`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold  ${isSelected ? "bg-sky-400 text-slate-950" : "border-slate-700 text-slate-500"}`}
              >
                {String.fromCharCode(65 + index)}
              </span>

              <span
                className={`text-sm sm:text-base ${
                  isSelected ? "font-medium text-white" : "text-slate-300"
                }`}
              >
                {answer}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
