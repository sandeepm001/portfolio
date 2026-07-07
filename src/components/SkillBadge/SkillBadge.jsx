export default function SkillBadge({ label }) {
  return (
    <span className="text-[12.5px] font-medium text-ink bg-white border border-line px-3 py-1.5 rounded-full transition-colors hover:border-accent hover:text-[#15803d]">
      {label}
    </span>
  );
}
