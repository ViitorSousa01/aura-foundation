import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="w-full py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white">Próximo passo: entender o desafio.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-7 text-slate-400">
          Conheça a proposta da Aura e acompanhe a evolução da plataforma.
        </p>
        <Link href="#contato" className="button-primary mt-8">
          Conhecer os próximos passos <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
