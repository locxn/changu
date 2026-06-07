import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { DistanceLine } from "./components/DistanceLine";
import { EnvelopeScreen } from "./components/EnvelopeScreen";
import { FloatingDecor } from "./components/FloatingDecor";
import { PlaylistCard } from "./components/PlaylistCard";
import { Section } from "./components/Section";
import { playlistTracks } from "./data/playlist";

const changDayRules = [
  "eat something good",
  "smile a lot",
  "take cute pictures",
  "don’t be stressed",
];

function App() {
  const [opened, setOpened] = useState(false);
  const mainRef = useRef(null);

  const openEnvelope = () => {
    setOpened(true);
    window.setTimeout(() => {
      mainRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 650);
  };

  const replayMagic = () => {
    setOpened(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,#fff7ed_0,#fff1f2_34%,#fffaf0_68%,#fff_100%)] text-stone-800">
      <FloatingDecor />
      <EnvelopeScreen opened={opened} onOpen={openEnvelope} />

      <main ref={mainRef} className="relative z-10 pb-12">
        <Section eyebrow="June 14" title="Happy Birthday, Chang 🤍">
          <p>
            I know I’m far away, but I still wanted to make something small just
            for you. Something you can open today and hopefully smile at, even
            if I can’t be there in person.
          </p>
          <p>
            I hope your birthday feels soft, happy, and full of love. You
            deserve a day that makes you feel special.
          </p>
        </Section>

        <Section
          eyebrow="Virginia → Vietnam"
          title="A little closer than a message"
        >
          <p>
            Even from the other side of the world, I wanted to send you
            something that felt a little closer than a normal message.
          </p>
          <p>So this is my tiny way of saying: I’m thinking of you today.</p>
          <DistanceLine />
        </Section>

        <Section eyebrow="official holiday" title="June 14">
          <div className="rounded-3xl bg-rose-50/70 p-5 text-center">
            <p className="font-serif text-2xl text-rose-950">
              Officially known as Chang Day ✨
            </p>
            <p className="mt-3 text-stone-600">
              A very important holiday, celebrated internationally by me.
            </p>
          </div>
          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            {changDayRules.map((rule) => (
              <motion.div
                key={rule}
                className="flex items-center gap-3 rounded-2xl border border-rose-100 bg-white/55 px-4 py-3 text-left"
                whileHover={{ y: -3 }}
              >
                <span className="text-rose-400" aria-hidden="true">
                  ♡
                </span>
                <span>{rule}</span>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section eyebrow="birthday wish" title="For this new year">
          <p>
            I hope this new year of your life brings you peace, confidence,
            happiness, and people who love you properly.
          </p>
          <p>
            I hope you laugh more, worry less, and feel proud of the person
            you’re becoming.
          </p>
          <p className="font-serif text-3xl text-rose-950">
            Happy birthday, Chang.
          </p>
          <p className="pt-3 text-stone-600">
            From someone far away,
            <br />
            Loc
          </p>
        </Section>

        <Section eyebrow="tiny gift" title="A Little Playlist For You 🎧">
          <p className="text-stone-500">songs that make me think of you</p>
          <p>
            Since I can’t give you flowers in person today, I made you this
            instead — a few songs that remind me of you.
          </p>
          <div className="grid gap-4 pt-3 sm:grid-cols-2">
            {playlistTracks.map((track, index) => (
              <PlaylistCard key={track.title} track={track} index={index} />
            ))}
          </div>
        </Section>

        <motion.section
          className="relative z-10 mx-auto max-w-2xl px-5 py-14 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="rounded-[2rem] border border-white/70 bg-gradient-to-br from-white/70 to-rose-50/80 p-8 shadow-[0_24px_80px_rgba(185,111,121,0.16)] backdrop-blur">
            <h2 className="font-serif text-4xl text-rose-950">
              Happy Birthday, Chang 🤍
            </h2>
            <p className="mt-4 text-stone-600">Made with care by Loc</p>
            <motion.button
              type="button"
              onClick={replayMagic}
              className="mt-8 rounded-full bg-rose-900 px-6 py-3 text-sm font-semibold lowercase tracking-[0.12em] text-white shadow-xl shadow-rose-900/20 transition hover:bg-rose-800 focus:outline-none focus:ring-4 focus:ring-rose-200"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              replay birthday magic ✨
            </motion.button>
          </div>
        </motion.section>
      </main>
    </div>
  );
}

export default App;
