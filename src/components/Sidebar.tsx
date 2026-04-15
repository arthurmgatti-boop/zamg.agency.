import { LayoutDashboard, Globe, BarChart3, CreditCard, User } from 'lucide-react';
import { motion } from 'motion/react';

const navItems = [
  { id: 'sites', label: 'Meus Sites', icon: LayoutDashboard, active: true },
  { id: 'domains', label: 'Domínios', icon: Globe },
  { id: 'analytics', label: 'Análise', icon: BarChart3 },
  { id: 'billing', label: 'Faturamento', icon: CreditCard },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-surface-container-high z-40 hidden md:flex flex-col border-r border-white/5">
      <div className="p-8">
        <span className="text-2xl font-bold tracking-tighter text-primary-container font-headline text-glow">
          Zamg.Agency
        </span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <motion.a
            key={item.id}
            href="#"
            whileHover={{ x: 4 }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium font-label ${
              item.active
                ? 'bg-primary-container text-on-primary'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </motion.a>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-white/5">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-lowest">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary">
            <User className="w-5 h-5" />
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold font-headline truncate text-white">ALEX_COMMANDER</p>
            <p className="text-[10px] text-slate-500 font-label uppercase tracking-widest">Arquiteto Pro</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
