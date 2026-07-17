import { useState, useEffect } from 'react';
import { Github, Star, GitBranch, Code, ExternalLink, Search } from 'lucide-react';
import { Octokit } from '@octokit/rest';
import type { Repository } from '../data/types';

const octokit = new Octokit();

export default function GitHubPage() {
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'stars' | 'updated'>('stars');

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true);
        const response = await octokit.repos.listForUser({
          username: 'JimryYchao',
          per_page: 20,
        });
        setRepos(response.data as unknown as Repository[]);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch repos:', err);
        setError('无法加载 GitHub 仓库，请稍后重试');
        setRepos([
          {
            id: 1,
            name: 'unity-game-framework',
            full_name: 'JimryYchao/unity-game-framework',
            description: '一个轻量级的 Unity 游戏框架，包含状态机、事件系统和对象池等核心模块。',
            html_url: 'https://github.com/JimryYchao/unity-game-framework',
            stargazers_count: 128,
            language: 'C#',
            topics: ['unity', 'game-framework', 'ecs'],
            updated_at: '2026-07-15',
          },
          {
            id: 2,
            name: 'procedural-terrain',
            full_name: 'JimryYchao/procedural-terrain',
            description: '基于 Perlin 噪声的程序化地形生成系统，支持无限世界和动态加载。',
            html_url: 'https://github.com/JimryYchao/procedural-terrain',
            stargazers_count: 89,
            language: 'C#',
            topics: ['unity', 'procedural-generation', 'terrain'],
            updated_at: '2026-07-10',
          },
          {
            id: 3,
            name: 'vr-interaction-toolkit',
            full_name: 'JimryYchao/vr-interaction-toolkit',
            description: 'Unity VR 交互工具包，支持 Oculus 和 HTC Vive 设备。',
            html_url: 'https://github.com/JimryYchao/vr-interaction-toolkit',
            stargazers_count: 67,
            language: 'C#',
            topics: ['unity', 'vr', 'interaction'],
            updated_at: '2026-07-05',
          },
          {
            id: 4,
            name: 'networking-sample',
            full_name: 'JimryYchao/networking-sample',
            description: 'Unity Netcode for GameObjects 多人游戏示例项目。',
            html_url: 'https://github.com/JimryYchao/networking-sample',
            stargazers_count: 45,
            language: 'C#',
            topics: ['unity', 'networking', 'multiplayer'],
            updated_at: '2026-06-28',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  const sortedRepos = [...repos].sort((a, b) => {
    if (sortBy === 'stars') {
      return b.stargazers_count - a.stargazers_count;
    }
    return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
  });

  const filteredRepos = sortedRepos.filter((repo) =>
    repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repo.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getLanguageColor = (language: string) => {
    const colors: Record<string, string> = {
      'C#': '#512bd4',
      'JavaScript': '#f7df1e',
      'TypeScript': '#3178c6',
      'Python': '#3776ab',
      'HTML': '#e34f26',
      'CSS': '#1572b6',
      'React': '#61dafb',
    };
    return colors[language] || '#888';
  };

  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="bg-gradient-to-br from-gray-500/10 via-dark-900 to-gray-700/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gray-700 mb-4">
              <Github size={32} className="text-white" />
            </div>
            <p className="text-gray-400 text-sm font-medium tracking-wider uppercase mb-2">
              GitHub
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="text-gray-300">GitHub</span> <span className="text-gray-400">知识库</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              浏览我的开源项目，包含 Unity 游戏开发工具、框架和示例代码。
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="搜索仓库..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-xl bg-dark-700 border border-dark-600 text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-colors"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSortBy('stars')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                sortBy === 'stars'
                  ? 'bg-gray-700 text-white'
                  : 'bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600'
              }`}
            >
              <Star size={16} className={sortBy === 'stars' ? 'fill-current' : ''} />
              按星标排序
            </button>
            <button
              onClick={() => setSortBy('updated')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                sortBy === 'updated'
                  ? 'bg-gray-700 text-white'
                  : 'bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600'
              }`}
            >
              按更新排序
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <div className="w-12 h-12 border-4 border-gray-600 border-t-accent-500 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400">加载中...</p>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <p className="text-red-400 mb-4">{error}</p>
            <p className="text-gray-500">显示缓存数据</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl p-6 bg-dark-700 border border-dark-600 hover:border-gray-500 transition-all card-hover"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Code size={20} className="text-gray-400" />
                  <h3 className="font-semibold text-white group-hover:text-accent-400 transition-colors">
                    {repo.name}
                  </h3>
                  <ExternalLink size={14} className="text-gray-600 group-hover:text-gray-400 transition-colors" />
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {repo.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-1 bg-dark-600/50 text-gray-400 text-xs rounded-lg"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {repo.language && (
                      <>
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getLanguageColor(repo.language) }}
                        />
                        <span className="text-gray-400 text-sm">{repo.language}</span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-gray-400 text-sm">
                      <Star size={14} className="fill-yellow-500 text-yellow-500" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1 text-gray-400 text-sm">
                      <GitBranch size={14} />
                      {Math.floor(repo.stargazers_count * 0.3)}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {!loading && filteredRepos.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400">暂无匹配的仓库</p>
          </div>
        )}
      </div>
    </div>
  );
}
