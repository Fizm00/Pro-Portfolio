import { useRef, Fragment, useState, useEffect } from "react";
import {
  Sparkle,
  ArrowUpRight,
  Figma,
  Framer,
  Palette,
  PenTool,
  Layers,
  Type,
  Aperture,
  Chrome,
  Camera,
  Brush,
  Box,
  Wand2,
} from "lucide-react";
import { CTA_CONTENT, EXPERIENCE_CONTENT } from "../../constants/content";

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const video3Ref = useRef<HTMLVideoElement>(null);

  // IntersectionObserver to detect when CtaSection enters/leaves the viewport
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "150px" } // Pre-trigger loading slightly before entering viewport
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Dynamically play/pause all 3 videos based on viewport visibility
  // This completely stops GPU resource drain when the user is scrolled away
  useEffect(() => {
    const videos = [video1Ref.current, video2Ref.current, video3Ref.current];
    if (isInView) {
      videos.forEach((video) => video?.play().catch(() => {}));
    } else {
      videos.forEach((video) => video?.pause());
    }
  }, [isInView]);

  // CSS variables spotlight handler - runs on the compositor thread with zero React re-renders
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  // Marquee configurations
  const row1Icons = [Figma, Framer, Palette, PenTool, Layers, Type, Aperture, Chrome];
  const row2Icons = [Camera, Brush, Box, Wand2, Figma, Framer, Type, Layers];

  const row1List = [...row1Icons, ...row1Icons];
  const row2List = [...row2Icons, ...row2Icons];

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative w-full bg-transparent text-white antialiased px-4 sm:px-6 md:px-10 lg:px-14 py-12 sm:py-16 md:py-20 lg:h-screen flex flex-col justify-between"
    >
      {/* Header Container */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-8 md:mb-12">
        <div className="max-w-3xl flex flex-col gap-3">
          <h2 className="text-[28px] sm:text-3xl md:text-4xl lg:text-[44px] leading-[1.15] font-normal tracking-tight text-white font-sans">
            {CTA_CONTENT.heading}
          </h2>
          <p className="text-sm md:text-[15px] leading-[1.6] text-white/60">
            {CTA_CONTENT.paragraph}
          </p>
        </div>
        <a
          href={`mailto:${CTA_CONTENT.email}`}
          className="liquid-glass inline-flex items-center justify-center rounded-full px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-white/90 hover:text-white transition-colors shrink-0"
        >
          {CTA_CONTENT.buttonLabel}
        </a>
      </div>

      {/* Grid Dashboard */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 min-h-0">
        
        {/* Column 1: Background Card */}
        <div
          onMouseMove={handleMouseMove}
          className="rounded-2xl bg-black p-6 md:p-8 flex flex-col justify-between min-h-[340px] lg:h-full relative overflow-hidden border border-white/5 group"
        >
          {/* Background Video (Permanently mounted to avoid layout mutation jank) */}
          <video
            ref={video1Ref}
            loop
            muted
            playsInline
            preload="metadata"
            className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-700 pointer-events-none ${
              isInView ? "opacity-40" : "opacity-0"
            }`}
          >
            <source
              src={CTA_CONTENT.col1BgVideoUrl}
              type="video/mp4"
            />
          </video>
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/20 z-0 pointer-events-none" />

          {/* Hover Spotlight Overlay - CSS variable driven */}
          <div
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
            style={{
              background: `radial-gradient(350px circle at var(--x, 0px) var(--y, 0px), rgba(222, 219, 200, 0.08), transparent 80%)`,
            }}
          />

          {/* Top Label */}
          <div className="relative z-10 flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-white/70">
            <Sparkle className="h-3 w-3" strokeWidth={1.5} />
            <span>Background</span>
            <Sparkle className="h-3 w-3" strokeWidth={1.5} />
          </div>

          {/* Bottom Timeline */}
          <div className="relative z-10 w-full mt-auto">
            <div className="grid grid-cols-[auto_auto_1fr_auto] gap-x-3 gap-y-3.5 items-center text-xs sm:text-[13px] text-white/80">
              {EXPERIENCE_CONTENT.items.map((item) => (
                <Fragment key={item.id}>
                  <div>{item.period.replace(" — Present", "-Now").replace(" — ", "-")}</div>
                  <div>
                    <Sparkle className="h-3 w-3 text-white/60" strokeWidth={1.5} />
                  </div>
                  <div className="font-medium">{item.role}</div>
                  <div className="text-right text-white/40">{item.company}</div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: Client Voice & Stats */}
        <div className="grid grid-cols-1 grid-rows-[auto_1fr] gap-4 md:gap-5 lg:h-full">
          {/* Client Voice Card */}
          <div
            onMouseMove={handleMouseMove}
            className="rounded-2xl bg-[#324444] p-5 md:p-6 noise-overlay flex flex-col justify-between gap-6 relative border border-white/5 group overflow-hidden"
          >
            {/* Hover Spotlight Overlay - CSS variable driven */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
              style={{
                background: `radial-gradient(350px circle at var(--x, 0px) var(--y, 0px), rgba(222, 219, 200, 0.08), transparent 80%)`,
              }}
            />

            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-white/70 justify-start relative z-20">
              <Sparkle className="h-3 w-3" strokeWidth={1.5} />
              <span>Client Voice</span>
            </div>
            <p className="text-[13px] sm:text-[13.5px] leading-[1.6] text-white/85 font-normal relative z-20">
              "{CTA_CONTENT.clientVoice.quote}"
            </p>
            <div className="text-xs text-white/65 relative z-20">
              <span className="font-semibold text-white">{CTA_CONTENT.clientVoice.author}</span>, {CTA_CONTENT.clientVoice.role}
            </div>
          </div>

          {/* Stats Card */}
          <div
            onMouseMove={handleMouseMove}
            className="rounded-2xl bg-black p-6 flex flex-col justify-between min-h-[200px] relative overflow-hidden border border-white/5 group"
          >
            {/* Background Video (Permanently mounted to avoid layout mutation jank) */}
            <video
              ref={video2Ref}
              loop
              muted
              playsInline
              preload="metadata"
              className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-700 pointer-events-none ${
                isInView ? "opacity-40" : "opacity-0"
              }`}
            >
              <source
                src={CTA_CONTENT.statsBgVideoUrl}
                type="video/mp4"
              />
            </video>
            <div className="absolute inset-0 bg-black/20 z-0 pointer-events-none" />

            {/* Hover Spotlight Overlay - CSS variable driven */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
              style={{
                background: `radial-gradient(350px circle at var(--x, 0px) var(--y, 0px), rgba(222, 219, 200, 0.08), transparent 80%)`,
              }}
            />

            <div className="relative z-10 my-auto text-center flex flex-col items-center">
              <span className="text-5xl sm:text-6xl md:text-7xl lg:text-[88px] font-light tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                {CTA_CONTENT.stats.value}
              </span>
            </div>
            <div className="relative z-10 text-center text-xs sm:text-sm text-white/85 font-medium">
              {CTA_CONTENT.stats.label}
            </div>
          </div>
        </div>

        {/* Column 3: Daily Software & Reach Me */}
        <div className="flex flex-col gap-4 md:gap-5 lg:h-full">
          {/* Daily Software Card */}
          <div
            onMouseMove={handleMouseMove}
            className="rounded-2xl bg-black p-6 flex flex-col justify-between min-h-[250px] flex-1 relative overflow-hidden border border-white/5 group"
          >
            {/* Background Video (Permanently mounted to avoid layout mutation jank) */}
            <video
              ref={video3Ref}
              loop
              muted
              playsInline
              preload="metadata"
              className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-700 pointer-events-none ${
                isInView ? "opacity-40" : "opacity-0"
              }`}
            >
              <source
                src={CTA_CONTENT.softwareBgVideoUrl}
                type="video/mp4"
              />
            </video>
            <div className="absolute inset-0 bg-black/20 z-0 pointer-events-none" />

            {/* Hover Spotlight Overlay - CSS variable driven */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
              style={{
                background: `radial-gradient(350px circle at var(--x, 0px) var(--y, 0px), rgba(222, 219, 200, 0.08), transparent 80%)`,
              }}
            />

            {/* Label */}
            <div className="relative z-10 text-center text-[11px] uppercase tracking-[0.22em] text-white/70">
              Daily Software
            </div>

            {/* Double Row Marquee (Play states controlled dynamically based on viewport inView status) */}
            <div className="relative z-10 flex flex-col gap-3 my-auto w-full overflow-hidden">
              {/* Row 1 */}
              <div className="overflow-hidden w-full relative [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div
                  className="flex gap-3 w-max animate-marquee-left"
                  style={{ animationPlayState: isInView ? "running" : "paused" }}
                >
                  {row1List.map((Icon, idx) => (
                    <div
                      key={`row1-${idx}`}
                      className="border border-white/10 bg-white/[0.03] h-14 w-14 md:h-16 md:w-16 rounded-xl flex items-center justify-center shrink-0 text-white/80"
                    >
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.5} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 2 */}
              <div className="overflow-hidden w-full relative [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div
                  className="flex gap-3 w-max animate-marquee-right"
                  style={{ animationPlayState: isInView ? "running" : "paused" }}
                >
                  {row2List.map((Icon, idx) => (
                    <div
                      key={`row2-${idx}`}
                      className="border border-white/10 bg-white/[0.03] h-14 w-14 md:h-16 md:w-16 rounded-xl flex items-center justify-center shrink-0 text-white/80"
                    >
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.5} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Reach Me Card */}
          <div
            onMouseMove={handleMouseMove}
            className="rounded-2xl bg-[#324444] p-5 md:p-6 noise-overlay flex flex-col justify-between gap-5 relative border border-white/5 min-h-[160px] group overflow-hidden"
          >
            {/* Hover Spotlight Overlay - CSS variable driven */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
              style={{
                background: `radial-gradient(350px circle at var(--x, 0px) var(--y, 0px), rgba(222, 219, 200, 0.08), transparent 80%)`,
              }}
            />

            {/* Label */}
            <div className="text-[11px] uppercase tracking-[0.22em] text-white/70 relative z-20">
              Reach Me
            </div>

            {/* Email & Location */}
            <div className="flex flex-col gap-1 mt-auto relative z-20">
              <a
                href={`mailto:${CTA_CONTENT.email}`}
                className="text-sm sm:text-base font-medium text-white hover:text-primary transition-colors w-fit"
              >
                {CTA_CONTENT.email}
              </a>
              <span className="text-xs md:text-sm text-white/60">
                {CTA_CONTENT.location}
              </span>
            </div>

            {/* Arrow Button */}
            <a
              href={`mailto:${CTA_CONTENT.email}`}
              className="liquid-glass absolute top-5 right-5 h-9 w-9 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all text-white/85 hover:text-white z-20"
            >
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
