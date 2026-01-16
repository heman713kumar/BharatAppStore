import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { MOCK_APPS } from '../constants';
import { Download, Users, Star, Activity, Plus } from 'lucide-react';
import { StatCardProps } from '../types';

const StatCard: React.FC<StatCardProps> = ({ title, value, trend, trendUp, icon }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
        {icon}
      </div>
      {trend && (
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {trend}
        </span>
      )}
    </div>
    <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-slate-900">{value}</p>
  </div>
);

const data = [
  { name: 'Jan', downloads: 4000, active: 2400 },
  { name: 'Feb', downloads: 3000, active: 1398 },
  { name: 'Mar', downloads: 2000, active: 9800 },
  { name: 'Apr', downloads: 2780, active: 3908 },
  { name: 'May', downloads: 1890, active: 4800 },
  { name: 'Jun', downloads: 2390, active: 3800 },
  { name: 'Jul', downloads: 3490, active: 4300 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Department Dashboard</h1>
          <p className="text-slate-500">Ministry of Electronics and Information Technology</p>
        </div>
        <button className="bg-india-blue text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-blue-900 transition-colors">
          <Plus size={18} /> Submit New App
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Downloads" value="12.5M" trend="+12.5%" trendUp={true} icon={<Download size={20} />} />
        <StatCard title="Active Users" value="8.2M" trend="+5.2%" trendUp={true} icon={<Users size={20} />} />
        <StatCard title="Avg Rating" value="4.4" trend="+0.2%" trendUp={true} icon={<Star size={20} />} />
        <StatCard title="Server Uptime" value="99.9%" icon={<Activity size={20} />} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Download Trends (2024)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="downloads" fill="#FF9933" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">User Engagement</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="active" stroke="#000080" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* App List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Managed Applications</h3>
          <button className="text-india-blue text-sm font-medium hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-3">App Name</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Rating</th>
                <th className="px-6 py-3">Downloads</th>
                <th className="px-6 py-3">Last Updated</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_APPS.slice(0, 5).map((app) => (
                <tr key={app.id} className="bg-white border-b border-slate-50 hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-3">
                    <img src={app.iconUrl} className="w-8 h-8 rounded-lg" alt="" />
                    {app.name}
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                      Published
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <span className="font-medium">{app.rating}</span>
                      <Star size={12} className="fill-slate-400 text-slate-400" />
                    </div>
                  </td>
                  <td className="px-6 py-4">{app.downloads}</td>
                  <td className="px-6 py-4 text-slate-500">{app.lastUpdated}</td>
                  <td className="px-6 py-4">
                    <button className="text-india-blue hover:underline font-medium">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};