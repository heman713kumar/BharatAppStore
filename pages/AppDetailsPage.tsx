import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_APPS } from '../constants';
import { Star, Download, Share2, ShieldCheck, Info, ChevronLeft, AlertCircle } from 'lucide-react';

export const AppDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const app = MOCK_APPS.find(a => a.id === id);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);

  if (!app) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-500">
         <AlertCircle size={48} className="mb-4 text-slate-300" />
         <h2 className="text-2xl font-bold text-slate-800">App Not Found</h2>
         <p>The application you are looking for does not exist.</p>
         <Link to="/" className="mt-4 text-india-blue hover:underline">Return Home</Link>
      </div>
    );
  }

  const handleDownload = () => {
    if (isDownloading) return;
    setIsDownloading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setDownloadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsDownloading(false);
          setDownloadProgress(0);
          alert(`Successfully installed ${app.name}`);
        }, 500);
      }
    }, 200);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/" className="inline-flex items-center text-sm text-slate-500 hover:text-india-blue mb-6">
         <ChevronLeft size={16} /> Back to Browse
      </Link>

      {/* Header Info */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 mb-8">
         <img src={app.iconUrl} alt={app.name} className="w-32 h-32 rounded-3xl shadow-md bg-white p-1" />
         <div className="flex-1 space-y-2">
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              {app.name}
              {app.isVerified && <ShieldCheck className="text-india-blue fill-blue-100" size={24} />}
            </h1>
            <p className="text-india-blue font-medium">{app.developer}</p>
            <p className="text-sm text-slate-500">{app.category} • {app.size}</p>
            
            <div className="flex items-center gap-6 mt-4">
              <div className="flex flex-col items-center border-r border-slate-200 pr-6">
                 <div className="flex items-center gap-1 font-bold text-slate-800">
                    <span>{app.rating}</span>
                    <Star size={14} className="fill-slate-800" />
                 </div>
                 <span className="text-xs text-slate-500">Rating</span>
              </div>
              <div className="flex flex-col items-center border-r border-slate-200 pr-6">
                 <span className="font-bold text-slate-800">{app.downloads}</span>
                 <span className="text-xs text-slate-500">Downloads</span>
              </div>
              <div className="flex flex-col items-center">
                 <span className="font-bold text-slate-800">{app.minAndroidVer}+</span>
                 <span className="text-xs text-slate-500">Android</span>
              </div>
            </div>
         </div>

         <div className="flex flex-col gap-3 min-w-[200px]">
            <button 
              onClick={handleDownload}
              disabled={isDownloading}
              className={`flex-1 py-3 px-6 rounded-xl font-bold text-white shadow-lg shadow-green-500/20 transition-all flex items-center justify-center gap-2 ${
                isDownloading ? 'bg-slate-300 cursor-not-allowed' : 'bg-india-green hover:bg-green-700'
              }`}
            >
               {isDownloading ? (
                 <span>Installing {downloadProgress}%</span>
               ) : (
                 <>
                   <Download size={20} /> Install
                 </>
               )}
            </button>
            <button className="py-3 px-6 rounded-xl font-medium text-india-blue bg-blue-50 hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
               <Share2 size={20} /> Share
            </button>
         </div>
      </div>

      {/* Progress Bar Visual (Only when downloading) */}
      {isDownloading && (
        <div className="w-full h-2 bg-slate-100 rounded-full mb-8 overflow-hidden">
          <div 
            className="h-full bg-india-green transition-all duration-200 ease-out"
            style={{ width: `${downloadProgress}%` }}
          />
        </div>
      )}

      {/* Screenshots */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Screenshots</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
           {app.screenshots.map((shot, idx) => (
             <img 
              key={idx} 
              src={shot} 
              alt={`Screenshot ${idx + 1}`} 
              className="h-80 w-auto rounded-xl border border-slate-200 shadow-sm"
             />
           ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
           <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                About this app
                <Info size={18} className="text-slate-400" />
              </h2>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                {app.description}
              </p>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {app.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium border border-slate-200">
                    #{tag}
                  </span>
                ))}
              </div>
           </section>

           <section>
             <h2 className="text-xl font-bold text-slate-800 mb-4">Ratings and reviews</h2>
             {app.reviews.length > 0 ? (
               <div className="space-y-4">
                 {app.reviews.map(review => (
                   <div key={review.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex justify-between items-start mb-2">
                         <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                              {review.userName.charAt(0)}
                            </div>
                            <span className="font-medium text-slate-900">{review.userName}</span>
                         </div>
                         <span className="text-xs text-slate-400">{review.date}</span>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        {[1,2,3,4,5].map(star => (
                          <Star key={star} size={12} className={star <= review.rating ? "fill-orange-400 text-orange-400" : "fill-slate-200 text-slate-200"} />
                        ))}
                      </div>
                      <p className="text-sm text-slate-600">{review.comment}</p>
                   </div>
                 ))}
               </div>
             ) : (
               <p className="text-slate-500 italic">No reviews yet.</p>
             )}
           </section>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
           <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
             <h3 className="font-bold text-slate-800 mb-4">App Info</h3>
             <div className="space-y-4 text-sm">
                <div className="flex justify-between border-b border-slate-50 pb-2">
                   <span className="text-slate-500">Version</span>
                   <span className="text-slate-900 font-medium">
                      {app.versions.length > 0 ? app.versions[0].version : "1.0.0"}
                   </span>
                </div>
                <div className="flex justify-between border-b border-slate-50 pb-2">
                   <span className="text-slate-500">Updated on</span>
                   <span className="text-slate-900 font-medium">{app.lastUpdated}</span>
                </div>
                <div className="flex justify-between border-b border-slate-50 pb-2">
                   <span className="text-slate-500">Downloads</span>
                   <span className="text-slate-900 font-medium">{app.downloads}</span>
                </div>
                <div className="flex justify-between border-b border-slate-50 pb-2">
                   <span className="text-slate-500">Required OS</span>
                   <span className="text-slate-900 font-medium">Android {app.minAndroidVer}+</span>
                </div>
                <div className="flex justify-between">
                   <span className="text-slate-500">Developer</span>
                   <span className="text-india-blue font-medium text-right w-1/2">{app.developer}</span>
                </div>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};