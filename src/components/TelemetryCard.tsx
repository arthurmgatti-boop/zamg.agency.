import { Activity } from 'lucide-react';
import { motion } from 'motion/react';

const bars = [40, 60, 50, 80, 95, 70, 55, 45, 65];

export default function TelemetryCard() {
  return (
    <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-[10px] font-label font-bold text-slate-500 uppercase tracking-widest mb-1">
              Taxa de Transferência Global
            </p>
            <p className="text-3xl font-headline font-bold text-white">
              42.8k <span className="text-sm font-normal text-primary">req/m</span>
            </p>
          </div>
          <div className="text-primary bg-primary/10 p-2 rounded-lg">
            <Activity className="w-5 h-5" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-end justify-between gap-1 h-12">
            {bars.map((height, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className={`flex-1 rounded-t-sm ${
                  height > 90 ? 'bg-primary-container' : 'bg-primary/20'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between text-[10px] font-label text-slate-500 uppercase">
            <span>00:00</span>
            <span>Pico Ativo</span>
            <span>12:00</span>
          </div>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
    </div>
  );
}
