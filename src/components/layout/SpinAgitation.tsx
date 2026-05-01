"use client";

import { Lock, ShieldOff, TrendingDown } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Card from "@/components/ui/Card";

const painPoints = [
  {
    icon: <Lock className="w-8 h-8" />,
    title: "Folha de pagamento em risco.",
    description:
      "Um bloqueio SisbaJud congela o dinheiro que deveria ir para funcionários e fornecedores essenciais.",
  },
  {
    icon: <ShieldOff className="w-8 h-8" />,
    title: "Exposição dos Sócios.",
    description:
      "O banco pode pedir a desconsideração da personalidade jurídica e avançar sobre o seu patrimônio pessoal.",
  },
  {
    icon: <TrendingDown className="w-8 h-8" />,
    title: "Morte por asfixia financeira.",
    description:
      "Sem capital de giro e com recebíveis penhorados, a empresa perde competitividade e pode ser forçada a fechar as portas.",
  },
];

export default function SpinAgitation() {
  return (
    <SectionWrapper ice id="riscos">
      <h2 className="text-brand-navy font-heading font-medium text-center mb-16">
        O que acontece se você ignorar a execução bancária?
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {painPoints.map((point, index) => (
          <Card
            key={point.title}
            icon={point.icon}
            title={point.title}
            description={point.description}
            index={index}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
