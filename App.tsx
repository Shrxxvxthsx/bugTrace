
import React, { useState, useEffect, useMemo } from 'react';
import { User, UserRole, Bug, Project, BugStatus, Priority, Severity, AuditLog, Comment } from './types';
import { MOCK_USERS, MOCK_PROJECTS, INITIAL_BUGS } from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import BugList from './components/BugList';
import BugDetail from './components/BugDetail';
import BugSubmission from './components/BugSubmission';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState<'dashboard' | 'bugs' | 'submit' | 'admin' | 'detail'>('dashboard');
  const [selectedBugId, setSelectedBugId] = useState<string | null>(null);
  
  // Data State (Simulating DB)
  const [bugs, setBugs] = useState<Bug[]>(INITIAL_BUGS);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);

  // Derived State
  const selectedBug = useMemo(() => bugs.find(b => b.id === selectedBugId), [bugs, selectedBugId]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActivePage('dashboard');
  };

  const addBug = (newBug: Omit<Bug, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => {
    const bug: Bug = {
      ...newBug,
      id: `B-${Math.floor(1000 + Math.random() * 9000)}`,
      status: BugStatus.NEW,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setBugs(prev => [bug, ...prev]);
    
    // Log Activity (Simulated MongoDB)
    const log: AuditLog = {
      id: `L-${Date.now()}`,
      bugId: bug.id,
      userId: currentUser?.id || 'unknown',
      action: 'BUG_CREATED',
      timestamp: Date.now(),
    };
    setLogs(prev => [log, ...prev]);
    setActivePage('bugs');
  };

  const updateBug = (bugId: string, updates: Partial<Bug>) => {
    setBugs(prev => prev.map(b => {
      if (b.id === bugId) {
        const updated = { ...b, ...updates, updatedAt: Date.now() };
        
        // Log changes
        Object.keys(updates).forEach(key => {
          if (b[key as keyof Bug] !== updates[key as keyof Bug]) {
            const log: AuditLog = {
              id: `L-${Date.now()}-${key}`,
              bugId,
              userId: currentUser?.id || 'unknown',
              action: 'BUG_UPDATED',
              field: key,
              oldValue: String(b[key as keyof Bug]),
              newValue: String(updates[key as keyof Bug]),
              timestamp: Date.now(),
            };
            setLogs(prevLogs => [log, ...prevLogs]);
          }
        });
        
        return updated;
      }
      return b;
    }));
  };

  const addComment = (bugId: string, text: string) => {
    if (!currentUser) return;
    const comment: Comment = {
      id: `C-${Date.now()}`,
      bugId,
      userId: currentUser.id,
      text,
      timestamp: Date.now(),
    };
    setComments(prev => [...prev, comment]);
    
    const log: AuditLog = {
      id: `L-${Date.now()}-comment`,
      bugId,
      userId: currentUser.id,
      action: 'COMMENT_ADDED',
      timestamp: Date.now(),
    };
    setLogs(prev => [log, ...prev]);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        userRole={currentUser.role} 
        onLogout={handleLogout}
      />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header user={currentUser} activePage={activePage} />
        
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {activePage === 'dashboard' && (
              <Dashboard 
                bugs={bugs} 
                user={currentUser} 
                onBugClick={(id) => { setSelectedBugId(id); setActivePage('detail'); }}
              />
            )}
            
            {activePage === 'bugs' && (
              <BugList 
                bugs={bugs} 
                onViewBug={(id) => { setSelectedBugId(id); setActivePage('detail'); }}
                currentUser={currentUser}
              />
            )}
            
            {activePage === 'submit' && (
              <BugSubmission 
                onSubmit={addBug} 
                projects={MOCK_PROJECTS} 
                currentUser={currentUser}
              />
            )}
            
            {activePage === 'detail' && selectedBug && (
              <BugDetail 
                bug={selectedBug} 
                logs={logs.filter(l => l.bugId === selectedBug.id)}
                comments={comments.filter(c => c.bugId === selectedBug.id)}
                users={MOCK_USERS}
                currentUser={currentUser}
                onUpdateBug={(updates) => updateBug(selectedBug.id, updates)}
                onAddComment={(text) => addComment(selectedBug.id, text)}
                onBack={() => setActivePage('bugs')}
              />
            )}
            
            {activePage === 'admin' && currentUser.role === UserRole.ADMIN && (
              <AdminPanel users={MOCK_USERS} bugs={bugs} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
