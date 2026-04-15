import type { SystemStatusItem } from '../types';

const statusItems: SystemStatusItem[] = [
  { label: 'Motor Central', status: 'OPERATIONAL' },
  { label: 'Propagação CDN', status: 'OPTIMAL' },
  { label: 'SSL Handshake', status: 'SECURE' },
];

export default function StatusCard() {
  return (
    <div className="bg-surface-container-low p-6 rounded-2xl border-l-4 border-primary-container">
      <h4 className="text-sm font-headline font-bold text-white mb-4">STATUS DO SISTEMA</h4>
      <div className="space-y-3">
        {statusItems.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <span className="text-xs font-label text-slate-400">{item.label}</span>
            <span className="text-[10px] font-bold text-emerald-400 font-label uppercase">
              {item.status === 'OPERATIONAL' ? 'OPERACIONAL' : item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
