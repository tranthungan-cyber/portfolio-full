import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function PortfolioPage() {
 const projects = [
    {
      title: "Báo cáo Phân tích doanh nghiệp",
      desc: "Tổng hợp 8 báo cáo phân tích tài chính, định giá và đánh giá triển vọng kinh doanh các doanh nghiệp niêm yết.",
      link: "/bao-cao-doanh-nghiep",
      isHighlight: true
    },
    {
      title: "Series Làm giàu kiểu Cụ Hồ",
      desc: "Landing Page tương tác phong cách Editorial Vintage phân tích tư tưởng lịch sử.",
      link: "/lam-giau-kieu-cu-ho",
      isHighlight: false
    },
    {
      title: "Xây dựng Dashboard phân tích hoạt động kinh doanh trên nền tảng Power BI",
      desc: "Phân tích hệ thống 8,000 giao dịch bằng Python & Power BI để tìm kiếm cơ hội tăng trưởng doanh nghiệp",
      link: "/sales-analytics",
      isHighlight: false
    }
  ];

  const experience = [
    {
      time: "09/2025 - 12/2025",
      company: "MD Media",
      role: "Cộng tác viên Content",
      bullets: [
        "Nghiên cứu chủ đề, tổng hợp thông tin từ nhiều nguồn để xây dựng nội dung bài viết.",
        "Nghiên cứu insight khách hàng và tối ưu nội dung.",
        "Rèn luyện tư duy phân tích hành vi người dùng và truyền đạt thông tin."
      ]
    },
    {
      time: "04/2025 - 06/2025",
      company: "Dai-ichi Life Việt Nam",
      role: "Nhân viên Telesale (part-time)",
      bullets: [
        "Tư vấn và thuyết phục khách hàng qua điện thoại về sản phẩm tài chính (bảo hiểm).",
        "Xử lý từ chối và duy trì tương tác với khách hàng tiềm năng.",
        "Phát triển kỹ năng giao tiếp, nắm bắt nhu cầu và tâm lý khách hàng.",
        "Làm việc theo chỉ tiêu (KPI), rèn luyện khả năng chịu áp lực và quản lý công việc"
      ]
    }
  ];

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Ambient Glow Background */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-violet/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[150px] mix-blend-screen animate-pulse-glow pointer-events-none -z-10" style={{ animationDelay: "1.5s" }}></div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tighter">Thu Ngan<span className="text-brand-violet">.</span></Link>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-white/70">
            <a href="#about" className="hover:text-white transition-colors">Giới thiệu</a>
            <a href="#experience" className="hover:text-white transition-colors">Kinh nghiệm</a>
            <a href="#projects" className="hover:text-white transition-colors">Dự án</a>
            <a href="#contact" className="hover:text-white transition-colors">Liên hệ</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20">
        
        {/* Hero Section */}
        <section id="home" className="min-h-[70vh] flex flex-col md:flex-row justify-center items-center gap-12 md:gap-20 animate-float">
          <div className="flex flex-col items-start max-w-2xl flex-1">
            <p className="text-brand-blue font-semibold tracking-widest uppercase text-sm mb-4">Xin chào, tôi là</p>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 text-white">
              Trần Thu Ngân
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-white/40 mb-8 leading-tight">
              Phân tích dữ liệu <br className="md:hidden" /> & Chính sách
            </h2>
            <p className="text-lg text-white/60 mb-12 leading-relaxed">
              Sinh viên năm 3 tại UEB, hiện đang thực tập tại SSI Mỹ Đình. Tôi mong muốn áp dụng kỹ năng phân tích để giải quyết các vấn đề kinh tế và thị trường.
            </p>
            <div className="flex gap-4">
              <a href="#projects" className="px-8 py-4 rounded-full bg-gradient-to-r from-brand-violet to-brand-blue text-white font-bold hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all">
                Xem dự án
              </a>
              <a href="#contact" className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/5 transition-colors">
                Liên hệ
              </a>
            </div>
          </div>
          
          <div className="flex-shrink-0 relative group mt-8 md:mt-0">
            {/* Glowing border effect */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-brand-violet to-brand-blue rounded-full blur-lg opacity-60 group-hover:opacity-100 transition duration-700"></div>
            {/* Image Container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-white/20 bg-white/5 shadow-2xl">
              <Image 
                src="/avtar.jpg" 
                alt="Trần Thu Ngân" 
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                priority
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 border-t border-white/10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-violet mb-8">Về tôi</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <p className="text-xl leading-relaxed text-white/80">
              Sinh viên năm 3 chuyên ngành Phân tích dữ liệu và Chính sách, định hướng phát triển trong lĩnh vực tài chính – chứng khoán. Tôi có nền tảng cơ bản về phân tích và xử lý số liệu, cùng với kỹ năng giao tiếp và tư duy học hỏi nhanh, sẵn sàng thích nghi và phát triển trong môi trường làm việc chuyên nghiệp.
            </p>
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-violet/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <p className="relative z-10 text-lg text-white/60">
                Tôi mong muốn được học hỏi và tích lũy kinh nghiệm thực tế tại vị trí Thực tập sinh. Luôn sẵn sàng cho các cơ hội hợp tác và phát triển mới.
              </p>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 border-t border-white/10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-violet mb-12">Kinh nghiệm làm việc</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experience.map((exp, idx) => (
              <div key={idx} className="p-8 rounded-3xl border border-white/10 bg-white/5 hover:border-brand-violet/50 transition-colors flex flex-col h-full relative group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-violet/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10 flex-grow">
                  <div className="text-brand-blue font-bold text-sm mb-2 tracking-wider">{exp.time}</div>
                  <h4 className="text-2xl font-bold text-white mb-1">{exp.company}</h4>
                  <div className="text-lg text-white/60 font-medium mb-6">{exp.role}</div>
                  <ul className="list-disc list-outside ml-4 space-y-2 text-white/70">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="leading-relaxed">{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 border-t border-white/10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-violet mb-12">Dự án tiêu biểu</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <Link 
                href={project.link} 
                key={idx}
                className={`group relative p-8 rounded-3xl border ${project.isHighlight ? 'border-brand-violet/50 bg-brand-violet/5' : 'border-white/10 bg-white/5'} hover:border-brand-blue/50 transition-colors overflow-hidden flex flex-col h-full`}
              >
                {project.isHighlight && (
                  <div className="absolute top-0 right-0 p-3">
                    <span className="px-3 py-1 rounded-full bg-brand-violet/20 text-brand-violet text-xs font-bold uppercase tracking-wider">Mới nhất</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <h4 className="text-2xl font-bold mb-4 group-hover:text-brand-blue transition-colors relative z-10">
                  {project.title}
                </h4>
                <p className="text-white/60 relative z-10 flex-grow">
                  {project.desc}
                </p>
                <div className="mt-8 flex items-center gap-2 text-sm font-bold text-white/40 group-hover:text-white transition-colors relative z-10">
                  <span>Khám phá</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 border-t border-white/10 text-center flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-violet to-brand-blue blur-xl opacity-50 absolute"></div>
          <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">Hãy kết nối!</h2>
          <p className="text-xl text-white/60 max-w-xl mb-12 relative z-10">
            Tôi luôn mở lòng với các cơ hội hợp tác hoặc đơn giản là trò chuyện về dữ liệu, chứng khoán và công nghệ.
          </p>
          <a href="mailto:tranthunganvts@gmail.com" className="px-10 py-5 rounded-full bg-white text-black font-black text-lg hover:scale-105 transition-transform relative z-10">
            tranthunganvts@gmail.com
          </a>
          <div className="mt-12 flex gap-8 text-white/40 relative z-10">
            <span>SĐT: 0866.095.984</span>
            <span>Nam Từ Liêm, Hà Nội</span>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 text-center text-sm text-white/30">
        &copy; 2026 Trần Thu Ngân. Chúc bạn một ngày tốt lành!
      </footer>
    </div>
  );
}
