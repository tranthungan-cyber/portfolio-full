"use client";

import React, { useState } from "react";
import Link from "next/link";

interface CompanyReport {
  ticker: string;
  name: string;
  sector: string;
  overview: string;
  points: string[];
  pdfLink?: string;
}

const enterpriseReports: CompanyReport[] = [
  {
    ticker: "FTS",
    name: "CTCP Chứng khoán FPT",
    sector: "Dịch vụ Tài chính & Chứng khoán",
    overview: "Hưởng lợi trực tiếp từ thanh khoản thị trường phục hồi, chi phí vốn tối ưu và danh mục đầu tư tài chính hiệu quả.",
    points: [
      "Thị phần môi giới duy trì ổn định trong nhóm công ty chứng khoán hàng đầu",
      "Dư nợ cho vay ký quỹ (margin) tăng trưởng lành mạnh, quản trị rủi ro tốt",
      "Hệ thống công nghệ giao dịch tự phát triển giúp tiết giảm tối đa chi phí vận hành"
    ],
    pdfLink: "#"
  },
  {
    ticker: "POW",
    name: "Tổng Công ty Điện lực Dầu khí Việt Nam",
    sector: "Năng lượng & Điện lực",
    overview: "Tập đoàn phát điện lớn thứ 2 cả nước, động lực tăng trưởng trung - dài hạn gắn liền với cụm dự án điện khí Nhơn Trạch 3 & 4.",
    points: [
      "Sản lượng điện huy động từ các nhà máy điện khí và thủy điện cải thiện",
      "Dự án LNG Nhơn Trạch 3 & 4 là hạt nhân nâng công suất nguồn điện trong chu kỳ mới",
      "Dòng tiền kinh doanh dồi dào, đảm bảo năng lực thanh toán nghĩa vụ nợ"
    ],
    pdfLink: "#"
  },
  {
    ticker: "IMP",
    name: "CTCP Dược phẩm IMEXPHARM",
    sector: "Dược phẩm & Y tế",
    overview: "Doanh nghiệp dược dẫn đầu về số lượng dây chuyền đạt chuẩn EU-GMP, hưởng lợi lớn từ kênh đấu thầu thuốc bệnh viện (kênh ETC).",
    points: [
      "Lợi thế vượt trội ở nhóm thuốc generic chất lượng cao đấu thầu Nhóm 1 và Nhóm 2",
      "Nhà máy IMP4 vận hành hiệu quả giúp tối ưu hóa công suất và biên lợi nhuận",
      "Hưởng lợi từ định hướng nội địa hóa nguồn cung dược phẩm đạt chuẩn quốc tế"
    ],
    pdfLink: "#"
  },
  {
    ticker: "OPC",
    name: "CTCP Dược phẩm OPC",
    sector: "Dược phẩm & Đông dược",
    overview: "Vị thế hàng đầu trong ngành dược phẩm cổ truyền (đông dược), mạng lưới phân phối rộng khắp qua kênh OTC.",
    points: [
      "Thương hiệu lâu năm với các dòng sản phẩm chủ lực chiếm thị phần cao",
      "Tự chủ vùng trồng dược liệu sạch, kiểm soát chi phí nguyên liệu đầu vào",
      "Chính sách tài chính an toàn, đòn bẩy tài chính thấp và cổ tức tiền mặt đều đặn"
    ],
    pdfLink: "#"
  },
  {
    ticker: "PME",
    name: "CTCP Pymepharco",
    sector: "Dược phẩm & Y tế",
    overview: "Năng lực sản xuất thuốc kháng sinh và thuốc tim mạch hàng đầu với hậu thuẫn công nghệ từ tập đoàn Stada (Đức).",
    points: [
      "Sở hữu nhiều dây chuyền EU-GMP hiện đại, mở rộng xuất khẩu sang thị trường khó tính",
      "Danh mục sản phẩm tập trung vào nhóm điều trị chuyên sâu có biên lợi nhuận cao",
      "Tận dụng chuỗi cung ứng toàn cầu của cổ đông chiến lược Stada"
    ],
    pdfLink: "#"
  },
  {
    ticker: "DMC",
    name: "CTCP Xuất nhập khẩu Y tế DOMESCO",
    sector: "Dược phẩm & Vật tư y tế",
    overview: "Doanh nghiệp dược uy tín với sự đồng hành của tập đoàn dinh dưỡng và dược phẩm toàn cầu Abbott.",
    points: [
      "Thế mạnh đa dạng hóa nhóm sản phẩm từ kháng sinh, tim mạch đến thực phẩm bảo vệ sức khỏe",
      "Cải tiến quy trình kiểm định chất lượng theo tiêu chuẩn của tập đoàn mẹ Abbott",
      "Cơ cấu tài chính vững chắc, không chịu áp lực chi phí lãi vay lớn"
    ],
    pdfLink: "#"
  },
  {
    ticker: "RAL",
    name: "CTCP Bóng đèn Phích nước Rạng Đông",
    sector: "Thiết bị điện & Chiếu sáng",
    overview: "Chuyển dịch thành công sang mô hình doanh nghiệp công nghệ cao, cung cấp giải pháp chiếu sáng thông minh Smart Lighting và nông nghiệp chính xác.",
    points: [
      "Tỷ trọng doanh thu các sản phẩm công nghệ số và giải pháp IoT tăng trưởng nhanh",
      "Tự động hóa dây chuyền sản xuất giúp nâng cao năng suất và biên lợi nhuận gộp",
      "Tốc độ tăng trưởng doanh thu và lợi nhuận duy trì ổn định qua nhiều năm"
    ],
    pdfLink: "#"
  },
  {
    ticker: "STK",
    name: "CTCP Sợi Thế Kỷ",
    sector: "Dệt may & Sản xuất sợi",
    overview: "Đón đầu xu hướng tiêu dùng xanh toàn cầu nhờ dòng sản phẩm sợi tái chế (Recycle Yarn) phục vụ các thương hiệu thời trang quốc tế lớn.",
    points: [
      "Biên lợi nhuận gộp của sợi tái chế vượt trội so với sợi nguyên sinh truyền thống",
      "Dự án Nhà máy sợi Unitex mở rộng công suất, đón đầu chu kỳ phục hồi ngành may mặc",
      "Hưởng lợi từ các cam kết phát triển bền vững và tiêu chuẩn ESG của các đối tác toàn cầu"
    ],
    pdfLink: "#"
  }
];

