import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send, Phone, BadgeCheck, Sparkles, GraduationCap } from "lucide-react";

export function Hero({
  name = "شازیار وشیار — Orange Tech",
  badge = "گەشەپێدەری فول ستاک و پسپۆڕی بازاڕکردنی دیجیتاڵ",
  status = "ئامادەم بۆ وەرگرتنی پرۆژەی نوێ",
  whatsappUrl = "https://wa.me/9647739790043",
  telegramUrl = "https://t.me/+9647739790043",
  phoneUrl = "tel:+9647739790043",
}) {
  return (
    <section id="home" className="relative pt-12 pb-10 text-center max-w-4xl mx-auto px-4">
      {/* Available for projects radar pill */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold backdrop-blur-md mb-6 shadow-lg shadow-emerald-500/5 hover:border-emerald-500/40 transition-colors"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span>{status}</span>
      </motion.div>

      {/* Avatar with cyber-orange aura ring */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative w-28 h-28 sm:w-36 sm:h-36 mx-auto mb-6 p-1 rounded-full bg-gradient-to-tr from-orange-500 via-white/20 to-orange-600 shadow-[0_0_35px_rgba(249,115,22,0.35)]"
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-[#09090b] p-1">
          <img
            src="assets/logo.jpg"
            alt={name}
            className="w-full h-full object-cover rounded-full"
            width={144}
            height={144}
          />
        </div>
      </motion.div>

      {/* Main Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3 drop-shadow-md"
      >
        {name}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6 font-medium"
      >
        {badge}
      </motion.p>

      {/* Trust Badges */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-wrap justify-center gap-2.5 mb-8"
      >
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/60 border border-white/10 backdrop-blur-md text-xs sm:text-sm font-semibold text-slate-200 hover:border-orange-500/40 hover:text-white transition-all">
          <BadgeCheck className="w-4 h-4 text-orange-400 shrink-0" />
          <span>٤+ ساڵ ئەزموونی پرۆفێشناڵ</span>
        </span>
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/60 border border-white/10 backdrop-blur-md text-xs sm:text-sm font-semibold text-slate-200 hover:border-orange-500/40 hover:text-white transition-all">
          <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />
          <span>شارەزایی تەواو لە گشت بوارەکانی سۆشیاڵ میدیا</span>
        </span>
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/60 border border-white/10 backdrop-blur-md text-xs sm:text-sm font-semibold text-slate-200 hover:border-orange-500/40 hover:text-white transition-all">
          <GraduationCap className="w-4 h-4 text-orange-400 shrink-0" />
          <span>+٣٠٠ فێرخوازی پێگەیەنراو</span>
        </span>
      </motion.div>

      {/* Action Buttons (Sleek Glowing Neon-Outline Pill Style) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="flex flex-wrap items-center justify-center gap-3"
      >
        <motion.a
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm text-white bg-orange-500/10 border border-orange-500/50 hover:bg-orange-500/20 hover:border-orange-500 shadow-[0_0_18px_rgba(249,115,22,0.25)] transition-all"
        >
          <MessageCircle className="w-4 h-4 text-orange-400" />
          <span>واتسئاپ</span>
        </motion.a>

        <motion.a
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-slate-200 bg-slate-900/60 border border-white/10 backdrop-blur-md hover:border-orange-500/40 hover:text-white transition-all"
        >
          <Send className="w-4 h-4 text-orange-400" />
          <span>تێلێگرام</span>
        </motion.a>

        <motion.a
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          href={phoneUrl}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-slate-200 bg-slate-900/60 border border-white/10 backdrop-blur-md hover:border-orange-500/40 hover:text-white transition-all"
        >
          <Phone className="w-4 h-4 text-slate-400" />
          <span>پەیوەندی</span>
        </motion.a>
      </motion.div>
    </section>
  );
}

export default Hero;
