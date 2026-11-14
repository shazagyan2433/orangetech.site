import React from "react";
import { motion } from "framer-motion";
import { Cpu, BarChart3, BadgePercent, PlayCircle, Users } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

export function BentoCourses({ whatsappUrl = "https://wa.me/9647739790043" }) {
  const courses = [
    {
      title: "کۆرسی فوول ستاک بە ژیری دەستکرد (AI)",
      desc: "فێربوونی دروستکردنی وێبسایت، ئەپ و سیستم بە نوێترین تەکنەلۆژیای سەردەم و AI",
      badge: "تۆمارکردن کراوەیە • +١٥٠ فێرخواز",
      icon: Cpu,
      img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
      tags: ["AI Agents", "Full Stack", "Cloud DB"],
      waMsg: "سڵاو، دەمەوێت بەشداری لە کۆرسی فوول ستاک بە AI بکەم",
    },
    {
      title: "کۆرسی ئەدڤانسی سپۆنسەرکردن",
      desc: "شارەزابوونی تەواوی نهێنییەکانی ڕێکلامی بەهێز بۆ هەموو پلاتفۆرمەکان بە سیستەمی CBO",
      badge: "ئاستی پێشکەوتوو • +١٠٠ فێرخواز",
      icon: BarChart3,
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      tags: ["Pixel Setup", "Targeting", "Scaling"],
      waMsg: "سڵاو، دەمەوێت بەشداری لە کۆرسی ئەدڤانسی سپۆنسەرکردن بکەم",
    },
    {
      title: "کۆرسی هەرزانکردنی فەرمیی سۆشیاڵ میدیا",
      desc: "ڕێگە یاسایی و فەرمییەکان بۆ دەستکەوتنی باشترین ئۆفەر و کرێدیت",
      badge: "ڕێگەی فەرمی • +٥٠ فێرخواز",
      icon: BadgePercent,
      img: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=900&q=80",
      tags: ["Official Credits", "Cost Optimization", "Ad Safety"],
      waMsg: "سڵاو، دەمەوێت بەشداری لە کۆرسی هەرزانکردنی فەرمیی سۆشیاڵ میدیا بکەم",
    },
  ];

  return (
    <section id="section-courses" className="mb-16">
      <div className="mb-8">
        <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-bold text-white mb-2">
          <span className="w-1 h-6 rounded-full bg-gradient-to-b from-orange-500 to-amber-500 shadow-[0_0_12px_rgba(249,115,22,0.6)]" />
          <span>ماستەرکلاس و کۆرسە تایبەتەکان</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-400">
          فێربوونی پراکتیکی بۆ ئاستی نێودەوڵەتی بە نوێترین ستاندارد
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {courses.map((course) => {
          const Icon = course.icon;
          return (
            <SpotlightCard key={course.title} className="group">
              <div className="relative h-52 overflow-hidden bg-[#09090b]">
                <img
                  src={course.img}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

                <span className="absolute top-4 start-4 w-11 h-11 rounded-xl bg-slate-900/85 border border-orange-500/40 flex items-center justify-center text-orange-400 backdrop-blur-md shadow-lg shadow-orange-500/15">
                  <Icon className="w-5 h-5" />
                </span>

                <span className="absolute top-4 end-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/40 text-xs font-semibold text-orange-400 backdrop-blur-md shadow-[0_0_12px_rgba(249,115,22,0.2)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316]" />
                  <span>{course.badge}</span>
                </span>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/[0.05] border border-white/10 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                  {course.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-5">
                  {course.desc}
                </p>

                {/* Sleek Neon Outline Pill Button */}
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={`${whatsappUrl}?text=${encodeURIComponent(course.waMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-orange-500/10 border border-orange-500/50 hover:bg-orange-500/20 hover:border-orange-500 transition-all shadow-[0_0_16px_rgba(249,115,22,0.2)]"
                >
                  <PlayCircle className="w-4 h-4 text-orange-400" />
                  <span>بەشداریکردن لە کۆرس</span>
                </motion.a>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}

export default BentoCourses;
