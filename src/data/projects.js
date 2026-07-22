import { Shirt, CheckSquare, Smartphone, Ticket, Globe } from 'lucide-react';

export const projectsData = [
  {
    id: 1,
    titleKey: 'projects.title_1',
    descKey: 'projects.desc_1',
    tags: ['PHP', 'HTML5', 'CSS3', 'MySQL'],
    githubUrl: 'https://github.com/AirelleJovan/Fashion-web',
    category: 'web',
    icon: Shirt,
    accent: 'text-rose-500',
    featuresKey: 'projects.features_1',
    challengesKey: 'projects.challenges_1'
  },
  {
    id: 2,
    titleKey: 'projects.title_2',
    descKey: 'projects.desc_2',
    tags: ['Laravel', 'Blade', 'Tailwind CSS', 'MySQL'],
    githubUrl: 'https://github.com/AirelleJovan/evoting',
    category: 'web',
    icon: CheckSquare,
    accent: 'text-indigo-500',
    featuresKey: 'projects.features_2',
    challengesKey: 'projects.challenges_2'
  },
  {
    id: 3,
    titleKey: 'projects.title_3',
    descKey: 'projects.desc_3',
    tags: ['Flutter', 'Dart', 'Android/iOS'],
    githubUrl: 'https://github.com/AirelleJovan/profil_diri_flutter',
    category: 'mobile',
    icon: Smartphone,
    accent: 'text-sky-500',
    featuresKey: 'projects.features_3',
    challengesKey: 'projects.challenges_3'
  },
  {
    id: 4,
    titleKey: 'projects.title_4',
    descKey: 'projects.desc_4',
    tags: ['Laravel', 'Blade', 'Bootstrap', 'MySQL'],
    githubUrl: 'https://github.com/AirelleJovan/tixid',
    category: 'web',
    icon: Ticket,
    accent: 'text-amber-500',
    featuresKey: 'projects.features_4',
    challengesKey: 'projects.challenges_4'
  },
  {
    id: 5,
    titleKey: 'projects.title_5',
    descKey: 'projects.desc_5',
    tags: ['PHP', 'Vanilla CSS', 'JavaScript', 'MySQL'],
    githubUrl: 'https://github.com/AirelleJovan/aplikasi-tiket-konser',
    category: 'web',
    icon: Ticket,
    accent: 'text-emerald-500',
    featuresKey: 'projects.features_5',
    challengesKey: 'projects.challenges_5'
  }
];

export default projectsData;
