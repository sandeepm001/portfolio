import { motion } from 'framer-motion';

/**
 * Small green eyebrow label + heading, used above every section.
 */
export default function SectionTitle({ eyebrow, title, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={center ? 'text-center' : ''}
    >
      <p
        className={`font-heading text-[13px] font-bold uppercase tracking-[0.08em] text-accent mb-3 ${
          center ? 'flex justify-center' : ''
        }`}
      >
        {eyebrow}
      </p>
      {title && (
        <h2 className="font-heading text-[28px] font-extrabold tracking-tight mb-9">
          {title}
        </h2>
      )}
    </motion.div>
  );
}
