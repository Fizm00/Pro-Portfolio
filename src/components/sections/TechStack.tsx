import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TECH_STACK_CONTENT, techLogos, skillCategories } from "../../constants/content";
import { EASING } from "../../constants/motion";
import LogoMarquee from "../ui/LogoMarquee";
import WordsPullUpMultiStyle from "../animations/WordsPullUpMultiStyle";

export default function TechStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const row1Logos = techLogos.filter((logo) => logo.row === 1);
  const row2Logos = techLogos.filter((logo) => logo.row === 2);

  const parentVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: EASING.cardEntrance,
      },
    },
  };

  return (
    <section
      id="stack"
      className="min-h-screen bg-transparent relative py-20 md:py-32 flex flex-col justify-center overflow-hidden"
    >

      {/* Header */}
      <div className="text-center mb-16 sm:mb-20 px-4 relative z-10 flex flex-col items-center">
        {/* Small Label */}
        <span className="text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-4 block">
          {TECH_STACK_CONTENT.label}
        </span>

        {/* Main Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight tracking-tight flex flex-col items-center">
          <WordsPullUpMultiStyle
            segments={[{ text: TECH_STACK_CONTENT.headerLine1, className: "text-[#E1E0CC]" }]}
          />
          <WordsPullUpMultiStyle
            segments={[{ text: TECH_STACK_CONTENT.headerLine2, className: "text-gray-500 font-light" }]}
            className="mt-2 block"
            delayOffset={0.3}
          />
        </h2>
      </div>

      {/* Part A - Infinite Logo Marquee */}
      <div className="relative w-full z-10 select-none">
        {/* Fade edge overlays */}
        <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />

        <div className="space-y-2 md:space-y-4">
          <LogoMarquee logos={row1Logos} direction="left" speed="30s" />
          <LogoMarquee logos={row2Logos} direction="right" speed="35s" />
        </div>
      </div>

      {/* Part B - Category Breakdown */}
      <motion.div
        ref={containerRef}
        variants={parentVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-w-7xl mx-auto px-4 md:px-6 w-full mt-16 sm:mt-24 relative z-10"
      >
        {skillCategories.map((category) => (
          <motion.div
            key={category.id}
            variants={cardVariants}
            className="bg-[#101010] rounded-2xl py-12 px-6 sm:py-16 sm:px-8 border border-white/5 hover:border-primary/20 transition-all duration-300 flex flex-col gap-6 relative overflow-hidden group"
          >
            {/* Background Video */}
            {category.videoUrl && (
              <video
                src={category.videoUrl}
                loop
                muted
                playsInline
                autoPlay
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover z-0 opacity-20 pointer-events-none transition-opacity duration-700"
              />
            )}
            
            {/* Dark Overlay for readability */}
            <div className="absolute inset-0 bg-black/1 z-0 pointer-events-none" />

            <span className="font-serif italic text-primary text-lg sm:text-xl relative z-10">
              {category.label}
            </span>
            <div className="flex flex-wrap gap-1.5 mt-2 relative z-10">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-primary/20 bg-black/40 px-2 py-0.5 text-[10px] text-primary/70 transition-colors duration-300 hover:border-primary/40 hover:text-primary relative z-10"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
