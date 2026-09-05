"use client";

import React, { useState } from "react";
import Link from "next/link";

interface CompanyReport {
  id: string;
  name: string; // Tên hiển thị trên card
  date: string;
  // Nội dung chi tiết từng mục của báo cáo
  executiveSummary: string; // Tóm tắt ngắn gọn
  businessModel: string;    // Mô hình kinh doanh & Vị thế
  financialAnalysis: string[]; // Điểm nhấn tài chính
  valuationOutlook: string; // Định giá & Triển vọng
}

const enterpriseReports: CompanyReport[] = [
  {
    id: "FTS",
    name: "FTS - CTCP Chứng khoán FPT",
    date: "03/2026",
    executiveSummary: "Điền tóm tắt nội dung báo cáo phân tích FTS của bạn vào đây...",
    businessModel: "Phân tích mô hình hoạt động, thị phần môi giới công nghệ của FTS...",
    financialAnalysis: [
      "Dư nợ cho vay ký quỹ (margin) tăng trưởng...",
      "Tỷ lệ an toàn tài chính và hiệu quả sử dụng vốn...",
      "Doanh thu từ hoạt động tự doanh và môi giới..."
    ],
    valuationOutlook: "Dự phóng kết quả kinh doanh và khuyến nghị đầu tư..."
  },
  {
    id: "POW",
    name: "POW - Tổng Công ty Điện lực Dầu khí Việt Nam",
    date: "03/2026",
    executiveSummary: "Điền tóm tắt nội dung báo cáo phân tích POW của bạn vào đây...",
    businessModel: "Tổng quan các nhà máy điện khí, than và tiến độ cụm Nhơn Trạch 3 & 4...",
    financialAnalysis: [
      "Sản lượng huy động điện thực tế so với kế hoạch EVN...",
      "Cơ cấu chi phí nguyên liệu khí và than...",
      "Dòng tiền thuần từ hoạt động kinh doanh..."
    ],
    valuationOutlook: "Định giá theo phương pháp chiết khấu dòng tiền (DCF)..."
  },
  {
    id: "IMP",
    name: "IMP - CTCP Dược phẩm IMEXPHARM",
    date: "04/2026",
    executiveSummary: "Điền tóm tắt nội dung báo cáo phân tích IMP của bạn vào đây...",
    businessModel: "Lợi thế cạnh tranh các cụm nhà máy đạt chuẩn EU-GMP và kênh ETC...",
    financialAnalysis: [
      "Tăng trưởng doanh thu kênh bệnh viện và kênh nhà thuốc...",
      "Biên lợi nhuận gộp từ các dòng thuốc kháng sinh chất lượng cao...",
      "Vòng quay hàng tồn kho và khả năng thanh toán..."
    ],
    valuationOutlook: "Định giá P/E so sánh ngành dược phẩm..."
  },
  {
    id: "OPC",
    name: "OPC - CTCP Dược phẩm OPC",
    date: "04/2026",
    executiveSummary: "Điền tóm tắt nội dung báo cáo phân tích OPC của bạn vào đây...",
    businessModel: "Mạng lưới phân phối OTC đông dược và vùng nguyên liệu...",
    financialAnalysis: [
      "Hiệu quả hoạt động và dòng tiền tự do dồi dào...",
      "Chính sách duy trì cổ tức tiền mặt đều đặn...",
      "Biên lợi nhuận ròng ổn định qua các chu kỳ..."
    ],
    valuationOutlook: "Triển vọng tăng trưởng từ thị trường thực phẩm bảo vệ sức khỏe..."
  },
  {
    id: "PME",
    name: "PME - CTCP Pymepharco",
    date: "05/2026",
    executiveSummary: "Điền tóm tắt nội dung báo cáo phân tích PME của bạn vào đây...",
    businessModel: "Mối quan hệ chiến lược với tập đoàn Stada và năng lực xuất khẩu...",
    financialAnalysis: [
      "Công suất vận hành các dây chuyền viên nén vô trùng...",
      "Chi phí nghiên cứu phát triển và chuyển giao công nghệ...",
      "Cơ cấu vốn và hệ số đòn bẩy..."
    ],
    valuationOutlook: "Tiềm năng thâm nhập các thị trường tiêu chuẩn cao..."
  },
  {
    id: "DMC",
    name: "DMC - CTCP Xuất nhập khẩu Y tế DOMESCO",
    date: "05/2026",
    executiveSummary: "Điền tóm tắt nội dung báo cáo phân tích DMC của bạn vào đây...",
    businessModel: "Danh mục sản phẩm đa dạng và sự hỗ trợ kỹ thuật từ Abbott...",
    financialAnalysis: [
      "Doanh thu phân khúc thuốc kê đơn và vật tư y tế...",
      "Biên lãi gộp và quản lý chi phí bán hàng...",
      "Cấu trúc tài chính lành mạnh, ít rủi ro nợ vay..."
    ],
    valuationOutlook: "Dự phóng biên lợi nhuận giai đoạn tiếp theo..."
  },
  {
    id: "RAL",
    name: "RAL - CTCP Bóng đèn Phích nước Rạng Đông",
    date: "05/2026",
    executiveSummary: "Điền tóm tắt nội dung báo cáo phân tích RAL của bạn vào đây...",
    businessModel: "Chuyển đổi số mô hình sản xuất và giải pháp chiếu sáng IoT...",
    financialAnalysis: [
      "Tốc độ tăng trưởng doanh thu từ hệ sinh thái Smart Home...",
      "Khoản phải thu khách hàng và chu chuyển dòng tiền...",
      "Hiệu quả sử dụng tài sản (ROA, ROE)..."
    ],
    valuationOutlook: "Kỳ vọng phát triển thị trường chiếu sáng công nghiệp và nông nghiệp..."
  },
  {
    id: "STK",
    name: "STK - CTCP Sợi Thế Kỷ",
    date: "06/2026",
    executiveSummary: "Điền tóm tắt nội dung báo cáo phân tích STK của bạn vào đây...",
    businessModel: "Dây chuyền sợi tái chế và tiến độ nhà máy mới Unitex...",
    financialAnalysis: [
      "Chênh lệch giá bán (crack spread) giữa sợi tái chế và sợi thường...",
      "Chi phí đầu tư tài sản cố định và chi phí lãi vay...",
      "Đơn hàng xuất khẩu sang các thị trường dệt may lớn..."
    ],
    valuationOutlook: "Điểm rơi lợi nhuận khi công suất mở rộng đạt mức tối ưu..."
  }
];

