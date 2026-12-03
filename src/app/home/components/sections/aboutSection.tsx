import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-kicker">Sobre a Aura</span>
          <h2 className="mt-4 text-3xl font-bold text-white">Tecnologia precisa resolver problemas, não criar outros.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            A Aura Soluções está sendo estruturada como uma plataforma de tecnologia e serviços digitais. A proposta é combinar planejamento, desenvolvimento e atenção à segurança em soluções objetivas e sustentáveis.
          </p>
          <Link href="#contato" className="mt-7 inline-flex items-center gap-2 font-semibold text-cyan-200 hover:text-white">
            Conheça nossa abordagem <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
