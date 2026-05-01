import React from "react";
import Link from "next/link";

export default function SalesAnalyticsPage() {
  return (
    <div className="relative w-full min-h-screen bg-black text-white overflow-hidden">
      {/* Ambient Glow Background */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-violet/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[150px] mix-blend-screen animate-pulse-glow pointer-events-none -z-10" style={{ animationDelay: "1.5s" }}></div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tighter">Thu Ngan<span className="text-brand-violet">.</span></Link>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-white/70">
            <Link href="/#projects" className="hover:text-white transition-colors">← Quay lại Dự án</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        
        {/* Hero Banner */}
        <div className="mb-20 text-center animate-float">
          <div className="inline-block px-4 py-2 rounded-full bg-brand-violet/10 border border-brand-violet/30 text-brand-violet text-sm font-bold uppercase tracking-widest mb-6">
            Data Analysis Project
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/60">
            Xây dựng Dashboard
          </h1>
          <p className="text-2xl md:text-3xl font-medium text-white/50 mb-8">
            Phân tích hoạt động kinh doanh trên nền tảng Power BI
          </p>
        </div>

        {/* Story Section: Challenge & Process */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <section className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-violet/50 transition-colors">
            <h2 className="text-3xl font-bold mb-6 text-brand-violet">Thách thức</h2>
            <p className="text-white/70 leading-relaxed text-lg">
              Hệ thống kinh doanh có quy mô lớn với hơn <strong className="text-white">8,000 giao dịch</strong> trong giai đoạn 2019 - 2022. Việc phân tích lượng dữ liệu khổng lồ này đòi hỏi quá trình làm sạch và tổ chức dữ liệu kỹ lưỡng để có thể nhận diện các <strong className="text-brand-blue">"điểm mù"</strong> trong quản lý doanh thu và lợi nhuận.
            </p>
          </section>

          <section className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-blue/50 transition-colors">
            <h2 className="text-3xl font-bold mb-6 text-brand-blue">Quy trình Kỹ thuật</h2>
            <ul className="space-y-4 text-white/70 text-lg">
              <li className="flex items-start gap-3">
                <span className="text-brand-blue font-bold">1.</span>
                <span>Sử dụng <strong>Python (Pandas)</strong> trên Google Colab để Data Cleaning, xử lý Outliers và chuẩn hóa dữ liệu.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-blue font-bold">2.</span>
                <span>Tích hợp và xây dựng mô hình dữ liệu trên <strong>Power BI</strong>.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-blue font-bold">3.</span>
                <span>Thiết kế Dashboard tương tác đa chiều giúp ban lãnh đạo ra quyết định nhanh chóng.</span>
              </li>
            </ul>
          </section>
        </div>

        {/* Dashboard Mockup - Oversized Numbers */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold mb-10 text-center text-white/90">Insight Đắt Giá</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-brand-violet/20 to-transparent border border-brand-violet/30 text-center">
              <div className="text-sm uppercase tracking-wider text-white/50 mb-2">Total Revenue</div>
              <div className="text-4xl font-black text-white">69B</div>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-brand-blue/20 to-transparent border border-brand-blue/30 text-center">
              <div className="text-sm uppercase tracking-wider text-white/50 mb-2">Total Profit</div>
              <div className="text-4xl font-black text-white">19.7B</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
              <div className="text-sm uppercase tracking-wider text-white/50 mb-2">Profit Margin</div>
              <div className="text-4xl font-black text-brand-violet">28.4%</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
              <div className="text-sm uppercase tracking-wider text-white/50 mb-2">Laptop Share</div>
              <div className="text-4xl font-black text-brand-blue">45.9%</div>
            </div>
          </div>

          {/* Charts Mockup */}
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
            <h3 className="text-xl font-bold mb-8 text-white/80">Top 5 Products by Revenue</h3>
            <div className="space-y-6">
              {[
                { name: "Asus Rog Strix", value: 5.9, width: "100%", color: "bg-brand-violet" },
                { name: "Acer Nitro 5", value: 4.4, width: "75%", color: "bg-white/40" },
                { name: "Macbook Air M2", value: 4.3, width: "73%", color: "bg-white/30" },
                { name: "Macbook Pro", value: 4.1, width: "70%", color: "bg-white/20" },
                { name: "Lenovo Legion 5", value: 3.3, width: "56%", color: "bg-white/10" },
              ].map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="flex justify-between text-sm mb-2 font-medium">
                    <span className="text-white/80">{item.name}</span>
                    <span className="text-white/60">{item.value}B</span>
                  </div>
                  <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${item.color} transition-all duration-1000 ease-out`}
                      style={{ width: item.width }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section className="mb-24 p-10 rounded-3xl bg-gradient-to-br from-brand-violet/10 via-brand-blue/5 to-transparent border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-violet/20 rounded-full blur-[80px] -z-10"></div>
          <h2 className="text-3xl font-bold mb-6 text-white">Giải pháp Chiến lược</h2>
          <p className="text-xl leading-relaxed text-white/80 mb-8">
            Dựa trên kết quả phân tích, dữ liệu chỉ ra rằng doanh thu tập trung cao độ vào nhóm sản phẩm "ngôi sao". Đề xuất chiến lược sắp tới:
          </p>
          <div className="p-6 bg-black/40 rounded-2xl border-l-4 border-brand-violet">
            <p className="text-lg text-white/90">
              "Tập trung tối đa nguồn lực tiếp thị và tối ưu hóa chuỗi cung ứng cho <strong className="text-brand-violet font-black text-xl">Asus Rog Strix</strong> (Doanh thu dẫn đầu đạt 5.9 Tỷ VNĐ) để gia tăng Profit Margin. Đồng thời rà soát lại chính sách giá đối với nhóm sản phẩm dưới 2 tỷ để tránh đọng vốn."
            </p>
          </div>
        </section>

        {/* Call to action */}
        <div className="text-center flex justify-center">
          <a 
            href="/BaoCaoCuoiKy.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-white text-black font-black text-lg hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            View Full Report (PDF)
          </a>
        </div>

      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 text-center text-sm text-white/30">
        &copy; 2026 Trần Thu Ngân. Chúc bạn một ngày tốt lành!
      </footer>
    </div>
  );
}
