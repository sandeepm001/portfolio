import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Stats from '../components/Stats';
import Timeline from '../components/Timeline';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

import {
  getProfile,
  getExperience,
  getProjects,
  getSkills,
  getAchievements,
  getSocials,
} from '../services/api';

export default function Home() {
  const profile = getProfile();
  const experience = getExperience();
  const projects = getProjects();
  const skills = getSkills();
  const achievements = getAchievements();
  const socials = getSocials();

  return (
    <>
      <Navbar resumeUrl={profile.resumeUrl} />
      <Hero profile={profile} />
      <About profile={profile} />
      <Stats stats={profile.stats} />
      <Timeline experience={experience} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Achievements achievements={achievements} />
      <Contact socials={socials} />
      <Footer name={profile.name} />
    </>
  );
}