export default function EnterpriseReportsPage() {
  const [activeReport, setActiveReport] = useState<CompanyReport | null>(null);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-12 md:px-16 max-w-6xl mx-auto">
      {/* Nút quay lại trang chủ */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white mb-8 transition-colors"
      >
        <span>←</span> Quay lại trang chủ
      </Link>

      {/* Header */}
      <div className="mb-10">
        <span className="text-xs uppercase tracking-widest text-[#8b5cf6] font-bold">Thực tập & Nghiên cứu</span>
        <h1 className="text-3xl md:text-4xl font-black mt-2 mb-3">Báo Cáo Phân Tích Doanh Nghiệp</h1>
        <p className="text-white/60 max-w-2xl text-sm md:text-base">
          Tổng hợp 8 báo cáo phân tích tình hình kinh doanh, mô hình hoạt động và năng lực tài chính của các doanh nghiệp niêm yết.
        </p>
      </div>

      {/* Danh sách 8 Card doanh nghiệp */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {enterpriseReports.map((report) => (
          <div
            key={report.ticker}
            onClick={() => setActiveReport(report)}
            className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#8b5cf6] hover:bg-white/[0.05] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-black text-[#8b5cf6] tracking-wide group-hover:text-white transition-colors">
                  {report.ticker}
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-white/70">
                  {report.sector}
                </span>
              </div>
              <h2 className="text-base font-bold text-white/90 mb-3">{report.name}</h2>
              <p className="text-xs md:text-sm text-white/60 line-clamp-2 leading-relaxed">
                {report.overview}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/5 text-xs text-white/40 group-hover:text-white">
              <span>Xem phân tích chi tiết</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        ))}
      </div>

      {/* Cửa sổ Popup xem chi tiết nội dung khi bấm vào từng card */}
      {activeReport && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121216] border border-white/20 rounded-3xl max-w-2xl w-full p-6 md:p-8 max-h-[85vh] overflow-y-auto relative">
            <button
              onClick={() => setActiveReport(null)}
              className="absolute top-6 right-6 text-white/40 hover:text-white text-xl"
            >
              ✕
            </button>

            <span className="text-3xl font-black text-[#8b5cf6]">{activeReport.ticker}</span>
            <h3 className="text-xl font-bold mt-1 text-white">{activeReport.name}</h3>
            <p className="text-xs text-white/40 mt-1 mb-6">Lĩnh vực: {activeReport.sector}</p>

            <div className="space-y-6">
              <div>
                <h4 className="text-xs uppercase tracking-wider text-white/50 font-bold mb-2">Tổng quan & Luận điểm chính</h4>
                <p className="text-sm leading-relaxed text-white/80 bg-white/[0.02] p-4 rounded-xl border border-white/5">
                  {activeReport.overview}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-wider text-white/50 font-bold mb-2">Điểm nhấn phân tích</h4>
                <ul className="space-y-2">
                  {activeReport.points.map((pt, i) => (
                    <li key={i} className="text-sm text-white/70 flex items-start gap-2">
                      <span className="text-[#8b5cf6] mt-0.5">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeReport.pdfLink && activeReport.pdfLink !== "#" && (
                <div className="pt-4 border-t border-white/10">
                  <a
                    href={activeReport.pdfLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-white/90 transition-colors"
                  >
                    Xem toàn văn tài liệu PDF ↗
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}