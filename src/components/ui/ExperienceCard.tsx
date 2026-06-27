import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { useIsMobile } from "../../hooks/useIsMobile";
import type { ExperienceItem } from "../../types";

interface ExperienceCardProps {
  data: ExperienceItem;
  index: number;
  isLast: boolean;
}

export default function ExperienceCard({ data, index, isLast }: ExperienceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isMobile = useIsMobile();
  const [isInView, setIsInView] = useState(false);

  // Viewport tracking for play/pause video optimization
  useEffect(() => {
    if (!cardRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "100px" }
    );
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  // Active play/pause control on video based on visibility
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isInView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isInView]);

  // CSS variables spotlight handler - runs on compositor thread with zero React re-renders
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  // Calculate dynamic sticky top offset: 80px (top-20) + index * 16px (1rem offset)
  // On desktop it's top-28 (112px) + index * 16px
  const desktopTop = 112 + index * 16;
  const mobileTop = 80 + index * 16;
  const stickyTop = isMobile ? `${mobileTop}px` : `${desktopTop}px`;

  // Scale and opacity transformations (no transformation for the last card)
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, isLast ? 1 : (isMobile ? 0.92 : 0.88)]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    [1, isLast ? 1 : 0.35]
  );

  return (
    <div
      ref={cardRef}
      style={{
        zIndex: index + 1,
        top: stickyTop,
      }}
      className="sticky w-full h-screen flex flex-col justify-start"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        style={{
          scale,
          opacity,
        }}
        className="max-w-4xl w-full mx-auto h-[65vh] md:h-[60vh] bg-[#101010] rounded-2xl md:rounded-[2rem] p-6 md:p-10 border-t border-primary/10 border-x border-b border-white/5 flex flex-col justify-between shadow-[0_-20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden group select-none"
      >
        {/* Background Video - permanently mounted, play/pause driven */}
        {data.videoUrl && (
          <video
            ref={videoRef}
            src={data.videoUrl}
            loop
            muted
            playsInline
            preload="metadata"
            className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-700 pointer-events-none ${
              isInView ? "opacity-25" : "opacity-0"
            }`}
          />
        )}

        {/* Video Dark Overlay for readability */}
        <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

        {/* Hover Spotlight Overlay - CSS variable driven */}
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(400px circle at var(--x, 0px) var(--y, 0px), rgba(222, 219, 200, 0.08), transparent 80%)`,
          }}
        />

        {/* Text Content - raised to sit above video */}
        <div className="space-y-6 md:space-y-8 flex-grow overflow-y-auto pr-1 relative z-20">
          {/* Header row */}
          <div className="flex justify-between items-start w-full">
            <span className="font-serif italic text-primary/40 text-sm md:text-base">
              {data.index}
            </span>
            <div className="flex items-center gap-3">
              {data.isCurrent && (
                <div className="flex items-center gap-1.5 bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  <span className="text-[10px] font-medium text-primary/80 uppercase tracking-wider">
                    Currently here
                  </span>
                </div>
              )}
              <span className="text-gray-500 text-xs sm:text-sm font-medium">
                {data.period}
              </span>
            </div>
          </div>

          {/* Role + Company Info */}
          <div>
            <h3 className="text-2xl md:text-4xl font-bold text-primary tracking-tight">
              {data.role}
            </h3>
            <span className="font-serif italic text-primary/80 text-lg md:text-2xl mt-1 block">
              {data.company}
            </span>
          </div>

          {/* Achievements */}
          <ul className="space-y-3.5">
            {data.achievements.map((achievement, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-primary mt-1 flex-shrink-0">
                  <Check className="w-4 h-4" />
                </span>
                <span className="text-gray-400 text-sm md:text-base leading-relaxed">
                  {achievement}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech tags - raised to sit above video */}
        <div className="flex flex-wrap gap-1.5 pt-6 border-t border-white/5 flex-shrink-0 relative z-20">
          {data.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-primary/20 px-2.5 py-0.5 text-[10px] text-primary/70 select-none hover:border-primary/40 hover:text-primary transition-colors duration-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
