import { Clock, ArrowRight, Tag } from 'lucide-react';
import type { Article } from '../data/types';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <div className="group rounded-xl p-6 bg-dark-700 border border-dark-600 card-hover">
      <div className="flex items-center gap-2 mb-3">
        <span className="px-3 py-1 bg-accent-500/20 text-accent-400 text-xs font-medium rounded-full">
          {article.category}
        </span>
        <div className="flex items-center gap-1 text-gray-500 text-xs">
          <Clock size={12} />
          {article.readTime} 分钟阅读
        </div>
      </div>

      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent-400 transition-colors">
        {article.title}
      </h3>
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
        {article.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 px-2 py-1 bg-dark-600/50 text-gray-400 text-xs rounded-lg"
          >
            <Tag size={10} />
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-gray-500 text-xs">
          {article.date}
        </span>
        <a
          href={`/articles/${article.id}`}
          className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 font-medium text-sm transition-colors"
        >
          阅读文章
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  );
}
