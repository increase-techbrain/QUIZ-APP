
import {
  Clock3,
  Trophy,
  Layers3,
  BarChart3,
  Zap,
  RotateCcw,
} from "lucide-react";

const features = [
  {
    title: "Race the clock",
    description:
      "You only have a limited amount of time to answer each question. Think fast and trust your instincts.",
    icon: Clock3,
    number: "01",
  },
  {
    title: "Build your score",
    description:
      "Every correct answer earns points. Keep your accuracy high and aim for the top score.",
    icon: Trophy,
    number: "02",
  },
  {
    title: "Choose your topic",
    description:
      "Challenge yourself with different categories including technology, science, sports and entertainment.",
    icon: Layers3,
    number: "03",
  },
  {
    title: "Track your progress",
    description:
      "See how far you are through the quiz and know exactly how many questions are left.",
    icon: BarChart3,
    number: "04",
  },
  {
    title: "Instant feedback",
    description:
      "Know immediately whether your answer was correct and learn from every question.",
    icon: Zap,
    number: "05",
  },
  {
    title: "Play again",
    description:
      "Didn't get the score you wanted? Retry the quiz and see if you can beat your previous result.",
    icon: RotateCcw,
    number: "06",
  },
];

export default function FeatureSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-[#050b14] px-5 py-24 text-white lg:px-8"
    >
      
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">

        
        <div className="mb-14 max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-sky-400" />

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
              Why Quizly
            </span>
          </div>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Everything you need
            <span className="block text-slate-500">
              to test your knowledge.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
            Quizly keeps the experience simple. Pick a challenge, answer the
            questions, race the clock, and see how well you performed.
          </p>
        </div>

        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group relative min-h-[260px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]"
              >
              
                <span className="absolute right-6 top-6 text-xs font-semibold tracking-widest text-slate-700">
                  {feature.number}
                </span>

                
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-400 transition-all duration-300 group-hover:bg-sky-400 group-hover:text-slate-950">
                  <Icon size={21} />
                </div>

                
                <div className="mt-8">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {feature.title}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                    {feature.description}
                  </p>
                </div>

                
                <div className="absolute bottom-0 left-0 h-px w-0 bg-sky-400 transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>

        
        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
              Ready?
            </p>

            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              Put your knowledge to the test.
            </h3>
          </div>

          <a
            href="/login"
            className="rounded-xl bg-sky-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
          >
            Start a quiz
          </a>
        </div>
      </div>
    </section>
  );
}

