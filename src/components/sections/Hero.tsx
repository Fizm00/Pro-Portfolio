import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HERO_CONTENT } from "../../constants/content";
import { EASING } from "../../constants/motion";
import Navbar from "../layout/Navbar";
import Button from "../ui/Button";
import TypingReveal from "../animations/TypingReveal";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  // Parallax Y scroll translation and scaling of background video container
  const videoY = useTransform(scrollY, [0, 1000], [0, 180]);
  const videoScale = useTransform(scrollY, [0, 1000], [1.02, 1.12]);

  return (
    <section ref={heroRef} className="h-screen w-full p-4 md:p-6 bg-black relative">
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden flex flex-col justify-between">
        
        {/* Parallax Background Video Container */}
        <motion.div
          style={{ y: videoY, scale: videoScale }}
          className="absolute inset-0 w-full h-[120%] -top-[10%] z-0 origin-bottom"
        >
          <video
            src={HERO_CONTENT.videoUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Noise Overlay */}
        <div className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none z-10" />

        {/* Gradient Overlay */}
        <div className="bg-gradient-to-b from-black/35 via-transparent to-black/65 absolute inset-0 pointer-events-none z-10" />

        {/* Navbar */}
        <Navbar />

        {/* Hero Content (bottom-aligned) */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 md:p-12 lg:p-16 z-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end">
            
            {/* Giant Heading with Typing Animation */}
            <div className="md:col-span-8 flex items-end">
              <h1
                style={{ color: "#E1E0CC" }}
                className="text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw] font-medium leading-[0.85] tracking-[-0.07em] select-none"
              >
                <TypingReveal
                  text={HERO_CONTENT.heading}
                  delayOffset={0.3}
                />
              </h1>
            </div>

            {/* Description & CTA */}
            <div className="md:col-span-4 flex flex-col gap-6 items-start">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  ease: EASING.fadeUp,
                  delay: 1.1, // Delay slightly longer to finish typing animation
                }}
                className="text-primary/70 text-xs sm:text-sm md:text-base leading-[1.2] max-w-sm"
              >
                {HERO_CONTENT.description}
              </motion.p>

              <Button text={HERO_CONTENT.ctaText} delay={1.3} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
