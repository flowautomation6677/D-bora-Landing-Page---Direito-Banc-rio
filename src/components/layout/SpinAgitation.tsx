"use client";

import { Building2, User } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { motion } from "framer-motion";

export default function SpinAgitation() {
  return (
    <SectionWrapper ice id="riscos">
      <h2 className="text-brand-navy font-heading font-medium text-center mb-16">
        Qual dessas situações está tirando a sua paz hoje?
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Card 1 - PJ */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.0, ease: "easeOut" }}
          className="bg-white border border-brand-gold/30 rounded-sm p-8 md:p-10 flex flex-col gap-6 hover:shadow-lg transition-shadow duration-300"
        >
          <div className="w-12 h-12 flex items-center justify-center text-brand-gold bg-brand-navy rounded-sm">
            <Building2 className="w-6 h-6 text-brand-gold" />
          </div>
          <h3 className="font-heading font-medium text-brand-navy text-xl border-b border-gray-100 pb-4">
            O Cenário Empresarial (PJ)
          </h3>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <span className="text-brand-gold mt-1">•</span>
              <span className="text-brand-navy/80 font-body text-base">Bloqueios judiciais (SisbaJud) travando o fluxo de caixa.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-gold mt-1">•</span>
              <span className="text-brand-navy/80 font-body text-base">Ameaça real à folha de pagamento dos funcionários.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-gold mt-1">•</span>
              <span className="text-brand-navy/80 font-body text-base">Juros abusivos em capital de giro que engolem o lucro.</span>
            </li>
          </ul>
        </motion.div>

        {/* Card 2 - PF */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="bg-white border border-brand-gold/30 rounded-sm p-8 md:p-10 flex flex-col gap-6 hover:shadow-lg transition-shadow duration-300"
        >
          <div className="w-12 h-12 flex items-center justify-center text-brand-gold bg-brand-navy rounded-sm">
            <User className="w-6 h-6 text-brand-gold" />
          </div>
          <h3 className="font-heading font-medium text-brand-navy text-xl border-b border-gray-100 pb-4">
            O Cenário Pessoal (PF)
          </h3>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <span className="text-brand-gold mt-1">•</span>
              <span className="text-brand-navy/80 font-body text-base">Risco iminente de busca e apreensão do seu veículo.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-gold mt-1">•</span>
              <span className="text-brand-navy/80 font-body text-base">Bloqueio abusivo da sua conta salário ou poupança.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-gold mt-1">•</span>
              <span className="text-brand-navy/80 font-body text-base">Cobranças vexatórias e superendividamento tirando o sono da sua família.</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
