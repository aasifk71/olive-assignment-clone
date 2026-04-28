import { ArrowRight, ChevronDown } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 md:px-12 py-6 max-w-[1440px] mx-auto w-full">
      {/* Logo */}
      <div className="flex items-center gap-1.5 cursor-pointer">
        <div className="w-8 h-8 bg-brand-olive rounded-full flex items-center justify-center text-white text-sm">🫒</div>
        <span className="text-2xl font-bold text-brand-olive tracking-tight">olive</span>
      </div>

      {/* Center Links */}
      <div className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-gray-600">
        <div className="flex items-center gap-1 cursor-pointer">Solutions <ChevronDown size={14} /></div>
        <div className="cursor-pointer">Features</div>
        <div className="cursor-pointer">Pricing</div>
        <div className="flex items-center gap-1 cursor-pointer">Blog <ChevronDown size={14} /></div>
        <div className="cursor-pointer">Restaurants</div>
        <div className="flex items-center gap-1 cursor-pointer">Food <ChevronDown size={14} /></div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4 md:gap-8">
        <button className="text-sm font-bold text-brand-dark">Sign in</button>
        <button className="bg-brand-dark text-white px-6 py-3 rounded-full flex items-center gap-2 text-sm font-bold hover:opacity-90 transition-all">
          Get Olive <ArrowRight size={18} />
        </button>
      </div>
    </nav>
  );
}