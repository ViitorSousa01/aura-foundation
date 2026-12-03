import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Code2,
  Database,
  LockKeyhole,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    number: "01",
    title: "Desenvolvimento web",
    description: "Sites e aplicações web responsivos, com foco em desempenho, acessibilidade e facilidade de manutenção.",
  },
  {
    icon: Network,
    number: "02",
    title: "Consultoria em tecnologia",
    description: "Diagnóstico técnico e orientação para escolher soluções coerentes com os objetivos e a realidade do negócio.",
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Dados e automação",
    description: "Organização de informações e automação de tarefas para reduzir trabalho repetitivo e apoiar decisões.",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Segurança digital",
    description: "Boas práticas de proteção, revisão de configurações e redução de riscos em aplicações e processos digitais.",
  },
];

const principles = [
  "Soluções dimensionadas para a necessidade real",
  "Comunicação clara e decisões documentadas",
  "Atenção à segurança desde o início",
  "Evolução contínua, sem complexidade desnecessária",
];

export default function HomePage() {
  return (
    <>
      <section className="hero-shell relative overflow-hidden">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="container-shell relative grid gap-14 py-24 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-32">
          <div className="max-w-3xl">
            <div className="eyebrow mb-6">
              <Sparkles size={15} />
              Tecnologia com propósito
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Tecnologia que simplifica. <span className="text-gradient">Soluções que evoluem.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              A Aura Soluções conecta estratégia e tecnologia para criar experiências digitais úteis, seguras e preparadas para crescer.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="#servicos" className="button-primary">
                Explorar soluções <ArrowRight size={17} />
              </Link>
              <Link href="https://github.com/ViitorSousa01/aura-foundation" target="_blank" rel="noreferrer" className="button-secondary">
                Conhecer o projeto
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300" /> Abordagem prática</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300" /> Foco em segurança</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300" /> Evolução sustentável</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="glow-orb absolute -inset-8 rounded-full blur-3xl" />
            <div className="relative rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-2xl shadow-cyan-950/40 backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-medium tracking-widest text-slate-500">AURA / SYSTEMS</span>
              </div>
              <div className="space-y-4 py-6">
                <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.07] p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-cyan-100">Visão integrada</span>
                    <Database size={18} className="text-cyan-300" />
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {["Estratégia", "Produto", "Tecnologia"].map((item) => (
                      <div key={item} className="rounded-xl bg-slate-950/70 px-2 py-4 text-center text-xs text-slate-300">{item}</div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <Code2 className="text-cyan-300" size={20} />
                    <p className="mt-3 text-sm font-medium text-white">Aplicações</p>
                    <p className="mt-1 text-xs text-slate-400">Experiências digitais</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <LockKeyhole className="text-violet-300" size={20} />
                    <p className="mt-3 text-sm font-medium text-white">Proteção</p>
                    <p className="mt-1 text-xs text-slate-400">Segurança por padrão</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200"><Sparkles size={18} /></div>
                  <div>
                    <p className="text-sm font-medium text-white">Construído para evoluir</p>
                    <p className="text-xs text-slate-400">Uma base sólida para cada próxima etapa.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="section-shell">
        <div className="container-shell">
          <div className="section-heading">
            <span className="section-kicker">O que fazemos</span>
            <h2>Ferramentas certas para desafios reais.</h2>
            <p>Uma visão integrada de tecnologia: do planejamento à implementação, com clareza sobre prioridades e limites.</p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {services.map(({ icon: Icon, number, title, description }) => (
              <article key={number} className="service-card group">
                <div className="flex items-center justify-between">
                  <div className="icon-tile"><Icon size={22} /></div>
                  <span className="text-sm font-semibold tracking-widest text-slate-500">{number}</span>
                </div>
                <h3 className="mt-7 text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{description}</p>
                <div className="mt-7 h-px w-full bg-gradient-to-r from-cyan-300/40 to-transparent" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="border-y border-white/5 bg-slate-900/50 py-24">
        <div className="container-shell grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <span className="section-kicker">Nossa abordagem</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Menos improviso. Mais clareza em cada decisão.</h2>
            <p className="mt-6 leading-8 text-slate-400">
              A proposta da Aura é tratar tecnologia como ferramenta para resolver problemas concretos. Cada projeto deve começar pelo entendimento da necessidade, passar por escolhas técnicas justificadas e evoluir com responsabilidade.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-7 sm:p-9">
            <h3 className="text-lg font-semibold text-white">Princípios de trabalho</h3>
            <ul className="mt-6 space-y-5">
              {principles.map((item) => (
                <li key={item} className="flex gap-3 text-slate-300">
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-cyan-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="contato" className="section-shell">
        <div className="container-shell">
          <div className="contact-panel">
            <div className="relative z-10 max-w-2xl">
              <span className="section-kicker">Próximo passo</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Vamos transformar uma necessidade em solução?</h2>
              <p className="mt-5 leading-7 text-slate-300">
                Estamos estruturando os canais oficiais de atendimento da Aura. Enquanto isso, acompanhe a evolução do projeto e sua documentação no GitHub.
              </p>
              <Link href="https://github.com/ViitorSousa01/aura-foundation" target="_blank" rel="noreferrer" className="button-primary mt-8">
                Acessar o GitHub <ArrowRight size={17} />
              </Link>
            </div>
            <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-cyan-200/10" />
            <div className="absolute -right-8 -top-16 h-56 w-56 rounded-full border border-cyan-200/10" />
          </div>
        </div>
      </section>
    </>
  );
}
