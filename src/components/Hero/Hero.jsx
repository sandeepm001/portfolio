import { motion } from 'framer-motion';

export default function Hero({ profile }) {
  const initials = `${profile.firstName[0]}${profile.lastName[0]}`;

  return (
    <header
      id="home"
      className="pt-[150px] md:pt-[180px] pb-24 grid grid-cols-1 md:grid-cols-[1fr_420px] gap-10 items-center max-w-[1120px] mx-auto px-8 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <p className="text-[15px] font-medium text-ink-soft mb-2">Hi, I'm</p>
        <h1 className="font-heading font-extrabold leading-[1.05] text-[38px] md:text-[56px]">
          {profile.firstName} <span className="text-accent">{profile.lastName}</span>
        </h1>
        <p className="font-heading text-base font-semibold uppercase tracking-[0.06em] text-ink-soft mt-4 mb-3.5">
          {profile.role}
        </p>
        <p className="text-ink-soft max-w-[46ch] text-[15.5px] mb-8">{profile.tagline}</p>

        <div className="flex gap-3.5 flex-wrap">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-ink text-white text-sm font-semibold px-6 py-3.5 rounded-full transition-all hover:bg-accent hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(34,197,94,0.25)]"
          >
            View Projects
          </a>
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-2 border-[1.5px] border-line text-ink text-sm font-semibold px-6 py-3.5 rounded-full transition-all hover:border-ink hover:-translate-y-0.5"
          >
            Download Resume
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
        className="relative w-full aspect-[1/1.1] max-w-[320px] md:max-w-none mx-auto"
      >
        <div className="absolute -inset-[10%] rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(34,197,94,0.18),transparent_65%)] blur-[10px]" />

        <motion.svg
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 -left-[6%] w-[70px] opacity-70"
          viewBox="0 0 70 70"
          fill="none"
        >
          <circle cx="35" cy="35" r="30" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="4 6" />
        </motion.svg>

        <motion.svg
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          className="absolute bottom-[4%] -right-[10%] w-14 opacity-70"
          viewBox="0 0 56 56"
          fill="none"
        >
          <path d="M4 28c8-18 40-18 48 0" stroke="#22c55e" strokeWidth="1.5" />
        </motion.svg>

        <motion.svg
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2.4 }}
          className="absolute top-[38%] -right-[14%] w-10 opacity-25"
          viewBox="0 0 40 40"
          fill="none"
        >
          <circle cx="20" cy="20" r="16" stroke="#111827" strokeWidth="1.2" />
        </motion.svg>

        <span className="absolute top-[6%] -right-[4%] font-heading text-[11px] font-semibold text-ink-soft text-center w-[74px]">
          Open to
          <br />
          opportunities ↴
        </span>

        {/* Swap this div for a real photo (grayscale works well) once you have one */}
        <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-gray-300 via-gray-700 to-ink overflow-hidden flex items-center justify-center shadow-[0_30px_60px_-20px_rgba(17,24,39,0.35)]">
          <span className="font-heading text-white/85 font-bold text-5xl">{initials}</span>
        </div>
      </motion.div>
    </header>
  );
}
