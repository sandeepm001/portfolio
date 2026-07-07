import { motion } from 'framer-motion';

export default function Stats({ stats }) {
  return (
    <section className="py-14 border-t border-b border-line">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-[1120px] mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-5 text-center"
      >
        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="font-heading text-4xl font-extrabold">
              {stat.value.replace('+', '')}
              <span className="text-accent">+</span>
            </div>
            <div className="text-ink-soft text-[13.5px] mt-1.5">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
