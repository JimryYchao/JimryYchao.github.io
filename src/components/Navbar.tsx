import { useState, useEffect } from 'react';
import { Menu, X, Github } from 'lucide-react';
import { siteConfig } from '../data/config';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) => {
    return `px-4 py-2 rounded-lg transition-all duration-300 ${
      isActive
        ? 'bg-accent-500/20 text-accent-400'
        : 'text-gray-300 hover:bg-dark-600 hover:text-white'
    }`;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-effect shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center">
              <span className="text-white font-bold text-sm">J</span>
            </div>
            <span className="text-xl font-bold gradient-text">
              {siteConfig.title}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2">
            {siteConfig.navLinks.map((link) => (
              <NavLink key={link.name} to={link.href} className={navLinkClass}>
                {link.name}
              </NavLink>
            ))}
            <a
              href={siteConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-600 transition-all"
            >
              <Github size={20} />
            </a>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-600 transition-all"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden glass-effect rounded-xl mt-2 p-4 animate-fade-in">
            <div className="flex flex-col gap-2">
              {siteConfig.navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  className={navLinkClass}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}
              <a
                href={siteConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-600 transition-all flex items-center gap-2"
              >
                <Github size={20} />
                GitHub
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
