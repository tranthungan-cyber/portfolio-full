"use client";

import React, { useState } from "react";
import Link from "next/link";

interface ReportDetail {
  id: string;
  name: string;
  industry: string;
  date: string;
  pdfUrl: string;
  targetPrice?: string;
  valuationMetrics?: { label: string; value: string }[];
  investmentThesis: string;
  fiveM: {
    meaning: string;
    moat: string;
    management: string;
    marginOfSafety: string;
    money: string;
  };
}

const enterpriseReports: ReportDetail[] = [
  {
    id: "FTS",
    name: "FTS - CTCP Chứng khoán FPT",
    industry: "Chứng khoán & Dịch vụ Tài chính",
    date: "08/05/2026",
    pdfUrl: "/reports/fts.pdf",
    targetPrice: "Theo Rule #1 Phil Town",
    valuationMetrics: [
      { label: "Tăng trưởng EPS dự kiến", value: "15%/năm" },
      { label: "Future P/E giả định", value: "12 lần" },
      { label: "Tỷ suất sinh lời kỳ vọng (MARR)", value: "15%" },
      { label: "Chiến lược vận hành", value: "Asset-Light & FPT Tech" }
    ],
    investmentThesis:
      "FTS kiên định theo đuổi chiến lược phát triển theo chiều sâu, không tham gia cuộc đua 'Zero-fee' mở rộng thị phần bằng mọi giá mà tập trung tối ưu hóa giá trị vòng đời khách hàng, đẩy mạnh hoạt động cho vay ký quỹ (margin) và duy trì tỷ suất sinh lời trên vốn (ROE) vượt trội.",
    fiveM: {
      meaning:
        "Hoạt động dựa trên 4 trụ cột cốt lõi: Môi giới, Margin, Tự doanh thận trọng và Dịch vụ tài chính. Mô hình 'Asset-Light' tận dụng tối đa hệ sinh thái công nghệ FPT giúp hạ tỷ lệ chi phí hoạt động trên doanh thu và hưởng lợi dài hạn từ việc vận hành hệ thống KRX cùng mục tiêu nâng hạng thị trường.",
      moat:
        "Con hào công nghệ độc quyền thừa hưởng từ Tập đoàn FPT giúp số hóa toàn diện quy trình mở tài khoản và giao dịch với chi phí đầu tư thấp; năng lực mở rộng hạn mức tín dụng ngân hàng lớn (VIB, Vietcombank) tạo chênh lệch lãi suất margin an toàn mà không đánh đổi chất lượng kiểm soát rủi ro.",
      management:
        "Đội ngũ điều hành ổn định, có tính kế thừa cao; quá trình chuyển giao lãnh đạo năm 2026 diễn ra nhịp nhàng khi bà Nguyễn Thị Thu Hương (gắn bó từ 2007) giữ chức Tổng Giám đốc. Năng lực phân bổ vốn (Capital Allocation) tập trung vào mảng tạo dòng tiền thực và duy trì cổ tức cân bằng.",
      marginOfSafety:
        "Cổ phiếu đã chiết khấu sâu sau các nhịp rung lắc của nhóm chứng khoán nửa đầu 2026. Định giá theo phương pháp Rule #1 với thời gian đầu tư 10 năm cho thấy thị giá hiện tại tạo ra biên an toàn hấp dẫn đối với các nhà đầu tư tích lũy dài hạn.",
      money:
        "Dòng tiền thuần từ hoạt động kinh doanh dương ổn định, thanh khoản linh hoạt từ các hạn mức tín dụng chi phí thấp và cơ cấu tài chính không phụ thuộc vào các danh mục đầu cơ rủi ro."
    }
  },
  {
    id: "POW",
    name: "POW - Tổng Công ty Điện lực Dầu khí Việt Nam",
    industry: "Năng lượng & Điện khí LNG",
    date: "08/05/2026",
    pdfUrl: "/reports/pow.pdf",
    targetPrice: "19.900 VND",
    valuationMetrics: [
      { label: "Giá mục tiêu (Target Price)", value: "19.900 VND" },
      { label: "P/E trượt dự báo", value: "21,77 lần" },
      { label: "ROE dự phóng", value: "10,05%" },
      { label: "Doanh thu kế hoạch 2026", value: "49.887 tỷ VND" }
    ],
    investmentThesis:
      "POW chính thức hoàn tất chu kỳ đầu tư lớn (Capex) khi tổ hợp điện khí LNG Nhơn Trạch 3 & 4 vận hành thương mại đầu năm 2026, chuyển mình từ cổ phiếu phòng thủ thuần túy sang cổ phiếu tăng trưởng giá trị (Value-Growth play) dẫn dắt lộ trình Net Zero.",
    fiveM: {
      meaning:
        "Nhà sản xuất điện lớn thứ hai cả nước (đóng góp 15-20% sản lượng quốc gia). Sở hữu công suất lắp đặt 5.849 MW với cơ cấu nguồn đa dạng: Điện khí trọng tâm, Điện than tải nền và Thủy điện biên lãi cao. Đóng vai trò cầu nối chạy nền bù đắp tính bất định của năng lượng tái tạo.",
      moat:
        "Vị trí đắc địa tại cụm tiêu thụ điện phụ tải lớn phía Nam giúp tiết kiệm chi phí truyền tải và phân phối khí; liên kết bao tiêu nhiên liệu chiến lược từ PVN và PV GAS; độc quyền hệ sinh thái bảo dưỡng qua PV Power Services với mục tiêu doanh thu ngoài ngành 1.000 tỷ.",
      management:
        "Hội đồng Quản trị và Ban Tổng Giám đốc kiểm chứng năng lực quản trị dự án xuất sắc khi đưa công trình trọng điểm quốc gia Nhơn Trạch 3 & 4 về đích đúng tiến độ; 3 năm liên tiếp thuộc Top 20 Báo cáo thường niên tốt nhất.",
      marginOfSafety:
        "Quá trình Deleveraging (giảm đòn bẩy) bắt đầu kích hoạt khi dự án mới tạo dòng tiền tươi tức thì; hệ số thanh toán ngắn hạn cải thiện từ 0,9 lên 1,17 lần; kỳ vọng Re-rating định giá mạnh mẽ khi sản lượng khai thác đạt công suất tối đa.",
      money:
        "Bộ đệm vốn chủ sở hữu củng cố từ đợt tăng vốn 2025; dòng tiền hoạt động (CFO) dự báo tăng theo hàm số mũ nhờ doanh thu điện mới và tốc độ thu hồi công nợ cải thiện từ EVN."
    }
  },
  {
    id: "IMP",
    name: "IMP - CTCP Dược phẩm IMEXPHARM",
    industry: "Dược phẩm & Y tế",
    date: "08/05/2026",
    pdfUrl: "/reports/imp.pdf",
    targetPrice: "Theo Rule #1 Phil Town",
    valuationMetrics: [
      { label: "Tiêu chuẩn sản xuất", value: "Nhiều dây chuyền EU-GMP" },
      { label: "Kênh dẫn dắt", value: "ETC (Đấu thầu bệnh viện)" },
      { label: "Cơ cấu tài chính", value: "Tỷ lệ nợ vay rất thấp" },
      { label: "Chất lượng lợi nhuận", value: "Dòng tiền CFO dương ổn định" }
    ],
    investmentThesis:
      "Vị thế dẫn đầu phân khúc thuốc generic chất lượng cao với hệ thống nhà máy đạt chuẩn EU-GMP, hưởng lợi trực tiếp từ xu hướng già hóa dân số và chính sách ưu tiên thuốc sản xuất trong nước tại các gói thầu bệnh viện nhóm kỹ thuật cao.",
    fiveM: {
      meaning:
        "Mô hình kinh doanh khép kín từ R&D, sản xuất chuẩn quốc tế đến phân phối bệnh viện (ETC) và nhà thuốc (OTC). Hưởng lợi từ sự dịch chuyển nhu cầu điều trị dài hạn các bệnh mạn tính và quy định thắt chặt chất lượng thuốc đấu thầu.",
      moat:
        "Rào cản gia nhập rất cao nhờ sở hữu nhiều dây chuyền đạt chuẩn châu Âu (EU-GMP), tạo ưu thế tuyệt đối ở gói thầu Nhóm 1 và Nhóm 2 tại các bệnh viện công lập tuyến trên mà các cơ sở sản xuất WHO-GMP thông thường không thể tiếp cận.",
      management:
        "Chiến lược điều hành kiên định tập trung vào năng lực sản xuất cốt lõi, từ chối đầu tư ngoài ngành dàn trải; quản trị tài chính thận trọng với tỷ lệ đòn bẩy duy trì ở mức tối thiểu và cam kết cổ tức ổn định qua nhiều năm.",
      marginOfSafety:
        "Tính chất phòng thủ đặc trưng của ngành dược kết hợp cơ cấu vốn lành mạnh giúp doanh nghiệp miễn nhiễm trước các biến động suy thoái kinh tế; định giá P/E giao dịch ở mức hợp lý so với triển vọng mở rộng công suất.",
      money:
        "Chất lượng lợi nhuận cao được bảo chứng bằng dòng tiền thuần từ hoạt động kinh doanh liên tục dương; dự trữ tiền mặt và tiền gửi ngắn hạn dồi dào, đảm bảo tự tài trợ cho các dự án R&D nâng cao."
    }
  },
  {
    id: "OPC",
    name: "OPC - CTCP Dược phẩm OPC",
    industry: "Dược phẩm & Đông dược",
    date: "08/05/2026",
    pdfUrl: "/reports/opc.pdf",
    targetPrice: "Theo Rule #1 Phil Town",
    valuationMetrics: [
      { label: "Số vùng trồng GACP-WHO", value: "09 vùng (Dẫn đầu cả nước)" },
      { label: "Tiêu chuẩn nhà máy", value: "GMP-WHO hiện đại" },
      { label: "Mạng lưới phân phối", value: "09 chi nhánh toàn quốc" },
      { label: "Chính sách cổ tức", value: "Tiền mặt đều đặn" }
    ],
    investmentThesis:
      "Thương hiệu dược liệu quốc gia dẫn đầu phân khúc Đông dược với 09 vùng trồng đạt chuẩn GACP-WHO, mô hình kinh doanh phòng thủ bền bỉ cùng chính sách chi trả cổ tức bằng tiền mặt hấp dẫn qua nhiều thập kỷ.",
    fiveM: {
      meaning:
        "Tiền thân từ Xí nghiệp Dược phẩm TW 26 với gần 50 năm phát triển, chuyên sâu dòng sản phẩm thảo dược và Đông dược có vòng đời dài (Dầu Khuynh Diệp, Kim Tiền Thảo, HoAstex). Nhu cầu thiết yếu, ổn định, ít chịu biến động chu kỳ kinh tế.",
      moat:
        "Lợi thế kiểm soát chuỗi giá trị từ 09 vùng nguyên liệu GACP-WHO sạch giúp tự chủ đầu vào; độ nhận diện thương hiệu hàng đầu trong tâm trí người tiêu dùng và mạng lưới phân phối trực tiếp qua 09 chi nhánh bao phủ cả nước.",
      management:
        "Bộ máy quản trị ổn định, phong cách điều hành cẩn trọng, kỷ luật phân bổ vốn chuẩn mực bằng việc sử dụng nguồn vốn tự có để tái đầu tư chiều sâu sản xuất, nói không với đầu cơ tài chính ngắn hạn.",
      marginOfSafety:
        "Mức độ rủi ro thấp nhờ bảng cân đối kế toán hầu như không có nợ vay lớn; dòng tiền kinh doanh ổn định đảm bảo biên an toàn tài chính vững chắc trước mọi biến động chi phí nguyên liệu.",
      money:
        "Khả năng tạo tiền mặt dồi dào từ hoạt động kinh doanh cốt lõi; số dư tiền mặt lớn và tỷ lệ chi trả cổ tức tiền mặt cao đều đặn hàng năm tạo nguồn lợi tức phòng thủ an toàn cho nhà đầu tư."
    }
  },
  {
    id: "PME",
    name: "PME - CTCP Pymepharco",
    industry: "Dược phẩm & Công nghệ EU-GMP",
    date: "08/05/2026",
    pdfUrl: "/reports/pme.pdf",
    targetPrice: "Định giá theo STADA AG",
    valuationMetrics: [
      { label: "Số nhà máy EU-GMP", value: "2 nhà máy (Tuy Hòa, Phú Yên)" },
      { label: "Công suất thiết kế", value: "~3 tỷ đơn vị sản phẩm/năm" },
      { label: "Tập đoàn mẹ chi phối", value: "STADA Arzneimittel AG (>99,5%)" },
      { label: "Biên lãi gộp lịch sử", value: "~48% (Vượt trội ngành)" }
    ],
    investmentThesis:
      "Đại diện tiêu biểu về tiêu chuẩn chất lượng dược phẩm Đức tại Việt Nam với 2 cụm nhà máy EU-GMP, đóng vai trò mắt xích cung ứng chiến lược tại Đông Nam Á của tập đoàn dược phẩm đa quốc gia STADA Arzneimittel AG.",
    fiveM: {
      meaning:
        "Tập trung vào 3 trụ cột: Generics chất lượng cao (kháng sinh Cephalosporin, tim mạch), Specialty Pharmaceuticals và Consumer Healthcare. Phục vụ nhu cầu điều trị thiết yếu, không co giãn theo suy thoái kinh tế.",
      moat:
        "Rào cản kỹ thuật rất lớn với 2 nhà máy chuẩn EU-GMP cho cả thuốc viên lẫn thuốc tiêm; tiếp cận độc quyền công nghệ bào chế, quy trình chuẩn Đức và nguồn nguyên liệu dược phẩm (API) từ hệ sinh thái toàn cầu của STADA.",
      management:
        "Sau khi STADA thâu tóm trên 99,5% và hủy niêm yết tự nguyện năm 2021, doanh nghiệp chuyển đổi thành công sang mô hình quản trị công ty con đa quốc gia, đề cao tối đa tính chuẩn mực và kiểm soát chất lượng chuẩn châu Âu.",
      marginOfSafety:
        "Giá trị nội tại được neo vững chắc vào hệ thống tài sản nhà máy hiện đại khó có thể xây mới trong ngắn hạn; vị thế ưu tiên thầu nhóm 1 & 2 kênh bệnh viện theo Thông tư 03/2024/TT-BYT.",
      money:
        "Tiềm lực tài chính khổng lồ từ tập đoàn mẹ STADA bảo trợ cho mọi kế hoạch đầu tư; cấu trúc vốn an toàn tuyệt đối và năng lực tạo dòng tiền kinh doanh lành mạnh."
    }
  },
  {
    id: "DMC",
    name: "DMC - CTCP Xuất nhập khẩu Y Tế DOMESCO",
    industry: "Xuất nhập khẩu & Dược phẩm",
    date: "08/05/2026",
    pdfUrl: "/reports/dmc.pdf",
    targetPrice: "Kịch bản: 37.000 - 63.000 VND",
    valuationMetrics: [
      { label: "Cổ đông chi phối", value: "Abbott (51,69%) & SCIC (34,71%)" },
      { label: "Chứng nhận mới", value: "EU-GMP Non-Betalactam (5/2026)" },
      { label: "Tỷ lệ nợ vay/nguồn vốn", value: "Chỉ ~11,2% (Rất thấp)" },
      { label: "Cổ tức tiền mặt", value: "25%/mệnh giá duy trì nhiều năm" }
    ],
    investmentThesis:
      "Doanh nghiệp sở hữu nền tảng cổ đông cô đặc Abbott - SCIC, cơ cấu tài chính gần như không nợ vay và bước ngoặt kỹ thuật quan trọng khi nhà máy Non-Betalactam chính thức đạt chuẩn EU-GMP vào tháng 5/2026.",
    fiveM: {
      meaning:
        "Doanh nghiệp dược phẩm lâu đời (37 năm) dẫn đầu thị trường nội địa về nhóm thuốc tim mạch và nội tiết - đáp ứng đúng nhóm bệnh mãn tính gia tăng nhanh do xu hướng già hóa dân số tại Việt Nam.",
      moat:
        "Cơ cấu cổ đông chiến lược kép Abbott Laboratories và SCIC; bước ngoặt đạt chứng nhận EU-GMP mở ra cơ hội tiếp cận gói thầu bệnh viện kỹ thuật cao Nhóm 1 và Nhóm 2 trong chu kỳ 2026-2027.",
      management:
        "Nhất quán trong chính sách cổ tức tiền mặt 2.500 đồng/cổ phiếu duy trì đều đặn; tuy nhiên cần theo dõi sát sao nỗ lực cải thiện việc tuân thủ công bố thông tin và kiểm soát rủi ro chi phí nguyên phụ liệu nhập khẩu.",
      marginOfSafety:
        "Bảng cân đối kế toán cực kỳ lành mạnh với tỷ lệ nợ vay chỉ chiếm ~11,2% tổng nguồn vốn. Định giá theo Phil Town thể hiện khoảng biên an toàn mở rộng nếu doanh nghiệp chuyển hóa thành công chuẩn EU-GMP thành tăng trưởng biên gộp.",
      money:
        "Nền tảng tài chính an toàn, áp lực chi phí lãi vay không đáng kể; dòng tiền phục hồi tăng trưởng dương trong quý I/2026 sau khi vượt qua giai đoạn biến động tỷ giá của năm 2025."
    }
  },
  {
    id: "RAL",
    name: "RAL - CTCP Bóng đèn Phích nước Rạng Đông",
    industry: "Thiết bị chiếu sáng & Smart Home",
    date: "08/05/2026",
    pdfUrl: "/reports/ral.pdf",
    targetPrice: "160.000 VND (MOS: 80.000 - 81.500)",
    valuationMetrics: [
      { label: "Giá niêm yết tính toán (Sticker)", value: "~160.000 VND" },
      { label: "Tiền mặt dự trữ", value: "2.486 tỷ > Vốn hóa (1.900 tỷ)" },
      { label: "Biên lợi nhuận gộp", value: "25% (Nhờ tự động hóa)" },
      { label: "Cổ tức tiền mặt", value: "50%/mệnh giá (5.000 đ/CP)" }
    ],
    investmentThesis:
      "Cơ hội đầu tư giá trị 'món hời' hiếm có với nghịch lý tiền mặt (2.486 tỷ) vượt toàn bộ vốn hóa thị trường; tăng trưởng đột phá nhờ chiến lược Chuyển đổi Kép (Số hóa - Xanh hóa) và động lực bứt phá quy mô từ Nhà máy Thông minh Hòa Lạc.",
    fiveM: {
      meaning:
        "Tiên phong chuyển đổi mô hình kinh doanh số (DBM) với hệ sinh thái chiếu sáng thông minh RalliSmart, Smart Agri nông nghiệp CNC và thống trị 85% thị phần phích nước nội địa. Đón đầu làn sóng Net Zero và chương trình tiết kiệm năng lượng quốc gia.",
      moat:
        "Tự chủ công nghệ đóng gói chip LED SMT và 3 Trung tâm R&D giúp giá thành rẻ hơn 20-30% so với đối thủ ngoại nhập; mạng lưới O2O phủ rộng 64 tỉnh thành cùng thương hiệu quốc gia 65 năm tuổi tạo rào cản chuyển đổi lớn.",
      management:
        "Bộ máy lãnh đạo do Tổng Giám đốc Nguyễn Đoàn Thăng dẫn dắt hơn 30 năm với triết lý quản trị tri thức; năng lực phân bổ vốn xuất sắc khi đầu tư đúng hướng vào đại dự án Hòa Lạc (>957 tỷ) và trả cổ tức tiền mặt 50% suốt 9 năm liền.",
      marginOfSafety:
        "Giá trị nội tại tính toán đạt 160.000 đồng/cổ phiếu, trong khi thị giá quanh vùng 80.000 - 81.500 đồng mang lại mức chiết khấu biên an toàn lên tới 50%; hệ số P/B chỉ 0,77 lần phản ánh cơ hội tích lũy tài sản ròng hiếm có.",
      money:
        "Lượng tiền mặt dồi dào 2.486 tỷ đồng làm đối ứng vững chắc cho các nghĩa vụ tài chính ngắn hạn; dòng tiền OCF liên tục dương mạnh xấp xỉ lợi nhuận sau thuế, loại bỏ hoàn toàn nguy cơ lợi nhuận ảo."
    }
  },
  {
    id: "STK",
    name: "STK - CTCP Sợi Thế Kỷ",
    industry: "Dệt may & Vật liệu xanh",
    date: "08/05/2026",
    pdfUrl: "/reports/stk.pdf",
    targetPrice: "15.100 - 16.700 VND (MOS: 8.000 - 8.500)",
    valuationMetrics: [
      { label: "Định giá P/B hiện tại", value: "0,77 lần (Chiết khấu 23%)" },
      { label: "Tài sản cố định", value: "4.249,7 tỷ VND (Nhà máy Unitex)" },
      { label: "Công suất thiết kế mới", value: "96.000 tấn/năm (+60%)" },
      { label: "Chứng nhận bền vững", value: "GRS, Sẵn sàng chuẩn DPP EU" }
    ],
    investmentThesis:
      "Trường hợp điển hình 'tờ 10 đô bán với giá 5 đô' khi thị trường phản ứng thái quá với khoản lỗ kỹ thuật chu kỳ đầu tư; STK nắm giữ lợi thế dẫn đầu chuỗi cung ứng vật liệu tái chế xanh (rPET) cung cấp cho Nike, Adidas khi nhà máy Unitex vận hành.",
    fiveM: {
      meaning:
        "Doanh nghiệp công nghệ vật liệu xanh thượng nguồn trong nền kinh tế tuần hoàn thời trang; tập trung sản xuất sợi tái chế rPET từ vỏ chai nhựa. Hưởng lợi từ quy định bắt buộc truy xuất nguồn gốc (DPP, ESPR) của Liên minh Châu Âu.",
      moat:
        "Hệ thống truy xuất nguồn gốc minh bạch đạt chuẩn GRS toàn cầu; quy mô chi phí biên tối ưu chuẩn Công nghiệp 4.0 từ Siêu dự án Unitex giúp nâng tổng công suất toàn công ty lên 96.000 tấn/năm.",
      management:
        "Ban lãnh đạo đứng đầu là Chủ tịch Đặng Mỹ Lan kiên định với tầm nhìn xanh; giữ cam kết chi trả cổ tức năm 2025 tỷ lệ 10:1 bằng cổ phiếu và minh bạch giải trình chi phí tài chính phát sinh sau khi ngừng vốn hóa lãi vay.",
      marginOfSafety:
        "Thị giá giao dịch dưới giá trị sổ sách (P/B 0,77 lần); Sticker Price đạt 15.100 - 16.700 đồng mang lại mức chiết khấu an toàn 50% tại vùng giá 8.000 - 8.500 đồng, bảo hiểm bởi tài sản cố định kiểm toán hơn 4.249 tỷ.",
      money:
        "Đang ở điểm đáy chu kỳ dòng tiền sau khi hoàn thành giải ngân Unitex; triển vọng phục hồi biên lãi gộp hai con số khi tỷ lệ lấp đầy đơn hàng xanh tăng tốc từ nửa cuối 2026."
    }
  }
];

