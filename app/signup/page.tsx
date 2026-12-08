"use client"
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useRouter } from "next/navigation";

import React, { useState } from "react";

export default function SignUpPage() { 

  const router = useRouter ();

  const [username, setUsername] = useState ("");
  const [email, setEmail] = useState  ("");
  const [password, setPassword] = useState ("");
  const [error, setError] = useState ("");
  const [loading, setLoading] = useState (false);

  async function handleSignUp(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault ();
    setError("");

    if (username.trim().length <3){
      setError("Username must contain at least 3 characters")

      return;
    }

    if (password.length < 6){
      setError("password must contain at least 6 characters");
      return;
    }

    setLoading (true);
    const siteUrl =
      process.env.NODE_ENV === "production"
        ? "https://quiz-app-com-two.vercel.app"
        : process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
          window.location.origin;

    const {data, error} = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options:{
        emailRedirectTo: `${siteUrl}/quiz`,
        data:{
          username: username.trim(),
          display_name: username.trim (),
   
        },

      },
    });


    setLoading(false);

    if (error){
      setError(error.message);
      return;
    }

    if (data.session){
      router.replace("/quiz");
    }else{
      setError(
         "Account created! Confirm your email to continue to quiz setup.",
      
      
      )
    }
  }





  return (
    <main className=" flex min-h-screen bg-[#050b14] px-4 pt-28 pb-12 text-white items-center justify-center ">
     
      <form onSubmit={handleSignUp} className="mt-4 w-full max-w-md rounded-3xl border border-white/10 bg-white[0.03] p-8 shadow-2xl">
        <p className="mb-2 text-sm tracking-[0.25em] text-cyan-400">QUIZLY</p>
        <h1 className="text-3xl font-bold sm:whitespace-normal whitespace-nowrap ">Create your account</h1>
        <p className="text-sm mb-2 mt-2 text-slate-400 ml-7">
          join Quizly and start challenging yourself
        </p>

        <div>
          <label className="mb-2 block text-sm"> Username</label>
          <input
            type="text"
            required
            value={username}
            minLength={3}
            onChange={(e)=>setUsername(e.target.value)}
            autoComplete="username" 
            placeholder=" Choose a username"
            className="mb-5 w-full rounded-xl border border-white/10 bg-[#050B14] px-4 py-3 outline-none focus:border-cyan-400"
          />
        </div>
 
        <div>
          <label className="block mb-2 text-sm"> Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e)=> setEmail(e.target.value)}
            required  
            autoComplete="email"
            placeholder="you@gmail.com"
            className="w-full mb-5 rounded-xl border border-white/10 bg-[#050b14] px-4 py-3 outline-none focus:border-cyan-400"
          />
        </div>

          <div>
          <label className="block mb-2 text-sm"> Password </label>
          <input
            type="password"
            value={password}
            onChange={(e)=>setPassword (e.target.value)}
            required
            autoComplete="new-password"
            placeholder=" At least 6 character"
            className="w-full mb-5 rounded-xl border border-white/10 bg-[#050b14] px-4 py-3 outline-none focus:border-cyan-400"
          />

          {error&&(
            <p role="status" className="mb-4 text-sm text-amber-300">{error}</p>
          )}

            <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-cyan-400 py-3 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>


        </div>

        <p className="mt-6 text-center text-sm text-slate-400" >
          Already have an account <Link href="/login" className="font-semibold text-cyan-400 hover:underline">Login </Link>
           </p>


      </form>
    </main>
  );
}
