import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";

const navigation = [
  { href: "#servicos", label: "Soluções" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container-shell flex min-h-[76px] items-center justify-between gap-6">
        <Link href="/" aria-label="Aura Soluções - página inicial" className="flex items-center gap-3">
          <span className="brand-mark"><Layers3 size={21} strokeWidth={2.2} /></span>
          <span className="text-lg font-semibold tracking-tight text-white">aura<span className="text-cyan-300">.</span></span>
        </Link>
        <nav aria-label="Navegação principal" className="flex items-center gap-5 sm:gap-8">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-300 transition hover:text-white">
              {item.label}
            </Link>
          ))}
          <Link href="https://github.com/ViitorSousa01/aura-foundation" target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-300/50 hover:bg-white/5 sm:inline-flex">
            Projeto <ArrowUpRight size={15} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
