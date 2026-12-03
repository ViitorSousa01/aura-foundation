import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="hero-shell relative overflow-hidden py-24">
      <div className="container-shell relative">
        <span className="section-kicker">Aura Soluções · Tecnologia com propósito</span>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          Tecnologia que simplifica. <span className="text-gradient">Soluções que evoluem.</span>
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
          Estratégia, desenvolvimento web e segurança digital conectados a necessidades reais.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href="#servicos" className="button-primary">Explorar soluções <ArrowRight size={17} /></Link>
          <span className="inline-flex items-center gap-2 text-sm text-slate-400"><ShieldCheck size={17} /> Segurança desde o início</span>
        </div>
      </div>
    </section>
  );
}
