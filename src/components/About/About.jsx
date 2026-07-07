import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle';

export default function About({ profile }) {
  return (
    <section id="about" className="py-24">
      <div className="max-w-[1120px] mx-auto px-8 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-14 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SectionTitle eyebrow="About" />
          <h2 className="font-heading text-[28px] font-extrabold mb-4.5">
            Software Engineer passionate about backend systems &amp; AI
          </h2>
          <p className="text-ink-soft text-[15.5px]">{profile.about}</p>
          <div className="inline-flex items-center gap-2 mt-4.5 bg-accent-soft text-[#15803d] text-[13px] font-semibold px-3.5 py-2 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Currently at {profile.currentCompany}
          </div>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="list-none m-0 p-0 grid gap-2.5"
        >
          {profile.focusAreas.map((area) => (
            <li
              key={area}
              className="flex items-center gap-2.5 text-[14.5px] bg-card border border-line px-4 py-3 rounded-[10px]"
            >
              <span className="w-[7px] h-[7px] rounded-full bg-accent shrink-0" />
              {area}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
