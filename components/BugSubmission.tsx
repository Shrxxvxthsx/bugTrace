
import React, { useState } from 'react';
import { Project, Priority, Severity, User } from '../types';
import { geminiService } from '../services/geminiService';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';

interface BugSubmissionProps {
  onSubmit: (bug: any) => void;
  projects: Project[];
  currentUser: User;
}

const BugSubmission: React.FC<BugSubmissionProps> = ({ onSubmit, projects, currentUser }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    stepsToReproduce: '',
    projectId: projects[0]?.id || '',
    priority: Priority.MEDIUM,
    severity: Severity.MINOR,
  });

  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      reporterId: currentUser.id,
    });
  };

  const handleAiAssist = async () => {
    if (!formData.title || !formData.description) return;
    setAiLoading(true);
    
    try {
      const summary = await geminiService.getBugSummarySuggestion(formData.title, formData.description);
      const suggestions = await geminiService.suggestPriorityAndSeverity(formData.title, formData.description);
      
      setAiSuggestion(summary);
      if (suggestions) {
        setFormData(prev => ({
          ...prev,
          priority: suggestions.Priority || prev.priority,
          severity: suggestions.Severity || prev.severity,
        }));
      }
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-800">Report a New Issue</h2>
          <p className="text-sm text-slate-500 mt-1">Provide clear details to help developers fix the bug faster.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Issue Title</label>
              <input
                required
                type="text"
                value={formData.title}
                onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., Application crashes when clicking 'Export'"
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Project</label>
                <select
                  value={formData.projectId}
                  onChange={e => setFormData(prev => ({ ...prev, projectId: e.target.value }))}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleAiAssist}
                  disabled={aiLoading || !formData.title || !formData.description}
                  className="w-full bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg px-4 py-2 flex items-center justify-center gap-2 hover:bg-indigo-100 transition-colors disabled:opacity-50"
                >
                  {aiLoading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                  AI Smart Analyze
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Detailed Description</label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe what happened and what was expected..."
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>

            {aiSuggestion && (
              <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-start gap-3">
                  <Sparkles size={18} className="text-indigo-600 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-indigo-900 mb-1">AI Suggestion</h4>
                    <p className="text-sm text-indigo-800 leading-relaxed whitespace-pre-line">{aiSuggestion}</p>
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Steps to Reproduce</label>
              <textarea
                required
                rows={3}
                value={formData.stepsToReproduce}
                onChange={e => setFormData(prev => ({ ...prev, stepsToReproduce: e.target.value }))}
                placeholder="1. Navigate to...\n2. Click on...\n3. Observe error"
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-mono text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Priority</label>
                <select
                  value={formData.priority}
                  onChange={e => setFormData(prev => ({ ...prev, priority: e.target.value as Priority }))}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  {Object.values(Priority).map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Severity</label>
                <select
                  value={formData.severity}
                  onChange={e => setFormData(prev => ({ ...prev, severity: e.target.value as Severity }))}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  {Object.values(Severity).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
            <button
              type="button"
              className="px-6 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 shadow-md shadow-indigo-100 transition-all active:scale-95"
            >
              Submit Issue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BugSubmission;
