import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Lock, Sun, Moon, Globe } from 'lucide-react';
import { useTheme, useLanguage } from '../context';
import { Logo } from './Logo';
import { Language } from '../types';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.olympiads'), path: '/olympiads' },
    { name: t('nav.events'), path: '/events' },
    { name: t('nav.resources'), path: '/resources' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as Language);
  };

  return (
    <nav className="bg-cream-50 dark:bg-primary-900 shadow-md sticky top-0 z-50 transition-colors duration-200 border-b border-gold-200 dark:border-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 lg:h-24">
          <div className="flex items-center flex-shrink-0 overflow-hidden">
            <Link to="/" className="flex items-center group">
              <div className="relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 mr-2 sm:mr-3 transition-transform group-hover:scale-105 duration-300 flex-shrink-0">
                <Logo className="w-full h-full" />
              </div>
              <div className="flex flex-col justify-center border-l border-gold-500 pl-2 sm:pl-4 h-8 sm:h-10 lg:h-12 overflow-hidden">
                <h1 className="text-lg sm:text-xl lg:text-2xl font-serif font-bold text-primary-900 dark:text-gold-400 leading-none tracking-wide group-hover:text-primary-700 dark:group-hover:text-gold-300 transition-colors whitespace-nowrap">
                  F.I.S.T.
                </h1>
                <span className="text-[0.5rem] sm:text-[0.65rem] uppercase tracking-widest text-primary-600 dark:text-primary-300 font-semibold mt-0.5 sm:mt-1 truncate max-w-[120px] sm:max-w-none">
                  Fed. Intl. Students & Talents
                </span>
              </div>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                  isActive(link.path) 
                    ? 'text-primary-900 dark:text-gold-400 font-bold border-b-2 border-gold-500 bg-gold-50/50 dark:bg-primary-800' 
                    : 'text-primary-700 dark:text-primary-300 hover:text-primary-900 dark:hover:text-gold-300 hover:bg-cream-100 dark:hover:bg-primary-800 hover:shadow-sm'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="h-6 w-px bg-gold-300 mx-2"></div>

            {/* Language Switcher */}
            <div className="relative flex items-center text-primary-600 dark:text-primary-300 mr-2">
               <Globe className="w-4 h-4 absolute left-2 pointer-events-none" />
               <select 
                 value={language} 
                 onChange={handleLangChange}
                 className="pl-8 pr-2 py-1 text-xs font-bold bg-transparent border-none focus:ring-0 cursor-pointer uppercase hover:text-primary-900 dark:hover:text-gold-300 outline-none"
               >
                 <option value="en">EN</option>
                 <option value="uz">UZ</option>
                 <option value="ru">RU</option>
               </select>
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-primary-600 dark:text-primary-300 hover:bg-cream-100 dark:hover:bg-primary-800 transition-all duration-200 hover:scale-110 hover:rotate-12"
              aria-label="Toggle Dark Mode"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <Link
              to="/admin"
              className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-primary-400 hover:text-primary-600 dark:text-primary-500 dark:hover:text-primary-300 hover:bg-cream-100 dark:hover:bg-primary-800 transition-all duration-200 hover:scale-105"
            >
              <Lock className="w-3 h-3 mr-1" />
              {t('nav.admin')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden space-x-2">
            <div className="flex items-center text-primary-600 dark:text-primary-300 bg-cream-100 dark:bg-primary-800 rounded px-1">
               <select 
                 value={language} 
                 onChange={handleLangChange}
                 className="py-1 text-xs font-bold bg-transparent border-none focus:ring-0 cursor-pointer uppercase w-12 outline-none text-center"
               >
                 <option value="en">EN</option>
                 <option value="uz">UZ</option>
                 <option value="ru">RU</option>
               </select>
            </div>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-primary-600 dark:text-primary-400 hover:bg-cream-100 dark:hover:bg-primary-800"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-primary-600 hover:text-primary-900 hover:bg-cream-100 dark:hover:bg-primary-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-cream-50 dark:bg-primary-900 border-t border-gold-200 dark:border-primary-800 animate-fade-in-up shadow-xl absolute w-full z-50 max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'text-primary-900 dark:text-gold-400 bg-gold-50 dark:bg-primary-800 border-l-4 border-gold-500'
                    : 'text-primary-600 dark:text-primary-300 hover:text-primary-900 hover:bg-cream-100 dark:hover:bg-primary-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
             <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-md text-base font-medium text-primary-400 dark:text-primary-500 hover:bg-cream-100 dark:hover:bg-primary-800 mt-4 border-t border-gray-200 dark:border-gray-800"
              >
                {t('nav.admin')}
              </Link>
          </div>
        </div>
      )}
    </nav>
  );
};