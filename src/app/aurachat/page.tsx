import Link from "next/link";
import { ArrowLeft, Bot, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Assistente Aura",
  description: "Status de disponibilidade do assistente Aura.",
};

export default function AuraChatPage() {
  return (
    <section className="min-h-[70vh] px-4 py-24">
      <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-slate-900/70 p-8 text-center sm:p-12">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
          <Bot size={26} />
        </div>
        <p className="mt-7 text-xs font-bold uppercase tracking-[.18em] text-cyan-200">Assistente Aura</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Estamos preparando essa experiência.</h1>
        <p className="mt-5 leading-7 text-slate-400">
          O assistente ainda não está conectado a um provedor de inteligência artificial. Preferimos informar isso claramente em vez de apresentar respostas automáticas simuladas como se fossem reais.
        </p>
        <div className="mt-7 flex items-center justify-center gap-2 text-sm text-slate-500">
          <ShieldCheck size={17} className="text-cyan-300" />
          A conexão será habilitada com configuração e proteção adequadas.
        </div>
        <Link href="/" className="mt-9 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">
          <ArrowLeft size={16} /> Voltar para o início
        </Link>
      </div>
    </section>
  );
}
