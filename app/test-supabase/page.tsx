"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function TestSupabase() {
  const [message, setMessage] = useState("Test Supabase");

  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase.auth.getUser();

      if (error) {
        console.error("supabase error:", error);
        setMessage(
          `Error: ${error.message} (code: ${error.code ?? "unknown"})`,
        );
        return;
      }

      setMessage(
        data.user ? "Supabase connection works" : "No signed-in Supabase user",
      );
    }

    testConnection();
  }, []);

  return (
    <div className="min-h-screen items-center justify-center bg-[#050b14] text-white">
      <div className="rounded-2xl border border-white/10 p-8">
        <h1 className="text-2xl font-bold">{message}</h1>
      </div>
    </div>
  );
}
