import Link from "next/link";
import { ArrowLeft, Bot, ShieldCheck } from "lucide-react";

export default function AuraChat() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <Bot size={32} className="text-cyan-300" />
      <h1 className="mt-5 text-3xl font-semibold text-white">Assistente Aura</h1>
      <p className="mt-4 leading-7 text-slate-400">
        O assistente ainda não está conectado a um provedor de inteligência artificial. A interface será ativada quando houver uma integração configurada e protegida.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 text-sm text-slate-500">
        <ShieldCheck size={16} className="text-cyan-300" /> Nenhuma resposta simulada será exibida como resposta real.
      </p>
      <Link href="/" className="mt-8 inline-flex items-center gap-2 text-cyan-200 hover:text-white">
        <ArrowLeft size={16} /> Voltar ao início
      </Link>
    </section>
  );
}
