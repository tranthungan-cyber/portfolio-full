import React from "react";

export default function SummarySection() {
  const highlights = [
    "Dũng cảm hành động nhưng phải biết quan sát thời thế.",
    "Tuyệt đối kiên định với tầm nhìn dài hạn.",
    "Lãnh đạo bằng sự thấu cảm và chân thành.",
    "Kỷ luật bản thân là nền tảng của mọi thành tựu.",
  ];

  return (
    <section className="w-full bg-transparent text-foreground py-24 px-4 sm:px-8 border-t-2 border-brand-brown border-double">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
        
        <div className="mb-12">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-brand-red mb-6">
            03 / KẾT LUẬN
          </h2>
          <h3 className="font-serif text-3xl md:text-5xl leading-tight font-bold uppercase border-b border-brand-brown pb-6 inline-block">
            Trí tuệ lịch sử là <br/> <span className="italic text-brand-red">bệ phóng tương lai</span>
          </h3>
        </div>

        <div className="w-full flex flex-col items-center">
          {highlights.map((item, i) => (
            <div key={i} className="w-full py-6 border-b border-brand-brown/30 flex items-center gap-6 justify-center group hover:bg-brand-brown/5 transition-colors">
              <span className="font-serif text-3xl text-brand-red font-black italic opacity-50 group-hover:opacity-100 transition-opacity">
                {i + 1}.
              </span>
              <p className="font-serif text-xl md:text-2xl font-medium text-left flex-1 max-w-2xl">
                {item}
              </p>
            </div>
          ))}
          <div className="w-full border-b-[6px] border-double border-brand-brown mt-1"></div>
        </div>
      </div>
    </section>
  );
}
