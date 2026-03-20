import React from 'react';
import { History, CheckCircle, Clock } from 'lucide-react';

const mockClaims = [
  { id: 'CLM-0921A', date: '2026-03-12', event: 'Heavy Rainfall (>50mm)', amount: '₹1,000', status: 'PAID' },
  { id: 'CLM-0811B', date: '2026-02-28', event: 'Curfew / Zone Lock', amount: '₹2,500', status: 'PAID' },
  { id: 'CLM-0805C', date: '2026-02-14', event: 'Severe AQI (>450)', amount: '₹800', status: 'PENDING' },
];

export default function Claims() {
  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Claims History</h1>
        <p className="text-gray-400 text-sm mt-1">
          Remember, you never need to file a claim manually. If triggers are met, it appears here automatically.
        </p>
      </div>

      <div className="glass-effect overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-black/20 text-sm text-gray-400">
                <th className="p-4 font-medium">Claim ID</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Auto-Trigger Event</th>
                <th className="p-4 font-medium">Payout Amount</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {mockClaims.map((claim) => (
                <tr key={claim.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4 font-mono text-gray-300">{claim.id}</td>
                  <td className="p-4 text-gray-400">{claim.date}</td>
                  <td className="p-4">
                    <span className="flex items-center gap-2">
                       <History size={14} className="text-brand"/>
                       {claim.event}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-gray-200">{claim.amount}</td>
                  <td className="p-4">
                    {claim.status === 'PAID' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-accent/10 text-accent border border-accent/20 text-xs font-semibold">
                        <CheckCircle size={12} /> PAID INSTANTLY
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 text-xs font-semibold">
                        <Clock size={12} /> VERIFYING
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {mockClaims.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No claims history found.
          </div>
        )}
      </div>
    </div>
  );
}
