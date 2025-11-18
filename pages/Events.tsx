import React from 'react';
import { PlayCircle, Image as ImageIcon, Award, Download } from 'lucide-react';
import { useData, useLanguage } from '../context';

export const Events: React.FC = () => {
  const { gallery } = useData();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 animate-fade-in-up">{t('events.title')}</h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 animate-fade-in-up delay-100 max-w-2xl mx-auto">
            {t('events.subtitle')}
          </p>
        </div>

        {/* Hall of Fame Table */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 overflow-hidden mb-16 hover:shadow-xl transition-shadow duration-300">
          <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gold-50 dark:bg-gold-900/10 gap-4">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-gold-400 flex items-center">
              <Award className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-gold-600" />
              2023 {t('events.halloffame')}
            </h3>
            <button className="text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline flex items-center hover:text-gold-600 transition-colors bg-white dark:bg-primary-800 px-3 py-1 rounded shadow-sm sm:shadow-none sm:bg-transparent sm:px-0">
              Download <Download className="w-4 h-4 ml-1" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Rank</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Student</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Subject</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Award</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800">
                {[
                  { rank: 1, name: "Alex Johnson", subject: "Mathematics", award: "Gold" },
                  { rank: 1, name: "Maria Garcia", subject: "Physics", award: "Gold" },
                  { rank: 2, name: "David Kim", subject: "Mathematics", award: "Silver" },
                  { rank: 3, name: "Emily Chen", subject: "Chemistry", award: "Bronze" },
                  { rank: 1, name: "James Wilson", subject: "Computer Science", award: "Gold" },
                ].map((winner, idx) => (
                  <tr key={idx} className="hover:bg-gold-50/50 dark:hover:bg-primary-800/30 transition-colors duration-200 cursor-default">
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 dark:text-white">#{winner.rank}</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-slate-700 dark:text-slate-300 font-medium">{winner.name}</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{winner.subject}</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium shadow-sm ${
                        winner.award === 'Gold' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                        winner.award === 'Silver' ? 'bg-gray-100 text-gray-800 border border-gray-200' :
                        'bg-orange-100 text-orange-800 border border-orange-200'
                      }`}>
                        {winner.award}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Media Gallery */}
        <div className="mb-8">
           <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-l-4 border-primary-600 pl-4">{t('events.gallery')}</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
             {gallery.map((item) => (
               <div key={item.id} className="group relative bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 hover:shadow-2xl hover:shadow-gold-500/10 transition-all duration-500 hover:-translate-y-1 cursor-pointer">
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                     <img src={item.url} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 ease-in-out" />
                     <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition duration-300"></div>
                     {item.type === 'video' && (
                       <div className="absolute inset-0 flex items-center justify-center">
                         <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-white/30 transition duration-300">
                            <PlayCircle className="w-10 h-10 text-white fill-current drop-shadow-lg" />
                         </div>
                       </div>
                     )}
                     {item.type === 'certificate' && (
                       <div className="absolute top-2 right-2">
                         <div className="p-2 bg-gold-500 rounded-full text-white shadow-lg animate-pulse">
                            <Award className="w-4 h-4" />
                         </div>
                       </div>
                     )}
                  </div>
                  <div className="p-6 bg-white dark:bg-slate-900 z-10 relative">
                     <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-2 uppercase font-bold tracking-wider group-hover:text-gold-600 transition-colors">
                       {item.type === 'video' ? <PlayCircle className="w-3 h-3 mr-1" /> : <ImageIcon className="w-3 h-3 mr-1" />}
                       {item.category}
                     </div>
                     <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary-700 dark:group-hover:text-gold-400 transition-colors line-clamp-2">{item.title}</h3>
                  </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};