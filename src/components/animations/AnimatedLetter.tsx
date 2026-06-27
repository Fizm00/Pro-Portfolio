import { useTransform, motion, MotionValue } from "framer-motion";

interface AnimatedLetterProps {
  character: string;
  index: number;
  totalChars: number;
  progress: MotionValue<number>;
}

export default function AnimatedLetter({
  character,
  index,
  totalChars,
  progress,
}: AnimatedLetterProps) {
  const charProgress = index / totalChars;
  const start = Math.max(0, charProgress - 0.1);
  const end = Math.min(1, charProgress + 0.05);

  // Map scroll progress to local character opacity reveal
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return <motion.span style={{ opacity }}>{character}</motion.span>;
}
