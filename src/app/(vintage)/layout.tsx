import type { Metadata } from "next";
import { Lora, Playfair_Display } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "vietnamese"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Làm Giàu Kiểu Cụ Hồ | Portfolio",
  description: "Tư duy, bản lĩnh và chiến lược phát triển bản thân dựa trên tư tưởng Hồ Chí Minh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${lora.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground overflow-x-hidden selection:bg-brand-red selection:text-background relative">
        <svg width="0" height="0" className="hidden absolute">
          <filter id="torn-edge" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <div className="fixed inset-0 z-50 bg-clean-noise"></div>
        <div className="relative z-10 w-full flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
