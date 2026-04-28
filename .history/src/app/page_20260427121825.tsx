import Navbar from "@/components/Navbar";
import SocialProof from "@/components/SocialProof";
import PhoneMockup from "@/components/PhoneMockup";

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-16 pb-24 px-4 w-full flex flex-col items-center text-center">
        
        <SocialProof />

        <h1 className="mt-10 text-5xl md:text-[82px] font-serif font-medium leading-[1.05] text-brand-dark max-w-4xl tracking-tight">
          The Safest Way to <br className="hidden md:block" /> Shop for Groceries
        </h1>

        <p className="mt-8 text-gray-500 max-w-[600px] text-lg md:text-[19px] leading-relaxed font-medium">
          Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients 
          from Your Family&apos;s Diet and Get Expert-Backed Food Insights
        </p>

        {/* Apple Button */}
        <button className="mt-10 bg-brand-dark text-white px-8 py-4 rounded-2xl flex items-center gap-3 hover:scale-105 transition-all duration-300 shadow-xl shadow-brand-dark/10">
          <span className="text-2xl"></span>
          <div className="flex flex-col items-start leading-none">
            <span className="text-[14px] font-bold">Download for iOS</span>
          </div>
        </button>

        {/* Visual Mockup Area */}
        <PhoneMockup />
        
      </section>
    </main>
  );
}