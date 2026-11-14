import React from "react";
import { MapPin } from "lucide-react";

export function Footer() {
  const techStack = [
    "Next.js 14",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Meta Ads Manager",
    "Cloudflare",
    "PostgreSQL",
  ];

  return (
    <footer className="pt-12 pb-24 text-center max-w-3xl mx-auto px-4">
      <div className="w-20 h-20 mx-auto mb-4 p-0.5 rounded-full bg-gradient-to-tr from-orange-500 via-white/20 to-orange-600 shadow-[0_0_25px_rgba(249,115,22,0.35)]">
        <div className="w-full h-full rounded-full overflow-hidden bg-[#09090b] p-0.5">
          <img
            src="assets/logo.jpg"
            alt="Orange Tech"
            className="w-full h-full object-cover rounded-full"
            width={80}
            height={80}
          />
        </div>
      </div>

      <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">
        شازیار وشیار — Orange Tech
      </h2>

      <p className="text-xs sm:text-sm text-orange-400 font-semibold mb-5">
        دامەزرێنەر و گەشەپێدەری فول ستاک &amp; پسپۆڕی دیجیتاڵ مارکێتینگ
      </p>

      <p className="text-sm text-slate-300 leading-relaxed max-w-xl mx-auto mb-6">
        بە ئەزموونی زیاتر لە ٤ ساڵ خزمەتکردنی بەردەوام لە بواری سۆشیاڵ میدیا، ڕێکلامی بەهێز (سپۆنسەر)، گەشەپێدانی سیستم و فێرکردنی سەدان فێرخواز لە کۆرسە پیشەییەکانماندا.
      </p>

      {/* Tech Stack Pills */}
      <div className="mb-8">
        <h3 className="text-xs font-semibold text-slate-400 mb-3 tracking-wide">
          تەکنەلۆژیا و کەرەستە بەکارهاتووەکان
        </h3>
        <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:border-orange-500/30 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Available Indicator & Location */}
      <div className="flex flex-col items-center gap-2 pt-6 border-t border-white/[0.06] text-xs text-slate-400">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>ئامادەم بۆ وەرگرتنی پرۆژەی نوێ</span>
        </div>

        <p className="flex items-center gap-1.5 mt-2">
          <MapPin className="w-3.5 h-3.5 text-slate-500" />
          <span>عێراق — کوردستان، سلێمانی (Sulaymaniyah, Kurdistan)</span>
        </p>

        <p>© 2026 تەواوی مافەکان پارێزراوە بۆ Orange Tech | شازیار وشیار</p>
      </div>
    </footer>
  );
}

export default Footer;
