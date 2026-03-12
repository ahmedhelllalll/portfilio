import type { Metadata } from "next";
import { Outfit, Cairo } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "Helal | Your voyage, reimagined.",
  description: "Luxury AI-driven hybrid-electric catamaran yacht.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${cairo.variable} antialiased flex flex-col min-h-screen font-sans bg-black text-white selection:bg-[#00E5FF]/30`}
      >
        {children}
      </body>
    </html>
  );
}
