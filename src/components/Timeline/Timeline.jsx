import SectionTitle from '../SectionTitle';
import ExperienceCard from '../ExperienceCard';

export default function Timeline({ experience }) {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-[1120px] mx-auto px-8">
        <SectionTitle eyebrow="Experience" title="Where I've worked" />

        <div className="relative max-w-[900px] mx-auto">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-line md:-translate-x-1/2" />

          <div className="flex flex-col md:block">
            {experience.map((job, i) => (
              <ExperienceCard key={job.id} job={job} side={i % 2 === 0 ? 'left' : 'right'} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
