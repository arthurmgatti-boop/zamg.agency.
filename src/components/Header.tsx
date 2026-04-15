import { PlusCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Header() {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-8 py-6 bg-gradient-to-b from-surface-container-low to-transparent gap-4">
      <div>
        <h1 className="text-4xl font-bold font-headline tracking-tight text-white mb-1">
          Nexus de <span className="text-primary-container text-glow">Arquitetura</span>
        </h1>
        <p className="text-sm font-label uppercase tracking-widest text-slate-500">
          Visão Geral do Sistema & Terminal
        </p>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="btn-primary flex items-center gap-2"
      >
        <PlusCircle className="w-5 h-5" />
        NOVA ARQUITETURA
      </motion.button>
    </header>
  );
}
