
import React, { useState, useMemo } from 'react';
import { Bug, BugStatus, Priority, UserRole, User } from '../types';
import { COLORS, PRIORITY_COLORS } from '../constants';
import { Filter, ChevronDown, Download, Grid, List as ListIcon } from 'lucide-react';

interface BugListProps {
  bugs: Bug[];
  onViewBug: (id: string) => void;
  currentUser: User;
}

const BugList: React.FC<BugListProps> = ({ bugs, onViewBug, currentUser }) => {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [filterStatus, setFilterStatus] = useState<BugStatus | 'ALL'>('ALL');
  const [filterPriority, setFilterPriority] = useState<Priority | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBugs = useMemo(() => {
    return bugs.filter(bug => {
      const matchesStatus = filterStatus === 'ALL' || bug.status === filterStatus;
      const matchesPriority = filterPriority === 'ALL' || bug.priority === filterPriority;
      const matchesSearch = bug.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           bug.id.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesPriority && matchesSearch;
    });
  }, [bugs, filterStatus, filterPriority, searchTerm]);

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 rounded-lg p-1">
            <button 
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}
            >
              <ListIcon size={18} />
            </button>
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}
            >
              <Grid size={18} />
            </button>
          </div>
          <div className="h-6 w-px bg-slate-200 mx-2"></div>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search by title or ID..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none w-64"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select 
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as any)}
            className="text-sm bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-3 focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="ALL">All Status</option>
            {Object.values(BugStatus).map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
          </select>
          <select 
            value={filterPriority}
            onChange={e => setFilterPriority(e.target.value as any)}
            className="text-sm bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-3 focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="ALL">All Priorities</option>
            {Object.values(Priority).map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-700 transition-all">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Issue</th>
                <th className="px-6 py-4">Priority</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Updated</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBugs.map(bug => (
                <tr key={bug.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-900 line-clamp-1">{bug.title}</span>
                      <span className="text-xs text-indigo-600 font-mono mt-0.5">{bug.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${PRIORITY_COLORS[bug.priority]}`}>
                      {bug.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${COLORS[bug.status]}`}>
                      {bug.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(bug.updatedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => onViewBug(bug.id)}
                      className="text-indigo-600 font-semibold text-sm hover:underline"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredBugs.length === 0 && (
            <div className="p-12 text-center">
              <p className="text-slate-500">No issues found matching your filters.</p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBugs.map(bug => (
            <div 
              key={bug.id} 
              onClick={() => onViewBug(bug.id)}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-mono text-indigo-600">{bug.id}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${PRIORITY_COLORS[bug.priority]}`}>
                  {bug.priority}
                </span>
              </div>
              <h4 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-2 line-clamp-2">
                {bug.title}
              </h4>
              <p className="text-sm text-slate-500 line-clamp-3 mb-4 h-15">
                {bug.description}
              </p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${COLORS[bug.status]}`}>
                  {bug.status.replace('_', ' ')}
                </span>
                <span className="text-xs text-slate-400">
                  {new Date(bug.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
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

const Grid = (props: any) => (
  <LucideIcon {...props}><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></LucideIcon>
);

const List = (props: any) => (
  <LucideIcon {...props}><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></LucideIcon>
);

const Download = (props: any) => (
  <LucideIcon {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></LucideIcon>
);

export default BugList;
