import { motion } from "framer-motion";

export function EnvelopeScreen({ opened, onOpen }) {
  return (
    <section className="relative z-10 flex min-h-svh items-center justify-center px-5 py-12 text-center">
      <motion.div
        className="w-full max-w-sm"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-amber-700/70">
          a little birthday note
        </p>
        <h1 className="font-serif text-5xl text-rose-950 sm:text-6xl">
          For Chang
        </h1>
        <p className="mt-3 text-stone-600">Open on June 14 🎁</p>

        <motion.div
          className="relative mx-auto my-10 h-44 w-72 rounded-b-3xl bg-gradient-to-br from-rose-100 to-amber-50 shadow-[0_30px_80px_rgba(190,110,120,0.25)]"
          animate={opened ? { y: -8, scale: 0.98 } : { y: [0, -5, 0] }}
          transition={
            opened
              ? { duration: 0.45 }
              : { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }
          aria-hidden="true"
        >
          <div className="absolute inset-x-0 bottom-0 h-32 rounded-b-3xl border border-white/70 bg-gradient-to-t from-rose-200/80 to-rose-50" />
          <motion.div
            className="absolute left-0 top-0 h-0 w-0 origin-top border-l-[144px] border-r-[144px] border-t-[92px] border-l-transparent border-r-transparent border-t-rose-200"
            animate={opened ? { rotateX: 180, y: -2 } : { rotateX: 0 }}
            transition={{ duration: 0.75, ease: "easeInOut" }}
          />
          <div className="absolute bottom-0 left-0 h-0 w-0 border-b-[112px] border-l-[144px] border-b-rose-100/90 border-l-transparent" />
          <div className="absolute bottom-0 right-0 h-0 w-0 border-b-[112px] border-r-[144px] border-b-rose-100/90 border-r-transparent" />
          <motion.div
            className="absolute left-1/2 top-12 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border border-amber-200 bg-white/80 text-2xl shadow-lg"
            animate={
              opened
                ? { scale: [1, 1.3, 0.9], opacity: [1, 1, 0] }
                : { scale: [1, 1.08, 1] }
            }
            transition={
              opened ? { duration: 0.7 } : { duration: 2.4, repeat: Infinity }
            }
          >
            🤍
          </motion.div>
        </motion.div>

        <motion.button
          type="button"
          onClick={onOpen}
          className="rounded-full bg-rose-900 px-8 py-3 text-sm font-semibold lowercase tracking-[0.2em] text-white shadow-xl shadow-rose-900/20 transition hover:bg-rose-800 focus:outline-none focus:ring-4 focus:ring-rose-200"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          open it
        </motion.button>
      </motion.div>
    </section>
  );
}
