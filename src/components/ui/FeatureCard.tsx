import { ArrowRight, Check } from "lucide-react";
import type { FeatureCardData } from "../../types";

interface FeatureCardProps {
  data: FeatureCardData;
}

export default function FeatureCard({ data }: FeatureCardProps) {
  // CSS variables spotlight handler - runs on the compositor thread with zero React re-renders
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="bg-[#212121] rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full border border-white/5 group hover:border-primary/20 transition-all duration-300 relative overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.3)] select-none"
    >
      {/* Hover Spotlight Overlay - CSS variable driven */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(350px circle at var(--x, 0px) var(--y, 0px), rgba(222, 219, 200, 0.08), transparent 80%)`,
        }}
      />

      {/* Card Content wrapper to sit above spotlight overlay */}
      <div className="space-y-6 relative z-20">
        {/* Top Icon */}
        <div className="w-10 h-10 sm:w-12 sm:h-12 overflow-hidden rounded-xl bg-black/20 flex items-center justify-center">
          <img
            src={data.icon}
            alt={data.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title and Number */}
        <div>
          <span className="text-gray-500 text-xs sm:text-sm font-medium mb-1 block">
            {data.number}
          </span>
          <h3 className="text-[#E1E0CC] text-lg sm:text-xl md:text-2xl font-normal leading-tight">
            {data.title}
          </h3>
        </div>

        {/* Checklist */}
        <ul className="space-y-3">
          {data.checklist.map((item, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span className="text-primary mt-0.5 flex-shrink-0">
                <Check className="w-4 h-4" />
              </span>
              <span className="text-gray-400 text-xs sm:text-sm leading-snug">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Learn More Link */}
      <a
        href="#"
        className="flex items-center gap-1.5 text-primary hover:text-white text-xs sm:text-sm font-medium transition-colors w-fit pt-6 relative z-20"
      >
        <span>Learn more</span>
        <ArrowRight className="w-4 h-4 -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  );
}
