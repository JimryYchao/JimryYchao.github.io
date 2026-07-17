import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { siteConfig } from '../data/config';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-800 border-t border-dark-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center">
                <span className="text-white font-bold text-sm">J</span>
              </div>
              <span className="text-xl font-bold gradient-text">
                {siteConfig.title}
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2">
              {siteConfig.navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-accent-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/about"
                  className="text-gray-400 hover:text-accent-400 transition-colors text-sm"
                >
                  关于
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">社交链接</h3>
            <div className="flex gap-4">
              <a
                href={siteConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-dark-700 text-gray-400 hover:text-white hover:bg-accent-500/20 transition-all"
                title="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={siteConfig.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-dark-700 text-gray-400 hover:text-white hover:bg-accent-500/20 transition-all"
                title="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-dark-700 text-gray-400 hover:text-white hover:bg-accent-500/20 transition-all"
                title="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={siteConfig.socialLinks.email}
                className="p-2 rounded-lg bg-dark-700 text-gray-400 hover:text-white hover:bg-accent-500/20 transition-all"
                title="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-600 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} {siteConfig.author}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
