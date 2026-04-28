"use client";
import { motion } from "framer-motion";

export default function PhoneMockup() {
  return (
    <div className="relative w-full max-w-6xl mx-auto mt-20 flex justify-center items-center h-[700px] overflow-visible">
      
      {/* LEFT FADED CARD (Subtle background element) */}
      <div className="absolute left-0 md:left-24 opacity-10 scale-75 blur-[2px] hidden lg:block transform -translate-x-1/2">
        <div className="w-72 h-[480px] bg-white rounded-[2.5rem] shadow-xl border border-gray-200" />
      </div>

      {/* CENTER IPHONE MOCKUP */}
      <motion.div 
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        /* Added border-gray-200 and a deeper shadow here */
        className="relative z-10 w-[315px] h-[630px] bg-white rounded-[3.5rem] border-[12px] border-gray-200 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.2)] overflow-hidden outline outline-1 outline-gray-300/50"
      >
        {/* The Mute Switch / Buttons (Hardware details to make it look real) */}
        <div className="absolute left-[-12px] top-24 w-[3px] h-8 bg-gray-300 rounded-r-sm" />
        <div className="absolute left-[-12px] top-40 w-[3px] h-12 bg-gray-300 rounded-r-sm" />
        
        {/* Dynamic Island / Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-26 h-7 bg-black rounded-full z-20 flex items-center justify-end px-3">
            <div className="w-1.5 h-1.5 bg-blue-900/30 rounded-full" /> {/* Camera lens detail */}
        </div>

        {/* Inner Screen Content */}
        <div className="h-full flex flex-col bg-white">
          {/* Top Image Section */}
          <div className="w-full h-[340px] bg-[#F4F4F2] flex items-center justify-center p-8">
            <img 
              src="https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=800&auto=format&fit=crop" 
              alt="Honey Mamas Cacao Bar" 
              className="w-full h-full object-contain mix-blend-multiply transition-transform hover:scale-110 duration-500"
            />
          </div>

          {/* Product Info Section */}
          <div className="p-7 text-left flex-grow border-t border-gray-100">
            <h3 className="text-[23px] font-bold text-brand-dark leading-tight tracking-tight">
              Cacao-nectar Bar, Oregon Peppermint
            </h3>
            <p className="text-sm text-gray-500 mt-2 font-bold uppercase tracking-wider">
              Honey Mama&apos;s
            </p>

            {/* Mock Safety Rating UI */}
            <div className="mt-10 p-4 rounded-2xl bg-[#fcfefb] border border-gray-200 shadow-sm flex items-center justify-between">
              <span className="text-[11px] font-black text-brand-dark uppercase tracking-widest">Ingredients</span>
              <div className="flex items-center gap-2">
                 <div className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                 <span className="text-[11px] font-black text-green-600 tracking-widest uppercase">Safe</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* RIGHT FADED CARD */}
      <div className="absolute right-0 md:right-24 opacity-10 scale-75 blur-[2px] hidden lg:block transform translate-x-1/2">
        <div className="w-72 h-[480px] bg-white rounded-[2.5rem] shadow-xl border border-gray-200" />
      </div>

    </div>
  );
}