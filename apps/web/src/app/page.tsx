import { webEnv } from "@/lib/startup";

export default function HomePage() {
  return (
    <main style={{ fontFamily: "system-ui", padding: "2rem" }}>
      <h1>SoundScope Authenticated Entry</h1>
      <p>Spotify session is active for this browser session.</p>
      <p>API base URL: {webEnv.NEXT_PUBLIC_API_BASE_URL}</p>
    </main>
  );
}
