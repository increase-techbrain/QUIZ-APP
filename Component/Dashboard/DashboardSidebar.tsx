
"use client";

import {
  Activity,
  BookOpen,
  Home,
  LogOut,
  Sparkles,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { usePathname, useRouter } from "next/navigation";

const navigation = [
  { label: "Overview", href: "/dashboard", icon: Home },
  { label: "Take a Quiz", href: "/quiz", icon: BookOpen },
  { label: "Performance", href: "/dashboard#performance", icon: Activity },
  { label: "Profile", href: "/dashboard#profile", icon: UserRound },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Sign out failed:", error.message);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-white/10 bg-[#080f1c] p-5 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r">
      {/* Logo */}
      <Link
        href="/dashboard"
        className="mb-8 flex items-center gap-3"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400 text-slate-950">
          <Sparkles size={21} />
        </span>

        <span>
          <span className="block text-xl font-bold text-white">
            Quizly
          </span>
          <span className="text-xs text-slate-500">
            Your learning space
          </span>
        </span>
      </Link>

      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
        Menu
      </p>

      {/* Navigation */}
      <nav className="flex gap-2 overflow-x-auto lg:flex-col">
        {navigation.map((item) => {
          const Icon = item.icon;

          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : item.href === "/quiz"
                ? pathname === "/quiz"
                : false;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                active
                  ? "bg-sky-400/10 text-sky-300"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Learning message */}
      <div className="mt-auto hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 lg:block">
        <Sparkles size={18} className="mb-2 text-sky-300" />

        <p className="text-sm font-semibold text-white">
          Keep improving
        </p>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          Every quiz is another chance to learn.
        </p>
      </div>

      {/* Sign out */}
      <button
        type="button"
        onClick={handleLogout}
        className="mt-5 flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-red-400/10 hover:text-red-300"
      >
        <LogOut size={18} />
        Sign out
      </button>
    </aside>
  );
}
