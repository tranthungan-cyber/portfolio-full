import React from "react";

export default function IntroSection() {
  return (
    <section id="intro" className="w-full py-16 md:py-24 px-4 sm:px-8 border-y-[1px] border-brand-brown">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        
        {/* Left Title Column - Newspaper Section Header */}
        <div className="w-full md:w-1/4 border-b md:border-b-0 md:border-r border-brand-brown/40 pb-6 md:pb-0 md:pr-8">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand-red mb-2">
            01 / TỔNG QUAN
          </h2>
          <h3 className="font-serif text-3xl leading-snug text-foreground">
            Hành trang duy nhất là <span className="italic">lịch sử.</span>
          </h3>
        </div>

        {/* Right Content - Newspaper Columns */}
        <div className="w-full md:w-3/4">
          <div className="columns-1 md:columns-2 gap-10 font-sans text-base leading-relaxed text-foreground/90 text-justify">
            <p className="mb-6 first-letter:text-6xl first-letter:font-serif first-letter:font-bold first-letter:text-brand-red first-letter:float-left first-letter:mr-3 first-letter:mt-2 first-letter:leading-none">
              Series <strong>&quot;Làm giàu kiểu Cụ Hồ&quot;</strong> không chỉ là những câu chuyện lịch sử, mà là những đúc kết sâu sắc về chiến lược, tư duy lãnh đạo và nghệ thuật đắc nhân tâm. Trong bối cảnh kinh tế đầy biến động, những bài học từ quá khứ lại trở thành kim chỉ nam vững chắc nhất.
            </p>
            <p className="mb-6">
              Những bài học từ khát vọng độc lập, sự kiên định với mục tiêu nhưng linh hoạt trong phương pháp (Dĩ bất biến, ứng vạn biến), cho đến nghệ thuật &quot;lấy thế thắng lực&quot; vẫn giữ nguyên giá trị cốt lõi trong kỷ nguyên hiện đại. Khởi nghiệp hay xây dựng sự nghiệp, quan trọng nhất vẫn là bản lĩnh và khả năng lãnh đạo chính mình.
            </p>
            
            <div className="break-inside-avoid border-y-2 border-brand-brown/30 py-4 my-6 italic font-serif text-xl text-center text-brand-red">
              &quot;Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.&quot;
            </div>
            
            <p>
              Đây không chỉ là lời kêu gọi cứu quốc, mà còn là một tuyên ngôn về sự tự chủ. Trong kinh doanh, điều đó tương đương với việc xác định một tham vọng đủ lớn và giữ vững tính độc lập trong mọi quyết định chiến lược.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
