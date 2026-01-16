import React, { useState } from 'react';
import { Search, Menu, X, User, Bell, Download, Globe } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // In a real app, this would route to a search page
      console.log("Searching for:", searchQuery);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Top Banner (Gov Identity) */}
      <div className="bg-slate-100 border-b border-slate-200 py-1 px-4 text-xs font-medium text-slate-600 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="h-4 w-auto" />
          <span>Government of India | भारत सरकार</span>
        </div>
        <div className="hidden md:flex gap-4">
          <span className="cursor-pointer hover:underline">Skip to Main Content</span>
          <span className="cursor-pointer hover:underline">Screen Reader Access</span>
          <div className="flex items-center gap-1 cursor-pointer">
             <Globe size={12} />
             <span>English / हिंदी</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 gap-4">
            
            {/* Logo */}
            <Link to="/" className="flex items-center flex-shrink-0 gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-india-saffron via-white to-india-green rounded-lg flex items-center justify-center shadow-sm border border-slate-100">
                 <div className="w-5 h-5 border-2 border-india-blue rounded-full flex items-center justify-center">
                    <div className="w-0.5 h-full bg-india-blue"></div>
                    <div className="w-full h-0.5 bg-india-blue absolute"></div>
                 </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none text-india-blue">Bharat</span>
                <span className="text-xs font-semibold tracking-wider text-india-saffron uppercase">AppStore</span>
              </div>
            </Link>

            {/* Desktop Search */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-lg relative">
              <input
                type="text"
                placeholder="Search for apps, services, ministries..."
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-india-blue focus:ring-1 focus:ring-india-blue rounded-full text-sm transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 text-slate-400 h-4 w-4" />
            </form>

            {/* Desktop Nav Actions */}
            <div className="hidden md:flex items-center gap-4">
               <Link to="/dashboard" className="text-slate-600 hover:text-india-blue font-medium text-sm">
                 Department Login
               </Link>
               <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full">
                 <Bell size={20} />
               </button>
               <button className="flex items-center gap-2 bg-india-blue text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-900 transition-colors shadow-md shadow-blue-900/10">
                 <User size={16} />
                 <span>Login</span>
               </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-slate-900 p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg pb-4 px-4">
             <div className="pt-4 pb-2">
                <input
                  type="text"
                  placeholder="Search apps..."
                  className="w-full pl-4 pr-4 py-2 bg-slate-100 rounded-lg text-sm mb-4"
                />
             </div>
             <nav className="flex flex-col gap-2">
                <Link to="/" className="py-2 text-slate-700 font-medium border-b border-slate-100" onClick={() => setIsMenuOpen(false)}>Home</Link>
                <Link to="/dashboard" className="py-2 text-slate-700 font-medium border-b border-slate-100" onClick={() => setIsMenuOpen(false)}>Department Dashboard</Link>
                <Link to="/" className="py-2 text-slate-700 font-medium border-b border-slate-100" onClick={() => setIsMenuOpen(false)}>My Apps</Link>
                <button className="mt-2 w-full bg-india-blue text-white py-2 rounded-lg font-medium">Login / Register</button>
             </nav>
          </div>
        )}
      </header>

      {/* Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                    <div className="w-4 h-4 border border-white rounded-full"></div>
                </div>
                <span className="font-bold text-lg text-white">Bharat AppStore</span>
              </div>
              <p className="text-sm text-slate-400">
                A secure, trusted platform for Indian citizens to discover and download authentic government applications.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Feedback</a></li>
                <li><a href="#" className="hover:text-white">Sitemap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">For Developers</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Submit App</a></li>
                <li><a href="#" className="hover:text-white">Developer Guidelines</a></li>
                <li><a href="#" className="hover:text-white">API Documentation</a></li>
                <li><a href="#" className="hover:text-white">Partner with Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Policies</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Grievance Redressal</a></li>
                <li><a href="#" className="hover:text-white">Cyber Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>© 2024 Government of India. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>Last Updated: 25 Oct 2024</span>
              <span>Visitor Count: 1,204,550</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};