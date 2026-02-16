import { Suspense } from "react";

import { LoginPageClient } from "./page-client";

function LoginFallback() {
  return (
    <main style={{ fontFamily: "system-ui", padding: "2rem" }}>
      <h1>Connect Spotify</h1>
      <p>Preparing login...</p>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginPageClient />
    </Suspense>
  );
}
