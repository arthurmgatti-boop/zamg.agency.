import { motion } from 'motion/react';
import type { Node } from '../types';

interface NodeCardProps {
  node: Node;
  key?: string | number;
}

export default function NodeCard({ node }: NodeCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group bg-surface-container-low rounded-xl overflow-hidden hover:ring-1 hover:ring-primary/30 transition-all"
    >
      <div className="aspect-video relative overflow-hidden bg-surface-container-highest">
        <img
          src={node.image}
          alt={node.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent" />
        <div className="absolute top-4 right-4">
          <span className={`text-[10px] font-bold px-2 py-1 rounded border flex items-center gap-1 backdrop-blur-md ${
            node.status === 'LIVE' 
              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
              : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${
              node.status === 'LIVE' ? 'bg-emerald-400' : 'bg-amber-400'
            }`} />
            {node.status}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="font-headline font-bold text-white mb-1">{node.name}</h3>
        <p className="text-xs text-slate-500 font-label mb-4">{node.url}</p>
        
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex gap-4">
            <div className="text-center">
              <p className="text-[10px] text-slate-500 font-label uppercase">Visitantes</p>
              <p className="text-xs font-headline font-bold text-primary">{node.visitors}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-500 font-label uppercase">
                {node.uptime ? 'Uptime' : 'Build'}
              </p>
              <p className="text-xs font-headline font-bold text-primary">
                {node.uptime || node.build}
              </p>
            </div>
          </div>
          <button className="bg-surface-container-highest text-primary font-bold font-label text-xs px-4 py-2 rounded-lg hover:bg-primary hover:text-on-primary transition-colors">
            EDITAR NÓ
          </button>
        </div>
      </div>
    </motion.div>
  );
}
