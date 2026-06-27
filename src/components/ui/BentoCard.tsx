import { useState, useRef, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import type { WorkCardData } from "../../types";

interface BentoCardProps {
  data: WorkCardData;
}

export default function BentoCard({ data }: BentoCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const statRef = useRef<HTMLDivElement>(null);

  // Lazy loading state using IntersectionObserver
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const activeEl = data.variant === "stat" ? statRef.current : cardRef.current;
    if (!activeEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect(); // Keep loaded once visible
        }
      },
      { rootMargin: "200px" } // Preload slightly before appearing
    );

    observer.observe(activeEl);
    return () => observer.disconnect();
  }, [data.variant]);

  // CSS variables spotlight handler - runs on the compositor thread with zero React re-renders
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  if (data.variant === "stat") {
    return (
      <div
        ref={statRef}
        onMouseMove={handleMouseMove}
        className="bg-[#101010] rounded-2xl border border-white/5 flex flex-col items-center justify-center text-center p-6 h-full w-full relative overflow-hidden group shadow-[0_4px_20px_rgba(0,0,0,0.3)] cursor-default select-none"
      >
        {/* Subtle background noise overlay */}
        <div className="bg-noise absolute inset-0 opacity-[0.05] pointer-events-none z-0" />

        {/* Hover Spotlight Overlay - CSS variable driven */}
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(280px circle at var(--x, 0px) var(--y, 0px), rgba(222, 219, 200, 0.07), transparent 80%)`,
          }}
        />

        {/* Stat Value */}
        <span className="font-serif italic text-primary text-4xl sm:text-5xl md:text-6xl mb-2 block select-none transition-transform duration-500 group-hover:scale-105 z-20">
          {data.stat?.value}
        </span>

        {/* Stat Label */}
        <span className="text-gray-400 text-[10px] sm:text-xs tracking-widest uppercase max-w-[180px] leading-snug px-4 z-20">
          {data.stat?.label}
        </span>
      </div>
    );
  }

  return (
    <a
      ref={cardRef}
      href={data.link || "#"}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      className="relative rounded-2xl overflow-hidden bg-[#212121] h-full w-full group border border-white/5 hover:border-primary/20 transition-all duration-300 flex flex-col justify-end p-6 select-none shadow-[0_4px_25px_rgba(0,0,0,0.4)]"
    >
      {/* Media (Video or Image) container — no per-card scroll hook, simple CSS transition on hover */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        {isInView ? (
          data.variant === "video" && data.mediaUrl ? (
            <video
              src={data.mediaUrl}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute -top-[4%] left-0 w-full h-[108%] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            data.mediaUrl && (
              <img
                src={data.mediaUrl}
                alt={data.title || "Project screenshot"}
                loading="lazy"
                className="absolute -top-[4%] left-0 w-full h-[108%] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            )
          )
        ) : (
          <div className="absolute inset-0 bg-[#161616]" />
        )}
      </div>

      {/* Hover Spotlight Overlay - CSS variable driven */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(350px circle at var(--x, 0px) var(--y, 0px), rgba(222, 219, 200, 0.09), transparent 80%)`,
        }}
      />

      {/* Gradient Overlay */}
      <div className="bg-gradient-to-t from-black/85 via-black/20 to-transparent absolute inset-0 z-10 transition-all duration-500 group-hover:from-black/90 pointer-events-none" />

      {/* Index Number (Instrument Serif italic) */}
      <span className="absolute top-4 left-4 text-primary/40 font-serif italic text-sm z-20">
        {data.index}
      </span>

      {/* View Project Arrow Icon */}
      <div className="absolute bottom-6 right-6 text-primary z-20">
        <ArrowRight className="w-5 h-5 -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>

      {/* Content wrapper */}
      <div className="relative z-20 flex flex-col gap-2 max-w-[calc(100%-2rem)]">
        {/* Title */}
        <h3 className="text-[#E1E0CC] text-base sm:text-lg font-medium tracking-tight">
          {data.title}
        </h3>

        {/* Tags (fade-in on hover) */}
        {data.tags && data.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300">
            {data.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-primary/20 px-2 py-0.5 text-[9px] sm:text-[10px] text-primary/70 bg-black/40 backdrop-blur-[2px] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </a>
  );
}
