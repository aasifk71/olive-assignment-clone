"use client";
import { motion } from "framer-motion";

export default function PhoneMockup() {
  return (
    <div className="relative w-full max-w-6xl mx-auto mt-20 flex justify-center items-center h-[650px] overflow-visible">
      
      {/* LEFT FADED CARD */}
      <div className="absolute left-0 md:left-20 opacity-20 scale-75 blur-[1px] hidden lg:block transform -translate-x-1/2">
        <div className="w-72 h-[480px] bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
           <div className="w-full h-1/2 bg-gray-50 flex items-center justify-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full animate-pulse" />
           </div>
        </div>
      </div>

      {/* CENTER IPHONE MOCKUP */}
      <motion.div 
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-[320px] h-[640px] bg-white rounded-[3.5rem] border-[10px] border-gray-50 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden"
      >
        {/* Dynamic Island / Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-20" />

        {/* Content Area */}
        <div className="h-full flex flex-col">
          {/* Top Image Section */}
          <div className="w-full h-[320px] bg-[#F9F9F7] flex items-center justify-center p-8">
            <img 
              src="https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=800&auto=format&fit=crop" 
              alt="Honey Mamas Cacao Bar" 
              className="w-full h-full object-contain mix-blend-multiply"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/400x400/84a424/white?text=Product+Image";
              }}
            />
          </div>

          {/* Text Section */}
          <div className="p-6 pt-8 text-left bg-white flex-grow">
            <h3 className="text-[22px] font-bold text-brand-dark leading-tight tracking-tight">
              Cacao-nectar Bar, Oregon Peppermint
            </h3>
            <p className="text-sm text-gray-400 mt-2 font-semibold">
              Honey Mama&apos;s
            </p>

            {/* Ingredients Safety Badge (Visual Polish) */}
            <div className="mt-10 p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
              <span className="text-xs font-bold text-brand-dark uppercase tracking-wider">Ingredients</span>
              <div className="flex items-center gap-1.5">
                 <div className="w-2 h-2 bg-green-500 rounded-full" />
                 <span className="text-xs font-bold text-green-600">SAFE</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* RIGHT FADED CARD */}
      <div className="absolute right-0 md:right-20 opacity-20 scale-75 blur-[1px] hidden lg:block transform translate-x-1/2">
        <div className="w-72 h-[480px] bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
           <div className="w-full h-1/2 bg-gray-50 flex items-center justify-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full animate-pulse" />
           </div>
        </div>
      </div>

    </div>
  );
}