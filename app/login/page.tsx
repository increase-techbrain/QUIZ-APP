"use client";

import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const {data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (data.user){
       router.push("/dashboard");
       router.refresh ();
  }

    }

   

  return (
    <main className=" flex min-h-screen justify-center items-center bg-[#050b14] px-4 py-10 text-white pt-35">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl"
      >
        <p className="mb-3 text-sm font-bold tracking [0.25em] text-cyan-400">
          QUIZLY
        </p>
        <h1 className="text-3xl font-bold  text-center">Welcome Back</h1>
        <p className="mb-8 mt-2 text-sm text-slate-400 text-center">
          Log in to continue quiz journey
        </p>

        <div>
          <label className="mb-2 block text-sm">Email address</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="you@example.com"
            className="mb-5 w-full rounded-xl border border-white/10 bg-[#050b14] px-4 py-3 outline-none focus:border-cyan-400 "
          />
        </div>

        <div>
          <label className="mb-2 block text-sm">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            placeholder="Enter your password"
            className="mb-5 w-full rounded-xl border border-white/10 bg-[#050b14] px-4 py-3 outline-none focus:border-cyan-400 "
          />
        </div>

        {error && (
          <p role="alert" className="mb-4 text-sm text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-cyan-500 py-3 font-bold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50 ">
          {loading ? "Logging in...." : "Log in"}
        </button>

        <p className="mt-6 text-center  text-sm text-slate-400 ">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-semibold text-cyan-700 hover:underline">
            Sign Up
          </Link>
        </p>
      </form>
    </main>
  );
}
