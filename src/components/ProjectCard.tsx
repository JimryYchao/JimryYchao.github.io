import { ArrowRight, Gamepad2, Layers, Box, Settings } from 'lucide-react';
import type { Project } from '../data/types';

interface ProjectCardProps {
  project: Project;
}

const typeIcons = {
  '2d': Layers,
  '3d': Box,
  'vr': Gamepad2,
  'tool': Settings,
};

const typeLabels = {
  '2d': '2D游戏',
  '3d': '3D游戏',
  'vr': 'VR体验',
  'tool': '工具框架',
};

const typeColors = {
  '2d': 'bg-green-500/20 text-green-400 border-green-500/30',
  '3d': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'vr': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'tool': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const Icon = typeIcons[project.type];

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-dark-700 border border-dark-600 card-hover">
      <div className="aspect-video overflow-hidden">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
      </div>

      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="flex items-center gap-2 mb-3">
          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${typeColors[project.type]}`}>
            <Icon size={12} />
            {typeLabels[project.type]}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-dark-600/50 text-gray-300 text-xs rounded-lg"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href={`/works/${project.id}`}
          className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 font-medium text-sm transition-colors"
        >
          查看详情
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  );
}
