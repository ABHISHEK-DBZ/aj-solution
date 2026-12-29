import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "ABHISHEK JHA — AI Builder & Systems Engineer",
  description: "Editorial portfolio of Abhishek Jha. AI Systems, VLSI, and Product Engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${jetbrainsMono.variable} h-full antialiased bg-[#0B0B0B]`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0B0B] text-[#F2F0EA] font-sans selection:bg-[#C8FF3D] selection:text-[#0B0B0B] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
