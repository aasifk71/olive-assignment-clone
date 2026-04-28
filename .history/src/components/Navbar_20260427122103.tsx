import { ArrowRight, ChevronDown } from "lucide-react";

export default function Navbar() {
  const links = ["Solutions", "Features", "Pricing", "Blog", "Restaurants", "Food"];
  return (
    <nav className="flex items-center justify-between px-6 md:px-12 py-6 max-w-[1440px] mx-auto w-full">
      <div className="flex items-center gap-1.5">
        <div className="w-8 h-8 bg-brand-olive rounded-full flex items-center justify-center text-white text-xs">🫒</div>
        <span className="text-2xl font-bold text-brand-olive tracking-tighter">olive</span>
      </div>
      <div className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-gray-600">
        {links.map(link => (
          <div key={link} className="flex items-center gap-1 cursor-pointer hover:text-black transition-colors">
            {link} {["Solutions", "Blog", "Food"].includes(link) && <ChevronDown size={14} />}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-6">
        <button className="text-sm font-bold text-brand-dark">Sign in</button>
        <button className="bg-brand-dark text-white px-6 py-3 rounded-full flex items-center gap-2 text-sm font-bold hover:bg-opacity-90 transition-all">
          Get Olive <ArrowRight size={18} />
        </button>
      </div>
    </nav>
  );
}