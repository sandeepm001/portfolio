import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle';
import SkillBadge from '../SkillBadge';

export default function Skills({ skills }) {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-[1120px] mx-auto px-8">
        <SectionTitle eyebrow="Stack" title="Skills" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.05 }}
              className="bg-card border border-line rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(17,24,39,0.15)]"
            >
              <h3 className="text-[15px] font-semibold mb-3.5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-sm bg-accent" />
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <SkillBadge key={item} label={item} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
