import { useState } from 'react';
import { Filter, Tag } from 'lucide-react';
import ArticleCard from '../components/ArticleCard';
import { articles } from '../data/articles';

type CategoryType = 'all' | string;

export default function ArticlesPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['all', ...new Set(articles.map((a) => a.category))];
  const allTags = [...new Set(articles.flatMap((a) => a.tags))];

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="bg-gradient-to-br from-green-500/10 via-dark-900 to-teal-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <p className="text-green-400 text-sm font-medium tracking-wider uppercase mb-2">
              Articles
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              技术<span className="text-green-400">文档</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              分享 Unity 游戏开发的技术经验和最佳实践。
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="relative max-w-md mx-auto mb-6">
            <input
              type="text"
              placeholder="搜索文章..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-xl bg-dark-700 border border-dark-600 text-white placeholder-gray-500 focus:outline-none focus:border-accent-500 transition-colors"
            />
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                  activeCategory === category
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                    : 'bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600 border border-dark-600'
                }`}
              >
                {category === 'all' ? '全部' : category}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {allTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-3 py-1 bg-dark-700 text-gray-400 text-xs rounded-full hover:text-white hover:bg-dark-600 transition-colors cursor-default"
              >
                <Tag size={12} />
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400">暂无匹配的文章</p>
          </div>
        )}
      </div>
    </div>
  );
}
