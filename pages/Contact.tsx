import React, { useState } from 'react';
import { Subject, PupilRegistration } from '../types';
import { CreditCard, CheckCircle, AlertCircle, MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../context';

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    phone: '',
    location: '',
    school: '',
    subject: Subject.MATH,
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const newRegistration: PupilRegistration = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        surname: formData.surname,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,
        subject: formData.subject,
        school: formData.school,
        paymentStatus: 'paid', // Assuming success
        registrationDate: new Date().toISOString(),
        isReviewed: false,
      };

      // Save to localStorage for the Admin page to pick up
      const existing = JSON.parse(localStorage.getItem('registrations') || '[]');
      localStorage.setItem('registrations', JSON.stringify([newRegistration, ...existing]));

      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 transition-colors">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg text-center max-w-md w-full border border-slate-100 dark:border-slate-800 animate-fade-in-up">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 animate-bounce" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{t('contact.success')}</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            {t('contact.success.msg')} {formData.name}.
          </p>
          <button 
            onClick={() => { setSubmitted(false); setFormData({ ...formData, name: '', surname: '', cardNumber: '', cvv: '', expiry: '' }); }}
            className="w-full bg-primary-600 text-white py-2 rounded-md hover:bg-primary-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
          >
            {t('contact.another')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white animate-fade-in-up">{t('contact.title')}</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400 animate-fade-in-up delay-100">{t('contact.subtitle')}</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-shadow duration-500">
          <div className="md:grid md:grid-cols-3">
            <div className="bg-primary-900 dark:bg-slate-800 p-8 text-white md:col-span-1">
              <h3 className="text-xl font-bold mb-4">Contact Info</h3>
              <p className="text-primary-200 dark:text-slate-400 text-sm mb-8">
                Need help with registration? Contact our support team.
              </p>
              <div className="space-y-6 text-sm">
                <div className="flex items-center group cursor-default">
                    <Phone className="w-4 h-4 mr-3 text-gold-400 group-hover:scale-110 transition-transform" /> +1 (555) 123-4567
                </div>
                <div className="flex items-center group cursor-default">
                    <Mail className="w-4 h-4 mr-3 text-gold-400 group-hover:scale-110 transition-transform" /> support@firstolympiads.org
                </div>
                <div className="flex items-center group cursor-default">
                    <MapPin className="w-4 h-4 mr-3 text-gold-400 group-hover:scale-110 transition-transform" /> 123 Education Lane
                </div>
              </div>
              
              <div className="mt-12 p-4 bg-white/10 rounded-lg border border-white/10 hover:bg-white/20 transition-colors duration-300">
                <h4 className="font-bold mb-2 flex items-center text-gold-400"><AlertCircle className="w-4 h-4 mr-2" /> Note</h4>
                <p className="text-xs text-slate-300">Registration fee is $25.00 per subject. Non-refundable.</p>
              </div>
            </div>

            <div className="p-8 md:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('contact.form.name')}</label>
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2 transition-all duration-200 focus:scale-[1.01] focus:shadow-md" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('contact.form.surname')}</label>
                    <input required type="text" name="surname" value={formData.surname} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2 transition-all duration-200 focus:scale-[1.01] focus:shadow-md" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('contact.form.email')}</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2 transition-all duration-200 focus:scale-[1.01] focus:shadow-md" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('contact.form.phone')}</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2 transition-all duration-200 focus:scale-[1.01] focus:shadow-md" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('contact.form.location')}</label>
                    <input required type="text" name="location" value={formData.location} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2 transition-all duration-200 focus:scale-[1.01] focus:shadow-md" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('contact.form.school')}</label>
                    <input required type="text" name="school" value={formData.school} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2 transition-all duration-200 focus:scale-[1.01] focus:shadow-md" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('contact.form.subject')}</label>
                  <select name="subject" value={formData.subject} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2 transition-all duration-200 focus:scale-[1.01] focus:shadow-md">
                    {Object.values(Subject).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
                  <h4 className="text-lg font-medium text-slate-900 dark:text-white mb-4 flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-slate-500 dark:text-slate-400" /> {t('contact.payment')}
                  </h4>
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-md border border-slate-200 dark:border-slate-700 hover:border-gold-200 dark:hover:border-slate-600 transition-colors">
                    <div className="mb-4">
                      <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">{t('contact.card')}</label>
                      <input required type="text" placeholder="0000 0000 0000 0000" name="cardNumber" value={formData.cardNumber} onChange={handleChange} className="mt-1 block w-full rounded bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white border-slate-300 shadow-sm focus:ring-primary-500 border p-2 transition-all duration-200 focus:scale-[1.01] focus:shadow-md" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">{t('contact.expiry')}</label>
                        <input required type="text" placeholder="MM/YY" name="expiry" value={formData.expiry} onChange={handleChange} className="mt-1 block w-full rounded bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white border-slate-300 shadow-sm focus:ring-primary-500 border p-2 transition-all duration-200 focus:scale-[1.01] focus:shadow-md" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">{t('contact.cvv')}</label>
                        <input required type="text" placeholder="123" name="cvv" value={formData.cvv} onChange={handleChange} className="mt-1 block w-full rounded bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white border-slate-300 shadow-sm focus:ring-primary-500 border p-2 transition-all duration-200 focus:scale-[1.01] focus:shadow-md" />
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Processing...' : t('contact.submit')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};