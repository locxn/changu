import { motion } from "framer-motion";

export function PlaylistCard({ track, index }) {
  return (
    <motion.article
      className="rounded-3xl border border-white/80 bg-white/65 p-5 text-left shadow-[0_18px_50px_rgba(185,111,121,0.12)]"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-100 font-serif text-lg text-rose-900">
          {String(index + 1).padStart(2, "0")}
        </span>
        <a
          href={track.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-800 transition hover:bg-amber-100 focus:outline-none focus:ring-4 focus:ring-amber-100"
        >
          listen
        </a>
      </div>
      <h3 className="font-serif text-2xl text-rose-950">{track.title}</h3>
      <p className="mt-1 text-sm font-medium text-stone-500">{track.artist}</p>
      <p className="mt-4 leading-7 text-stone-700">{track.message}</p>
    </motion.article>
  );
}
