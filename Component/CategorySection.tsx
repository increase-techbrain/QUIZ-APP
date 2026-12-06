
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
 Brain, Briefcase, FlaskConical, Gamepad2, Monitor, Trophy,
} from "lucide-react";


const categories = [
    {
    name: "General Knowledge",
    description: "Challenge yourself with questions about the world around you.",
    icon: Brain,
  },
  {
    name: "Technology",
    description: "Explore computers, software, gadgets and the digital world.",
    icon: Monitor,
  },
  {
    name: "Science",
    description: "Test yourself on biology, physics, chemistry and space.",
    icon: FlaskConical,
  },
  {
    name: "Entertainment",
    description: "Movies, music, television, games and pop culture.",
    icon: Gamepad2,
  },
  {
    name: "Sports",
    description: "Challenge yourself with sports from around the world.",
    icon: Trophy,
  },
];

export default function CategorySection() {
  const [selectedCategory, setSelectedCategory] = useState(
    "General Knowledge"
  );

  return (
    <section
      id="categories"
      className="bg-[#050b14] px-5 py-24 text-white lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-sky-400" />

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
                Choose your challenge
              </span>
            </div>

            <h2 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Pick your
              <span className="text-slate-500"> category.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-slate-500">
            Choose a topic, test your knowledge, and see how
            high you can score.
          </p>

        </div>

      
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {categories.map((category) => {
            const Icon = category.icon;

            const isSelected =
              selectedCategory === category.name;

            return (
              <button
                key={category.name}
                onClick={() =>
                  setSelectedCategory(category.name)
                }
                className={`group relative overflow-hidden rounded-3xl border p-6 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-sky-400 bg-sky-400/[0.08]"
                    : "border-white/10 bg-white/[0.03] hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >

             
                {isSelected && (
                  <div className="absolute right-5 top-5 flex h-6 w-6 items-center justify-center rounded-full bg-sky-400">
                    <span className="text-xs font-bold text-slate-950">
                      ✓
                    </span>
                  </div>
                )}

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all ${
                    isSelected
                      ? "bg-sky-400 text-slate-950"
                      : "bg-sky-400/10 text-sky-400 group-hover:bg-sky-400 group-hover:text-slate-950"
                  }`}
                >
                  <Icon size={22} />
                </div>

            
                <div className="mt-8">

                  <h3 className="text-lg font-semibold tracking-tight">
                    {category.name}
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                    {category.description}
                  </p>

                </div>

                
                <div className="mt-7 flex items-center justify-between">

                  <span
                    className={`text-xs font-medium ${
                      isSelected
                        ? "text-sky-400"
                        : "text-slate-600 group-hover:text-slate-400"
                    }`}
                  >
                    {isSelected
                      ? "Selected"
                      : "Choose category"}
                  </span>

                  <ArrowUpRight
                    size={16}
                    className={`transition-all ${
                      isSelected
                        ? "text-sky-400"
                        : "text-slate-700 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-400"
                    }`}
                  />

                </div>
              </button>
            );
          })}

        </div>

        
        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row">

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-600">
              Selected category
            </p>

            <p className="mt-1 text-lg font-semibold text-white">
              {selectedCategory}
            </p>
          </div>

          <Link
            href="/login"
            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-sky-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-300 sm:w-auto"
          >
            Start {selectedCategory} Quiz

            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>

        </div>

      </div>
    </section>
  );
}

