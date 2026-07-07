import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from '../SectionTitle';
import ProjectCard from '../ProjectCard';

const INITIAL_COUNT = 6;

export default function Projects({ projects }) {
  const [showAll, setShowAll] = useState(false);
  const hasMore = projects.length > INITIAL_COUNT;
  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-[1120px] mx-auto px-8">
        <SectionTitle eyebrow="Projects" title="Featured Projects" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {visible.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>

        {hasMore && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="text-sm font-semibold text-ink border border-line px-6 py-3 rounded-full transition-colors hover:border-accent hover:text-[#15803d]"
            >
              {showAll ? '▲ Show Less' : `▼ Show More (${projects.length - INITIAL_COUNT})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
