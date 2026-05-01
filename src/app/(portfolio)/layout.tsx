import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  title: "Thu Ngan | Portfolio",
  description: "Phân tích dữ liệu & Chính sách",
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className={`${inter.className} bg-black text-white antialiased selection:bg-violet-600 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
