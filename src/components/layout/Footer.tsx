import { useState, useEffect, useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useIsMobile } from "../../hooks/useIsMobile";
import FadeUp from "../ui/FadeUp";
import PrimaryButton from "../ui/PrimaryButton";
import MIcon from "../ui/MIcon";
import { NAV_ITEMS, FOOTER_CONTENT, CTA_CONTENT } from "../../constants/content";

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile(); // tailwind md breakpoint hook

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const dashboardY = useTransform(scrollYProgress, [0, 1], ["120px", "-120px"]);
  const grassY = useTransform(
    scrollYProgress,
    [0, 1],
    isMobile ? ["80px", "-40px"] : ["200px", "-200px"]
  );

  // Live WIB clock tracking Jakarta time
  const [localTime, setLocalTime] = useState("");
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setLocalTime(new Date().toLocaleTimeString("en-US", options) + " WIB");
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={sectionRef}
      id="footer"
      className="relative w-full overflow-hidden bg-transparent"
    >

      <div className="relative mx-auto max-w-7xl px-4 md:px-6 pt-24 sm:pt-32 md:pt-40 pb-12 sm:pb-16 lg:pb-[440px] z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: Mixed Typography Copy */}
          <div className="relative z-20 max-w-[420px]">
            <FadeUp delay={0.1}>
              <h2 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.05] text-white">
                Let's build{" "}
                <span 
                  className="font-serif italic text-primary block sm:inline"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  something great
                </span>{" "}
                together.
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="mt-6 text-white/60 text-base sm:text-lg leading-relaxed max-w-[380px]">
                {CTA_CONTENT.paragraph}
              </p>
            </FadeUp>
            <FadeUp delay={0.3} className="mt-10">
              <PrimaryButton as="a" href={`mailto:${CTA_CONTENT.email}`} size="lg">
                {CTA_CONTENT.buttonLabel}
              </PrimaryButton>
            </FadeUp>
          </div>

        </div>
      </div>

      {/* Floating Premium Dashboard Mockup */}
      <motion.div
        style={{ y: dashboardY }}
        className="relative lg:absolute mt-12 lg:mt-0 top-0 lg:top-24 left-0 right-0 lg:left-auto lg:-right-[8%] md:-right-[10%] lg:-right-[12%] z-10 w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-none lg:w-[68%] aspect-[3/4] sm:aspect-[16/10] lg:aspect-[16/9] px-4 lg:px-0 mx-auto lg:mx-0"
      >
        <div className="liquid-glass w-full h-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between bg-black/40 backdrop-blur-3xl relative overflow-hidden group">
          {/* Background Video Loop */}
          {isInView && (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover z-0 opacity-20 pointer-events-none"
            >
              <source src={CTA_CONTENT.footerBgVideoUrl} type="video/mp4" />
            </video>
          )}

          {/* Decorative Top Radial Highlight */}
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

          {/* Top Header: Brand, Active Status & Live Clock */}
          <div className="flex items-center justify-between border-b border-white/5 pb-4 relative z-10">
            <span
              className="font-serif text-2xl text-primary tracking-tight leading-none"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Fizm<span className="text-[0.4em] ml-[1px] align-super">®</span>
            </span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/50">Online</span>
              </div>
              <div className="h-3 w-[1px] bg-white/10" />
              <div className="flex items-center gap-1.5 text-white/50">
                <MIcon name="schedule" size={12} className="opacity-70" />
                <span className="text-[10px] font-mono">{localTime}</span>
              </div>
            </div>
          </div>

          {/* Middle Content: Links Grid with Custom Dividers */}
          <div className="grid grid-cols-2 gap-4 sm:gap-10 mt-4 sm:mt-6 mb-auto relative z-10">
            {/* Index Column */}
            <div className="flex flex-col gap-3">
              <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest">
                01 / Index
              </span>
              <div className="flex flex-col">
                {NAV_ITEMS.map((item, idx) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group flex items-center justify-between py-2.5 border-b border-white/5 text-white/50 hover:text-primary transition-all duration-300 hover:translate-x-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono text-white/20 group-hover:text-primary/40">
                        0{idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-medium">{item.label}</span>
                    </div>
                    <span className="text-[10px] text-white/20 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300 group-hover:text-primary">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Connect Column */}
            <div className="flex flex-col gap-3 border-l border-white/5 pl-4 sm:pl-8">
              <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest">
                02 / Connect
              </span>
              <div className="flex flex-col">
                {FOOTER_CONTENT.socials.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-2.5 border-b border-white/5 text-white/50 hover:text-primary transition-all duration-300 hover:translate-x-1.5"
                  >
                    <span className="text-xs sm:text-sm font-medium">{link.label}</span>
                    <span className="text-[10px] text-white/20 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300 group-hover:text-primary">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row: Micro-Animation Visualizer, Copyrights */}
          <div className="flex items-center justify-between border-t border-white/5 pt-4 text-[9px] sm:text-[10px] font-mono text-white/30 relative z-10">
            {/* Animating visualizer */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-[2.5px] h-3.5 w-6 items-end">
                <span className="w-[2px] h-[40%] bg-primary/70 rounded-full animate-bounce [animation-duration:1.2s]" />
                <span className="w-[2px] h-[90%] bg-primary/70 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.2s]" />
                <span className="w-[2px] h-[60%] bg-primary/70 rounded-full animate-bounce [animation-duration:1.1s] [animation-delay:0.4s]" />
                <span className="w-[2px] h-[30%] bg-primary/70 rounded-full animate-bounce [animation-duration:0.9s] [animation-delay:0.1s]" />
              </div>
              <span className="text-[9px] tracking-wide text-white/45">FLOW MODE ACTIVE</span>
            </div>
            <span>{FOOTER_CONTENT.copyright}</span>
          </div>
        </div>
      </motion.div>

      {/* Foreground grass — in front of dashboard, parallax Y */}
      <motion.img
        src={CTA_CONTENT.grassImgUrl}
        alt=""
        aria-hidden
        style={{ y: grassY }}
        className="pointer-events-none select-none absolute left-0 right-0 bottom-[-40px] sm:bottom-[-80px] lg:bottom-[-140px] w-full z-30 object-cover"
      />
    </footer>
  );
}
