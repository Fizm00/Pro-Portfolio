import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EASING } from "../../constants/motion";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
  delay?: number;
}

export default function Button({ text, onClick, className = "", delay = 0.7 }: ButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.8,
        ease: EASING.fadeUp,
        delay,
      }}
      className={`group flex items-center bg-primary text-black rounded-full pl-6 pr-1.5 py-1.5 font-medium text-sm sm:text-base gap-2 hover:gap-3 transition-all duration-300 w-fit ${className}`}
    >
      <span className="tracking-wide">{text}</span>
      <div className="bg-black text-[#DEDBC8] rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
        <ArrowRight className="w-4 h-4 sm:w-5 h-5" />
      </div>
    </motion.button>
  );
}
