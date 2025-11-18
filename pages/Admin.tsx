import React, { useState, useEffect } from 'react';
import { PupilRegistration, Subject } from '../types';
import { generateNewsContent } from '../services/geminiService';
import { Bell, Plus, Users, FileText, Wand2, Trash2, Calendar, Book, Filter, CheckCircle, Settings, Image as ImageIcon } from 'lucide-react';
import { useData } from '../context';

type AdminTab = 'registrations' | 'add-content' | 'site-content' | 'manage-items';

export const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('registrations');
  const [registrations, setRegistrations] = useState<PupilRegistration[]>([]);
  const { 
    addNews, addEvent, addResource, addGalleryItem, 
    news, events, resources, gallery, siteContent,
    updateSiteContent, deleteItem 
  } = useData();
  
  // Filter State
  const [filterSubject, setFilterSubject] = useState<string>('All');
  
  // Form State for Add Content
  const [contentType, setContentType] = useState<'news' | 'event' | 'resource' | 'gallery'>('news');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiTopic, setAiTopic] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formSubject, setFormSubject] = useState(Subject.MATH);
  const [formUrl, setFormUrl] = useState(''); // For images/videos (Base64)
  const [formGalleryType, setFormGalleryType] = useState<'image'|'video'|'certificate'>('image');

  // Form State for Site Content Editing
  const [editContent, setEditContent] = useState(siteContent);

  // Notification state
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    const loadData = () => {
      const data = JSON.parse(localStorage.getItem('registrations') || '[]');
      setRegistrations(data);
      const unread = data.filter((r: PupilRegistration) => !r.isReviewed).length;
      setNewCount(unread);
    };
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  // Sync editContent state when siteContent changes (e.g. initial load)
  useEffect(() => {
    setEditContent(siteContent);
  }, [siteContent]);

  const toggleReviewStatus = (id: string) => {
    const updated = registrations.map(reg => 
      reg.id === id ? { ...reg, isReviewed: !reg.isReviewed } : reg
    );
    setRegistrations(updated);
    localStorage.setItem('registrations', JSON.stringify(updated));
    setNewCount(updated.filter(r => !r.isReviewed).length);
  };

  const handleGenerateContent = async () => {
    if (!aiTopic) return;
    setIsGenerating(true);
    const content = await generateNewsContent(aiTopic);
    setFormContent(content);
    setFormTitle(aiTopic);
    setIsGenerating(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = Math.random().toString(36).substr(2, 9);

    if (contentType === 'news') {
      addNews({
        id,
        title: formTitle,
        content: formContent,
        summary: formContent.substring(0, 100) + '...',
        date: formDate || new Date().toISOString().split('T')[0],
        imageUrl: formUrl || 'https://via.placeholder.com/800x400'
      });
    } else if (contentType === 'event') {
      addEvent({
        id,
        title: formTitle,
        date: formDate,
        description: formContent,
        location: 'TBD',
        subject: formSubject,
        status: 'upcoming',
        type: 'competition'
      });
    } else if (contentType === 'resource') {
      addResource({
        id,
        title: formTitle,
        description: formContent,
        subject: formSubject,
        type: 'paper'
      });
    } else if (contentType === 'gallery') {
      addGalleryItem({
        id,
        title: formTitle,
        type: formGalleryType,
        url: formUrl || 'https://via.placeholder.com/600x400',
        category: 'ceremony'
      });
    }
    
    alert('Item added successfully!');
    setFormTitle('');
    setFormContent('');
    setFormDate('');
    setFormUrl('');
  };

  const handleSiteContentUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteContent(editContent);
    alert("Home and About pages updated successfully!");
  };

  // Helper to jump to add tab with type selected
  const handleQuickAdd = (type: 'news' | 'event' | 'resource' | 'gallery') => {
    setContentType(type);
    setActiveTab('add-content');
  };

  const filteredRegistrations = registrations.filter(reg => 
    filterSubject === 'All' || reg.subject === filterSubject
  );

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 transition-colors">
      {/* Admin Header */}
      <header className="bg-white dark:bg-slate-900 shadow-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white truncate">Admin Dashboard</h1>
          <div className="relative p-2">
            <Bell className="w-6 h-6 text-slate-600 dark:text-slate-400" />
            {newCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                {newCount}
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex space-x-2 mb-8 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          <button onClick={() => setActiveTab('registrations')} className={`flex items-center px-4 py-2 rounded-md font-medium whitespace-nowrap transition-colors ${activeTab === 'registrations' ? 'bg-primary-600 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}><Users className="w-4 h-4 mr-2" /> Registrations</button>
          <button onClick={() => setActiveTab('add-content')} className={`flex items-center px-4 py-2 rounded-md font-medium whitespace-nowrap transition-colors ${activeTab === 'add-content' ? 'bg-primary-600 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}><Plus className="w-4 h-4 mr-2" /> Add Content</button>
          <button onClick={() => setActiveTab('site-content')} className={`flex items-center px-4 py-2 rounded-md font-medium whitespace-nowrap transition-colors ${activeTab === 'site-content' ? 'bg-primary-600 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}><Settings className="w-4 h-4 mr-2" /> Site Text</button>
          <button onClick={() => setActiveTab('manage-items')} className={`flex items-center px-4 py-2 rounded-md font-medium whitespace-nowrap transition-colors ${activeTab === 'manage-items' ? 'bg-primary-600 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}><Trash2 className="w-4 h-4 mr-2" /> Manage Items</button>
        </div>

        {/* Registrations Tab */}
        {activeTab === 'registrations' && (
          <div className="bg-white dark:bg-slate-900 rounded-lg shadow overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)} className="text-sm border-slate-300 dark:border-slate-700 rounded-md dark:bg-slate-900 dark:text-white p-1.5 border focus:ring-primary-500 focus:border-primary-500">
                  <option value="All">All Subjects</option>
                  {Object.values(Subject).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Showing {filteredRegistrations.length} pupils</div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                <thead className="bg-slate-50 dark:bg-slate-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Pupil</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Payment</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Subject</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Location</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredRegistrations.map((reg) => (
                    <tr key={reg.id} className={`hover:bg-slate-50 dark:hover:bg-slate-800/50 transition ${!reg.isReviewed ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}>
                      <td className="px-6 py-4 whitespace-nowrap">{reg.isReviewed ? <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Read</span> : <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">New</span>}</td>
                      <td className="px-6 py-4 whitespace-nowrap"><div className={`text-sm font-medium ${!reg.isReviewed ? 'text-slate-900 dark:text-white font-bold' : 'text-slate-700 dark:text-slate-300'}`}>{reg.name} {reg.surname}</div></td>
                      <td className="px-6 py-4 whitespace-nowrap"><span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${reg.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>{reg.paymentStatus === 'paid' ? 'Paid ($25.00)' : 'Pending'}</span></td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{reg.subject}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{reg.location}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button onClick={() => toggleReviewStatus(reg.id)} className={`inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md shadow-sm text-white focus:outline-none transition ${reg.isReviewed ? 'bg-slate-400 hover:bg-slate-500' : 'bg-primary-600 hover:bg-primary-700'}`}>{reg.isReviewed ? <><CheckCircle className="w-3 h-3 mr-1" /> Checked</> : <><CheckCircle className="w-3 h-3 mr-1" /> Mark Read</>}</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Add Content Tab */}
        {activeTab === 'add-content' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900 rounded-lg shadow p-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center"><Plus className="w-5 h-5 mr-2 text-primary-600" /> Add New Item</h2>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Item Category</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'news', label: 'News', icon: FileText },
                    { id: 'event', label: 'Olympiad Date', icon: Calendar },
                    { id: 'resource', label: 'Resource', icon: Book },
                    { id: 'gallery', label: 'Gallery Media', icon: ImageIcon }
                  ].map(type => (
                    <button key={type.id} onClick={() => setContentType(type.id as any)} className={`flex flex-col items-center justify-center py-3 rounded-md border text-xs text-center transition-all ${contentType === type.id ? 'bg-primary-50 dark:bg-primary-900/30 border-primary-500 text-primary-700 dark:text-primary-300 shadow-sm' : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}><type.icon className="w-4 h-4 mb-1" /> {type.label}</button>
                  ))}
                </div>
              </div>
              <form onSubmit={handleAddSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Title / Name</label>
                  <input required type="text" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm border p-2 focus:ring-primary-500 focus:border-primary-500" />
                </div>

                {/* Dates specific to Events/News */}
                {(contentType === 'event' || contentType === 'news') && (
                  <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Date</label><input type="date" value={formDate} onChange={(e) => setFormDate(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm border p-2 focus:ring-primary-500 focus:border-primary-500" /></div>
                )}

                {/* Gallery File Upload */}
                 {contentType === 'gallery' && (
                  <div className="space-y-4 p-4 bg-slate-50 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">
                     <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Gallery Upload</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div>
                         <label className="block text-xs font-medium text-slate-500 mb-1">Media Type</label>
                         <select value={formGalleryType} onChange={(e) => setFormGalleryType(e.target.value as any)} className="block w-full rounded-md border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white shadow-sm text-sm p-2 border focus:ring-primary-500 focus:border-primary-500">
                           <option value="image">Image (Photo)</option>
                           <option value="video">Video</option>
                           <option value="certificate">Certificate</option>
                         </select>
                       </div>
                       <div>
                         <label className="block text-xs font-medium text-slate-500 mb-1">Upload File</label>
                         <div className="relative flex items-center">
                           <input 
                              type="file" 
                              accept="image/*,video/*"
                              onChange={handleFileUpload}
                              className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100" 
                            />
                         </div>
                       </div>
                     </div>
                     {formUrl && (
                       <div className="mt-2">
                          <p className="text-xs text-green-600 mb-1">Preview:</p>
                          <img src={formUrl} alt="Preview" className="h-20 object-cover rounded border border-slate-300" />
                       </div>
                     )}
                  </div>
                )}

                {/* News Image Upload (Optional) */}
                {contentType === 'news' && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Cover Image (Optional)</label>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="mt-1 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100" 
                    />
                  </div>
                )}

                {(contentType === 'event' || contentType === 'resource') && (
                   <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label><select value={formSubject} onChange={(e) => setFormSubject(e.target.value as Subject)} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm border p-2 focus:ring-primary-500 focus:border-primary-500">{Object.values(Subject).map(s => <option key={s} value={s}>{s}</option>)}</select></div>
                )}
                
                {contentType !== 'gallery' && (
                  <div>
                    <div className="flex justify-between items-center mb-1"><label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{contentType === 'resource' ? 'Description' : contentType === 'event' ? 'Short Note/Description' : 'Content'}</label>{contentType === 'news' && <button type="button" onClick={handleGenerateContent} disabled={!aiTopic || isGenerating} className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-700 flex items-center disabled:opacity-50"><Wand2 className="w-3 h-3 mr-1" /> AI Auto-Generate</button>}</div>
                    {contentType === 'news' && <div className="mb-2"><input type="text" placeholder="Enter topic..." value={aiTopic} onChange={(e) => setAiTopic(e.target.value)} className="block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white text-sm shadow-sm border p-2 mb-2 focus:ring-primary-500 focus:border-primary-500" /></div>}
                    <textarea required rows={5} value={formContent} onChange={(e) => setFormContent(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm border p-2 focus:ring-primary-500 focus:border-primary-500" />
                  </div>
                )}
                <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none transform active:scale-[0.98] transition">Publish Item</button>
              </form>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700 h-fit">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Admin Guide</h3>
              <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" /><span><strong>Gallery Media:</strong> Use this to upload photos/videos for the 'Celebration Events' page. Select 'File' to pick from your device.</span></li>
                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" /><span><strong>Olympiad Date:</strong> Use this to add new exam dates to the 'Upcoming Olympiad' schedule.</span></li>
                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" /><span><strong>Registrations:</strong> Check student payments and mark them as 'Checked'.</span></li>
              </ul>
            </div>
          </div>
        )}

        {/* Site Content Tab */}
        {activeTab === 'site-content' && (
           <div className="bg-white dark:bg-slate-900 rounded-lg shadow p-6">
             <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center"><Settings className="w-5 h-5 mr-2 text-primary-600" /> Edit Site Text (Home & About)</h2>
             <form onSubmit={handleSiteContentUpdate} className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                   <h3 className="text-sm font-bold uppercase text-slate-500 mb-4">Home Page Hero</h3>
                   <div className="space-y-4">
                     <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Hero Title</label><input type="text" value={editContent.heroTitle} onChange={(e) => setEditContent({...editContent, heroTitle: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm border p-2 focus:ring-primary-500 focus:border-primary-500" /></div>
                     <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Hero Subtitle</label><textarea rows={3} value={editContent.heroSubtitle} onChange={(e) => setEditContent({...editContent, heroSubtitle: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm border p-2 focus:ring-primary-500 focus:border-primary-500" /></div>
                   </div>
                 </div>
                 <div>
                   <h3 className="text-sm font-bold uppercase text-slate-500 mb-4">About Page</h3>
                   <div className="space-y-4">
                     <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Mission Title</label><input type="text" value={editContent.missionTitle} onChange={(e) => setEditContent({...editContent, missionTitle: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm border p-2 focus:ring-primary-500 focus:border-primary-500" /></div>
                     <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Mission Text</label><textarea rows={6} value={editContent.missionText} onChange={(e) => setEditContent({...editContent, missionText: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm border p-2 focus:ring-primary-500 focus:border-primary-500" /></div>
                      <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300">About Image URL</label><input type="text" value={editContent.aboutImage} onChange={(e) => setEditContent({...editContent, aboutImage: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white shadow-sm border p-2 focus:ring-primary-500 focus:border-primary-500" /></div>
                   </div>
                 </div>
               </div>
               <button type="submit" className="w-full md:w-auto px-8 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition transform active:scale-[0.98]">Save All Changes</button>
             </form>
           </div>
        )}

        {/* Manage Items Tab */}
        {activeTab === 'manage-items' && (
           <div className="space-y-8">
             
             {/* News Section */}
             <div className="bg-white dark:bg-slate-900 rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg dark:text-white">News & Announcements</h3>
                  <button onClick={() => handleQuickAdd('news')} className="flex items-center text-sm bg-primary-50 text-primary-600 px-3 py-1 rounded hover:bg-primary-100 transition"><Plus className="w-4 h-4 mr-1"/> Add News</button>
                </div>
                <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                  {news.length === 0 && <li className="py-4 text-slate-500 text-sm text-center italic">No news items found.</li>}
                  {news.map(item => (
                    <li key={item.id} className="py-3 flex justify-between items-center group hover:bg-slate-50 dark:hover:bg-slate-800/50 px-2 -mx-2 rounded transition">
                      <div className="flex items-center">
                         <img src={item.imageUrl} className="w-10 h-10 rounded object-cover mr-3 bg-slate-200" alt="thumb" />
                         <div>
                             <div className="text-sm font-medium dark:text-white line-clamp-1">{item.title}</div>
                             <div className="text-xs text-slate-500">{item.date}</div>
                         </div>
                      </div>
                      <button onClick={() => deleteItem('news', item.id)} className="text-slate-400 hover:text-red-500 p-2 transition"><Trash2 className="w-4 h-4" /></button>
                    </li>
                  ))}
                </ul>
             </div>

             {/* Olympiads Section */}
             <div className="bg-white dark:bg-slate-900 rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg dark:text-white">Upcoming Olympiads</h3>
                  <button onClick={() => handleQuickAdd('event')} className="flex items-center text-sm bg-primary-50 text-primary-600 px-3 py-1 rounded hover:bg-primary-100 transition"><Plus className="w-4 h-4 mr-1"/> Add Event</button>
                </div>
                <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                  {events.length === 0 && <li className="py-4 text-slate-500 text-sm text-center italic">No upcoming events found.</li>}
                  {events.map(item => (
                    <li key={item.id} className="py-3 flex justify-between items-center group hover:bg-slate-50 dark:hover:bg-slate-800/50 px-2 -mx-2 rounded transition">
                       <div>
                           <div className="text-sm font-medium dark:text-white line-clamp-1">{item.title}</div>
                           <div className="text-xs text-slate-500">{item.date} • {item.subject}</div>
                       </div>
                      <button onClick={() => deleteItem('event', item.id)} className="text-slate-400 hover:text-red-500 p-2 transition"><Trash2 className="w-4 h-4" /></button>
                    </li>
                  ))}
                </ul>
             </div>

             {/* Resources Section */}
             <div className="bg-white dark:bg-slate-900 rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg dark:text-white">Resources</h3>
                  <button onClick={() => handleQuickAdd('resource')} className="flex items-center text-sm bg-primary-50 text-primary-600 px-3 py-1 rounded hover:bg-primary-100 transition"><Plus className="w-4 h-4 mr-1"/> Add Resource</button>
                </div>
                <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                  {resources.length === 0 && <li className="py-4 text-slate-500 text-sm text-center italic">No resources found.</li>}
                  {resources.map(item => (
                    <li key={item.id} className="py-3 flex justify-between items-center group hover:bg-slate-50 dark:hover:bg-slate-800/50 px-2 -mx-2 rounded transition">
                       <div>
                           <div className="text-sm font-medium dark:text-white line-clamp-1">{item.title}</div>
                           <div className="text-xs text-slate-500">{item.subject} • {item.type}</div>
                       </div>
                      <button onClick={() => deleteItem('resource', item.id)} className="text-slate-400 hover:text-red-500 p-2 transition"><Trash2 className="w-4 h-4" /></button>
                    </li>
                  ))}
                </ul>
             </div>

             {/* Gallery Section */}
             <div className="bg-white dark:bg-slate-900 rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg dark:text-white">Celebration Gallery Items</h3>
                  <button onClick={() => handleQuickAdd('gallery')} className="flex items-center text-sm bg-primary-50 text-primary-600 px-3 py-1 rounded hover:bg-primary-100 transition"><Plus className="w-4 h-4 mr-1"/> Add Media</button>
                </div>
                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                   {gallery.length === 0 && <div className="col-span-4 py-4 text-slate-500 text-sm text-center italic">No gallery items found.</div>}
                   {gallery.map(item => (
                     <div key={item.id} className="relative group border border-slate-200 dark:border-slate-700 rounded overflow-hidden">
                       <img src={item.url} className="w-full h-32 object-cover" alt={item.title} />
                       <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                         <button onClick={() => deleteItem('gallery', item.id)} className="text-red-400 hover:text-red-300"><Trash2 className="w-6 h-6" /></button>
                       </div>
                       <div className="p-2 text-xs truncate dark:text-slate-300 bg-slate-50 dark:bg-slate-800">{item.title}</div>
                     </div>
                   ))}
                 </div>
              </div>
           </div>
        )}
      </div>
    </div>
  );
};