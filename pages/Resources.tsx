import React, { useState } from 'react';
import { Book, FileText, Video, Sparkles, Send } from 'lucide-react';
import { getTutorHelp } from '../services/geminiService';
import { Subject } from '../types';
import { useData, useLanguage } from '../context';

export const Resources: React.FC = () => {
  const { resources } = useData();
  const { t } = useLanguage();
  const [question, setQuestion] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>(Subject.MATH);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    
    setLoading(true);
    const response = await getTutorHelp(question, selectedSubject);
    setAiResponse(response);
    setLoading(false);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'paper': return <FileText className="w-8 h-8 text-red-500 mb-4 group-hover:scale-110 transition-transform duration-300" />;
      case 'video': return <Video className="w-8 h-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform duration-300" />;
      default: return <Book className="w-8 h-8 text-green-500 mb-4 group-hover:scale-110 transition-transform duration-300" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8 animate-fade-in-up">{t('resources.title')}</h1>

        {/* AI Tutor Section */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 mb-12 border border-primary-100 dark:border-slate-800 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center mb-6">
            <div className="bg-gradient-to-r from-primary-500 to-purple-600 p-2 rounded-lg text-white mr-4 shadow-lg animate-pulse">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{t('resources.ai')}</h2>
              <p className="text-slate-600 dark:text-slate-400">Stuck on a problem? Ask our AI tutor for a hint or explanation.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={handleAskAI} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t('contact.form.subject')}</label>
                <select 
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="block w-full rounded-md border-slate-300 dark:border-slate-700 shadow-sm focus:border-primary-500 focus:ring-primary-500 p-2 border bg-white dark:bg-slate-800 dark:text-white transition-shadow focus:ring-2"
                >
                  {Object.values(Subject).map((sub) => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Your Question</label>
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  rows={4}
                  className="block w-full rounded-md border-slate-300 dark:border-slate-700 shadow-sm focus:border-primary-500 focus:ring-primary-500 p-2 border bg-white dark:bg-slate-800 dark:text-white transition-shadow focus:ring-2"
                  placeholder="E.g., Explain Newton's second law..."
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none disabled:bg-slate-400 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 hover:shadow-lg"
              >
                {loading ? 'Thinking...' : (
                  <>
                    {t('resources.ask')} <Send className="ml-2 w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700 h-full min-h-[200px] shadow-inner">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Tutor Response</h3>
              {aiResponse ? (
                <div className="prose prose-sm text-slate-700 dark:text-slate-300 max-w-none animate-fade-in-up">
                  <p className="whitespace-pre-wrap">{aiResponse}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-slate-400">
                  <Sparkles className="w-8 h-8 mb-2 opacity-20" />
                  <p>Response will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resources.map((res) => (
            <div key={res.id} className="group bg-white dark:bg-slate-900 p-6 rounded-lg shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-gold-200 dark:hover:border-gold-800 cursor-pointer">
              {getIcon(res.type)}
              <h3 className="text-xl font-bold mb-2 dark:text-white group-hover:text-primary-700 dark:group-hover:text-gold-400 transition-colors">{res.title}</h3>
              <p className="text-sm text-primary-600 dark:text-primary-400 mb-2 font-semibold">{res.subject}</p>
              <p className="text-slate-600 dark:text-slate-400 mb-4">{res.description}</p>
              <button className="text-primary-600 dark:text-primary-400 font-medium hover:underline group-hover:text-gold-600 transition-colors">View Material</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};