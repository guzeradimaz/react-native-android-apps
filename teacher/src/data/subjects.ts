import { SubjectInfo } from '../types';
import { mathChapters } from './math';
import { physicsChapters } from './physics';
import { chemistryChapters } from './chemistry';

export const subjects: SubjectInfo[] = [
  {
    id: 'math',
    name: 'Mathematics',
    icon: 'calculator-outline',
    chaptersCount: mathChapters.length,
    lessonsCount: mathChapters.reduce((sum, ch) => sum + ch.topics.length, 0),
    description:
      'From algebra and geometry to trigonometry and probability — build a solid mathematical foundation.',
    color: '#F43F5E',
    lightColor: '#FFF1F2',
    gradient: ['#F43F5E', '#FB7185'],
  },
  {
    id: 'physics',
    name: 'Physics',
    icon: 'planet-outline',
    chaptersCount: physicsChapters.length,
    lessonsCount: physicsChapters.reduce((sum, ch) => sum + ch.topics.length, 0),
    description:
      'Explore mechanics, thermodynamics, electricity, optics, and waves that govern the physical world.',
    color: '#8B5CF6',
    lightColor: '#F5F3FF',
    gradient: ['#8B5CF6', '#A78BFA'],
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    icon: 'flask-outline',
    chaptersCount: chemistryChapters.length,
    lessonsCount: chemistryChapters.reduce((sum, ch) => sum + ch.topics.length, 0),
    description:
      'Discover atomic structure, chemical bonds, reactions, solutions, and the laws governing gases.',
    color: '#14B8A6',
    lightColor: '#F0FDFA',
    gradient: ['#14B8A6', '#5EEAD4'],
  },
];
