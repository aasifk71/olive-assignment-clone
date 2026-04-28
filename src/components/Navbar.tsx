import { ArrowRight, ChevronDown } from "lucide-react";

export default function Navbar() {
  const links = ["Solutions", "Features", "Pricing", "Blog", "Restaurants", "Food"];

  return (
    <nav className="flex items-center justify-between px-6 md:px-12 py-6 max-w-[1440px] mx-auto w-full">
      
      {/* Brand Logo Section */}
      <div className="flex items-center gap-2 cursor-pointer group">
        <div className="relative w-9 h-9">
          {/* Stylized Olive Logo SVG */}
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform group-hover:scale-110 transition-transform">
            <circle cx="20" cy="20" r="20" fill="#84a424" />
            <path 
              d="M20 13C16.134 13 13 16.134 13 20C13 23.866 16.134 27 20 27C23.866 27 27 23.866 27 20C27 16.134 23.866 13 20 13ZM20 23C18.3431 23 17 21.6569 17 20C17 18.3431 18.3431 17 20 17C21.6569 17 23 18.3431 23 20C23 21.6569 21.6569 23 20 23Z" 
              fill="white" 
            />
            <path 
              d="M22 8.5L24.5 5" 
              stroke="white" 
              strokeWidth="2.5" 
              strokeLinecap="round"
            />
          </svg>
        </div>
        <span className="text-2xl font-bold text-brand-olive tracking-tighter">olive</span>
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden lg:flex items-center gap-9 text-[15px] font-semibold text-gray-600">
        {links.map((link) => (
          <div 
            key={link} 
            className="flex items-center gap-1.5 cursor-pointer hover:text-brand-dark transition-colors duration-200"
          >
            {link} 
            {["Solutions", "Blog", "Food"].includes(link) && (
              <ChevronDown size={14} className="mt-0.5 opacity-60" />
            )}
          </div>
        ))}
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-5 md:gap-9">
        <button className="text-[15px] font-bold text-brand-dark hover:opacity-70 transition-opacity">
          Sign in
        </button>
        <button className="bg-brand-dark text-white px-7 py-3 rounded-full flex items-center gap-2 text-[15px] font-bold hover:bg-black hover:shadow-lg transition-all duration-300">
          Get Olive 
          <ArrowRight size={18} strokeWidth={2.5} />
        </button>
      </div>
    </nav>
  );
}