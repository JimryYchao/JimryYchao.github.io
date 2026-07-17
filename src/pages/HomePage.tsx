import HeroSection from '../components/HeroSection';
import ProjectCard from '../components/ProjectCard';
import ArticleCard from '../components/ArticleCard';
import { projects } from '../data/projects';
import { articles } from '../data/articles';
import { Github, Code, Gamepad2, BookOpen } from 'lucide-react';

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3);
  const latestArticles = articles.slice(0, 4);

  const stats = [
    { icon: Code, label: 'Unity项目', value: '12+' },
    { icon: Gamepad2, label: '小游戏', value: '8+' },
    { icon: BookOpen, label: '技术文章', value: '20+' },
    { icon: Github, label: 'GitHub仓库', value: '30+' },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection />

      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-2xl bg-dark-700/50 border border-dark-600"
              >
                <stat.icon className="w-8 h-8 text-accent-400 mx-auto mb-3" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="featured" className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-accent-400 text-sm font-medium tracking-wider uppercase mb-2">
              Featured Works
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              精选<span className="gradient-text">作品集</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="/works"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-dark-700 border border-dark-600 text-white hover:bg-accent-500/20 hover:border-accent-500/50 transition-all"
            >
              查看全部作品
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-accent-400 text-sm font-medium tracking-wider uppercase mb-2">
              Latest Articles
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              最新<span className="gradient-text">技术文章</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="/articles"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-dark-700 border border-dark-600 text-white hover:bg-accent-500/20 hover:border-accent-500/50 transition-all"
            >
              查看全部文章
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
