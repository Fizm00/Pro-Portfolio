import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { TextSegment } from "../../types";
import { EASING, DELAY } from "../../constants/motion";

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[];
  className?: string;
  delayOffset?: number;
}

export default function WordsPullUpMultiStyle({
  segments,
  className = "",
  delayOffset = 0,
}: WordsPullUpMultiStyleProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  // Map each segment to its constituent words, preserving class styling
  const words = segments.flatMap((segment) => {
    return segment.text
      .split(" ")
      .filter((w) => w !== "")
      .map((word) => ({
        text: word,
        className: segment.className || "",
      }));
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: DELAY.wordPullUp,
        delayChildren: delayOffset,
      },
    },
  };

  const wordVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: EASING.fadeUp,
      },
    },
  };

  return (
    <motion.span
      ref={containerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`inline-flex flex-wrap justify-center ${className}`}
    >
      {words.map((wordObj, index) => (
        <span
          key={index}
          className="relative inline-block overflow-hidden mr-[0.25em] pb-[0.05em]"
        >
          <motion.span
            variants={wordVariants}
            className={`inline-block ${wordObj.className}`}
          >
            {wordObj.text}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
