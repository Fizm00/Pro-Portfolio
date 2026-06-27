import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SERVICES_CONTENT } from "../../constants/content";
import WordsPullUpMultiStyle from "../animations/WordsPullUpMultiStyle";
import type { ServiceItem } from "../../types";

interface ServiceRowProps {
  item: ServiceItem;
  isExpanded: boolean;
  onExpand: () => void;
}

function ServiceRow({ item, isExpanded, onExpand }: ServiceRowProps) {
  return (
    <motion.div
      className="relative border-b border-white/10 overflow-hidden cursor-pointer w-full flex flex-col justify-center group"
      animate={{
        height: isExpanded ? 320 : 90,
      }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={onExpand}
      onClick={onExpand}
    >
      {/* Background Video - conditionally mounted only when expanded to free decoder resources */}
      {isExpanded && (
        <video
          src={item.videoUrl}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-20 pointer-events-none"
          style={{ objectPosition: item.objectPosition || "center" }}
        />
      )}

      {/* Video Dark Overlay */}
      <div
        className={`absolute inset-0 bg-black/70 z-5 pointer-events-none ${
          isExpanded ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Service Row Content */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-12 w-full px-6 md:px-16 lg:px-24 py-4">
        {/* Left: Index + Title */}
        <div className="flex items-center gap-4 sm:gap-8">
          <span className="font-serif italic text-sm md:text-base text-gray-500 flex-shrink-0">
            {item.index}
          </span>
          <h3
            className={`font-black tracking-wider uppercase transition-all duration-500 select-none ${
              isExpanded
                ? "text-primary text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
                : "text-[#E1E0CC]/40 text-xl sm:text-2xl md:text-3xl lg:text-4xl group-hover:text-[#E1E0CC]/80"
            }`}
          >
            {item.title}
          </h3>
        </div>

        {/* Right: Description */}
        <div
          className={`md:max-w-md lg:max-w-xl text-[#E1E0CC]/80 transition-all duration-500 ${
            isExpanded
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-2 pointer-events-none"
          }`}
        >
          <p className="text-xs sm:text-sm md:text-base leading-relaxed font-light">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const [hoveredId, setHoveredId] = useState<string | null>("srv-1");
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const parentVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section
      id="services"
      className="bg-transparent relative py-20 md:py-32 flex flex-col justify-center overflow-hidden"
    >

      {/* Header */}
      <div className="text-center mb-16 sm:mb-20 px-4 relative z-10 flex flex-col items-center">
        {/* Small Label */}
        <span className="text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-4 block">
          {SERVICES_CONTENT.label}
        </span>

        {/* Main Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight tracking-tight flex flex-col items-center">
          <WordsPullUpMultiStyle
            segments={[{ text: SERVICES_CONTENT.headerLine1, className: "text-[#E1E0CC]" }]}
          />
          <WordsPullUpMultiStyle
            segments={[{ text: SERVICES_CONTENT.headerLine2, className: "text-gray-500 font-light" }]}
            className="mt-2 block"
            delayOffset={0.3}
          />
        </h2>
      </div>

      {/* Accordion List */}
      <motion.div
        ref={containerRef}
        variants={parentVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="w-full relative z-10 flex flex-col border-t border-white/10"
      >
        {SERVICES_CONTENT.items.map((item) => (
          <ServiceRow
            key={item.id}
            item={item}
            isExpanded={hoveredId === item.id}
            onExpand={() => setHoveredId(item.id)}
          />
        ))}
      </motion.div>
    </section>
  );
}
