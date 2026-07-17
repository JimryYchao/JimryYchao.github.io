import { useState } from 'react';
import { Layers, Box, Gamepad2, Settings, Filter } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

type ProjectType = 'all' | '2d' | '3d' | 'vr' | 'tool';

const typeFilters = [
  { id: 'all' as ProjectType, label: '全部', icon: Filter },
  { id: '2d' as ProjectType, label: '2D游戏', icon: Layers },
  { id: '3d' as ProjectType, label: '3D游戏', icon: Box },
  { id: 'vr' as ProjectType, label: 'VR体验', icon: Gamepad2 },
  { id: 'tool' as ProjectType, label: '工具框架', icon: Settings },
];

export default function WorksPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectType>('all');

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.type === activeFilter);

  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="bg-gradient-to-br from-accent-500/10 via-dark-900 to-purple-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <p className="text-accent-400 text-sm font-medium tracking-wider uppercase mb-2">
              Portfolio
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Unity <span className="gradient-text">作品集</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              探索我的 Unity 游戏开发项目，包括 2D/3D 游戏、VR 体验和工具框架。
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {typeFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeFilter === filter.id
                  ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/30'
                  : 'bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600 border border-dark-600'
              }`}
            >
              <filter.icon size={16} />
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <Box className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">暂无该类型的项目</p>
          </div>
        )}
      </div>
    </div>
  );
}
