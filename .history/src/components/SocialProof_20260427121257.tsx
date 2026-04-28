export default function SocialProof() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2.5">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="w-9 h-9 rounded-full border-2 border-brand-bg bg-gray-200 overflow-hidden shadow-sm">
            <img src={`https://i.pravatar.cc/100?u=${i*20}`} alt="user" className="w-full h-full object-cover" />
          </div>
        ))}
        <div className="w-9 h-9 rounded-full border-2 border-brand-bg bg-[#DDE2D3] flex items-center justify-center text-[11px] font-bold text-brand-dark">
          3k+
        </div>
      </div>
      <p className="text-[13px] font-semibold text-gray-500/80">
        Trusted by thousands of healthy families
      </p>
    </div>
  );
}