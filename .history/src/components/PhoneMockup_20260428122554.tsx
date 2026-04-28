"use client";
import { motion } from "framer-motion";

export default function PhoneMockup() {
  return (
    <div className="relative w-full max-w-5xl mx-auto mt-20 flex justify-center items-center h-[500px]">
      {/* Background Cards (Blurred/Faded) */}
      <div className="absolute left-10 md:left-20 opacity-10 scale-75 blur-sm hidden sm:block">
        <div className="w-64 h-80 bg-white rounded-3xl border border-gray-200" />
      </div>
      <div className="absolute right-10 md:right-20 opacity-10 scale-75 blur-sm hidden sm:block">
        <div className="w-64 h-80 bg-white rounded-3xl border border-gray-200" />
      </div>

      {/* Main Center Phone */}
      <motion.div 
        initial={{ y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-[300px] h-[550px] bg-white rounded-[3rem] border-[10px] border-gray-100 shadow-2xl overflow-hidden"
      >
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full" />
        <div className="p-4 pt-14">
          <div className="rounded-2xl overflow-hidden aspect-square mb-6 bg-gray-50 border border-gray-100">
             <img 
              src="https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=800&auto=format&fit=crop" 
              alt="Honey Mamas Cacao Bar" 
              className="w-full h-full object-contain mix-blend-multiply transition-transform hover:scale-110 duration-500"
            />
          </div>
          <h3 className="text-lg font-bold text-brand-dark leading-tight">Cacao-nectar Bar, Oregon Peppermint</h3>
          <p className="text-sm text-gray-500 mt-1 font-medium">Honey Mama&apos;s</p>
        </div>
      </motion.div>
    </div>
  );
}