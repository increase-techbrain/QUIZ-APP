import Link from "next/link";
import { ArrowUpRight, Check, Clock3, Trophy, Zap } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050b14] pt-28 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid min-h-[720px] items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <span className=" bg-sky-400 "  />

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-400 text-center md:pl-15 ">
                The smarter way to quiz
              </span>
            </div>

            <h1 className="max-w-2xl text-6xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl lg:text-[82px]  whitespace-nowrap">
              How much do
              <span className="block text-slate-500">you really</span>
              <span className="block text-sky-400">know?</span>
            </h1>

            <p className="mt-8 max-w-lg text-base leading-7 text-slate-400 sm:text-lg">
              Challenge yourself with carefully selected questions, race against
              the clock, and discover where your knowledge stands.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/login"
                className="group flex items-center gap-3 rounded-xl bg-sky-400 px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-sky-300 cursor-pointer "
              >
                Start Challenge
                
              </Link>

              <Link
                href="/category"
                className="rounded-xl border border-slate-700 px-6 py-4 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
              >
                Explore categories
              </Link>
            </div>

            
          </div>

          <div className="relative flex min-h-[650px] items-center justify-center">
            <div className="absolute h-[480px] w-[480px] rounded-full bg-sky-400/[0.04] blur-3xl" />

            <div className="relative z-20 w-[320px] sm:w-[350px]">
              <div className="rounded-[42px] border border-white/10 bg-[#111b29] p-3 shadow-2xl">
                <div className="overflow-hidden rounded-[32px] bg-[#080f19]">
                  <div className="flex items-center justify-between px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-sky-400" />

                      <span className="text-[10px] font-semibold tracking-[0.18em] text-slate-500">
                        QUIZLY
                      </span>
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-red-400/20 bg-red-400/5 px-3 py-1.5">
                      <Clock3 size={12} className="text-red-400" />

                      <span className="text-[10px] font-semibold text-red-400">
                        00:12
                      </span>
                    </div>
                  </div>

                  <div className="px-6">
                    <div className="mb-2 flex justify-between text-[9px] uppercase tracking-wider text-slate-600">
                      <span>Progress</span>
                      <span>4 / 10</span>
                    </div>

                    <div className="h-1.5 rounded-full bg-slate-800">
                      <div className="h-full w-[40%] rounded-full bg-sky-400" />
                    </div>
                  </div>

                  <div className="px-6 py-8">
                    <p className="mb-3 text-[10px] font-semibold tracking-widest text-sky-400">
                      QUESTION 04
                    </p>

                    <h2 className="text-2xl font-semibold leading-9 tracking-tight text-white">
                      Which planet is known as the
                      <span className="text-sky-400">Red Planet?</span>
                    </h2>
                  </div>

                  <div className="space-y-3 px-6">
                    <button className="flex w-full items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-left transition hover:border-white/20">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 text-xs font-semibold text-slate-500">
                        A
                      </span>

                      <span className="text-sm text-slate-300">Jupiter</span>
                    </button>

                    <button className="flex w-full items-center justify-between rounded-2xl border border-sky-400/50 bg-sky-400/10 p-3.5 text-left">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-400 text-xs font-bold text-slate-950">
                          B
                        </span>

                        <span className="text-sm font-medium text-white">
                          Mars
                        </span>
                      </div>

                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-400">
                        <Check size={12} className="text-slate-950" />
                      </div>
                    </button>

                    <button className="flex w-full items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-left transition hover:border-white/20">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 text-xs font-semibold text-slate-500">
                        C
                      </span>

                      <span className="text-sm text-slate-300">Venus</span>
                    </button>

                    <button className="flex w-full items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-left transition hover:border-white/20">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 text-xs font-semibold text-slate-500">
                        D
                      </span>

                      <span className="text-sm text-slate-300">Saturn</span>
                    </button>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/10 px-6 py-5">
                    <div className="flex items-center gap-2">
                      <Trophy size={14} className="text-slate-500" />

                      <span className="text-[10px] text-slate-500">
                        Current score
                      </span>

                      <span className="text-xs font-bold text-white">300</span>
                    </div>

                    <div className="flex items-center gap-1 text-[10px] text-sky-400">
                      <Zap size={11} />
                      +100 pts
                    </div>
                  </div>

                  <div className="h-3" />
                </div>
              </div>

              <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
