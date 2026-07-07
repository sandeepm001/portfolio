import { motion } from 'framer-motion';

/**
 * A single timeline entry. `side` controls which half of the alternating
 * timeline it sits on ('left' | 'right') and which direction it slides in from.
 */
export default function ExperienceCard({ job, side }) {
  const isLeft = side === 'left';

  return (
    <div className={`relative w-full md:w-1/2 pb-14 md:pb-16 pl-[50px] md:pl-0 ${
      isLeft ? 'md:pr-11 md:text-right' : 'md:ml-auto md:pl-11 md:text-left'
    }`}>
      <span
        className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-accent border-[3px] border-white shadow-[0_0_0_2px_theme(colors.accent)] ${
          isLeft ? 'left-3 md:left-auto md:-right-2' : 'left-3 md:-left-2'
        }`}
      />

      <motion.div
        initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="font-heading text-[12.5px] font-bold text-accent tracking-[0.05em]">
          {job.date}
        </div>

        <div className="bg-card border border-line rounded-2xl px-6 py-5.5 mt-2.5 transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(17,24,39,0.15)]">
          <div className="text-base font-bold mb-0.5">{job.role}</div>
          <div className="text-ink-soft text-[13.5px] mb-2.5">{job.company}</div>
          <p className="text-sm text-ink-soft mb-3">{job.summary}</p>
          <div className={`flex flex-wrap gap-1.5 ${isLeft ? 'md:justify-end' : ''}`}>
            {job.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-semibold text-ink-soft bg-white border border-line px-2.5 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
