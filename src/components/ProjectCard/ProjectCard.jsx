import { motion } from 'framer-motion';

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.06 }}
      whileHover={{ y: -6, rotate: -0.3 }}
      className="border border-line rounded-2xl overflow-hidden bg-white flex flex-col transition-shadow hover:shadow-[0_20px_40px_-16px_rgba(17,24,39,0.2)] hover:border-accent"
    >
      <div className="h-[130px] bg-gradient-to-br from-ink to-gray-700 flex items-center justify-center">
        <span className="font-heading text-white/70 text-[13px] font-semibold tracking-[0.04em]">
          {project.label}
        </span>
      </div>

      <div className="p-5.5 flex flex-col flex-1">
        <h3 className="text-base font-semibold mb-2">{project.title}</h3>
        <p className="text-[13.5px] text-ink-soft mb-3.5 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-semibold text-ink-soft bg-card border border-line px-2.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-2.5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12.5px] font-semibold px-3.5 py-2 rounded-full border border-line transition-colors hover:bg-ink hover:text-white hover:border-ink"
            >
              GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12.5px] font-semibold px-3.5 py-2 rounded-full border border-line transition-colors hover:bg-ink hover:text-white hover:border-ink"
            >
              Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
