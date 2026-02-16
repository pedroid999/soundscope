import type { Metadata } from "next";
import "./globals.css";
import "@/lib/startup";

export const metadata: Metadata = {
  title: "SoundScope",
  description: "Secure Spotify integration foundations"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
