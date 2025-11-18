import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { useLanguage } from '../context';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-primary-900 text-cream-50 pt-16 pb-8 border-t border-gold-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-start mb-6">
               <div className="w-12 h-12 mr-3 flex-shrink-0">
                 <Logo className="w-full h-full text-white" />
               </div>
               <div>
                 <h3 className="text-xl font-serif font-bold text-gold-400 leading-none mb-2">F.I.S.T.</h3>
                 <p className="text-[0.6rem] uppercase tracking-wider text-primary-200 leading-tight">Federation for <br/>International Students <br/>& Talents</p>
               </div>
            </div>
            <p className="text-primary-200 text-sm leading-relaxed border-l-2 border-gold-500 pl-3">
              {t('hero.tagline')}. <br/>
            </p>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-6 text-white border-b border-gold-500/30 inline-block pb-2">{t('footer.links')}</h4>
            <ul className="space-y-3 text-sm text-primary-200">
              <li><a href="#/" className="hover:text-gold-400 transition flex items-center"><span className="w-1.5 h-1.5 bg-gold-500 rounded-full mr-2"></span>{t('nav.home')}</a></li>
              <li><a href="#/about" className="hover:text-gold-400 transition flex items-center"><span className="w-1.5 h-1.5 bg-gold-500 rounded-full mr-2"></span>{t('footer.about')}</a></li>
              <li><a href="#/olympiads" className="hover:text-gold-400 transition flex items-center"><span className="w-1.5 h-1.5 bg-gold-500 rounded-full mr-2"></span>{t('nav.olympiads')}</a></li>
              <li><a href="#/events" className="hover:text-gold-400 transition flex items-center"><span className="w-1.5 h-1.5 bg-gold-500 rounded-full mr-2"></span>{t('nav.events')}</a></li>
              <li><a href="#/contact" className="hover:text-gold-400 transition flex items-center"><span className="w-1.5 h-1.5 bg-gold-500 rounded-full mr-2"></span>{t('contact.title')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-6 text-white border-b border-gold-500/30 inline-block pb-2">{t('footer.contact')}</h4>
            <ul className="space-y-4 text-sm text-primary-200">
              <li className="flex items-start"><MapPin className="w-5 h-5 mr-3 text-gold-500 flex-shrink-0" /> <span>123 Academic Avenue, <br/>Education District, City</span></li>
              <li className="flex items-center"><Phone className="w-5 h-5 mr-3 text-gold-500 flex-shrink-0" /> +1 (555) 123-4567</li>
              <li className="flex items-center"><Mail className="w-5 h-5 mr-3 text-gold-500 flex-shrink-0" /> contact@fist-federation.org</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-6 text-white border-b border-gold-500/30 inline-block pb-2">{t('footer.connect')}</h4>
            <p className="text-primary-200 text-sm mb-4">Follow our social channels for the latest updates.</p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-primary-900 transition duration-300"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-primary-900 transition duration-300"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-primary-900 transition duration-300"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-800 mt-12 pt-8 text-center">
          <p className="text-primary-400 text-xs">
            &copy; {new Date().getFullYear()} Federation for International Students & Talents. {t('footer.rights')} <br/>
            <span className="opacity-60">{t('hero.tagline')}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};