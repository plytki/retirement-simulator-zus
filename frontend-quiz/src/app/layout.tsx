import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { Providers } from "@/components/providers"; // Import the new client component

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

// This is now a valid Server Component that can export metadata
export const metadata: Metadata = {
  title: "Twoja Podróż do Lepszej Emerytury | Symulator Emerytalny",
  description: "Sprawdź przyszłość swoich finansów w 3 minuty. Odkryj, jakiej emerytury możesz się spodziewać i co zrobić, by była wyższa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}