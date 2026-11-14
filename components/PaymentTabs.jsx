import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, AlertCircle } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

export function PaymentTabs({ onCopyToast }) {
  const [activeTab, setActiveTab] = useState("fib");
  const [copied, setCopied] = useState(false);

  const phone = "0751 545 3655";

  const handleCopy = () => {
    navigator.clipboard.writeText("07515453655");
    setCopied(true);
    if (onCopyToast) onCopyToast("ژمارەکە بە سەرکەوتوویی کۆپیکرا!");
    setTimeout(() => setCopied(false), 2000);
  };

  const methods = {
    fib: {
      name: "بانکی یەکەمی عێراق (FIB)",
      logo: "assets/fib.png",
      qr: "assets/payments/qr-fib.jpg",
      ref: "PQ4R-XN5K-BEZE",
      caption: "FIB Bank",
    },
    fastpay: {
      name: "FastPay (فاست پەی)",
      logo: "assets/fastpay.png",
      qr: "assets/payments/qr-fastpay.png",
      ref: "Orange Tech FastPay",
      caption: "FastPay",
    },
    qi: {
      name: "Qi Card (ماستەرکارد)",
      logo: "assets/qi-card.png",
      qr: "assets/payments/qr-qi.png",
      ref: "SHAZIAR WASHYAR",
      caption: "Qi Card",
    },
  };

  const current = methods[activeTab];

  return (
    <section id="section-payments" className="max-w-xl mx-auto mb-16 px-4">
      <div className="text-center mb-6">
        <h2 className="flex items-center justify-center gap-3 text-2xl sm:text-3xl font-bold text-white mb-2">
          <span className="w-1 h-6 rounded-full bg-gradient-to-b from-orange-500 to-amber-500 shadow-[0_0_12px_rgba(249,115,22,0.6)]" />
          <span>ڕێگاکانی پارەدان و حەواڵە</span>
        </h2>
      </div>

      {/* Upfront payment alert */}
      <div className="p-3.5 rounded-2xl bg-orange-500/10 border border-orange-500/25 text-orange-200 text-xs sm:text-sm leading-relaxed mb-6 backdrop-blur-md flex items-start gap-2.5">
        <AlertCircle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
        <span>
          ⚠️ تکایە پێشەکی پارە وەردەگیرێت بۆ زۆربەی کارەکان، بۆیە وێنەی وەسڵەکەت لەگەڵ داواکارییەکەت بنێرە.
        </span>
      </div>

      {/* Segmented Switcher */}
      <div className="flex items-center justify-center p-1.5 rounded-full bg-[#0d111c]/90 border border-white/10 mb-6 gap-1 shadow-lg">
        {Object.entries(methods).map(([key, data]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex-1 py-2 px-4 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              activeTab === key
                ? "bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white shadow-md shadow-orange-500/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {data.caption}
          </button>
        ))}
      </div>

      {/* Active Panel Card */}
      <SpotlightCard className="p-6 sm:p-8 flex flex-col items-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col items-center w-full"
          >
            <img src={current.logo} alt={current.name} className="w-16 h-16 object-contain mb-3" />
            <h3 className="font-bold text-base sm:text-lg text-white mb-2">{current.name}</h3>

            {/* Framed QR Code with Cyber Corner Brackets */}
            <div className="relative p-3.5 bg-white rounded-2xl shadow-2xl my-3">
              <div className="absolute top-1 start-1 w-3.5 h-3.5 border-t-2 border-s-2 border-orange-500 rounded-tl" />
              <div className="absolute top-1 end-1 w-3.5 h-3.5 border-t-2 border-e-2 border-orange-500 rounded-tr" />
              <div className="absolute bottom-1 start-1 w-3.5 h-3.5 border-b-2 border-s-2 border-orange-500 rounded-bl" />
              <div className="absolute bottom-1 end-1 w-3.5 h-3.5 border-b-2 border-e-2 border-orange-500 rounded-br" />
              <img src={current.qr} alt={`${current.name} QR`} className="w-40 h-40 object-contain rounded-lg" />
            </div>

            <p className="text-xs font-mono text-slate-400 mb-2" dir="ltr">{current.ref}</p>
            <p className="text-xl font-mono font-bold tracking-wider text-orange-400 mb-5" dir="ltr">{phone}</p>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-slate-200 bg-white/[0.04] border border-white/[0.1] backdrop-blur-md hover:border-orange-500/40 hover:text-white transition-all shadow-lg"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">کۆپی کرا!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400" />
                  <span>کۆپیکردنی ژمارە</span>
                </>
              )}
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </SpotlightCard>
    </section>
  );
}

export default PaymentTabs;