export default function EnterpriseReportsPage() {
  const [selectedReport, setSelectedReport] = useState<ReportDetail | null>(null);

  // MÀN HÌNH CHI TIẾT KHI CLICK VÀO CARD DOANH NGHIỆP
  if (selectedReport) {
    return (
      <div
        style={{
          backgroundColor: "#050508",
          color: "#ffffff",
          minHeight: "100vh",
          padding: "48px 24px 80px 24px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {/* Nút quay lại danh sách 8 card */}
          <button
            onClick={() => setSelectedReport(null)}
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
              marginBottom: "32px",
              transition: "color 0.2s"
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.6)")}
          >
            ← Quay lại danh sách doanh nghiệp
          </button>

          {/* Header Báo Cáo */}
          <div
            style={{
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              paddingBottom: "28px",
              marginBottom: "36px"
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
              <div>
                <span
                  style={{
                    fontSize: "12px",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#c084fc",
                    fontWeight: "700"
                  }}
                >
                  {selectedReport.industry} • Ngày: {selectedReport.date}
                </span>
                <h1
                  style={{
                    fontSize: "32px",
                    fontWeight: "900",
                    letterSpacing: "-0.02em",
                    margin: "10px 0 0 0",
                    color: "#ffffff"
                  }}
                >
                  {selectedReport.name}
                </h1>
              </div>

              {/* Nút bấm xem PDF gốc đầy đủ */}
              <a
                href={selectedReport.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "#ffffff",
                  color: "#000000",
                  padding: "12px 24px",
                  borderRadius: "999px",
                  fontSize: "14px",
                  fontWeight: "700",
                  textDecoration: "none",
                  transition: "transform 0.2s, background-color 0.2s"
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e2e8f0")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ffffff")}
              >
                <span>Xem toàn văn tài liệu PDF</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* Thông số định giá tóm tắt */}
          {selectedReport.valuationMetrics && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "16px",
                marginBottom: "36px"
              }}
            >
              {selectedReport.valuationMetrics.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: "rgba(168, 85, 247, 0.06)",
                    border: "1px solid rgba(168, 85, 247, 0.25)",
                    borderRadius: "16px",
                    padding: "16px 20px"
                  }}
                >
                  <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.5)", marginBottom: "4px" }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: "16px", fontWeight: "800", color: "#c084fc" }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Luận điểm đầu tư cốt lõi */}
          <div style={{ marginBottom: "40px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: "800", color: "#ffffff", marginBottom: "12px" }}>
              Tóm Tắt Luận Điểm Đầu Tư
            </h2>
            <div
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "20px",
                padding: "24px",
                fontSize: "15px",
                lineHeight: "1.75",
                color: "rgba(255, 255, 255, 0.85)"
              }}
            >
              {selectedReport.investmentThesis}
            </div>
          </div>

          {/* Phân tích bộ khung 5M */}
          <div>
            <h2 style={{ fontSize: "18px", fontWeight: "800", color: "#ffffff", marginBottom: "20px" }}>
              Đánh Giá Chi Tiết Theo Framework 5M (Phil Town)
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {/* Meaning */}
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  borderRadius: "18px",
                  padding: "20px 24px"
                }}
              >
                <div style={{ fontSize: "13px", fontWeight: "800", color: "#a855f7", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  1. Meaning (Bản chất Kinh doanh)
                </div>
                <p style={{ fontSize: "14px", lineHeight: "1.7", color: "rgba(255, 255, 255, 0.8)", margin: 0 }}>
                  {selectedReport.fiveM.meaning}
                </p>
              </div>

              {/* Moat */}
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  borderRadius: "18px",
                  padding: "20px 24px"
                }}
              >
                <div style={{ fontSize: "13px", fontWeight: "800", color: "#a855f7", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  2. Moat (Lợi thế Cạnh tranh)
                </div>
                <p style={{ fontSize: "14px", lineHeight: "1.7", color: "rgba(255, 255, 255, 0.8)", margin: 0 }}>
                  {selectedReport.fiveM.moat}
                </p>
              </div>

              {/* Management */}
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  borderRadius: "18px",
                  padding: "20px 24px"
                }}
              >
                <div style={{ fontSize: "13px", fontWeight: "800", color: "#a855f7", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  3. Management (Chất lượng Ban Lãnh đạo)
                </div>
                <p style={{ fontSize: "14px", lineHeight: "1.7", color: "rgba(255, 255, 255, 0.8)", margin: 0 }}>
                  {selectedReport.fiveM.management}
                </p>
              </div>

              {/* Margin of Safety */}
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  borderRadius: "18px",
                  padding: "20px 24px"
                }}
              >
                <div style={{ fontSize: "13px", fontWeight: "800", color: "#a855f7", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  4. Margin of Safety (Biên An Toàn & Định Giá)
                </div>
                <p style={{ fontSize: "14px", lineHeight: "1.7", color: "rgba(255, 255, 255, 0.8)", margin: 0 }}>
                  {selectedReport.fiveM.marginOfSafety}
                </p>
              </div>

              {/* Money */}
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  borderRadius: "18px",
                  padding: "20px 24px"
                }}
              >
                <div style={{ fontSize: "13px", fontWeight: "800", color: "#a855f7", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  5. Money (Sức Khỏe Tài Chính & Dòng Tiền)
                </div>
                <p style={{ fontSize: "14px", lineHeight: "1.7", color: "rgba(255, 255, 255, 0.8)", margin: 0 }}>
                  {selectedReport.fiveM.money}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // MÀN HÌNH CHÍNH: 8 CARD TÊN DOANH NGHIỆP TỐI GIẢN
  return (
    <div
      style={{
        backgroundColor: "#050508",
        color: "#ffffff",
        minHeight: "100vh",
        padding: "48px 24px 80px 24px",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Nút quay lại trang chủ */}
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            color: "rgba(255, 255, 255, 0.6)",
            textDecoration: "none",
            marginBottom: "36px",
            transition: "color 0.2s"
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.6)")}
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

        {/* Lưới 8 Card hiển thị tên doanh nghiệp */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "20px"
          }}
        >
          {enterpriseReports.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedReport(item)}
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
                {item.name}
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