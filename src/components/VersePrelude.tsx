import { motion } from 'framer-motion';
import { CalendarPlus } from 'lucide-react';
import { saveTheDateData } from '../data/saveTheDateData';
import { downloadSaveTheDateIcs } from '../utils/calendar';

export function VersePrelude() {
  return (
    <section id="details" className="paper-texture py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-[#78C6C4]/35 border-t-4 border-t-[#78C6C4] bg-white px-7 py-10 text-center shadow-md sm:px-12 sm:py-12"
        >
          <blockquote className="mx-auto max-w-xl">
            <p className="font-editorial text-2xl italic leading-relaxed text-[#1E3436] sm:text-3xl">
              “{saveTheDateData.couple.bibleVerse.text}”
            </p>
            <footer className="mt-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#438F91]">
              &mdash; {saveTheDateData.couple.bibleVerse.reference}
            </footer>
          </blockquote>

          <div className="mx-auto my-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#C39B4A]/45" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C39B4A]" />
            <span className="h-px w-10 bg-[#C39B4A]/45" />
          </div>

          <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#587173]">
            We are keeping our celebration intimate with our closest family and
            friends in <strong className="font-semibold text-[#1E3436]">Cebu City</strong>.
            Full ceremony, reception, entourage, and attire details will follow
            in our formal invitation—for now, please mark your calendar and
            let us know if you can join us!
          </p>

          <button
            type="button"
            onClick={downloadSaveTheDateIcs}
            className="mt-7 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C39B4A]/45 bg-[#FAF8F2] px-6 py-2.5 text-xs font-medium text-[#9E7B34] transition hover:bg-[#C39B4A] hover:text-white"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            <span>Add May 5, 2027 to Calendar (.ics)</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
