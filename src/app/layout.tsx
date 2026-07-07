import type { Metadata } from "next";
import "@fontsource/league-spartan/400.css";
import "@fontsource/league-spartan/500.css";
import "@fontsource/league-spartan/600.css";
import "@fontsource/league-spartan/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Starting SEO as your Home | Course Details",
  description:
    "Advanced storytelling techniques for writers: personas, characters and plots.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
