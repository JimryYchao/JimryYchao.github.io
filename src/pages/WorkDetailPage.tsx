import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, Play, Layers, Box, Gamepad2, Settings } from 'lucide-react';
import { projects } from '../data/projects';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

const typeLabels = {
  '2d': '2D游戏',
  '3d': '3D游戏',
  'vr': 'VR体验',
  'tool': '工具框架',
};

const typeIcons = {
  '2d': Layers,
  '3d': Box,
  'vr': Gamepad2,
  'tool': Settings,
};

export default function WorkDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">项目不存在</h2>
          <Link
            to="/works"
            className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300"
          >
            <ArrowLeft size={20} />
            返回作品集
          </Link>
        </div>
      </div>
    );
  }

  const Icon = typeIcons[project.type];

  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="relative h-80 md:h-96 overflow-hidden">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent-500/20 text-accent-400 text-sm font-medium rounded-full mb-4">
            <Icon size={14} />
            {typeLabels[project.type]}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {project.title}
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            {project.description}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <section className="mb-8">
              <h2 className="text-xl font-bold text-white mb-4">项目介绍</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 leading-relaxed">
                  {project.description} 这个项目展示了 Unity 开发的核心技术，
                  包括场景管理、对象交互、UI 设计等方面的最佳实践。
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-white mb-4">技术栈</h2>
              <div className="flex flex-wrap gap-3">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-gradient-to-r from-accent-500/20 to-purple-500/20 text-accent-400 rounded-xl font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-white mb-4">项目截图</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.images.map((image, index) => (
                  <div key={index} className="rounded-xl overflow-hidden">
                    <img
                      src={image}
                      alt={`${project.title} 截图 ${index + 1}`}
                      className="w-full h-auto"
                    />
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-white mb-4">核心代码示例</h2>
              <div className="rounded-xl overflow-hidden border border-dark-600">
                <SyntaxHighlighter
                  language="csharp"
                  style={oneLight}
                  customStyle={{ margin: 0, background: '#1e293b' }}
                >
                  {`using UnityEngine;

public class ${project.title.replace(/\s+/g, '')} : MonoBehaviour
{
    [SerializeField] private float speed = 5f;
    
    private void Update()
    {
        transform.Translate(Vector3.forward * speed * Time.deltaTime);
    }
}`}
                </SyntaxHighlighter>
              </div>
            </section>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl p-6 bg-dark-700 border border-dark-600">
              <h3 className="font-semibold text-white mb-4">快速链接</h3>
              <div className="space-y-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 bg-dark-600 rounded-lg text-gray-300 hover:text-white hover:bg-dark-500 transition-all"
                  >
                    <Github size={20} className="text-gray-400" />
                    <span>GitHub 仓库</span>
                    <ExternalLink size={16} className="ml-auto text-gray-500" />
                  </a>
                )}
                {project.demoUrl && (
                  <Link
                    to={project.demoUrl}
                    className="flex items-center gap-3 px-4 py-3 bg-accent-500 rounded-lg text-white hover:bg-accent-600 transition-all"
                  >
                    <Play size={20} />
                    <span>在线试玩</span>
                    <ExternalLink size={16} className="ml-auto" />
                  </Link>
                )}
              </div>
            </div>

            <div className="rounded-xl p-6 bg-dark-700 border border-dark-600">
              <h3 className="font-semibold text-white mb-4">项目信息</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">类型</span>
                  <span className="text-gray-300">{typeLabels[project.type]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">技术栈</span>
                  <span className="text-gray-300">{project.techStack.length} 项</span>
                </div>
              </div>
            </div>

            <Link
              to="/works"
              className="flex items-center justify-center gap-2 px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-gray-300 hover:text-white hover:bg-dark-600 transition-all"
            >
              <ArrowLeft size={20} />
              返回作品集
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
