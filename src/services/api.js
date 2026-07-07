// Central place to read portfolio content.
// Swapping this to fetch from a CMS or backend later only means editing this file.

import profile from '../data/profile.json';
import experience from '../data/experience.json';
import projects from '../data/projects.json';
import skills from '../data/skills.json';
import achievements from '../data/achievements.json';
import socials from '../data/socials.json';

export const getProfile = () => profile;
export const getExperience = () => experience;
export const getProjects = () => projects;
export const getSkills = () => skills;
export const getAchievements = () => achievements;
export const getSocials = () => socials;
