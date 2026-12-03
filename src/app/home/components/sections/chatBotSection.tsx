import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function ChatBotSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-cyan-100 text-cyan-900">
          <MessageCircle size={22} />
        </div>
        <h2 className="mt-5 text-2xl font-semibold">Assistente Aura</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-500">
          A interface do assistente está em preparação. A conexão com um serviço de IA será habilitada quando houver um provedor e uma configuração seguros.
        </p>
        <Link href="/aurachat" className="mt-6 inline-flex items-center gap-2 font-semibold text-cyan-700 hover:text-cyan-900">
          Ver status do assistente <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
