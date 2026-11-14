import React, { useState } from "react";
import Hero from "./Hero";
import BentoServices from "./BentoServices";
import BentoCourses from "./BentoCourses";
import CampaignDashboard from "./CampaignDashboard";
import PaymentTabs from "./PaymentTabs";
import FloatingDock from "./FloatingDock";
import Footer from "./Footer";
import { X, Check } from "lucide-react";

export function OrangeTechApp() {
  const [activeTab, setActiveTab] = useState("all");
  const [lightboxImg, setLightboxImg] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const tabs = [
    { id: "all", label: "هەموو" },
    { id: "services", label: "خزمەتگوزارییەکان" },
    { id: "courses", label: "کۆرسەکان" },
    { id: "feedbacks", label: "ئەنجام و فیدباک" },
    { id: "payments", label: "پارەدان" },
  ];

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#cbd5e1] font-sans antialiased overflow-x-hidden" dir="rtl">
      {/* Background Cyber Mesh & Ambient Radial Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 15%, #000 35%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 15%, #000 35%, transparent 80%)",
          }}
        />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[520px] bg-orange-500/20 rounded-full blur-[140px]" />
        <div className="absolute top-[35%] -right-40 w-[500px] h-[500px] bg-orange-600/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-20 -left-40 w-[450px] h-[450px] bg-amber-500/15 rounded-full blur-[140px]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Hero Section */}
        <Hero />

        {/* Section Filter Tabs */}
        <nav className="flex items-center justify-start sm:justify-center gap-1.5 p-1.5 rounded-full bg-[#0d111c]/80 border border-white/[0.08] backdrop-blur-xl max-w-xl mx-auto mb-12 overflow-x-auto shadow-2xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-4 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white shadow-md shadow-orange-500/30 font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Content Blocks */}
        {(activeTab === "all" || activeTab === "services") && <BentoServices />}
        {(activeTab === "all" || activeTab === "courses") && <BentoCourses />}
        {(activeTab === "all" || activeTab === "feedbacks") && (
          <CampaignDashboard onImageClick={(src, caption) => setLightboxImg({ src, caption })} />
        )}
        {(activeTab === "all" || activeTab === "payments") && (
          <PaymentTabs onCopyToast={showToast} />
        )}

        {/* Footer & Bio */}
        <Footer />
      </div>

      {/* macOS Floating Navigation Dock */}
      <FloatingDock />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#0d111c]/90 border border-orange-500/40 text-white text-xs sm:text-sm font-semibold backdrop-blur-xl shadow-2xl shadow-orange-500/20 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-xl max-h-[90vh] p-3 rounded-3xl bg-[#0d111c] border border-white/10 shadow-2xl flex flex-col items-center"
          >
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-4 end-4 w-9 h-9 rounded-full bg-white/10 hover:bg-orange-500/30 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.caption}
              className="max-h-[75vh] w-auto object-contain rounded-2xl"
            />
            <p className="text-sm font-medium text-slate-300 mt-3 text-center">
              {lightboxImg.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrangeTechApp;
