import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "BuildCraft Construction | Building Excellence",
  description:
    "BuildCraft Construction - Premium construction services for residential, commercial, and industrial projects.",
  icons: {
    icon: "/favicon.ico.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-[#0B0F17] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}

