"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";

const steps = [
  {
    number: "01",
    title: "Diagnóstico Tático (24h)",
    description:
      "Mapeamos todas as ações, o nível de agressividade do banco e identificamos falhas nos contratos.",
  },
  {
    number: "02",
    title: "Defesa de Choque",
    description:
      "Entramos com pedidos urgentes de desbloqueio de contas e proteção do faturamento.",
  },
  {
    number: "03",
    title: "Reestruturação do Passivo",
    description:
      "Forçamos o banco para a mesa de negociação com vantagem jurídica, reduzindo dívida e alongando prazos.",
  },
];

function StepItem({
  step,
  index,
  isLast,
}: {
  step: (typeof steps)[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.25, ease: "easeOut" }}
      className="relative flex gap-8 md:gap-12"
    >
      {/* Timeline connector */}
      <div className="flex flex-col items-center shrink-0">
        <div className="w-12 h-12 rounded-sm border border-brand-gold/40 flex items-center justify-center">
          <span className="text-brand-gold font-heading font-medium text-sm">
            {step.number}
          </span>
        </div>
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.25 + 0.3, ease: "easeOut" }}
            className="w-px bg-brand-gold/30 flex-1 min-h-16 origin-top"
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-12">
        <h3 className="font-heading font-medium text-brand-navy text-xl mb-3">
          {step.title}
        </h3>
        <p className="text-brand-navy/70 font-body leading-relaxed text-base max-w-lg">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Methodology() {
  return (
    <SectionWrapper ice id="metodo">
      <h2 className="text-brand-navy font-heading font-medium text-center mb-20">
        Como blindamos a sua empresa em 3 passos:
      </h2>

      <div className="max-w-2xl mx-auto">
        {steps.map((step, index) => (
          <StepItem
            key={step.number}
            step={step}
            index={index}
            isLast={index === steps.length - 1}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
