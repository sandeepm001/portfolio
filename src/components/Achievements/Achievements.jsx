import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle';

export default function Achievements({ achievements }) {
  return (
    <section id="achievements" className="py-24">
      <div className="max-w-[1120px] mx-auto px-8">
        <SectionTitle eyebrow="Achievements" title="Achievements & Certifications" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="text-center bg-card border border-line rounded-2xl px-5 py-8"
            >
              <div className="text-3xl mb-3">{a.emoji}</div>
              <div className="font-heading font-bold text-base">{a.title}</div>
              <div className="text-ink-soft text-[13px] mt-1">{a.subtitle}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
