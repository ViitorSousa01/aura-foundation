import { BarChart3, Code2, Network, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/card";

const services = [
  {
    title: "Consultoria em tecnologia",
    description: "Diagnóstico e planejamento técnico alinhados às necessidades do negócio.",
    icon: Network,
  },
  {
    title: "Desenvolvimento web",
    description: "Sites e aplicações responsivos, acessíveis e preparados para manutenção.",
    icon: Code2,
  },
  {
    title: "Dados e automação",
    description: "Organização de informações e automação de tarefas repetitivas.",
    icon: BarChart3,
  },
  {
    title: "Segurança digital",
    description: "Boas práticas para reduzir riscos em sistemas e processos digitais.",
    icon: ShieldCheck,
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-bold text-white">Soluções</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {services.map(({ title, description, icon: Icon }) => (
            <Card key={title} className="border border-slate-200">
              <CardHeader>
                <Icon size={26} className="text-cyan-700" />
                <CardTitle className="mt-3">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
