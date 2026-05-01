import React from "react";

const episodes = [
  {
    id: "01",
    title: "Không có gì quý hơn độc lập tự do",
    content: "Khát vọng tìm đường cứu nước và tư duy tự chủ của thanh niên Nguyễn Tất Thành.",
    lesson: "Xác định một tham vọng đủ lớn và giữ vững tính độc lập trong quyết định sự nghiệp.",
    rotation: "-rotate-1"
  },
  {
    id: "02",
    title: "Chạm vào tâm hồn",
    content: "Nghệ thuật giao tiếp, thấu hiểu văn hóa và thu phục nhân tâm từ bạn bè đến đối thủ.",
    lesson: "Thấu hiểu bản sắc của chính mình để xây dựng sự kết nối sâu sắc và thuyết phục lòng người.",
    rotation: "rotate-1"
  },
  {
    id: "03",
    title: "Dĩ bất biến, ứng vạn biến",
    content: "Chiến lược giữ vững mục tiêu độc lập dân tộc giữa sự thay đổi liên tục của thời cuộc và các phe phái.",
    lesson: "Kiên định với mục tiêu và giá trị cốt lõi nhưng phải cực kỳ linh hoạt trong phương pháp thực hiện.",
    rotation: "-rotate-1"
  },
  {
    id: "04",
    title: "Lấy thế thắng lực",
    content: "Tư duy dùng mưu trí, sự ủng hộ của dư luận và thời thế để chiến thắng kẻ thù mạnh hơn nhiều lần.",
    lesson: "Không lấy sức đọ sức, mà dùng sự quan sát và đòn bẩy linh hoạt để tạo ra lợi thế cạnh tranh.",
    rotation: "rotate-2"
  },
  {
    id: "05",
    title: "Sánh vai cường quốc",
    content: "Khát vọng khẳng định vị thế đất nước, khơi dậy sức mạnh của nhân dân để giành sự tôn trọng của quốc tế.",
    lesson: "Xây dựng tư duy toàn cầu, tự tin vào thế mạnh bản thân để cạnh tranh sòng phẳng trên trường quốc tế.",
    rotation: "-rotate-2"
  },
  {
    id: "06",
    title: "Giao lưu và hỏi đáp",
    content: "Giải đáp thực tế về cách dùng người, giữ thị phần và quản trị sự nghiệp theo triết lý Hồ Chí Minh.",
    lesson: "Trước biến động công nghệ, quan trọng nhất là xác định đúng bản chất vấn đề và học cách lãnh đạo chính bản thân mình.",
    rotation: "rotate-1"
  },
  {
    id: "07",
    title: "Kỷ nguyên vươn mình",
    content: "Thảo luận về cơ hội của Việt Nam và tinh thần làm giàu dựa trên sức mạnh đoàn kết toàn dân.",
    lesson: "Lãnh đạo cần dũng cảm hành động, biết ủy quyền và đặt niềm tin tuyệt đối vào năng lực của đội ngũ cấp dưới.",
    rotation: "-rotate-1"
  },
  {
    id: "08",
    title: "Việt Nam chẳng có gì, chỉ có hành trang duy nhất là lịch sử",
    content: "Khẳng định giá trị của lịch sử dân tộc là tài sản vô giá để người Việt tự tin hội nhập quốc tế.",
    lesson: "Biến niềm tự hào lịch sử và bản sắc kiên cường thành điểm tựa sức mạnh để cạnh tranh trên thương trường quốc tế.",
    rotation: "rotate-1"
  }
];

export default function EpisodesSection() {
  return (
    <section id="episodes" className="w-full bg-transparent text-foreground py-20 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header styling like a newspaper section */}
        <div className="flex flex-col items-center text-center mb-16 border-b-4 border-brand-brown/80 pb-6 border-double">
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.3em] text-brand-red mb-4">
            02 / CÁC TẬP PHÁT SÓNG
          </h2>
          <h3 className="font-serif text-5xl md:text-6xl font-bold uppercase tracking-tight">
            Nội dung & Bài học
          </h3>
          <p className="font-sans italic text-foreground/70 max-w-lg mt-6">
            Gồm 5 tập chính (cùng các tập giao lưu và ngoại truyện). Mỗi mảnh ghép là một lăng kính chiến lược để áp dụng vào thực tiễn kinh doanh và phát triển sự nghiệp.
          </p>
        </div>

        {/* Vintage Snippet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 mt-12">
          {episodes.map((ep) => (
            <div 
              key={ep.id} 
              className={`torn-paper group p-8 flex flex-col gap-4 transition-transform duration-300 hover:z-10 hover:scale-105 ${ep.rotation}`}
            >
              <div className="torn-bg"></div>
              {/* Subtle inner dashed line for extra vintage feel */}
              <div className="absolute inset-2 border border-dashed border-brand-brown/10 pointer-events-none"></div>
              
              <div className="flex items-end justify-between border-b border-brand-brown/30 pb-4 mb-2 relative z-10">
                <h4 className="font-serif text-2xl font-bold text-brand-red leading-tight pr-4">
                  {ep.title}
                </h4>
                <span className="font-serif text-4xl font-black text-brand-brown/20 leading-none">
                  {ep.id}
                </span>
              </div>
              
              <div className="flex flex-col gap-6 font-sans">
                <div>
                  <span className="text-xs uppercase tracking-widest text-brand-brown font-bold mb-1 block">Nội dung:</span>
                  <p className="text-foreground/80 leading-relaxed text-justify">
                    {ep.content}
                  </p>
                </div>
                
                <div className="bg-brand-brown/5 p-4 border-l-4 border-brand-red">
                  <span className="text-xs uppercase tracking-widest text-brand-red font-bold mb-1 block">Bài học rút ra:</span>
                  <p className="text-foreground font-medium leading-relaxed">
                    {ep.lesson}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
