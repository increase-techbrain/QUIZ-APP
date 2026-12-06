"use client";

import Link from "next/link";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-5 pt-4 lg:px-45">

        <div className="flex h-16 items-center justify-between rounded-2xl border border-white/10 bg-slate-950/80 px-5 shadow-xl backdrop-blur-xl">

          
          <Link href="/" className="flex items-center ">
           
             <div className="relative h-15 w-15 overflow-hidden rounded-xl">
               <Image src="/logo.png"
              
              alt="Quizlylogo"
              sizes="48px"
              fill
              className="object-cover"

                  />

           
            
            </div>

            <div>
              <span className="text-lg font-bold tracking-tight text-white">
                
              </span>

             
            </div>
          </Link>

          
          <nav className="hidden items-center gap-1 md:flex">

            <Link
              href="/"
              className="rounded-lg px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              Home
            </Link>

            <Link
              href="/feature"
              className="rounded-lg px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              Features
            </Link>

            <Link
              href="/category"
              className="rounded-lg px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              Categories
            </Link>

            <Link
              href="/about"
              className="rounded-lg px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              About
            </Link>

          </nav>

      
          <Link
            href="/signup"
            className="hidden rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 md:block"
          >
            Take a quiz
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="text-white md:hidden"
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
 
        {open && (
          <div className="mt-2 rounded-2xl border border-white/10 bg-slate-950 p-5 shadow-xl md:hidden">

            <nav className="flex flex-col gap-2">

              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-slate-300 hover:bg-white/5"
              >
                Home
              </Link>

              <Link
                href="/feature"
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-slate-300 hover:bg-white/5"
              >
                Features
              </Link>

              <Link
                href="/category"
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-slate-300 hover:bg-white/5"
              >
                Categories
              </Link>

              <Link
                href="/about"
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-slate-300 hover:bg-white/5"
              >
                About
              </Link>

              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-sky-400 px-4 py-3 text-center font-semibold text-slate-950"
              >
                Take a quiz
              </Link>

            </nav>

          </div>
        )}

      </div>
    </header>
  );
}
