import {
  Atom, Code, Cpu, Wind, Server, Globe, Smartphone, Database,
  Users, Lightbulb, RefreshCw, Clock, Shield, MessageSquare,
  GitBranch, Terminal, Layers, Zap
} from 'lucide-react';

export const skillGroups = [
  {
    titleKey: 'skills.hard_skills',
    skills: [
      { label: 'Laravel', icon: Server },
      { label: 'React JS', icon: Atom },
      { label: 'Flutter', icon: Smartphone },
      { label: 'Express JS', icon: Server },
      { label: 'MySQL', icon: Database },
      { label: 'HTML5 & CSS3', icon: Code },
      { label: 'JavaScript (ES6+)', icon: Cpu },
      { label: 'REST API', icon: Globe },
    ]
  },
  {
    titleKey: 'skills.soft_skills',
    skills: [
      { label: 'Integrity', icon: Shield },
      { label: 'Communication', icon: MessageSquare },
      { label: 'Problem Solving', icon: Lightbulb },
      { label: 'Teamwork', icon: Users },
      { label: 'Adaptability', icon: RefreshCw },
      { label: 'Time Management', icon: Clock },
    ]
  },
  {
    titleKey: 'skills.tools_tech',
    skills: [
      { label: 'Git & GitHub', icon: GitBranch },
      { label: 'VS Code', icon: Terminal },
      { label: 'Figma', icon: Layers },
      { label: 'Vite', icon: Zap },
    ]
  }
];

export default skillGroups;
