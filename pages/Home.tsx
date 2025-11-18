import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Calendar, Users, BookOpen, Star, ChevronRight, Award } from 'lucide-react';
import { useData, useLanguage } from '../context';

export const Home: React.FC = () => {
  const { news, siteContent } = useData();
  const { t, language } = useLanguage();
  const latestNews = news.slice(0, 2);

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-primary-900 transition-colors overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-primary-800 dark:bg-primary-950 text-white py-16 sm:py-24 lg:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/95 via-primary-900/90 to-primary-900/95"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 mb-8 backdrop-blur-sm animate-fade-in-up hover:bg-gold-500/20 transition-colors duration-300 cursor-default max-w-full overflow-hidden">
             <Star className="w-4 h-4 fill-current flex-shrink-0" />
             <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase truncate">{t('hero.tagline')}</span>
             <Star className="w-4 h-4 fill-current flex-shrink-0" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6 sm:mb-8 leading-tight text-cream-50 drop-shadow-sm px-2">
             <span className="block">{language === 'en' ? siteContent.heroTitle : "Federation for International Students & Talents"}</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto mb-10 sm:mb-12 leading-relaxed font-light px-4">
            {language === 'en' ? siteContent.heroSubtitle : t('hero.tagline')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 px-4">
            <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded text-primary-900 bg-gold-500 hover:bg-gold-400 md:text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl hover:shadow-gold-500/40 font-serif tracking-wide w-full sm:w-auto">
              {t('hero.btn.register')}
            </Link>
            <Link to="/olympiads" className="inline-flex items-center justify-center px-8 py-4 border border-primary-400 bg-primary-800/50 backdrop-blur-sm text-base font-bold rounded text-white hover:bg-primary-700 md:text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 hover:border-gold-400 font-serif tracking-wide w-full sm:w-auto">
              {t('hero.btn.schedule')}
            </Link>
          </div>
        </div>
      </section>

      {/* Mission / Intro */}
      <section className="py-16 sm:py-20 bg-white dark:bg-primary-900 border-b border-gold-100 dark:border-primary-800">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="w-16 h-16 mx-auto bg-gold-50 dark:bg-gold-900/20 rounded-full flex items-center justify-center mb-6 hover:scale-110 transition-transform duration-300">
               <Award className="w-8 h-8 text-gold-600 dark:text-gold-400" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-primary-900 dark:text-cream-50 mb-6">{t('home.welcome')}</h2>
            <p className="text-base sm:text-lg md:text-xl text-primary-700 dark:text-primary-200 leading-relaxed font-light">
              {t('home.intro')}
            </p>
         </div>
      </section>

      {/* Core Features */}
      <section className="py-16 sm:py-20 bg-cream-50 dark:bg-primary-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            
            {/* Card 1 */}
            <div className="bg-white dark:bg-primary-900 p-6 sm:p-8 rounded border border-gold-100 dark:border-primary-800 hover:border-gold-400 dark:hover:border-gold-500 transition-all duration-300 shadow-sm hover:shadow-2xl hover:-translate-y-2 group cursor-pointer">
              <div className="w-14 h-14 bg-primary-50 dark:bg-primary-800 text-primary-800 dark:text-gold-400 rounded flex items-center justify-center mb-6 group-hover:bg-primary-800 group-hover:text-gold-400 transition-all duration-300 group-hover:scale-110">
                <Trophy className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-cream-50 mb-3 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">{t('feat.celebration')}</h3>
              <p className="text-primary-600 dark:text-primary-300 leading-relaxed mb-6 text-sm">{t('feat.celebration.desc')}</p>
              <Link to="/events" className="inline-flex items-center text-primary-800 dark:text-gold-400 font-bold hover:text-gold-600 text-sm uppercase tracking-widest transition-colors">
                {t('feat.view')} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Card 2 */}
            <div className="bg-white dark:bg-primary-900 p-6 sm:p-8 rounded border border-gold-100 dark:border-primary-800 hover:border-gold-400 dark:hover:border-gold-500 transition-all duration-300 shadow-sm hover:shadow-2xl hover:-translate-y-2 group cursor-pointer">
              <div className="w-14 h-14 bg-primary-50 dark:bg-primary-800 text-primary-800 dark:text-gold-400 rounded flex items-center justify-center mb-6 group-hover:bg-primary-800 group-hover:text-gold-400 transition-all duration-300 group-hover:scale-110">
                <Calendar className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-cream-50 mb-3 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">{t('feat.upcoming')}</h3>
              <p className="text-primary-600 dark:text-primary-300 leading-relaxed mb-6 text-sm">{t('feat.upcoming.desc')}</p>
              <Link to="/olympiads" className="inline-flex items-center text-primary-800 dark:text-gold-400 font-bold hover:text-gold-600 text-sm uppercase tracking-widest transition-colors">
                {t('feat.check')} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Card 3 */}
            <div className="bg-white dark:bg-primary-900 p-6 sm:p-8 rounded border border-gold-100 dark:border-primary-800 hover:border-gold-400 dark:hover:border-gold-500 transition-all duration-300 shadow-sm hover:shadow-2xl hover:-translate-y-2 group cursor-pointer">
              <div className="w-14 h-14 bg-primary-50 dark:bg-primary-800 text-primary-800 dark:text-gold-400 rounded flex items-center justify-center mb-6 group-hover:bg-primary-800 group-hover:text-gold-400 transition-all duration-300 group-hover:scale-110">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif font-bold text-primary-900 dark:text-cream-50 mb-3 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">{t('feat.resources')}</h3>
              <p className="text-primary-600 dark:text-primary-300 leading-relaxed mb-6 text-sm">{t('feat.resources.desc')}</p>
              <Link to="/resources" className="inline-flex items-center text-primary-800 dark:text-gold-400 font-bold hover:text-gold-600 text-sm uppercase tracking-widest transition-colors">
                {t('feat.start')} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Awarding Spotlight */}
      <section className="py-16 sm:py-24 bg-primary-900 text-white overflow-hidden relative border-y-4 border-gold-600">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="lg:w-1/2 text-center lg:text-left">
              <div className="inline-flex items-center px-3 py-1 rounded-sm bg-gold-500 text-primary-900 text-xs font-bold uppercase tracking-widest mb-6">
                 {t('spotlight.tag')}
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight text-cream-50">{t('spotlight.title')}</h2>
              <p className="text-base sm:text-lg text-primary-100 mb-8 leading-relaxed font-light">
                {t('spotlight.text')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-left">
                <div className="flex items-center p-4 bg-primary-800 rounded border border-primary-700 hover:bg-primary-700 hover:border-gold-500/50 transition-colors duration-300">
                   <Trophy className="w-8 h-8 text-gold-400 mr-3 flex-shrink-0" />
                   <span className="font-serif text-gold-100">Gold, Silver & Bronze Medals</span>
                </div>
                <div className="flex items-center p-4 bg-primary-800 rounded border border-primary-700 hover:bg-primary-700 hover:border-gold-500/50 transition-colors duration-300">
                   <BookOpen className="w-8 h-8 text-gold-400 mr-3 flex-shrink-0" />
                   <span className="font-serif text-gold-100">University Scholarships</span>
                </div>
              </div>
              <Link to="/events" className="inline-block bg-gold-500 text-primary-900 font-bold py-3 px-8 rounded hover:bg-gold-400 hover:text-primary-900 transition-all duration-300 shadow-lg hover:shadow-gold-500/30 transform hover:scale-105 active:scale-95 font-serif tracking-wide">
                {t('spotlight.btn')}
              </Link>
            </div>
            <div className="lg:w-1/2 relative group w-full">
               <div className="absolute -inset-4 bg-gold-500/20 rounded blur-lg group-hover:bg-gold-500/30 transition-all duration-500 hidden sm:block"></div>
               <img src="https://images.unsplash.com/photo-1561489413-985b06da5bee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Award ceremony" className="relative rounded shadow-2xl border-2 border-gold-500/50 transform transition-transform duration-500 group-hover:scale-[1.02] w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 sm:py-24 bg-white dark:bg-primary-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 sm:mb-12 gap-4 border-b border-gray-100 dark:border-gray-800 pb-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-900 dark:text-cream-50">{t('news.title')}</h2>
              <p className="mt-2 sm:mt-3 text-primary-600 dark:text-primary-300">{t('news.subtitle')}</p>
            </div>
            <Link to="/events" className="text-primary-800 dark:text-gold-400 font-bold hover:text-gold-600 flex items-center uppercase text-sm tracking-widest transition-colors mt-2 sm:mt-0">
              {t('news.all')} <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {latestNews.map((news) => (
              <div key={news.id} className="flex flex-col bg-cream-50 dark:bg-primary-900 rounded overflow-hidden hover:shadow-2xl transition-all duration-300 group border border-transparent hover:border-gold-200 dark:hover:border-primary-700 transform hover:scale-[1.02]">
                <div className="h-48 sm:h-64 overflow-hidden relative">
                  <img src={news.imageUrl || 'https://via.placeholder.com/800x400'} alt={news.title} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700" />
                  <div className="absolute top-0 left-0 bg-gold-500 text-primary-900 text-xs font-bold px-4 py-2 rounded-br font-serif tracking-widest z-10">
                    NEWS
                  </div>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6 sm:p-8 flex-grow flex flex-col">
                  <div className="flex items-center text-xs font-bold uppercase tracking-widest text-primary-400 dark:text-primary-500 mb-4">
                    <Calendar className="w-3 h-3 mr-2" />
                    {news.date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary-900 dark:text-cream-50 mb-4 leading-tight group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">{news.title}</h3>
                  <p className="text-primary-700 dark:text-primary-300 mb-6 line-clamp-3 flex-grow font-light leading-relaxed text-sm sm:text-base">{news.summary}</p>
                  <div className="mt-auto">
                    <span className="text-primary-900 dark:text-gold-400 font-bold text-sm hover:underline cursor-pointer uppercase tracking-wider flex items-center">
                      {t('news.readmore')} <ArrowRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};