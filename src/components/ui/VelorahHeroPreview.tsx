import { CTA_CONTENT } from "../../constants/content";

export default function VelorahHeroPreview() {
  const VIDEO_SRC = CTA_CONTENT.velorahVideoUrl;

  return (
    <div
      className="relative w-full h-full overflow-hidden rounded-2xl flex flex-col justify-between"
      style={{ backgroundColor: "hsl(201, 100%, 13%)" }}
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Video Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/30 z-0 pointer-events-none" />

      {/* Nav Row */}
      <div className="relative z-10 flex items-center justify-between px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 border-b border-white/5">
        {/* Brand Left */}
        <span
          className="font-serif text-sm sm:text-base md:text-lg text-white tracking-tight leading-none"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Velorah<sup className="text-[0.5em] ml-[1px]">®</sup>
        </span>

        {/* Center Links (hidden < md) */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <span className="text-[9px] lg:text-[10px] text-white font-medium cursor-pointer">
            Home
          </span>
          <span className="text-[9px] lg:text-[10px] text-white/60 font-medium cursor-pointer hover:text-white transition-colors">
            Studio
          </span>
          <span className="text-[9px] lg:text-[10px] text-white/60 font-medium cursor-pointer hover:text-white transition-colors">
            About
          </span>
          <span className="text-[9px] lg:text-[10px] text-white/60 font-medium cursor-pointer hover:text-white transition-colors">
            Journal
          </span>
          <span className="text-[9px] lg:text-[10px] text-white/60 font-medium cursor-pointer hover:text-white transition-colors">
            Reach Us
          </span>
        </div>

        {/* Right Action */}
        <button className="liquid-glass rounded-full px-2.5 sm:px-3 py-1 text-[9px] sm:text-[10px] text-white font-medium hover:bg-white/10 transition-colors">
          Begin Journey
        </button>
      </div>

      {/* Hero Block */}
      <div className="relative z-10 flex flex-col items-center text-center px-3 sm:px-4 pt-4 sm:pt-8 md:pt-10 pb-6 sm:pb-8 my-auto">
        <h1
          className="font-serif font-normal leading-[0.95] tracking-[-0.03em] text-lg sm:text-2xl md:text-3xl lg:text-4xl max-w-[90%] text-white animate-fade-rise"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Where{" "}
          <em className="not-italic text-white/55 font-serif">dreams</em> rise{" "}
          <em className="not-italic text-white/55 font-serif">
            through the silence.
          </em>
        </h1>

        <p className="animate-fade-rise-delay text-white/60 text-[9px] sm:text-[11px] md:text-xs leading-relaxed max-w-[80%] sm:max-w-sm md:max-w-md mt-2 sm:mt-3 md:mt-4 font-normal">
          We're designing tools for deep thinkers, bold creators, and quiet
          rebels. Amid the chaos, we build digital spaces for sharp focus and
          inspired work.
        </p>

        <button className="animate-fade-rise-delay-2 liquid-glass rounded-full px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 md:py-2.5 text-[9px] sm:text-[10px] text-white mt-3 sm:mt-4 md:mt-5 hover:bg-white/10 transition-colors">
          Begin Journey
        </button>
      </div>
    </div>
  );
}