export default function EnterpriseReportsPage() {
  // Quản lý xem đang ở danh sách 8 card hay đang xem nội dung cụ thể
  const [selectedCompany, setSelectedCompany] = useState<CompanyReport | null>(null);

  // GIAO DIỆN 1: KHI BẤM VÀO 1 CARD -> HIỆN NỘI DUNG CHI TIẾT BÁO CÁO
  if (selectedCompany) {
    return (
      <div
        style={{
          backgroundColor: "#000000",
          color: "#ffffff",
          minHeight: "100vh",
          padding: "48px 24px 80px 24px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        }}
      >
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          {/* Nút quay lại danh sách 8 doanh nghiệp */}
          <button
            onClick={() => setSelectedCompany(null)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "transparent",
              border: "none",
              color: "rgba(255, 255, 255, 0.6)",
              fontSize: "14px",
              cursor: "pointer",
              padding: 0,
              marginBottom: "36px"
            }}
          >
            ← Quay lại danh sách 8 doanh nghiệp
          </button>

          {/* Tiêu đề báo cáo cụ thể */}
          <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.1)", paddingBottom: "24px", marginBottom: "36px" }}>
            <span
              style={{
                fontSize: "12px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#a855f7",
                fontWeight: "700"
              }}
            >
              Báo cáo thực tập phân tích doanh nghiệp • {selectedCompany.date}
            </span>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "900",
                letterSpacing: "-0.02em",
                margin: "12px 0 0 0",
                color: "#ffffff"
              }}
            >
              {selectedCompany.name}
            </h1>
          </div>

          {/* Các mục nội dung chi tiết */}
          <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
            {/* Mục 1: Tóm tắt */}
            <section>
              <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#c084fc", marginBottom: "12px" }}>
                1. Tóm tắt luận điểm chính
              </h2>
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "16px",
                  padding: "20px 24px",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  color: "rgba(255, 255, 255, 0.85)"
                }}
              >
                {selectedCompany.executiveSummary}
              </div>
            </section>

            {/* Mục 2: Mô hình hoạt động */}
            <section>
              <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#c084fc", marginBottom: "12px" }}>
                2. Mô hình kinh doanh & Vị thế ngành
              </h2>
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "16px",
                  padding: "20px 24px",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  color: "rgba(255, 255, 255, 0.85)"
                }}
              >
                {selectedCompany.businessModel}
              </div>
            </section>

            {/* Mục 3: Phân tích tài chính */}
            <section>
              <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#c084fc", marginBottom: "12px" }}>
                3. Điểm nhấn tình hình tài chính
              </h2>
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "16px",
                  padding: "20px 24px"
                }}
              >
                <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {selectedCompany.financialAnalysis.map((item, idx) => (
                    <li key={idx} style={{ fontSize: "15px", lineHeight: "1.6", color: "rgba(255, 255, 255, 0.85)" }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Mục 4: Định giá & Triển vọng */}
            <section>
              <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#c084fc", marginBottom: "12px" }}>
                4. Đánh giá triển vọng & Kết luận
              </h2>
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "16px",
                  padding: "20px 24px",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  color: "rgba(255, 255, 255, 0.85)"
                }}
              >
                {selectedCompany.valuationOutlook}
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  // GIAO DIỆN 2: DANH SÁCH 8 CARD CHỈ CÓ TÊN DOANH NGHIỆP
  return (
    <div
      style={{
        backgroundColor: "#000000",
        color: "#ffffff",
        minHeight: "100vh",
        padding: "48px 24px 80px 24px",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Nút quay lại trang chủ Portfolio */}
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            color: "rgba(255, 255, 255, 0.6)",
            textDecoration: "none",
            marginBottom: "36px"
          }}
        >
          <span>←</span> Quay lại Portfolio
        </Link>

        {/* Tiêu đề trang */}
        <div style={{ marginBottom: "36px" }}>
          <h1
            style={{
              fontSize: "36px",
              fontWeight: "900",
              letterSpacing: "-0.02em",
              margin: 0,
              color: "#ffffff"
            }}
          >
            Báo Cáo Phân Tích Doanh Nghiệp
          </h1>
        </div>

        {/* 8 Card chỉ có tên doanh nghiệp, style viền tím như card trang chủ */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "20px"
          }}
        >
          {enterpriseReports.map((company) => (
            <div
              key={company.id}
              onClick={() => setSelectedCompany(company)}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(168, 85, 247, 0.35)",
                borderRadius: "24px",
                padding: "36px 30px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "150px",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#a855f7";
                e.currentTarget.style.backgroundColor = "rgba(168, 85, 247, 0.05)";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.35)";
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.02)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <h2
                style={{
                  fontSize: "22px",
                  fontWeight: "800",
                  color: "#ffffff",
                  margin: 0,
                  lineHeight: "1.4"
                }}
              >
                {company.name}
              </h2>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  marginTop: "24px",
                  fontSize: "14px",
                  color: "rgba(255, 255, 255, 0.5)",
                  fontWeight: "600"
                }}
              >
                <span>Khám phá</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}