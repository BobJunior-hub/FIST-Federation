import React from 'react';
import { Target, Users, Globe, Award } from 'lucide-react';
import { useData, useLanguage } from '../context';

export const About: React.FC = () => {
  const { siteContent } = useData();
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors">
      <div className="bg-primary-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">{t('about.title')}</h1>
          <p className="text-primary-100 max-w-2xl mx-auto text-xl leading-relaxed animate-fade-in-up delay-100">
            {t('about.subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">{language === 'en' ? siteContent.missionTitle : t('about.title')}</h2>
            <div className="w-20 h-1 bg-gold-500 mb-8"></div>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed whitespace-pre-line">
              {language === 'en' ? siteContent.missionText : t('home.intro')}
            </p>
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-gold-400 rounded-2xl rotate-3 opacity-20 blur-lg group-hover:rotate-6 transition-transform duration-500"></div>
            <img 
              src={siteContent.aboutImage || "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"} 
              alt="Students collaborating" 
              className="relative rounded-2xl shadow-2xl w-full border-4 border-white dark:border-slate-800 object-cover h-96 transform transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {[
            { icon: Users, count: "10,000+", label: t('stats.participants') },
            { icon: Globe, count: "50+", label: t('stats.schools') },
            { icon: Award, count: "500+", label: t('stats.medals') },
            { icon: Target, count: "15", label: t('stats.years') }
          ].map((stat, idx) => (
            <div key={idx} className="text-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-transparent hover:border-gold-200 dark:hover:border-gold-800 hover:bg-gold-50/50 dark:hover:bg-slate-700/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-md group cursor-default">
              <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.count}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">{t('values.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center p-8 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white dark:bg-slate-800 hover:border-gold-300 dark:hover:border-gold-600 group cursor-default">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold group-hover:bg-gold-100 group-hover:text-gold-600 transition-colors duration-300">1</div>
              <h3 className="text-xl font-bold mb-4 dark:text-white group-hover:text-primary-700 dark:group-hover:text-gold-400 transition-colors">{t('values.integrity')}</h3>
              <p className="text-slate-600 dark:text-slate-400">{t('values.integrity.desc')}</p>
            </div>
            <div className="text-center p-8 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white dark:bg-slate-800 hover:border-gold-300 dark:hover:border-gold-600 group cursor-default">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold group-hover:bg-gold-100 group-hover:text-gold-600 transition-colors duration-300">2</div>
              <h3 className="text-xl font-bold mb-4 dark:text-white group-hover:text-primary-700 dark:group-hover:text-gold-400 transition-colors">{t('values.excellence')}</h3>
              <p className="text-slate-600 dark:text-slate-400">{t('values.excellence.desc')}</p>
            </div>
            <div className="text-center p-8 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white dark:bg-slate-800 hover:border-gold-300 dark:hover:border-gold-600 group cursor-default">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold group-hover:bg-gold-100 group-hover:text-gold-600 transition-colors duration-300">3</div>
              <h3 className="text-xl font-bold mb-4 dark:text-white group-hover:text-primary-700 dark:group-hover:text-gold-400 transition-colors">{t('values.inclusivity')}</h3>
              <p className="text-slate-600 dark:text-slate-400">{t('values.inclusivity.desc')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};