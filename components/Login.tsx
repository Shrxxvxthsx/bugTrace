
import React from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../constants';
import { ShieldCheck, User as UserIcon, TestTube } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
      
      {/* Background decorations */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-md w-full glass bg-white p-10 rounded-3xl shadow-2xl border border-white/20 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex w-16 h-16 bg-indigo-600 rounded-2xl items-center justify-center text-white mb-4 shadow-xl shadow-indigo-200">
            <span className="text-3xl font-black">bt</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">bugTrace</h1>
          <p className="text-slate-500 mt-2">Enterprise-grade bug management</p>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest text-center mb-4">Choose a Role to Demo</p>
          
          {MOCK_USERS.map(user => (
            <button
              key={user.id}
              onClick={() => onLogin(user)}
              className="w-full group flex items-center justify-between p-4 bg-white border border-slate-200 rounded-2xl hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-50 transition-all text-left"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img src={user.avatar} className="w-12 h-12 rounded-full ring-4 ring-slate-50" alt="" />
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center text-[10px] text-white font-bold ${
                    user.role === 'ADMIN' ? 'bg-indigo-600' :
                    user.role === 'DEVELOPER' ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}>
                    {user.role[0]}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{user.name}</h3>
                  <p className="text-xs text-slate-500 font-medium">{user.role}</p>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                <ChevronRight size={18} />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 pt-8 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">&copy; 2024 bugTrace Systems. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

const ChevronRight = ({ size = 24 }: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);

export default Login;
