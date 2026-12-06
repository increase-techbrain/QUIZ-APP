"use client";

import DashboardSidebar from "@/Component/Dashboard/DashboardSidebar";
import PerformanceChart from "@/Component/Dashboard/PerformanceChart";
import ProfileCard from "@/Component/Dashboard/ProfileCard";
import RecentQuize, {
  type QuizResult,
} from "@/Component/Dashboard/RecentQuize";
import StatsCard from "@/Component/Dashboard/StatsCard";
import { supabase } from "@/lib/supabase";
import {
  BookOpen,
  CheckCircle2,
  LoaderCircle,
  Target,
  Activity,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

interface DashboardUser {
  id: string;
  name: string;
  email: string;
}

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<DashboardUser | null>(null);
  const [results, setResults] = useState<QuizResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    let channel: ReturnType<typeof supabase.channel> | null = null;

    async function loadDashboard() {
      setLoading(true);
      setError("");

      // 1. Check whether the user is logged in
      const { data, error: authError } = await supabase.auth.getUser();

      if (cancelled) return;

      if (authError || !data.user) {
        router.replace("/login");
        return;
      }

      const currentUser = data.user;

      // 2. Get the user's profile details
      const displayName =
        currentUser.user_metadata?.username ||
        currentUser.user_metadata?.full_name ||
        currentUser.email?.split("@")[0] ||
        "Quizzer";

      setUser({
        id: currentUser.id,
        name: displayName,
        email: currentUser.email ?? "",
      });

      // 3. Create a function to fetch quiz results
      async function fetchResults() {
        const { data: quizResults, error: resultsError } = await supabase
          .from("Quiz-Results")
          .select(
            "user_id, player_name, score, total_question, correct_answers, incorrect_answers, percentage, created_at",
          )
          .eq("user_id", currentUser.id)
          .order("created_at", { ascending: false });

        if (cancelled) return;

        if (resultsError) {
          console.error("Dashboard result error:", resultsError.message);
          setError("Unable to load your quiz results. Please try again.");
          return;
        }

        setResults((quizResults ?? []) as QuizResult[]);
        setError("");
      }

      // 4. Subscribe to changes in this user's quiz results
      channel = supabase
        .channel(`quiz-results-${currentUser.id}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "Quiz-Results",
            filter: `user_id=eq.${currentUser.id}`,
          },
          () => {
            fetchResults();
          },
        )
        .subscribe((status, err) => {
          console.log("Realtime subscription status:", status);

          if (status === "CHANNEL_ERROR") {
            console.error("Realtime subscription failed:", err);
          }

          if (status === "TIMED_OUT") {
            console.error("Realtime subscription timed out");
          }

          if (status === "CLOSED") {
            console.log("Realtime subscription closed");
          }
        });

      // 5. Fetch existing quiz results
      await fetchResults();

      if (!cancelled) {
        setLoading(false);
      }
    }

    // Actually run the function
    loadDashboard();

    // 6. Clean up when the component unmounts
    return () => {
      cancelled = true;

      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [router]);

  const stats = useMemo(() => {
    const totalQuizze = results.length;

    const totalQuestions = results.reduce(
      (sum, result) => sum + Number(result.total_question || 0),
      0,
    );

    const correctAnswer = results.reduce(
      (sum, result) => sum + Number(result.correct_answers || 0),
      0,
    );

    const averageAccuracy =
      totalQuizze > 0
        ? Math.round(
            results.reduce(
              (sum, result) => sum + Number(result.percentage || 0),
              0,
            ) / totalQuizze,
          )
        : 0;

    return {
      totalQuizze,
      totalQuestions,
      correctAnswer,
      averageAccuracy,
    };
  }, [results]);

  return (
    <div className="min-h-screen bg-[#050b14] text-white lg:flex">
      <DashboardSidebar />

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-7 lg:px-10 lg:py-10">
        <header className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm text-sky-300">Your personal dashboard</p>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome back{user ? `, ${user.name}` : ""}!
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Track your progress and keep building your knowledge.
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/quiz")}
            className="rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            Start a quiz →
          </button>
        </header>

        {loading ? (
          <div className="flex min-h-80 items-center justify-center gap-3 text-slate-400">
            <LoaderCircle size={22} className="animate-spin text-sky-300" />
            Loading your dashboard...
          </div>
        ) : (
          <>
            {error && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-4 text-sm text-amber-200"
              >
                {error}
              </div>
            )}

            <section
              aria-label="Quiz Statistics"
              className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
              <StatsCard
                title="Quizzes completed"
                value={stats.totalQuizze}
                subtitle="All saved attempts"
                icon={<BookOpen size={20} />}
              />

              <StatsCard
                title="Average accuracy"
                value={`${stats.averageAccuracy}%`}
                subtitle="Across your saved quizzes"
                icon={<Target size={20} />}
              />

              <StatsCard
                title="Correct answers"
                value={stats.correctAnswer}
                subtitle={`Out of ${stats.totalQuestions} questions`}
                icon={<CheckCircle2 size={20} />}
              />

              <StatsCard
                title="Questions answered"
                value={stats.totalQuestions}
                subtitle="Across all attempts"
                icon={<Activity size={20} />}
              />
            </section>

            <section className="mt-8 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
              <PerformanceChart results={results} />

              {user && (
                <ProfileCard
                  name={user.name}
                  email={user.email}
                  totalQuizzes={stats.totalQuizze}
                  averageAccuracy={stats.averageAccuracy}
                />
              )}
            </section>

            <RecentQuize results={results} />

            <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-xs text-slate-500 sm:flex-row">
              <p>© {new Date().getFullYear()} Quizly</p>
              <p>Keep learning, one quiz at a time.</p>
            </footer>
          </>
        )}
      </main>
    </div>
  );
}
