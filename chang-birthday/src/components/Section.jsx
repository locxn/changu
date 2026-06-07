import { motion } from "framer-motion";

export function Section({ eyebrow, title, children, className = "", id }) {
  return (
    <motion.section
      id={id}
      className={`relative z-10 mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16 ${className}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="rounded-[2rem] border border-white/70 bg-white/55 p-6 shadow-[0_24px_80px_rgba(185,111,121,0.14)] backdrop-blur sm:p-8">
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-amber-700/70">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 className="font-serif text-3xl leading-tight text-rose-950 sm:text-4xl">
            {title}
          </h2>
        )}
        <div className="mt-5 space-y-4 text-[1.02rem] leading-8 text-stone-700 sm:text-lg">
          {children}
        </div>
      </div>
    </motion.section>
  );
}
