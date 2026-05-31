import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AetherFrame AI Studio",
  description:
    "Premium AI creative studio for video generation, avatars, voice, translation, scripts, canvas workflows, and cloud rendering.",
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
