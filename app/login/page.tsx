"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function LoginInner() {
  const supabase = createClient();
  const params = useSearchParams();
  const rawNext = params.get("next") ?? "";
  // Solo rutas internas seguras.
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "";

  async function signInWithGoogle() {
    const callback = `${window.location.origin}/auth/callback${
      next ? `?next=${encodeURIComponent(next)}` : ""
    }`;
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callback },
    });
  }

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        padding: "40px 36px",
        maxWidth: 380,
        width: "100%",
        textAlign: "center",
        boxShadow: "0 20px 50px -24px rgba(42,26,18,0.4)",
      }}
    >
      <h1 style={{ fontSize: 26, margin: "0 0 8px" }}>Raíces Vivas</h1>
      <p style={{ color: "#7A6A5C", margin: "0 0 28px", fontSize: 15 }}>
        Inicia sesión para continuar
      </p>
      <button
        onClick={signInWithGoogle}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          width: "100%",
          padding: "13px 18px",
          borderRadius: 999,
          border: "1px solid rgba(42,26,18,0.18)",
          background: "#fff",
          fontSize: 15,
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
          <path
            fill="#EA4335"
            d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.6 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.2 13.5 17.6 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.5 3-2.2 5.5-4.7 7.2l7.3 5.7c4.3-3.9 6.7-9.7 6.7-17.4z"
          />
          <path
            fill="#FBBC05"
            d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.3.8-4.7l-7.8-6.1C1 16.5 0 20.1 0 24s1 7.5 2.6 10.8l7.8-6.1z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.2 0 11.5-2 15.3-5.5l-7.3-5.7c-2 1.4-4.7 2.3-8 2.3-6.4 0-11.8-4-13.6-9.8l-7.8 6.1C6.5 42.6 14.6 48 24 48z"
          />
        </svg>
        Continuar con Google
      </button>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#FBF4E9",
        color: "#2A1A12",
        fontFamily: "system-ui, sans-serif",
        padding: 24,
      }}
    >
      <Suspense fallback={null}>
        <LoginInner />
      </Suspense>
    </main>
  );
}
