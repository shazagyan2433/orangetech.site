import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft, Maximize2 } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

export function CampaignDashboard({ onImageClick }) {
  const scrollContainerRef = useRef(null);

  const proofs = [
    { src: "assets/feedback/feedback-7.jpg", caption: "ئەنجامی کەمپەینی بەهێز", platform: "Meta Ads", spend: "$110.00", conv: "1,840", cost: "$0.03" },
    { src: "assets/feedback/feedback-1.jpg", caption: "ئەنجامی کەمپەینی فرۆش ١", platform: "TikTok Ads", spend: "$85.00", conv: "2,150", cost: "$0.02" },
    { src: "assets/feedback/feedback-2.jpg", caption: "ئەنجامی سپۆنسەری سەرکەوتوو ٢", platform: "Snapchat Ads", spend: "$240.00", conv: "4,600", cost: "$0.04" },
    { src: "assets/feedback/feedback-3.jpg", caption: "ئەنجامی کەمپەینی بەرفراوان ٣", platform: "Meta Ads", spend: "$95.00", conv: "1,920", cost: "$0.03" },
    { src: "assets/feedback/feedback-4.jpg", caption: "ئەنجامی سپۆنسەری بەهێز ٤", platform: "TikTok Ads", spend: "$150.00", conv: "3,100", cost: "$0.03" },
    { src: "assets/feedback/feedback-5.jpg", caption: "ئەنجامی سپۆنسەری تیکتۆک ٥", platform: "Meta Ads", spend: "$180.00", conv: "3,850", cost: "$0.02" },
    { src: "assets/feedback/feedback-6.jpg", caption: "ئەنجامی فرۆشتنی بەردەوام ٦", platform: "Snapchat Ads", spend: "$320.00", conv: "6,400", cost: "$0.03" },
    { src: "assets/feedback/feedback-intro.jpg", caption: "ئاماری کڕیارانی بەڕێز", platform: "Meta Ads", spend: "$135.00", conv: "2,780", cost: "$0.04" },
    { src: "assets/feedback/feedback-8.jpg", caption: "ئەنجامی سپۆنسەری مێتا ٨", platform: "TikTok Ads", spend: "$75.00", conv: "1,450", cost: "$0.03" },
    { src: "assets/feedback/feedback-9.jpg", caption: "ئەنجامی کەمپەینی سناپچات ٩", platform: "Meta Ads", spend: "$210.00", conv: "4,200", cost: "$0.03" },
  ];

  const handleScroll = (direction) => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = scrollContainerRef.current.clientWidth * 0.75;
    scrollContainerRef.current.scrollBy({
      left: direction === "next" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section id="section-feedbacks" className="mb-16">
      {/* Section Head */}
      <div className="mb-8">
        <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-bold text-white mb-2">
          <span className="w-1 h-6 rounded-full bg-gradient-to-b from-orange-500 to-amber-500 shadow-[0_0_12px_rgba(249,115,22,0.6)]" />
          <span>داشبۆردی ئەنجامی کەمپەینەکان</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-400">
          ئاماری زیندوو و شیتاڵکاری وردی سەدان کەمپەینی سەلمێنراو
        </p>
      </div>

      {/* Modern Analytics Dashboard Metric Chips */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { val: "+$50,000", label: "بودجەی خەرجکراو (Spend)", sub: "لە سەرجەم پلاتفۆرمەکان" },
          { val: "+42,500", label: "نامە و پەیوەندی (Conversations)", sub: "کڕیاری تارگێتکراوی ڕاستەقینە" },
          { val: "$0.02 - $0.05", label: "تێچووی نامە (Cost per Conv)", sub: "کەمترین تێچوو بە بەرزترین فرۆش" },
          { val: "4.8x", label: "تێکڕای گەڕانەوە (Average ROAS)", sub: "قازانجی وەبەرهێنانی کڕیاران" },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -3 }}
            className="relative p-5 rounded-2xl bg-slate-900/60 border border-white/10 backdrop-blur-xl text-center shadow-xl overflow-hidden group"
          >
            <div className="absolute top-0 inset-x-6 h-0.5 bg-gradient-to-r from-orange-500 to-amber-400 opacity-60" />
            <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-orange-400 mb-1" dir="ltr">
              {item.val}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-300">
              {item.label}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {item.sub}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Horizontal Carousel Controls */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs sm:text-sm font-semibold text-slate-400">
          بۆ بینینی قەبارەی گەورە کلیک لەسەر کارتەکان بکە
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleScroll("prev")}
            className="w-10 h-10 rounded-full bg-slate-900/75 border border-white/10 flex items-center justify-center text-slate-300 hover:text-orange-400 hover:border-orange-500/40 hover:bg-orange-500/10 transition-all"
            aria-label="Previous"
          >
            <ChevronRight className="w-5 h-5 rtl:hidden" />
            <ChevronLeft className="w-5 h-5 ltr:hidden" />
          </button>
          <button
            onClick={() => handleScroll("next")}
            className="w-10 h-10 rounded-full bg-slate-900/75 border border-white/10 flex items-center justify-center text-slate-300 hover:text-orange-400 hover:border-orange-500/40 hover:bg-orange-500/10 transition-all"
            aria-label="Next"
          >
            <ChevronLeft className="w-5 h-5 rtl:hidden" />
            <ChevronRight className="w-5 h-5 ltr:hidden" />
          </button>
        </div>
      </div>

      {/* Carousel Track */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none]"
        style={{ scrollbarWidth: "none" }}
      >
        {proofs.map((proof, idx) => (
          <SpotlightCard
            key={idx}
            onClick={() => onImageClick && onImageClick(proof.src, proof.caption)}
            className="flex-shrink-0 w-64 sm:w-72 snap-center cursor-pointer group flex flex-col justify-between"
          >
            {/* Platform Tag Header */}
            <div className="flex items-center justify-between p-3 pb-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/[0.05] border border-white/10 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#10b981]" />
                <span>{proof.platform}</span>
              </span>
              <span className="text-[11px] font-mono text-orange-400/80">Active</span>
            </div>

            {/* Proof Image */}
            <div className="px-3 py-1 relative">
              <img
                src={proof.src}
                alt={proof.caption}
                className="w-full aspect-[9/16] object-cover rounded-xl bg-[#09090b]"
                loading="lazy"
              />
              <div className="absolute inset-3 rounded-xl bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <span className="w-11 h-11 rounded-full bg-[#09090b]/85 border border-orange-500/60 text-orange-400 flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <Maximize2 className="w-5 h-5" />
                </span>
              </div>
            </div>

            {/* Metric Chips Bar */}
            <div className="grid grid-cols-3 gap-1 p-3 pt-2 text-center border-t border-white/[0.06] bg-black/20">
              <div>
                <div className="text-[10px] text-slate-400">Spend</div>
                <div className="text-xs font-bold text-white font-mono">{proof.spend}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Conversations</div>
                <div className="text-xs font-bold text-white font-mono">{proof.conv}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Cost/Conv</div>
                <div className="text-xs font-bold text-orange-400 font-mono">{proof.cost}</div>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

export default CampaignDashboard;
