import { Globe } from 'lucide-react';

export default function DomainCard() {
  return (
    <div className="bg-surface-container-highest p-6 rounded-2xl">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
          <Globe className="w-6 h-6 text-primary" />
        </div>
        <div>
          <p className="text-xs font-label text-slate-500 uppercase tracking-tight">Domínios Ativos</p>
          <p className="text-lg font-headline font-bold text-white">
            4/10 <span className="text-[10px] font-normal text-slate-500">Slots usados</span>
          </p>
        </div>
      </div>
      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
        <div 
          className="bg-primary-container h-full w-[40%] rounded-full shadow-[0_0_8px_rgba(0,229,255,0.5)]"
        />
      </div>
    </div>
  );
}
