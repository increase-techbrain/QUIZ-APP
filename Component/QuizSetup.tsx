
"use client";

import {
  Brain,
  Check,
  CodeIcon,
  FlaskConical,
  Gamepad2,
  Laptop,
  Trophy,
} from "lucide-react";
import { useState } from "react";

interface QuizSetupProps {
  onStart: (
    amount: number,
    category: number | "coding" | null,
    difficulty: "easy" | "medium" | "hard",
  ) => void;
}

const categories: {
  name: string;
  value: number | "coding";
  icon: typeof Brain;
}[] = [
  {
    name: "General Knowledge",
    value: 9,
    icon: Brain,
  },
  {
    name: "Coding/Programming",
    value: "coding",
    icon: CodeIcon,
  },
  {
    name: "Technology",
    value: 18,
    icon: Laptop,
  },
  {
    name: "Science",
    value: 17,
    icon: FlaskConical,
  },
  {
    name: "Sports",
    value: 21,
    icon: Trophy,
  },
  {
    name: "Entertainment",
    value: 11,
    icon: Gamepad2,
  },
];

const difficulties = ["easy", "medium", "hard"] as const;

export default function QuizSetup({ onStart }: QuizSetupProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<string>("General Knowledge");

  const [selectedDifficulty, setSelectedDifficulty] =
    useState<"easy" | "medium" | "hard">("medium");

  const [amount, setAmount] = useState<number>(30);

  const selectedCategoryData = categories.find(
    (category) => category.name === selectedCategory,
  );

  function handleStart() {
    if (!selectedCategoryData) return;

    onStart(
      amount,
      selectedCategoryData.value,
      selectedDifficulty,
    );
  }

  return (
    <section className="min-h-screen bg-[#050b14] px-5 py-32 text-white lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
            Quiz Setup
          </p>

          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Set your Challenge
          </h1>
        </div>

        {/* Category */}
        <div className="mb-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              Choose a Category
            </h2>

            <span className="text-sm text-slate-500">
              {selectedCategory}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;

              const isSelected =
                selectedCategory === category.name;

              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(category.name)
                  }
                  className={`flex items-center gap-4 rounded-2xl border p-5 text-left transition ${
                    isSelected
                      ? "border-sky-400/50 bg-sky-400/10"
                      : "border-white/10 bg-white/[0.03] hover:border-white/20"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      isSelected
                        ? "bg-sky-400 text-slate-950"
                        : "bg-white/[0.05] text-slate-400"
                    }`}
                  >
                    <Icon size={20} />
                  </div>

                  <span className="flex-1 text-sm font-medium">
                    {category.name}
                  </span>

                  {isSelected && (
                    <Check
                      size={17}
                      className="text-sky-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty */}
        <div className="mb-10">
          <h2 className="mb-4 text-lg font-semibold">
            Difficulty
          </h2>

          <div className="grid grid-cols-3 gap-3">
            {difficulties.map((difficulty) => {
              const isSelected =
                selectedDifficulty === difficulty;

              return (
                <button
                  key={difficulty}
                  type="button"
                  onClick={() =>
                    setSelectedDifficulty(difficulty)
                  }
                  className={`rounded-2xl border px-4 py-4 text-sm font-semibold capitalize transition ${
                    isSelected
                      ? "border-sky-400/50 bg-sky-400/10 text-sky-400"
                      : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {difficulty}
                </button>
              );
            })}
          </div>
        </div>

        {/* Number of Questions */}
        <div className="mb-10">
          <h2 className="mb-4 text-lg font-semibold">
            Number of Questions
          </h2>

          <div className="grid grid-cols-2 gap-3">
            {[30, 50].map((number) => {
              const isSelected = amount === number;

              return (
                <button
                  key={number}
                  type="button"
                  onClick={() => setAmount(number)}
                  className={`rounded-2xl border p-5 text-left transition ${
                    isSelected
                      ? "border-sky-400/50 bg-sky-400/10"
                      : "border-white/10 bg-white/[0.03] hover:border-white/20"
                  }`}
                >
                  <p
                    className={`text-2xl font-bold ${
                      isSelected
                        ? "text-sky-400"
                        : "text-white"
                    }`}
                  >
                    {number}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Questions
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Start Quiz */}
        <button
          type="button"
          onClick={handleStart}
          className="w-full rounded-2xl bg-sky-400 px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
        >
          Start Quiz
        </button>
      </div>
    </section>
  );
}
