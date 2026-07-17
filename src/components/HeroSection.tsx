import { ChevronDown, Code, Gamepad2, BookOpen, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const quickLinks = [
    { icon: Code, label: '作品集', href: '/works', color: 'from-accent-500 to-purple-500' },
    { icon: Gamepad2, label: '游戏试玩', href: '/games', color: 'from-unity to-orange-500' },
    { icon: BookOpen, label: '技术文档', href: '/articles', color: 'from-green-500 to-teal-500' },
    { icon: Github, label: 'GitHub', href: '/github', color: 'from-gray-400 to-gray-600' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-dark-900">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 via-transparent to-purple-500/10" />
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-accent-500/30 rounded-full particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${4 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <div className="animate-fade-in">
          <p className="text-accent-400 text-sm font-medium tracking-wider uppercase mb-4">
            游戏开发 | Unity | 技术分享
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="text-white">欢迎来到</span>
            <br />
            <span className="gradient-text">Unity Dev Blog</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12">
            这里是我的游戏开发作品集、技术博客和 GitHub 知识库。
            探索我的 Unity 项目、试玩小游戏、学习技术教程。
          </p>
        </div>

        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {quickLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`group flex flex-col items-center gap-3 p-6 rounded-2xl bg-dark-700/50 border border-dark-600 hover:border-transparent hover:bg-gradient-to-br hover:${link.color} transition-all duration-300 card-hover`}
              >
                <div className={`p-3 rounded-xl bg-dark-600/50 group-hover:bg-white/10 transition-colors`}>
                  <link.icon className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
                </div>
                <span className="text-gray-300 group-hover:text-white font-medium">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-16 animate-bounce">
          <a href="#featured" className="inline-flex flex-col items-center text-gray-400 hover:text-white transition-colors">
            <span className="text-sm mb-2">向下滚动</span>
            <ChevronDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
}
