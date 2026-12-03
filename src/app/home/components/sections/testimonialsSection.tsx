import { ClipboardCheck, Compass, Rocket } from "lucide-react";

const steps = [
  {
    icon: Compass,
    title: "Entender",
    description: "Mapear o cenário, as necessidades e o resultado esperado antes de escolher qualquer tecnologia.",
  },
  {
    icon: ClipboardCheck,
    title: "Planejar",
    description: "Definir escopo, prioridades, riscos e critérios claros para avaliar o que será entregue.",
  },
  {
    icon: Rocket,
    title: "Evoluir",
    description: "Implementar em etapas, validar o resultado e melhorar com base no uso real.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-bold text-white">Como trabalhamos</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center leading-7 text-slate-400">
          Um processo simples e transparente, sem depoimentos ou resultados inventados.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200">
                <Icon size={21} />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-cyan-200">Etapa 0{index + 1}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
