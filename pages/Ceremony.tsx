import React from 'react';
import { Trophy, Star, Download, ChevronRight } from 'lucide-react';

export const Ceremony: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      {/* Banner */}
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-500/20 text-gold-400 mb-6">
            <Trophy className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Awarding Ceremony</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Honoring the perseverance and intellect of our brightest students.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Gallery / Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Celebrating Success</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6 text-lg leading-relaxed">
              The First Olympiads Awarding Ceremony is the culmination of a year of hard work. 
              Winners from regional and national rounds gather to receive their medals and certificates.
            </p>
            <p className="text-slate-600 dark:text-slate-300 mb-8 text-lg leading-relaxed">
              Special guests from top universities and tech companies attend to present awards and offer scholarships to Gold Medalists.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-start">
                <div className="p-2 bg-gold-100 dark:bg-gold-900/20 rounded-lg text-gold-600 mr-4">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Gold Medals</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Awarded to the top 5% of participants.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="p-2 bg-slate-200 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 mr-4">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Silver Medals</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Awarded to the next 10% of participants.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1561489406-b95f3d68c0b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="rounded-lg shadow-md w-full h-full object-cover" alt="Ceremony stage" />
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1565058527217-17c6b40974ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="rounded-lg shadow-md w-full h-48 object-cover" alt="Medals" />
              <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="rounded-lg shadow-md w-full h-48 object-cover" alt="Audience" />
            </div>
          </div>
        </div>

        {/* Hall of Fame Table */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">2023 Hall of Fame</h3>
            <button className="text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline flex items-center">
              Download Full List <Download className="w-4 h-4 ml-1" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Rank</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Award</th>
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
                  <tr key={idx}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 dark:text-white">#{winner.rank}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 dark:text-slate-300">{winner.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{winner.subject}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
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
      </div>
    </div>
  );
};
