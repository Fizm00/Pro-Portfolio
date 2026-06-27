import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TypingRevealProps {
  text: string;
  className?: string;
  delayOffset?: number;
}

export default function TypingReveal({
  text,
  className = "",
  delayOffset = 0.2,
}: TypingRevealProps) {
  const [typedText, setTypedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let timeoutId: number;
    let charIndex = 0;

    const startTyping = () => {
      const type = () => {
        if (charIndex <= text.length) {
          setTypedText(text.slice(0, charIndex));
          charIndex++;
          timeoutId = window.setTimeout(type, 150); // 150ms per character for deliberate feel
        } else {
          setIsComplete(true);
        }
      };
      type();
    };

    const startDelayId = window.setTimeout(startTyping, delayOffset * 1000);

    return () => {
      window.clearTimeout(startDelayId);
      window.clearTimeout(timeoutId);
    };
  }, [text, delayOffset]);

  return (
    <span className={`inline-flex items-baseline relative ${className}`}>
      <span>{typedText}</span>
      
      {/* Blinking cursor visualizer */}
      {!isComplete && (
        <motion.span
          animate={{ opacity: [1, 1, 0, 0, 1] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: "linear",
            times: [0, 0.49, 0.5, 0.99, 1],
          }}
          className="ml-1 select-none font-thin text-[0.9em] -translate-y-[0.05em]"
          style={{ color: "#E1E0CC" }}
        >
          |
        </motion.span>
      )}

      {/* Premium spring reveal of the asterisk */}
      {isComplete && (
        <motion.span
          initial={{ opacity: 0, scale: 0.3, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 0.1,
          }}
          className="relative inline-block text-[0.31em] leading-none select-none pointer-events-none text-primary ml-[0.08em]"
          style={{ verticalAlign: "super" }}
        >
          *
        </motion.span>
      )}
    </span>
  );
}
