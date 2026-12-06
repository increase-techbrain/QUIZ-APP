
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const highlights = [
  "Timed questions",
  "Multiple quiz categories",
  "Instant score tracking",
  "Simple and competitive",
];

export default function AboutSection() {
  return (
    <section
      
      className="relative overflow-hidden bg-[#050b14] px-5 py-24 text-white lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-sky-400" />

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
                About Quizly
              </span>
            </div>

            <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Knowledge is better
              <span className="block text-slate-500">
                when it's a challenge.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
              Quizly is built to make testing your knowledge quick,
              competitive, and enjoyable. Choose a topic, answer the
              questions, beat the clock, and see how well you perform.
            </p>

            <div className="mt-8">
              <Link
                href="/signup"
                className="group inline-flex items-center gap-3 rounded-xl bg-sky-400 px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
              >
                Start playing

                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

      
          <div className="relative">

            
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-9">

              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-600">
                    The Quizly experience
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold">
                    Simple. Fast. Competitive.
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-400">
                  <span className="text-lg font-bold">Q</span>
                </div>
              </div>

              
              <div className="space-y-4">
                {highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-400/10">
                      <CheckCircle2
                        size={17}
                        className="text-sky-400"
                      />
                    </div>

                    <span className="text-sm font-medium text-slate-300">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>

            </div>

            
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4">
              <span className="text-xs text-slate-600">
                Ready for your next challenge?
              </span>

              <span className="text-xs font-semibold text-sky-400">
                Let's play →
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

