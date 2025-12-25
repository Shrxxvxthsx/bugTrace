
import React from 'react';
import { User } from '../types';
import { Search, Bell, HelpCircle } from 'lucide-react';

interface HeaderProps {
  user: User;
  activePage: string;
}

const Header: React.FC<HeaderProps> = ({ user, activePage }) => {
  const titles: Record<string, string> = {
    dashboard: 'System Overview',
    bugs: 'Bug Tracker',
    submit: 'Report New Issue',
    admin: 'Administrator Control',
    detail: 'Issue Details'
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10">
      <h1 className="text-lg font-semibold text-slate-800">{titles[activePage] || 'bugTrace'}</h1>
      
      <div className="flex items-center gap-6">
        <div className="relative w-64">
          <input 
            type="text" 
            placeholder="Search issues..." 
            className="w-full bg-slate-100 border-none rounded-full py-1.5 pl-9 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
          />
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
        
        <div className="flex items-center gap-3 text-slate-400">
          <button className="hover:text-slate-600 transition-colors"><Bell size={20} /></button>
          <button className="hover:text-slate-600 transition-colors"><HelpCircle size={20} /></button>
        </div>
        
        <div className="h-8 w-px bg-slate-200"></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-slate-900 leading-none">{user.name}</p>
            <p className="text-xs text-slate-500 capitalize">{user.role.toLowerCase()}</p>
          </div>
          <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full ring-2 ring-slate-100" />
        </div>
      </div>
    </header>
  );
};

const LucideIcon = ({ children, size = 24, className = "" }: any) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    {children}
  </svg>
);

const Search = (props: any) => (
  <LucideIcon {...props}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></LucideIcon>
);

const Bell = (props: any) => (
  <LucideIcon {...props}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></LucideIcon>
);

const HelpCircle = (props: any) => (
  <LucideIcon {...props}><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></LucideIcon>
);

export default Header;
