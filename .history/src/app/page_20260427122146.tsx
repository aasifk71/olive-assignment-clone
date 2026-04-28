import Navbar from "@/components/Navbar";
import SocialProof from "@/components/SocialProof";
import PhoneMockup from "@/components/PhoneMockup";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="flex flex-col items-center pt-12 px-4 text-center">
        <SocialProof />
        
        <h1 className="mt-8 text-5xl md:text-[86px] font-serif font-medium leading-[1] text-brand-dark max-w-4xl tracking-tight">
          The Safest Way to <br className="hidden md:block" /> Shop for Groceries
        </h1>

        <p className="mt-8 text-gray-500 max-w-xl text-lg md:text-[20px] leading-relaxed font-medium">
          Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients from Your Family&apos;s Diet and Get Expert-Backed Food Insights
        </p>

        <button className="mt-10 bg-brand-dark text-white px-8 py-4 rounded-2xl flex items-center gap-3 hover:bg-black transition-all shadow-lg">
          <span className="text-2xl"></span>
          <span className="font-bold">Download for iOS</span>
        </button>

        <PhoneMockup />
      </section>
    </main>
  );
}