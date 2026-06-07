import { motion } from "framer-motion";

export function DistanceLine() {
  return (
    <div className="mt-8 rounded-3xl border border-rose-100 bg-gradient-to-r from-amber-50/80 via-white/80 to-rose-50/80 p-5">
      <div className="mb-4 flex items-center justify-between text-sm font-semibold text-rose-950">
        <span>Virginia</span>
        <span>Vietnam</span>
      </div>
      <div className="relative h-12">
        <div className="absolute left-3 right-3 top-1/2 border-t-2 border-dotted border-amber-300" />
        <span className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-rose-200 ring-4 ring-white" />
        <span className="absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-rose-200 ring-4 ring-white" />
        <motion.span
          className="absolute top-1/2 -translate-y-1/2 text-xl"
          animate={{ left: ["4%", "88%", "4%"] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          🤍
        </motion.span>
      </div>
    </div>
  );
}
