import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send, Home } from "lucide-react";

export function FloatingDock({
  whatsappUrl = "https://wa.me/9647739790043",
  telegramUrl = "https://t.me/+9647739790043",
}) {
  const [activeTab, setActiveTab] = useState("home");

  const items = [
    {
      id: "whatsapp",
      label: "واتسئاپ",
      icon: MessageCircle,
      href: whatsappUrl,
      external: true,
      color: "hover:text-emerald-400 hover:drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]",
    },
    {
      id: "telegram",
      label: "تێلێگرام",
      icon: Send,
      href: telegramUrl,
      external: true,
      color: "hover:text-sky-400 hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]",
    },
    {
      id: "home",
      label: "سەرەتا",
      icon: Home,
      href: "#home",
      external: false,
      color: "text-orange-400 drop-shadow-[0_0_8px_rgba(249,115,22,0.7)]",
    },
  ];

  return (
    <motion.nav
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center gap-6 sm:gap-8 px-6 sm:px-8 py-2.5 rounded-full bg-[#09090b]/80 border border-white/[0.12] backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
      aria-label="Floating Navigation Dock"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <motion.a
            key={item.id}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            onClick={() => {
              setActiveTab(item.id);
              if (!item.external) {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`flex flex-col items-center gap-1 text-slate-400 transition-colors ${item.color}`}
          >
            <Icon className="w-5 h-5 sm:w-5 sm:h-5 transition-transform" />
            <span className="text-[10px] sm:text-xs font-semibold">{item.label}</span>
          </motion.a>
        );
      })}
    </motion.nav>
  );
}

export default FloatingDock;
