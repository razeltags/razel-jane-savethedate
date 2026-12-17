import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-xl text-center"
    >
      <p
        className={`text-[11px] font-medium uppercase tracking-[0.28em] ${
          light ? 'text-[#DFC385]' : 'text-[#438F91]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-editorial text-4xl font-normal tracking-tight sm:text-5xl ${
          light ? 'text-[#FAFDFC]' : 'text-[#1E3436]'
        }`}
      >
        {title}
      </h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-3">
        <span
          className={`h-px w-10 ${light ? 'bg-[#78C6C4]/45' : 'bg-[#C39B4A]/45'}`}
        />
        <span
          className={`h-1.5 w-1.5 rotate-45 ${
            light ? 'bg-[#DFC385]' : 'bg-[#C39B4A]'
          }`}
        />
        <span
          className={`h-px w-10 ${light ? 'bg-[#78C6C4]/45' : 'bg-[#C39B4A]/45'}`}
        />
      </div>
      {subtitle && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            light ? 'text-[#E6F2F0]/80' : 'text-[#587173]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
