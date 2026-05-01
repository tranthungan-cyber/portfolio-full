import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-transparent text-foreground py-12 px-4 border-t-[3px] border-brand-brown">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="font-serif text-2xl font-bold uppercase tracking-wider text-brand-red">Làm Giàu Kiểu Cụ Hồ</h4>
          <p className="font-sans text-sm font-medium italic text-foreground/70 mt-2">
            Lưu trữ & Phân tích — Xuất bản 2026
          </p>
        </div>
        
        <div className="flex gap-8 font-sans text-xs font-bold tracking-widest uppercase">
          <a href="#intro" className="relative group overflow-hidden">
            <span className="block border-b border-brand-brown/30 pb-1 group-hover:border-brand-red group-hover:text-brand-red transition-colors">
              Tổng quan
            </span>
          </a>
          <a href="#episodes" className="relative group overflow-hidden">
            <span className="block border-b border-brand-brown/30 pb-1 group-hover:border-brand-red group-hover:text-brand-red transition-colors">
              Bài học
            </span>
          </a>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-8 pt-4 border-t border-brand-brown/20 text-center font-sans text-xs text-foreground/50">
        &copy; {new Date().getFullYear()} Bản quyền thuộc về tác giả.
      </div>
    </footer>
  );
}
