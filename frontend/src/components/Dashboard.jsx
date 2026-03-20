import React, { useState } from 'react';
import { CloudRain, ShieldCheck, AlertTriangle, TrendingUp, Zap, MapPin } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const mockRiskData = [
  { day: 'Mon', risk: 20 },
  { day: 'Tue', risk: 80 }, // Weather alert
  { day: 'Wed', risk: 90 }, // Weather alert
  { day: 'Thu', risk: 30 },
  { day: 'Fri', risk: 40 },
  { day: 'Sat', risk: 50 },
  { day: 'Sun', risk: 25 },
];

export default function Dashboard() {
  const [hasPolicy, setHasPolicy] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleBuyPolicy = () => {
    setIsLoading(true);
    // Mimic API delay
    setTimeout(() => {
      setHasPolicy(true);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Risk Alert Banner */}
      <div className="glass-effect bg-gradient-to-r from-orange-500/20 to-brand/10 border-orange-500/30 p-4 flex items-start gap-4">
        <AlertTriangle className="text-orange-400 mt-1 flex-shrink-0" />
        <div>
          <h3 className="font-semibold text-orange-200">High Risk Week Detected (Koramangala Zone)</h3>
          <p className="text-sm text-gray-300 mt-1">
            Our AI predicts an 85% chance of heavy rainfall (>40mm) on Tuesday and Wednesday. Secure your income from weather disruptions today.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Policy Status Card */}
        <div className="lg:col-span-2 glass-effect p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-brand/20 blur-3xl rounded-full"></div>
          
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-200">Weekly Coverage Status</h2>
              {hasPolicy ? (
                <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-medium border border-accent/30 flex items-center gap-1">
                  <ShieldCheck size={14} /> ACTIVE
                </span>
              ) : (
                <span className="px-3 py-1 bg-gray-800 text-gray-400 rounded-full text-xs font-medium border border-gray-700">
                  UNPROTECTED
                </span>
              )}
            </div>

            <div className="mt-8">
              {hasPolicy ? (
                <div>
                  <div className="text-4xl font-bold tracking-tight">₹5,000</div>
                  <div className="text-sm text-gray-400 mt-1">Protected Income (Policy #POL-2026-X891)</div>
                  
                  <div className="mt-6 p-4 rounded-xl border border-white/5 bg-black/20 flex gap-4 items-center">
                    <CloudRain className="text-blue-400" size={28} />
                    <div>
                      <div className="text-sm font-medium text-gray-200">Auto-Claims Active</div>
                      <div className="text-xs text-gray-500 mt-0.5">If rainfall exceeds 40mm in your zone, we instantly deposit ₹1,000. No manual forms needed.</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="text-4xl font-bold tracking-tight text-white/50">₹0</div>
                  <div className="text-sm text-gray-400 mt-1">Max Coverage Available: ₹5,000/week</div>
                </div>
              )}
            </div>
          </div>

          {!hasPolicy && (
             <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
               <div>
                  <div className="text-sm text-gray-400">Dynamic Weekly Premium</div>
                  <div className="text-xl font-bold text-brand">₹35.00 <span className="text-xs font-normal text-gray-500">for 7 days</span></div>
               </div>
               <button 
                  onClick={handleBuyPolicy}
                  disabled={isLoading}
                  className="bg-brand hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-brand/20 disabled:opacity-70 flex items-center gap-2"
                >
                 {isLoading ? 'Processing...' : 'Secure My Income'}
               </button>
             </div>
          )}
        </div>

        {/* AI & Gamification Cards */}
        <div className="space-y-6">
          <div className="glass-effect p-6">
            <h3 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
              <TrendingUp size={16} /> Risk AI Prediction
            </h3>
            <div className="h-32 w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockRiskData}>
                  <defs>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF4500" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#FF4500" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#16161D', borderColor: '#333', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="risk" stroke="#FF4500" fillOpacity={1} fill="url(#colorRisk)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-effect p-6 bg-gradient-to-br from-card-bg to-[#1A1A24]">
             <h3 className="text-sm font-medium text-gray-400 flex items-center gap-2 mb-4">
              <Zap size={16} className="text-yellow-400" /> Smart Recommendation
            </h3>
            <p className="text-sm text-gray-300">
              Consider working in <span className="font-medium text-white">Indiranagar</span> today instead of Koramangala. 
              Historically lower waterlogging delays observed.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
