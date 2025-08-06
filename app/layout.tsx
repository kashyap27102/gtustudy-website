import type { Metadata } from "next";
import { Inter, Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { Footer, Header } from "@/components";
import { GraduationCap } from "lucide-react";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Modern Next.js App",
  description: "A modern Next.js application with Tailwind v4 theming",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} ${jetbrainsMono.variable} antialiased font-inter bg-background text-foreground`}
      >
        <ThemeProvider defaultTheme="light" storageKey="app-theme">
          <Header
            title="GTU Study"
            icon={<GraduationCap className="h-4 w-4 text-primary-foreground" />}
          />
          {children}
          <Footer copyright="© 2025 GTU Study Hub. Empowering GTU students to achieve academic excellence." />
        </ThemeProvider>
      </body>
    </html>
  );
}
