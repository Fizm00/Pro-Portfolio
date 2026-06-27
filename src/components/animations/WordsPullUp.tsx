import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { EASING, DELAY } from "../../constants/motion";

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  delayOffset?: number;
}

export default function WordsPullUp({
  text,
  className = "",
  showAsterisk = false,
  delayOffset = 0,
}: WordsPullUpProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  const words = text.split(" ");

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
      className={`inline-flex flex-wrap ${className}`}
    >
      {words.map((word, wordIndex) => {
        const isLastWord = wordIndex === words.length - 1;
        return (
          <span
            key={wordIndex}
            className={`relative inline-block overflow-hidden mr-[0.25em] pb-[0.05em] ${
              isLastWord && showAsterisk ? "pr-[0.3em]" : ""
            }`}
          >
            <motion.span
              variants={wordVariants}
              className="inline-block relative"
            >
              {word}
              {isLastWord && showAsterisk && (
                <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em] select-none pointer-events-none">
                  *
                </span>
              )}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
}
