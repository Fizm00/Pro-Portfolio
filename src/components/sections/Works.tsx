import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { WORKS_CONTENT } from "../../constants/content";
import { EASING, DELAY } from "../../constants/motion";
import WordsPullUpMultiStyle from "../animations/WordsPullUpMultiStyle";
import BentoCard from "../ui/BentoCard";
import Button from "../ui/Button";

export default function Works() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const parentVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: DELAY.cardStagger, // Stagger interval (e.g. 0.15s)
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
        ease: EASING.cardEntrance, // Easing [0.22, 1, 0.36, 1]
      },
    },
  };

  return (
    <section
      id="work"
      className="min-h-screen bg-transparent relative py-24 sm:py-32 flex flex-col justify-center overflow-hidden"
    >

      {/* Header */}
      <div className="text-center mb-16 sm:mb-20 px-4 relative z-10 flex flex-col items-center">
        {/* Small Label */}
        <span className="text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-4 block">
          {WORKS_CONTENT.label}
        </span>

        {/* Main Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight tracking-tight flex flex-col items-center">
          <WordsPullUpMultiStyle
            segments={[{ text: WORKS_CONTENT.headerLine1, className: "text-[#E1E0CC]" }]}
          />
          <WordsPullUpMultiStyle
            segments={[{ text: WORKS_CONTENT.headerLine2, className: "text-gray-500 font-light" }]}
            className="mt-2 block"
            delayOffset={0.3}
          />
        </h2>
      </div>

      {/* Bento Grid */}
      <motion.div
        ref={containerRef}
        variants={parentVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[240px] md:auto-rows-[280px] lg:auto-rows-[240px] gap-3 sm:gap-2 md:gap-1 max-w-7xl mx-auto px-4 md:px-6 w-full relative z-10"
      >
        {WORKS_CONTENT.cards.map((card) => (
          <motion.div
            key={card.id}
            variants={cardVariants}
            className={`col-span-1 h-full ${card.span}`}
          >
            <BentoCard data={card} />
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Button */}
      <div className="flex justify-center mt-12 md:mt-16 relative z-10">
        <Button
          text={WORKS_CONTENT.ctaText}
          onClick={() => window.open(WORKS_CONTENT.ctaLink, "_blank")}
          delay={0.2}
        />
      </div>
    </section>
  );
}
