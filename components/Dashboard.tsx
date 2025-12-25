
import React from 'react';
import { Bug, BugStatus, User, Priority } from '../types';
import { COLORS, PRIORITY_COLORS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

interface DashboardProps {
  bugs: Bug[];
  user: User;
  onBugClick: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ bugs, user, onBugClick }) => {
  const stats = {
    total: bugs.length,
    open: bugs.filter(b => b.status !== BugStatus.CLOSED).length,
    critical: bugs.filter(b => b.priority === Priority.CRITICAL).length,
    myAssigned: bugs.filter(b => b.assigneeId === user.id).length,
  };

  const statusData = Object.values(BugStatus).map(status => ({
    name: status,
    value: bugs.filter(b => b.status === status).length
  }));

  const priorityData = Object.values(Priority).map(p => ({
    name: p,
    value: bugs.filter(b => b.priority === p).length
  }));

  const recentBugs = [...bugs].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Issues', val: stats.total, color: 'indigo' },
          { label: 'Open Issues', val: stats.open, color: 'amber' },
          { label: 'Critical Priority', val: stats.critical, color: 'red' },
          { label: 'Assigned to Me', val: stats.myAssigned, color: 'emerald' },
        ].map(card => (
          <div key={card.label} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{card.label}</p>
            <p className={`text-3xl font-bold mt-2 text-${card.color}-600`}>{card.val}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart Section */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800 mb-6">Bugs by Status</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                <YAxis axisLine={false} tickLine={false} fontSize={12} />
                <Tooltip />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#3b82f6', '#8b5cf6', '#f59e0b', '#10b981', '#64748b'][index % 5]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Breakdown */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800 mb-6">Priority Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#94a3b8', '#3b82f6', '#f97316', '#ef4444'][index % 4]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity / List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-base font-semibold text-slate-800">Recent Issues</h3>
          <button className="text-indigo-600 text-sm font-medium hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Summary</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentBugs.map(bug => (
                <tr 
                  key={bug.id} 
                  onClick={() => onBugClick(bug.id)}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium text-indigo-600">{bug.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-700 font-medium truncate max-w-xs">{bug.title}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${COLORS[bug.status]}`}>
                      {bug.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${PRIORITY_COLORS[bug.priority]}`}>
                      {bug.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(bug.updatedAt).toLocaleDateString()}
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

export default Dashboard;
