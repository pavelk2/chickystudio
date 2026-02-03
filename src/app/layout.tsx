import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChickyTutor - Create Voice AI Tutors in 60 Seconds",
  description: "Create a Voice AI tutor with any personality. Teach languages, skills, or ideas through real conversation. Build once, teach millions.",
  keywords: ["AI tutor", "voice AI", "language learning", "education", "conversational AI"],
  openGraph: {
    title: "ChickyTutor - Voice AI Tutors",
    description: "Create a Voice AI tutor in 60 seconds. Give it a personality, a curriculum, and a voice.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
