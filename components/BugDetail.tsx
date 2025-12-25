
import React, { useState } from 'react';
import { Bug, AuditLog, Comment, User, BugStatus, UserRole, Priority } from '../types';
import { COLORS, PRIORITY_COLORS } from '../constants';
import { 
  ArrowLeft, 
  MessageSquare, 
  History, 
  UserPlus, 
  CheckCircle,
  Clock,
  Send,
  User as UserIcon
} from 'lucide-react';

interface BugDetailProps {
  bug: Bug;
  logs: AuditLog[];
  comments: Comment[];
  users: User[];
  currentUser: User;
  onUpdateBug: (updates: Partial<Bug>) => void;
  onAddComment: (text: string) => void;
  onBack: () => void;
}

const BugDetail: React.FC<BugDetailProps> = ({ 
  bug, logs, comments, users, currentUser, onUpdateBug, onAddComment, onBack 
}) => {
  const [activeTab, setActiveTab] = useState<'comments' | 'history'>('comments');
  const [commentText, setCommentText] = useState('');
  
  const reporter = users.find(u => u.id === bug.reporterId);
  const assignee = users.find(u => u.id === bug.assigneeId);

  const canEditStatus = currentUser.role !== UserRole.TESTER;
  const canAssign = currentUser.role === UserRole.ADMIN;

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      onAddComment(commentText);
      setCommentText('');
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors">
          <ArrowLeft size={20} />
          <span className="font-medium">Back to List</span>
        </button>
        <div className="flex gap-2">
          {canEditStatus && (
            <select 
              value={bug.status} 
              onChange={e => onUpdateBug({ status: e.target.value as BugStatus })}
              className={`px-3 py-1.5 rounded-lg border text-sm font-semibold outline-none ${COLORS[bug.status]}`}
            >
              {Object.values(BugStatus).map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
            </select>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-2xl font-bold text-slate-900">{bug.title}</h1>
              <span className={`px-2.5 py-1 rounded text-xs font-bold ${PRIORITY_COLORS[bug.priority]}`}>
                {bug.priority}
              </span>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-slate-500 mb-8 pb-4 border-b border-slate-100">
              <span className="font-mono text-indigo-600 font-semibold">{bug.id}</span>
              <span>&bull;</span>
              <span className="flex items-center gap-1"><Clock size={14} /> Reported {new Date(bug.createdAt).toLocaleDateString()}</span>
              <span>&bull;</span>
              <span className="flex items-center gap-1 font-medium text-slate-700">Severity: {bug.severity}</span>
            </div>

            <div className="space-y-8">
              <section>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">Description</h3>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">{bug.description}</p>
              </section>

              <section>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">Steps to Reproduce</h3>
                <div className="bg-slate-50 rounded-lg p-4 font-mono text-sm text-slate-800 whitespace-pre-line border border-slate-100">
                  {bug.stepsToReproduce}
                </div>
              </section>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="flex border-b border-slate-200 bg-slate-50">
              <button 
                onClick={() => setActiveTab('comments')}
                className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activeTab === 'comments' ? 'bg-white text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <MessageSquare size={16} /> Comments ({comments.length})
              </button>
              <button 
                onClick={() => setActiveTab('history')}
                className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activeTab === 'history' ? 'bg-white text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <History size={16} /> Audit Trail
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'comments' ? (
                <div className="space-y-6">
                  <div className="space-y-4">
                    {comments.map(comment => {
                      const user = users.find(u => u.id === comment.userId);
                      return (
                        <div key={comment.id} className="flex gap-4">
                          <img src={user?.avatar} className="w-10 h-10 rounded-full shrink-0" alt="" />
                          <div className="flex-1 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-bold text-slate-900">{user?.name}</span>
                              <span className="text-xs text-slate-400">{new Date(comment.timestamp).toLocaleString()}</span>
                            </div>
                            <p className="text-sm text-slate-700 leading-relaxed">{comment.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <form onSubmit={handleCommentSubmit} className="flex gap-3 mt-4 pt-4 border-t border-slate-100">
                    <img src={currentUser.avatar} className="w-10 h-10 rounded-full shrink-0" alt="" />
                    <div className="flex-1 relative">
                      <input 
                        type="text" 
                        value={commentText}
                        onChange={e => setCommentText(e.target.value)}
                        placeholder="Write a comment..." 
                        className="w-full bg-white border border-slate-200 rounded-full pl-4 pr-12 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-inner"
                      />
                      <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-600 hover:text-indigo-800 transition-colors">
                        <Send size={20} />
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="space-y-6">
                  {logs.map(log => {
                    const user = users.find(u => u.id === log.userId);
                    return (
                      <div key={log.id} className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                          {log.action === 'BUG_CREATED' ? <CheckCircle size={16} /> : <History size={16} />}
                        </div>
                        <div>
                          <p className="text-sm text-slate-900">
                            <span className="font-bold">{user?.name}</span> 
                            {log.action === 'BUG_CREATED' ? ' created the issue' : 
                             log.action === 'COMMENT_ADDED' ? ' added a comment' :
                             ` updated the ${log.field}`}
                          </p>
                          {log.field && (
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs px-1.5 py-0.5 bg-red-50 text-red-600 rounded line-through opacity-60">{log.oldValue}</span>
                              <ChevronRight size={12} className="text-slate-400" />
                              <span className="text-xs px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded">{log.newValue}</span>
                            </div>
                          )}
                          <p className="text-xs text-slate-400 mt-1">{new Date(log.timestamp).toLocaleString()}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6 pb-2 border-b border-slate-100">Personnel</h3>
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-2">Assignee</p>
                {canAssign ? (
                  <select 
                    value={bug.assigneeId || ''} 
                    onChange={e => onUpdateBug({ assigneeId: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-slate-50"
                  >
                    <option value="">Unassigned</option>
                    {users.filter(u => u.role !== UserRole.TESTER).map(u => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>
                ) : (
                  <div className="flex items-center gap-3">
                    <img src={assignee?.avatar || 'https://picsum.photos/seed/placeholder/100'} className="w-8 h-8 rounded-full" alt="" />
                    <span className="text-sm font-medium text-slate-700">{assignee?.name || 'Unassigned'}</span>
                  </div>
                )}
              </div>
              
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-2">Reporter</p>
                <div className="flex items-center gap-3">
                  <img src={reporter?.avatar} className="w-8 h-8 rounded-full" alt="" />
                  <span className="text-sm font-medium text-slate-700">{reporter?.name}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-600 rounded-xl p-6 text-white shadow-lg shadow-indigo-100">
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 opacity-80">Quick Actions</h3>
            <div className="space-y-3">
              <button 
                onClick={() => onUpdateBug({ status: BugStatus.IN_PROGRESS })}
                className="w-full flex items-center justify-between px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-sm font-medium"
              >
                <span>Mark In Progress</span>
                <Clock size={16} />
              </button>
              <button 
                onClick={() => onUpdateBug({ status: BugStatus.FIXED })}
                className="w-full flex items-center justify-between px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-sm font-medium"
              >
                <span>Resolve Issue</span>
                <CheckCircle size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Re-using simplified icons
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

const ArrowLeft = (props: any) => (
  <LucideIcon {...props}><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></LucideIcon>
);

const MessageSquare = (props: any) => (
  <LucideIcon {...props}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></LucideIcon>
);

const History = (props: any) => (
  <LucideIcon {...props}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></LucideIcon>
);

const Clock = (props: any) => (
  <LucideIcon {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></LucideIcon>
);

const Send = (props: any) => (
  <LucideIcon {...props}><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></LucideIcon>
);

const ChevronRight = (props: any) => (
  <LucideIcon {...props}><path d="m9 18 6-6-6-6"/></LucideIcon>
);

const CheckCircle = (props: any) => (
  <LucideIcon {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></LucideIcon>
);

export default BugDetail;
