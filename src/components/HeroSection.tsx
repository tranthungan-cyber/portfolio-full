import React from "react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center pt-20 pb-10 px-4 md:px-8">
      {/* Decorative top border for newspaper feel */}
      <div className="absolute top-0 left-0 w-full border-t-[6px] border-b-2 border-brand-brown py-1 flex justify-between items-center px-4 md:px-8">
        <span className="font-sans text-xs font-bold tracking-widest uppercase">Số Đặc Biệt</span>
        <span className="font-sans text-xs font-bold tracking-widest uppercase">Xuất bản năm 2026</span>
        <span className="font-sans text-xs font-bold tracking-widest uppercase hidden sm:block">Chuyên đề Lịch sử & Kinh tế</span>
      </div>

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center mt-8 relative">
        
        {/* Back Button */}
        <a href="/" className="absolute -top-12 left-0 inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-widest text-brand-red hover:text-foreground transition-colors group z-20">
          <span className="transform group-hover:-translate-x-1 transition-transform">←</span> Quay lại Portfolio
        </a>

        {/* Left: Portrait Placeholder */}
        <div className="relative w-full aspect-[3/4] md:aspect-[4/5] bg-[#dcd3bc] border border-brand-brown/30 p-4 shadow-sm flex items-center justify-center overflow-hidden animate-reveal-up group" style={{ animationDelay: "0.1s" }}>
          {/* Inner border to simulate old photo frame */}
          <div className="absolute inset-2 border-2 border-brand-brown/20 pointer-events-none z-10"></div>
          
          {/* Image */}
          <div className="absolute inset-0 w-full h-full sepia-[.6] grayscale-[0.3] contrast-125 mix-blend-multiply group-hover:sepia-0 group-hover:grayscale-0 transition-all duration-1000">
            <Image 
              src="/BÁC HỒ.jpg" 
              alt="Bác Hồ" 
              fill
              className="object-cover object-top"
              priority
            />
          </div>
          
          {/* Subtle vignette/gradient overlay to simulate old photo edges */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-brown/30 via-transparent to-brand-brown/30 pointer-events-none mix-blend-multiply z-10"></div>
        </div>

        {/* Right: Content */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left gap-6 animate-reveal-up" style={{ animationDelay: "0.3s" }}>
          <div className="flex flex-col gap-2 w-full">
            <h2 className="font-sans text-sm uppercase tracking-[0.2em] text-brand-brown border-b border-brand-brown/30 pb-2 inline-block">
              Tư tưởng & Chiến lược
            </h2>
            
            <h1 className="font-serif text-6xl sm:text-7xl lg:text-[6rem] leading-[1.1] tracking-normal font-black text-brand-red uppercase mt-4 mb-2 drop-shadow-sm">
              Làm giàu<br/>Kiểu Cụ Hồ
            </h1>
          </div>
          
          <p className="font-serif text-xl md:text-2xl font-medium text-foreground/90 max-w-lg mt-4 leading-relaxed">
            Danh mục bài học phát triển bản thân và tư duy chiến lược lấy cảm hứng từ lịch sử.
          </p>
          
          <div className="mt-8 border-t border-b border-brand-brown/20 py-6 w-full flex flex-col sm:flex-row gap-6 items-center justify-between">
            <p className="font-sans text-sm italic text-foreground/70 flex-1">
              &quot;Không có gì quý hơn độc lập tự do.&quot;
            </p>
            <a href="#episodes" className="inline-flex items-center justify-center px-8 py-3 bg-transparent text-brand-red font-bold uppercase tracking-wider text-sm border-2 border-brand-red hover:bg-brand-red hover:text-vintage-paper transition-colors">
              Đọc tiếp
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
