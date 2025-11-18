import React from 'react';
import { MapPin, Clock, Tag, Calendar as CalendarIcon } from 'lucide-react';
import { useData, useLanguage } from '../context';

export const Olympiads: React.FC = () => {
  const { events } = useData();
  const { t } = useLanguage();
  
  // Filter only competition/workshop events
  const olympiadDates = events.filter(e => e.type !== 'ceremony');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-center animate-fade-in-up">
            <CalendarIcon className="w-8 h-8 mr-3 text-primary-600" />
            {t('olympiads.title')}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 animate-fade-in-up delay-100">
            {t('olympiads.subtitle')}
          </p>
        </div>

        <div className="space-y-6">
          {olympiadDates.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-slate-500 dark:text-slate-400">{t('olympiads.noevents')}</p>
            </div>
          ) : (
            olympiadDates.map((event) => (
              <div key={event.id} className="bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 hover:border-gold-300 dark:hover:border-gold-700 relative">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-600 group-hover:w-2 transition-all duration-300"></div>
                <div className="md:flex">
                  <div className="md:flex-shrink-0 md:w-56 flex flex-col items-center justify-center text-white p-6 bg-primary-600 group-hover:bg-primary-700 transition-colors pl-8">
                    <span className="text-4xl font-bold">{new Date(event.date).getDate()}</span>
                    <span className="text-lg uppercase tracking-wide font-medium">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                    <span className="text-sm opacity-80">{new Date(event.date).getFullYear()}</span>
                  </div>
                  <div className="p-8 w-full">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                      <div>
                        <div className="uppercase tracking-wide text-xs font-bold text-primary-600 dark:text-primary-400 flex items-center mb-2">
                          <Tag className="w-3 h-3 mr-1" /> {event.type} • {event.subject}
                        </div>
                        <h2 className="block text-2xl leading-tight font-bold text-slate-900 dark:text-white group-hover:text-primary-700 dark:group-hover:text-gold-400 transition-colors">
                          {event.title}
                        </h2>
                        <p className="mt-3 text-slate-600 dark:text-slate-300 border-l-4 border-gold-400 pl-4 italic group-hover:border-gold-500 transition-colors">
                          {event.description}
                        </p>
                      </div>
                      <div className="mt-4 md:mt-0">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide transition-transform group-hover:scale-105 ${
                          event.status === 'upcoming' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                            : 'bg-gray-100 text-gray-800 dark:bg-slate-800 dark:text-slate-400'
                        }`}>
                          {event.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-wrap items-center text-slate-500 dark:text-slate-400 text-sm gap-6 border-t border-slate-100 dark:border-slate-800 pt-4 group-hover:border-slate-200 dark:group-hover:border-slate-700 transition-colors">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 text-gold-500" />
                        {event.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-gold-500" />
                        9:00 AM - 4:00 PM
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};