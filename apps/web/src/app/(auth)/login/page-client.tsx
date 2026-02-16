"use client";

import { useSearchParams } from "next/navigation";

import { webEnv } from "@/lib/startup";

export function LoginPageClient() {
  const searchParams = useSearchParams();

  const startSpotifyLogin = () => {
    const redirectPath = searchParams.get("redirect");
    const normalizedRedirectPath =
      redirectPath && redirectPath.startsWith("/") ? redirectPath : "/";

    const url = new URL("/api/v1/auth/login", webEnv.NEXT_PUBLIC_API_BASE_URL);
    url.searchParams.set("redirectPath", normalizedRedirectPath);
    url.searchParams.set("webOrigin", window.location.origin);
    window.location.assign(url.toString());
  };

  return (
    <main style={{ fontFamily: "system-ui", padding: "2rem" }}>
      <h1>Connect Spotify</h1>
      <p>Sign in with Spotify to access your SoundScope insights.</p>
      <button onClick={startSpotifyLogin} type="button">
        Continue with Spotify
      </button>
    </main>
  );
}
