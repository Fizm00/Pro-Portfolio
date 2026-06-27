import { useRef, useEffect, useMemo } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { ABOUT_CONTENT } from "../../constants/content";
import WordsPullUpMultiStyle from "../animations/WordsPullUpMultiStyle";

export default function About() {
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  // Single scroll tracking for the body paragraph text reveal
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ["start 0.8", "end 0.2"],
  });

  // Write scroll progress as a single CSS custom property on the paragraph element.
  // This replaces ~230 individual useTransform hooks with 1 event listener.
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    paragraphRef.current?.style.setProperty("--scroll", String(latest));
  });

  const characters = ABOUT_CONTENT.bodyText.split("");
  const totalChars = characters.length;

  // Pre-calculate the start threshold for each character's opacity reveal.
  // Each character fades from 0.2 → 1 based on how far scroll has progressed past its position.
  const charSpans = useMemo(() => {
    return characters.map((char, index) => {
      const charProgress = index / totalChars;
      const start = Math.max(0, charProgress - 0.1);
      return { char, start };
    });
  }, [characters, totalChars]);

  // Set initial --scroll to 0 on mount
  useEffect(() => {
    paragraphRef.current?.style.setProperty("--scroll", "0");
  }, []);

  return (
    <section
      id="about"
      className="bg-black py-20 sm:py-28 md:py-36 px-4 md:px-6 flex items-center justify-center min-h-screen"
    >
      <div className="bg-[#101010] rounded-[2rem] p-8 sm:p-12 md:p-16 lg:p-24 text-center w-full max-w-6xl border border-white/5 flex flex-col items-center shadow-[0_10px_50px_rgba(0,0,0,0.5)]">
        {/* Label */}
        <span className="text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-6 sm:mb-8 block">
          {ABOUT_CONTENT.label}
        </span>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-4xl mx-auto leading-[0.95] sm:leading-[0.9] text-center tracking-tight mb-8 sm:mb-12">
          <WordsPullUpMultiStyle
            segments={ABOUT_CONTENT.headingSegments}
            className="flex flex-wrap justify-center gap-y-1 sm:gap-y-2"
          />
        </h2>

        {/* Animated Body Paragraph — CSS custom property driven, zero per-character hooks */}
        <p
          ref={paragraphRef}
          style={{ color: "#DEDBC8" }}
          className="relative text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed text-center font-light select-none"
        >
          {charSpans.map((item, index) => (
            <span
              key={index}
              className="animated-char"
              style={{ "--char-start": item.start } as React.CSSProperties}
            >
              {item.char}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
