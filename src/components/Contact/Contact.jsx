import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle';

export default function Contact({ socials }) {
  return (
    <section id="contact" className="py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-[1120px] mx-auto px-8 text-center"
      >
        <SectionTitle eyebrow="Contact" center />
        <h2 className="font-heading text-[32px] font-extrabold max-w-[16ch] mx-auto mb-9">
          Let's Build Something Great Together
        </h2>

        <div className="flex justify-center gap-5 flex-wrap">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target={s.id === 'email' ? undefined : '_blank'}
              rel="noopener noreferrer"
              title={s.label}
              className="w-[60px] h-[60px] rounded-full border-[1.5px] border-line flex items-center justify-center text-[15px] font-semibold transition-all hover:bg-ink hover:border-ink hover:text-white hover:-translate-y-1 hover:scale-105"
            >
              {s.short}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
