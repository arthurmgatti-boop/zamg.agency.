export default function Footer() {
  return (
    <footer className="bg-surface w-full mt-20 pb-12 border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 max-w-7xl mx-auto py-12">
        <div className="col-span-1">
          <p className="font-headline text-lg font-bold text-white mb-4">Zamg.Agency</p>
          <p className="font-label text-xs uppercase tracking-widest text-slate-500 leading-relaxed">
            © 2024 Zamg.Agency. Projetado para a web cósmica.
          </p>
        </div>
        
        <div className="col-span-1">
          <h5 className="font-label text-xs uppercase tracking-widest text-white font-bold mb-4">Produto</h5>
          <ul className="space-y-2">
            <li><a className="font-label text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-all" href="#">Recursos</a></li>
            <li><a className="font-label text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-all" href="#">Preços</a></li>
            <li><a className="font-label text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-all" href="#">Destaques</a></li>
          </ul>
        </div>
        
        <div className="col-span-1">
          <h5 className="font-label text-xs uppercase tracking-widest text-white font-bold mb-4">Suporte</h5>
          <ul className="space-y-2">
            <li><a className="font-label text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-all" href="#">Referência da API</a></li>
            <li><a className="font-label text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-all" href="#">Status do Sistema</a></li>
            <li><a className="font-label text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-all" href="#">Documentação</a></li>
          </ul>
        </div>
        
        <div className="col-span-1">
          <h5 className="font-label text-xs uppercase tracking-widest text-white font-bold mb-4">Legal</h5>
          <ul className="space-y-2">
            <li><a className="font-label text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-all" href="#">Privacidade</a></li>
            <li><a className="font-label text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-all" href="#">Termos</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
