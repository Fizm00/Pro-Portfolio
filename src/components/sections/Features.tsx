import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FEATURES_CONTENT } from "../../constants/content";
import { EASING, DELAY } from "../../constants/motion";
import WordsPullUpMultiStyle from "../animations/WordsPullUpMultiStyle";
import FeatureCard from "../ui/FeatureCard";
import SideRays from "../ui/SideRays";

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const parentVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: DELAY.cardStagger,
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
      id="features"
      className="min-h-screen bg-transparent relative py-24 sm:py-32 flex flex-col justify-center overflow-hidden"
    >
      {/* WebGL SideRays Background - emerging from the top-right corner of the viewport */}
      <SideRays
        speed={1.0}
        rayColor1="#ffffff"
        rayColor2="#DEDBC8"
        intensity={2.2}
        spread={2.5}
        origin="top-right"
        opacity={0.85}
        className="absolute inset-0 z-0 pointer-events-none"
      />

      {/* Header */}
      <div className="text-center mb-16 sm:mb-20 px-4 relative z-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight tracking-tight flex flex-col items-center">
          <WordsPullUpMultiStyle
            segments={[{ text: FEATURES_CONTENT.headerLine1, className: "text-[#E1E0CC]" }]}
          />
          <WordsPullUpMultiStyle
            segments={[{ text: FEATURES_CONTENT.headerLine2, className: "text-gray-500 font-light" }]}
            className="mt-2 block"
            delayOffset={0.3}
          />
        </h2>
      </div>

      {/* Grid of Cards */}
      <motion.div
        ref={containerRef}
        variants={parentVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1 max-w-7xl mx-auto px-4 md:px-6 w-full lg:h-[480px] relative z-10"
      >
        {/* Card 1 - Video Card */}
        <motion.div
          variants={cardVariants}
          className="relative overflow-hidden rounded-2xl border border-white/5 flex flex-col justify-end p-6 sm:p-8 h-[360px] md:h-auto lg:h-full group hover:border-primary/20 transition-all duration-300"
        >
          {/* Card Video Background */}
          <video
            src={FEATURES_CONTENT.card1.videoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover absolute inset-0 z-0"
          />

          {/* Overlay to dim video slightly for text readability */}
          <div className="absolute inset-0 bg-black/30 pointer-events-none z-10 group-hover:bg-black/20 transition-all duration-300" />

          {/* Bottom text */}
          <h3
            style={{ color: "#E1E0CC" }}
            className="text-lg sm:text-xl md:text-2xl font-normal leading-tight relative z-20"
          >
            {FEATURES_CONTENT.card1.text}
          </h3>
        </motion.div>

        {/* Card 2, 3, 4 */}
        {FEATURES_CONTENT.cards.map((cardData) => (
          <motion.div
            key={cardData.id}
            variants={cardVariants}
            className="h-[360px] md:h-auto lg:h-full"
          >
            <FeatureCard data={cardData} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
