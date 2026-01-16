import React from 'react';
import { Star, BadgeCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppData } from '../types';

interface AppCardProps {
  app: AppData;
  featured?: boolean;
}

export const AppCard: React.FC<AppCardProps> = ({ app, featured = false }) => {
  if (featured) {
    return (
      <Link to={`/app/${app.id}`} className="block group">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 relative">
          <div className="absolute top-3 right-3 bg-india-saffron/10 text-india-saffron px-2 py-1 rounded text-xs font-bold uppercase tracking-wide">
            Featured
          </div>
          <div className="p-6 flex flex-col items-center text-center gap-4">
            <img src={app.iconUrl} alt={app.name} className="w-24 h-24 rounded-2xl shadow-sm group-hover:scale-105 transition-transform" />
            <div>
              <h3 className="font-bold text-lg text-slate-900 group-hover:text-india-blue transition-colors flex items-center justify-center gap-1">
                {app.name}
                {app.isVerified && <BadgeCheck size={16} className="text-india-blue" />}
              </h3>
              <p className="text-sm text-slate-500">{app.developer}</p>
            </div>
            <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-md">
               <span className="font-semibold text-sm text-green-700">{app.rating}</span>
               <Star size={12} className="fill-green-700 text-green-700" />
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/app/${app.id}`} className="block group">
      <div className="flex gap-4 p-4 bg-white border border-slate-200 rounded-xl hover:border-india-blue/30 hover:shadow-md transition-all">
        <img src={app.iconUrl} alt={app.name} className="w-16 h-16 rounded-xl shadow-sm self-start" />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-900 truncate flex items-center gap-1 group-hover:text-india-blue">
            {app.name}
            {app.isVerified && <BadgeCheck size={14} className="text-india-blue" />}
          </h3>
          <p className="text-xs text-slate-500 truncate mb-2">{app.developer}</p>
          <div className="flex items-center gap-3 text-xs text-slate-600">
             <div className="flex items-center gap-1">
                <span className="font-medium">{app.rating}</span>
                <Star size={10} className="fill-slate-400 text-slate-400" />
             </div>
             <span>•</span>
             <span>{app.size}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};