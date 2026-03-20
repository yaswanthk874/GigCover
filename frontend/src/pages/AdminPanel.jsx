import React from 'react';
import { ShieldAlert, Users, IndianRupee, MapPin } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const payoutStats = [
  { zone: 'Koramangala', payouts: 45000 },
  { zone: 'Indiranagar', payouts: 12000 },
  { zone: 'HSR Layout', payouts: 28000 },
  { zone: 'Whitefield', payouts: 8000 },
];

export default function AdminPanel() {
  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Admin Control Center</h1>
          <p className="text-gray-400 text-sm mt-1">Platform overview, AI insights, and fraud monitoring.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-effect p-6 flex flex-col justify-between">
          <div className="flex items-center gap-3 text-gray-400 mb-2">
            <Users size={18} className="text-brand"/> Active Policies (Weekly)
          </div>
          <div className="text-3xl font-bold">14,205</div>
          <div className="text-xs text-accent mt-2">+12% from last week</div>
        </div>
        
        <div className="glass-effect p-6 flex flex-col justify-between">
          <div className="flex items-center gap-3 text-gray-400 mb-2">
            <IndianRupee size={18} className="text-brand"/> Total Payouts (This Month)
          </div>
          <div className="text-3xl font-bold font-mono">₹ 1.2M</div>
          <div className="text-xs text-gray-500 mt-2">Driven by 3 heavy rain events</div>
        </div>
        
        <div className="glass-effect p-6 flex flex-col justify-between border-orange-500/30 bg-orange-500/5">
          <div className="flex items-center gap-3 text-orange-400 mb-2">
            <ShieldAlert size={18} /> Fraud Flags
          </div>
          <div className="text-3xl font-bold text-orange-100">23</div>
          <div className="text-xs text-gray-500 mt-2">GPS spoofing anomalies detected</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Payout by Zone Chart */}
        <div className="glass-effect p-6">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <MapPin size={18} className="text-brand"/> Payouts by High-Risk Zones
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={payoutStats}>
                <XAxis dataKey="zone" stroke="#666" tick={{ fill: '#999', fontSize: 12 }} />
                <YAxis stroke="#666" tick={{ fill: '#999', fontSize: 12 }} />
                <Tooltip 
                  cursor={{fill: '#ffffff10'}} 
                  contentStyle={{ backgroundColor: '#16161D', borderColor: '#333', borderRadius: '8px' }}
                />
                <Bar dataKey="payouts" fill="#FF4500" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Fraud Monitoring Feed */}
        <div className="glass-effect p-6">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <ShieldAlert size={18} className="text-orange-400"/> Live AI Fraud Logs
          </h3>
          <div className="space-y-4">
            {[
              { id: 'CLM-0992', user: 'User 8912', reason: 'Claim freq > 4/week', score: '0.92', time: '2 mins ago' },
              { id: 'CLM-0991', user: 'User 4100', reason: 'Null GPS / Location spoof', score: '0.99', time: '14 mins ago' },
              { id: 'CLM-0985', user: 'User 2211', reason: 'Static GPS coordinate during rain', score: '0.85', time: '1 hr ago' }
            ].map((log, i) => (
              <div key={i} className="p-3 rounded-lg bg-black/30 border border-white/5 flex flex-wrap gap-2 items-center justify-between text-sm">
                <div>
                  <div className="font-mono text-gray-300">{log.id} <span className="text-gray-500 text-xs ml-2">{log.time}</span></div>
                  <div className="text-orange-300/80 text-xs mt-1">{log.reason}</div>
                </div>
                <div className="bg-red-500/20 text-red-400 border border-red-500/20 px-2 py-1 rounded text-xs font-mono">
                  Score: {log.score}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
