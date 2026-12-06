
import Link from "next/link";
import { ArrowRight, CheckCircle2, UserRound } from "lucide-react";

interface ProfileCardProps {
  name: string;
  email: string;
  totalQuizzes: number;
  averageAccuracy: number;
}

export default function ProfileCard({
  name,
  email,
  totalQuizzes,
  averageAccuracy,
}: ProfileCardProps) {
  const initial = name.trim().charAt(0).toUpperCase() || "Q";

  return (
    <section
      id="profile"
      className="rounded-2xl border border-white/10 bg-[#0a1220] p-5 sm:p-6"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Your profile
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your signed-in account
          </p>
        </div>

        <span className="rounded-xl bg-sky-400/10 p-3 text-sky-300">
          <UserRound size={20} />
        </span>
      </div>

      <div className="flex items-center gap-4 border-b border-white/10 pb-5">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-400/10 text-xl font-bold text-sky-300">
          {initial}
        </div>

        <div className="min-w-0">
          <p className="truncate font-semibold text-white">{name}</p>
          <p className="truncate text-sm text-slate-500">{email}</p>
        </div>
      </div>

      <div className="space-y-4 py-5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-sm text-slate-400">
            <CheckCircle2 size={17} className="text-sky-300" />
            Account status
          </span>
          <span className="text-sm text-emerald-300">Signed in</span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-slate-400">Quizzes completed</span>
          <span className="text-sm font-medium text-white">
            {totalQuizzes}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-slate-400">Average accuracy</span>
          <span className="text-sm font-medium text-white">
            {averageAccuracy}%
          </span>
        </div>
      </div>

      <Link
        href="/quiz"
        className="flex items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/30 hover:bg-sky-400/[0.06]"
      >
        Continue learning
        <ArrowRight size={16} />
      </Link>
    </section>
  );
}
