"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SignupConfirmationRedirect() {
  const router = useRouter();

  useEffect(() => {
    const fragment = new URLSearchParams(window.location.hash.slice(1));

    if (fragment.get("type") !== "signup" || !fragment.has("access_token")) {
      return;
    }

    let active = true;
    let redirected = false;
    let unsubscribe: (() => void) | undefined;

    function redirectToQuiz() {
      if (!active || redirected) return;

      redirected = true;
      router.replace("/quiz");
    }

    async function completeConfirmation() {
      const { supabase } = await import("@/lib/supabase");

      if (!active) return;

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((event, session) => {
        if (
          session &&
          (event === "SIGNED_IN" || event === "INITIAL_SESSION")
        ) {
          redirectToQuiz();
        }
      });

      unsubscribe = () => subscription.unsubscribe();

      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Unable to complete email confirmationnnn:", error);
        return;
      }

      if (data.session) {
        redirectToQuiz();
      }
    }

    completeConfirmation().catch((error: unknown) => {
      console.error("Unable to complete email confirmation:", error);
    });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [router]);

  return null;
}
