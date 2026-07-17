import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Tag, Share2, Bookmark } from 'lucide-react';
import { useState, useEffect } from 'react';
import { articles } from '../data/articles';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function ArticleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [toc, setToc] = useState<{ text: string; id: string }[]>([]);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const article = articles.find((a) => a.id === id);

  useEffect(() => {
    if (article) {
      const headings = article.content.match(/^#+\s.+$/gm);
      if (headings) {
        setToc(headings.map((h) => {
          const level = h.match(/^#+/)?.[0].length || 1;
          const text = h.replace(/^#+\s/, '').trim();
          const id = text.toLowerCase().replace(/\s+/g, '-');
          return { text, id, level };
        }).filter((h) => h.level <= 3));
      }
    }
  }, [article]);

  if (!article) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">文章不存在</h2>
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300"
          >
            <ArrowLeft size={20} />
            返回文章列表
          </Link>
        </div>
      </div>
    );
  }

  const renderContent = (content: string) => {
    const lines = content.split('\n');
    const elements: JSX.Element[] = [];
    let key = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.startsWith('```')) {
        const language = line.match(/```(\w+)/)?.[1] || 'text';
        let codeContent = '';
        i++;
        while (i < lines.length && !lines[i].startsWith('```')) {
          codeContent += lines[i] + '\n';
          i++;
        }
        elements.push(
          <div key={key++} className="my-6 rounded-xl overflow-hidden border border-dark-600">
            <SyntaxHighlighter
              language={language}
              style={oneLight}
              customStyle={{ margin: 0, background: '#1e293b' }}
            >
              {codeContent.trim()}
            </SyntaxHighlighter>
          </div>
        );
      } else if (line.startsWith('# ')) {
        const text = line.replace('# ', '');
        elements.push(
          <h1 key={key++} id={text.toLowerCase().replace(/\s+/g, '-')} className="text-3xl font-bold text-white my-8">
            {text}
          </h1>
        );
      } else if (line.startsWith('## ')) {
        const text = line.replace('## ', '');
        elements.push(
          <h2 key={key++} id={text.toLowerCase().replace(/\s+/g, '-')} className="text-2xl font-bold text-white my-6">
            {text}
          </h2>
        );
      } else if (line.startsWith('### ')) {
        const text = line.replace('### ', '');
        elements.push(
          <h3 key={key++} id={text.toLowerCase().replace(/\s+/g, '-')} className="text-xl font-semibold text-white my-4">
            {text}
          </h3>
        );
      } else if (line.startsWith('- ')) {
        elements.push(
          <li key={key++} className="text-gray-300 my-2 flex items-start gap-2">
            <span className="text-accent-400 mt-1">•</span>
            {line.replace('- ', '')}
          </li>
        );
      } else if (line.startsWith('1. ')) {
        elements.push(
          <li key={key++} className="text-gray-300 my-2 flex items-start gap-2">
            <span className="text-accent-400 mt-1">1.</span>
            {line.replace('1. ', '')}
          </li>
        );
      } else if (line.trim()) {
        elements.push(
          <p key={key++} className="text-gray-300 leading-relaxed my-4">
            {line}
          </p>
        );
      }
    }

    return elements;
  };

  return (
    <div className="min-h-screen pt-16 pb-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            返回文章列表
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`p-2 rounded-lg transition-all ${
                isBookmarked
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600'
              }`}
              title={isBookmarked ? '取消收藏' : '收藏'}
            >
              <Bookmark size={20} className={isBookmarked ? 'fill-current' : ''} />
            </button>
            <button
              className="p-2 rounded-lg bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600 transition-all"
              title="分享"
            >
              <Share2 size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <article className="bg-dark-800 rounded-2xl p-8 md:p-10 border border-dark-600">
              <div className="mb-6">
                <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm font-medium rounded-full">
                  {article.category}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mb-8 text-gray-400 text-sm">
                <span className="flex items-center gap-2">
                  <Clock size={16} />
                  {article.readTime} 分钟阅读
                </span>
                <span>{article.date}</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-dark-700 text-gray-400 text-sm rounded-lg"
                  >
                    <Tag size={14} />
                    {tag}
                  </span>
                ))}
              </div>

              <div className="prose prose-invert max-w-none">
                {renderContent(article.content)}
              </div>
            </article>
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-24 space-y-4">
              <div className="rounded-xl p-4 bg-dark-700 border border-dark-600">
                <h3 className="font-semibold text-white mb-3">目录</h3>
                <nav className="space-y-2">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block text-gray-400 hover:text-accent-400 text-sm transition-colors"
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-xl p-4 bg-gradient-to-br from-accent-500/20 to-purple-500/20 border border-accent-500/30">
                <h3 className="font-semibold text-white mb-2">相关标签</h3>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-dark-600/50 text-gray-300 text-xs rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
