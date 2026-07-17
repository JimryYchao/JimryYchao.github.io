import { Github, Twitter, Linkedin, Mail, Code, Gamepad2, Award, BookOpen } from 'lucide-react';
import { siteConfig } from '../data/config';

export default function AboutPage() {
  const skills = [
    { name: 'Unity', level: 95, color: 'from-unity to-orange-500' },
    { name: 'C#', level: 90, color: 'from-purple-500 to-purple-700' },
    { name: 'JavaScript/TypeScript', level: 85, color: 'from-yellow-500 to-orange-500' },
    { name: 'React', level: 80, color: 'from-cyan-500 to-blue-500' },
    { name: 'Shader', level: 75, color: 'from-pink-500 to-rose-500' },
    { name: 'Networking', level: 70, color: 'from-green-500 to-teal-500' },
  ];

  const achievements = [
    { icon: Award, title: 'Unity 认证开发者', description: 'Unity 官方认证' },
    { icon: Code, title: '开源贡献者', description: '多个 GitHub 项目贡献者' },
    { icon: Gamepad2, title: '独立游戏开发者', description: '多款独立游戏发布' },
    { icon: BookOpen, title: '技术博主', description: '技术文章累计阅读量 10万+' },
  ];

  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="bg-gradient-to-br from-accent-500/10 via-dark-900 to-purple-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="relative inline-block mb-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-500 to-purple-500 p-1">
                <div className="w-full h-full rounded-full bg-dark-800 flex items-center justify-center">
                  <span className="text-3xl font-bold gradient-text">J</span>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center border-4 border-dark-900">
                <span className="text-white text-xs">Online</span>
              </div>
            </div>
            <p className="text-accent-400 text-sm font-medium tracking-wider uppercase mb-2">
              About Me
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {siteConfig.author}
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Unity 游戏开发工程师 | 独立开发者 | 技术博主
            </p>

            <div className="flex justify-center gap-4 mt-8">
              <a
                href={siteConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600 transition-all"
              >
                <Github size={24} />
              </a>
              <a
                href={siteConfig.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600 transition-all"
              >
                <Twitter size={24} />
              </a>
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600 transition-all"
              >
                <Linkedin size={24} />
              </a>
              <a
                href={siteConfig.socialLinks.email}
                className="p-3 rounded-xl bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600 transition-all"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">关于我</h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-gray-300 leading-relaxed mb-4">
              我是一名热爱游戏开发的工程师，拥有多年 Unity 开发经验。
              专注于 3D 游戏开发、VR/AR 技术和游戏架构设计。
            </p>
            <p className="text-gray-300 leading-relaxed">
              在我的博客中，你可以找到 Unity 开发教程、游戏项目展示、
              技术文章和开源项目。欢迎一起交流学习！
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">技能栈</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {skills.map((skill) => (
              <div key={skill.name} className="rounded-xl p-6 bg-dark-700 border border-dark-600">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-white">{skill.name}</span>
                  <span className="text-gray-400 text-sm">{skill.level}%</span>
                </div>
                <div className="h-2 bg-dark-600 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">成就</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement) => (
              <div key={achievement.title} className="text-center p-6 rounded-xl bg-dark-700 border border-dark-600">
                <achievement.icon size={32} className="text-accent-400 mx-auto mb-4" />
                <h3 className="font-semibold text-white mb-2">{achievement.title}</h3>
                <p className="text-gray-400 text-sm">{achievement.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-6 text-center">联系方式</h2>
          <div className="max-w-xl mx-auto">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="姓名"
                  className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-dark-600 text-white placeholder-gray-500 focus:outline-none focus:border-accent-500 transition-colors"
                />
                <input
                  type="email"
                  placeholder="邮箱"
                  className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-dark-600 text-white placeholder-gray-500 focus:outline-none focus:border-accent-500 transition-colors"
                />
              </div>
              <input
                type="text"
                placeholder="主题"
                className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-dark-600 text-white placeholder-gray-500 focus:outline-none focus:border-accent-500 transition-colors"
              />
              <textarea
                placeholder="留言内容..."
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-dark-600 text-white placeholder-gray-500 focus:outline-none focus:border-accent-500 transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-500 to-purple-500 text-white font-medium hover:from-accent-600 hover:to-purple-600 transition-all"
              >
                发送消息
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
