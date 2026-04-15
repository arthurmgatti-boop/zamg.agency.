import { PlusCircle, LayoutDashboard, Globe, BarChart3, User } from 'lucide-react';
import { motion } from 'motion/react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import NodeCard from './components/NodeCard';
import TelemetryCard from './components/TelemetryCard';
import StatusCard from './components/StatusCard';
import DomainCard from './components/DomainCard';
import Footer from './components/Footer';
import type { Node } from './types';

const nodes: Node[] = [
  {
    id: '1',
    name: 'Nexus Portfolio v4',
    url: 'nexus-v4.digital-architect.io',
    status: 'LIVE',
    visitors: '12.4k',
    uptime: '99.9%',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGgmRANDbWvdUbyS-CQQJTTE_pmx1vlWT3LOfn7xJ6yyFFRwctBf7F_5eDr7RTwWp_I6qsibhjyzKaNn1Md5YyAWHALejbbFelUgOvEIsbi1QyJzVg9wUWLhJqUD7G2bvgmCiQeofSVzFo0kfISUk76yVbFH5ItHcfj33ZOzaRwjjF-5FA-xEPgx55KcSMVK8Ol1a4Qqi-WyfhlqHm33yU7sa5VN6YsgXhVHC9tF0yffHT-ANBZXM8Nq0OM7FWaPQ8Lj1ruk5dGEI'
  },
  {
    id: '2',
    name: 'Quantum Labs E-Com',
    url: 'quantum-stg.arch.dev',
    status: 'STAGING',
    visitors: '0.0',
    build: 'v2.1.0',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2TqezszP1JB43VAVcvyaYFyHVq99PGN0_U-j1-O_1ot5xiwFpMf-MymMR3Zv_nwVE1wRR-ZytPcrZZbMTqK2DNvunodIg5MmzLJe7rD3RHhqgeD1s5mv1VpP37u3jzi8epUKff_cM_MldWwhdwFKnjNu221hsuI_kMqx0WFIMdr7baf5QS7KC4wtAnuqR0Ki5tYq7pQFSA49Z0E4biSlYfkC_wCX1MtodW8ozKV_sbjAxDaVc2ZPTlgG3GhTfuJa8Ndx84pDjCXw'
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      
      <main className="md:ml-64 min-h-screen flex flex-col">
        <Header />
        
        <section className="px-8 mb-12 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Nodes */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-headline font-bold text-white tracking-wide">NÓS IMPLANTADOS</h2>
                <span className="text-[10px] font-label font-bold text-primary-container uppercase bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                  {nodes.length} Nós Ativos
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {nodes.map((node) => (
                  <NodeCard key={node.id} node={node} />
                ))}
                
                <motion.div
                  whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                  className="group border border-dashed border-outline-variant/30 rounded-xl flex flex-col items-center justify-center p-8 transition-all cursor-pointer min-h-[200px]"
                >
                  <PlusCircle className="w-10 h-10 text-outline-variant mb-3 group-hover:text-primary transition-colors" />
                  <p className="font-headline font-bold text-slate-500 group-hover:text-slate-300 transition-colors">
                    Inicializar Nova Interface
                  </p>
                </motion.div>
              </div>
            </div>
            
            {/* Right Column: Telemetry & Status */}
            <div className="space-y-8">
              <h2 className="text-lg font-headline font-bold text-white tracking-wide">TELEMETRIA RÁPIDA</h2>
              <TelemetryCard />
              <StatusCard />
              <DomainCard />
            </div>
          </div>
        </section>
        
        <Footer />
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full glass-panel border-t border-white/5 flex items-center justify-around py-3 z-50">
        <a className="flex flex-col items-center text-primary-container" href="#">
          <LayoutDashboard className="w-6 h-6" />
          <span className="text-[10px] font-label font-bold uppercase mt-1">Sites</span>
        </a>
        <a className="flex flex-col items-center text-slate-400" href="#">
          <Globe className="w-6 h-6" />
          <span className="text-[10px] font-label font-bold uppercase mt-1">Domain</span>
        </a>
        <a className="flex flex-col items-center text-slate-400" href="#">
          <BarChart3 className="w-6 h-6" />
          <span className="text-[10px] font-label font-bold uppercase mt-1">Stats</span>
        </a>
        <a className="flex flex-col items-center text-slate-400" href="#">
          <User className="w-6 h-6" />
          <span className="text-[10px] font-label font-bold uppercase mt-1">User</span>
        </a>
      </nav>
    </div>
  );
}
