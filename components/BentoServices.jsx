import React from "react";
import { motion } from "framer-motion";
import { Layers, TrendingUp, ShieldCheck, MessageCircle, ArrowLeft } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

export function BentoServices({ whatsappUrl = "https://wa.me/9647739790043" }) {
  return (
    <section id="section-services" className="mb-16">
      {/* Section Header */}
      <div className="mb-8">
        <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-bold text-white mb-2">
          <span className="w-1 h-6 rounded-full bg-gradient-to-b from-orange-500 to-amber-500 shadow-[0_0_12px_rgba(249,115,22,0.6)]" />
          <span>خزمەتگوزارییە پێشکەوتووەکان</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-400">
          چارەسەری تەکنەلۆژی و بازاڕکردنی مۆدێرن بە دیزاینی پێشکەوتوو
        </p>
      </div>

      {/* Dynamic Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Bento 1: Full-Stack Web & Mobile Apps (Wide 2-col span on LG) */}
        <SpotlightCard className="lg:col-span-2 group">
          <div className="relative h-52 overflow-hidden bg-[#09090b]">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
              alt="Full Stack Engineering"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
            
            {/* Top Badge & Icon */}
            <span className="absolute top-4 start-4 w-11 h-11 rounded-xl bg-slate-900/85 border border-orange-500/40 flex items-center justify-center text-orange-400 backdrop-blur-md shadow-lg shadow-orange-500/15">
              <Layers className="w-5 h-5" />
            </span>
            <span className="absolute top-4 end-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 text-xs font-semibold text-slate-200 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316]" />
              <span>تەکنەلۆژیا و سیستم</span>
            </span>
          </div>

          <div className="p-6">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Node.js", "Cloud DB"].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/[0.05] border border-white/10 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
              دروستکردنی وێبسایت و ئەپڵیکەیشن بە بەرزترین ئاست
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              دیزاینی تایبەت، خێرایی بێوێنە و بەستنەوەی سیستمی داتابەیسی پێشکەوتوو بە نوێترین تەکنەلۆژیا.
            </p>

            {/* Sleek Glowing Pill Button with subtle neon outline */}
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={`${whatsappUrl}?text=${encodeURIComponent("سڵاو، دەمەوێت داوای خزمەتگوزاری دروستکردنی وێبسایت و ئەپڵیکەیشن بکەم")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-orange-500/10 border border-orange-500/50 hover:bg-orange-500/20 hover:border-orange-500 transition-all shadow-[0_0_16px_rgba(249,115,22,0.2)]"
            >
              <MessageCircle className="w-4 h-4 text-orange-400" />
              <span>داواکردنی خزمەتگوزاری</span>
              <ArrowLeft className="w-4 h-4 text-orange-400/80 rtl:block ltr:hidden" />
            </motion.a>
          </div>
        </SpotlightCard>

        {/* Bento 2: Performance Ads */}
        <SpotlightCard className="group">
          <div className="relative h-52 overflow-hidden bg-[#09090b]">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
              alt="Performance Sponsoring"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
            
            <span className="absolute top-4 start-4 w-11 h-11 rounded-xl bg-slate-900/85 border border-orange-500/40 flex items-center justify-center text-orange-400 backdrop-blur-md shadow-lg shadow-orange-500/15">
              <TrendingUp className="w-5 h-5" />
            </span>
            <span className="absolute top-4 end-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 text-xs font-semibold text-slate-200 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316]" />
              <span>گەشەی بازرگانی</span>
            </span>
          </div>

          <div className="p-6">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {["Meta Ads", "TikTok", "Snapchat", "CBO Scaling"].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/[0.05] border border-white/10 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <h3 className="text-lg font-bold text-white mb-2">
              سپۆنسەرکردنی پرۆفێشناڵ و بەڕێوەبردنی کەمپەین
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              تارگێتکردنی وردی کڕیار لەسەر مێتا، تیکتۆک، و سناپچات بۆ بەدەستهێنانی بەرزترین قازانج و فرۆش.
            </p>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={`${whatsappUrl}?text=${encodeURIComponent("سڵاو، دەمەوێت داوای خزمەتگوزاری سپۆنسەرکردن بکەم")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-orange-500/10 border border-orange-500/50 hover:bg-orange-500/20 hover:border-orange-500 transition-all shadow-[0_0_16px_rgba(249,115,22,0.2)]"
            >
              <MessageCircle className="w-4 h-4 text-orange-400" />
              <span>داواکردنی خزمەتگوزاری</span>
              <ArrowLeft className="w-4 h-4 text-orange-400/80 rtl:block ltr:hidden" />
            </motion.a>
          </div>
        </SpotlightCard>

        {/* Bento 3: Social Security & Page Growth */}
        <SpotlightCard className="group">
          <div className="relative h-52 overflow-hidden bg-[#09090b]">
            <img
              src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80"
              alt="Cyber Security & Recovery"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
            
            <span className="absolute top-4 start-4 w-11 h-11 rounded-xl bg-slate-900/85 border border-orange-500/40 flex items-center justify-center text-orange-400 backdrop-blur-md shadow-lg shadow-orange-500/15">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <span className="absolute top-4 end-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 text-xs font-semibold text-slate-200 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316]" />
              <span>پاراستن و ئەمنییەت</span>
            </span>
          </div>

          <div className="p-6">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {["Account Recovery", "2FA Shield", "Verification"].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/[0.05] border border-white/10 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <h3 className="text-lg font-bold text-white mb-2">
              چارەسەرکردن و پاراستنی تەواوی سۆشیاڵ میدیا
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              سکیوریتی بەهێز، چارەسەری کێشە تەکنیکییەکان و گەشەپێدانی فەرمیی پەیج و ئەکاونتەکان.
            </p>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={`${whatsappUrl}?text=${encodeURIComponent("سڵاو، دەمەوێت داوای خزمەتگوزاری پاراستنی سۆشیاڵ میدیا بکەم")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-orange-500/10 border border-orange-500/50 hover:bg-orange-500/20 hover:border-orange-500 transition-all shadow-[0_0_16px_rgba(249,115,22,0.2)]"
            >
              <MessageCircle className="w-4 h-4 text-orange-400" />
              <span>داواکردنی خزمەتگوزاری</span>
              <ArrowLeft className="w-4 h-4 text-orange-400/80 rtl:block ltr:hidden" />
            </motion.a>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}

export default BentoServices;
