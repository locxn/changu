import { motion } from "framer-motion";

const decorations = ["♡", "✦", "✧", "♡", "✶", "·", "♡", "✧", "✦"];

export function FloatingDecor() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {decorations.map((item, index) => (
        <motion.span
          key={`${item}-${index}`}
          className="absolute text-sm text-rose-300/50 sm:text-base"
          style={{
            left: `${8 + ((index * 13) % 84)}%`,
            top: `${10 + ((index * 17) % 80)}%`,
          }}
          animate={{
            y: [0, -18, 0],
            x: [0, index % 2 ? 8 : -8, 0],
            opacity: [0.25, 0.75, 0.25],
            scale: [0.9, 1.18, 0.9],
          }}
          transition={{
            duration: 5 + index * 0.45,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.35,
          }}
        >
          {item}
        </motion.span>
      ))}
    </div>
  );
}
