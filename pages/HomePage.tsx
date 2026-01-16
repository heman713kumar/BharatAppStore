import React, { useState } from 'react';
import { AppCard } from '../components/AppCard';
import { CATEGORIES, MOCK_APPS } from '../constants';
import { ChevronRight, Smartphone, Shield, Globe } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredApps = selectedCategory === "All" 
    ? MOCK_APPS 
    : MOCK_APPS.filter(app => app.category === selectedCategory);

  const featuredApps = MOCK_APPS.slice(0, 3);
  const trendingApps = MOCK_APPS.slice(2, 6);

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl space-y-6 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-medium border border-white/20">
                <Shield size={12} />
                <span>Secure • Verified • Trusted</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Empowering Citizens with <span className="text-india-saffron">Digital India</span>
              </h1>
              <p className="text-blue-100 text-lg">
                Access authentic government services, healthcare, identity, and utility applications all in one secure marketplace.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <button className="bg-india-saffron hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg shadow-orange-500/30 transition-all flex items-center gap-2">
                   <Smartphone size={20} />
                   Download AppStore
                </button>
                <button className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-6 py-3 rounded-lg font-semibold transition-all">
                   Explore Categories
                </button>
              </div>
            </div>
            <div className="hidden md:block">
               {/* Hero Illustration / Mockup */}
               <div className="relative w-64 h-96 bg-white rounded-[2.5rem] shadow-2xl border-8 border-slate-800 rotate-6 transform hover:rotate-3 transition-transform duration-500 overflow-hidden">
                  <div className="absolute top-0 w-full h-full bg-slate-50 flex flex-col">
                    <div className="h-6 w-32 bg-slate-800 mx-auto rounded-b-xl z-20"></div>
                    <div className="p-4 pt-8 space-y-4">
                      <div className="h-24 bg-india-saffron/10 rounded-xl w-full"></div>
                      <div className="grid grid-cols-4 gap-2">
                         {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="h-12 bg-slate-200 rounded-lg"></div>)}
                      </div>
                    </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Featured Apps Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">Featured Applications</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featuredApps.map(app => (
              <AppCard key={app.id} app={app} featured={true} />
            ))}
          </div>
        </section>

        {/* Categories Pills */}
        <section>
           <h2 className="text-2xl font-bold text-slate-800 mb-6">Browse by Category</h2>
           <div className="flex flex-wrap gap-3">
             {CATEGORIES.map(cat => (
               <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-india-blue text-white shadow-md' 
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
               >
                 {cat}
               </button>
             ))}
           </div>
        </section>

        {/* Trending List */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">Trending Now</h2>
            <button className="text-india-blue text-sm font-semibold flex items-center hover:underline">
              View All <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {filteredApps.map(app => (
               <AppCard key={`trend-${app.id}`} app={app} />
             ))}
             {filteredApps.length === 0 && (
               <div className="col-span-full py-12 text-center text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                 No apps found in this category.
               </div>
             )}
          </div>
        </section>

        {/* Govt Initiatives Banner */}
        <section className="bg-india-cream rounded-2xl p-8 border border-orange-100 flex flex-col md:flex-row items-center gap-8">
           <div className="flex-1 space-y-4">
              <h3 className="text-2xl font-bold text-slate-800">Startups of India</h3>
              <p className="text-slate-600">
                Discover innovative solutions built by Indian startups for the public good. 
                Supported by the Startup India Initiative.
              </p>
              <button className="text-india-saffron font-bold hover:underline">Explore Startup Apps &rarr;</button>
           </div>
           <div className="flex gap-4 opacity-80">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">In</div>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">No</div>
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">Va</div>
           </div>
        </section>

      </div>
    </div>
  );
};