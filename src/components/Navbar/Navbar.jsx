import useScrolled from '../../hooks/useScrolled';
import useScrollSpy from '../../hooks/useScrollSpy';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ resumeUrl }) {
  const scrolled = useScrolled(40);
  const activeId = useScrollSpy(LINKS.map((l) => l.id));

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/75 backdrop-blur-md shadow-[0_1px_0_0_theme(colors.line)] py-3.5' : 'py-5'
      }`}
    >
      <div className="max-w-[1120px] mx-auto px-8 flex items-center justify-between">
        <span className="font-heading font-extrabold text-lg">
          sandeep<span className="text-accent">.</span>dev
        </span>

        <ul className="hidden md:flex gap-7 list-none m-0 p-0">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`text-[13.5px] font-medium pb-1 border-b-2 transition-colors ${
                  activeId === link.id
                    ? 'text-ink border-accent'
                    : 'text-ink-soft border-transparent hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={resumeUrl}
          download
          className="bg-ink text-white text-[13px] font-semibold px-[18px] py-2.5 rounded-full transition-all hover:bg-accent hover:scale-[1.04]"
        >
          Download CV
        </a>
      </div>
    </nav>
  );
}
