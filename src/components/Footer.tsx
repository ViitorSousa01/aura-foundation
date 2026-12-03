import Link from "next/link";
import { Github, Layers3 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-9">
      <div className="container-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Aura Soluções - início">
          <span className="brand-mark"><Layers3 size={18} /></span>
          <span className="font-semibold text-white">Aura Soluções</span>
        </Link>
        <p className="text-sm text-slate-500">Tecnologia com propósito. Soluções que evoluem.</p>
        <Link href="https://github.com/ViitorSousa01/aura-foundation" target="_blank" rel="noreferrer" aria-label="Repositório Aura Soluções no GitHub" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-300">
          <Github size={17} /> Código no GitHub
        </Link>
      </div>
      <div className="container-shell mt-7 border-t border-white/5 pt-6 text-xs text-slate-600">
        © {new Date().getFullYear()} Aura Soluções. Todos os direitos reservados.
      </div>
    </footer>
  );
}
