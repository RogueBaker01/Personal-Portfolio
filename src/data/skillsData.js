import { processImagePaths } from '@/utils/paths';
import { SKILLS_ICONS } from '@/data/config';

const skillsDataRaw = [
  {
    id: 'aiCv',
    title: 'AI & Computer Vision',
    items: [
      { name: 'Python', icon: `/images/${SKILLS_ICONS.python}` },
      { name: 'Pandas', icon: `/images/${SKILLS_ICONS.pandas}` },
      { name: 'Google Colab', icon: `/images/${SKILLS_ICONS.colab}` },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Mobile',
    items: [
      { name: 'FastAPI', icon: `/images/${SKILLS_ICONS.fastapi}` },
      { name: 'PostgreSQL', icon: `/images/${SKILLS_ICONS.postgresql}` },
      { name: 'React Native', icon: `/images/${SKILLS_ICONS.react}` },
      { name: 'REST API', icon: `/images/${SKILLS_ICONS.restApi}` },
      { name: 'Node.js', icon: `/images/${SKILLS_ICONS.nodejs}` },
      { name: 'JavaScript', icon: `/images/${SKILLS_ICONS.javascript}` },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    items: [
      { name: 'Microsoft Azure', icon: `/images/${SKILLS_ICONS.azure}` },
      { name: 'Docker', icon: `/images/${SKILLS_ICONS.docker}` },
      { name: 'Git', icon: `/images/${SKILLS_ICONS.git}` },
      { name: 'GitHub', icon: `/logos/github.png` },
    ],
  },
];

export const SKILLS_DATA = processImagePaths(skillsDataRaw);
