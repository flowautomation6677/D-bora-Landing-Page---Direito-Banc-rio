"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";

const faqs = [
  {
    question: "Minha conta foi bloqueada pelo SisbaJud. Quanto tempo leva para desbloquear?",
    answer:
      "Dependendo da complexidade e da vara do processo, conseguimos protocolar o pedido emergencial de desbloqueio em até 24 horas após a contratação. O deferimento judicial pode variar, mas atuamos com máxima urgência para minimizar o impacto na sua operação.",
  },
  {
    question: "O banco pode bloquear o faturamento inteiro da empresa?",
    answer:
      "Existem limites legais. A penhora sobre faturamento de empresa no Brasil é limitada, via de regra, a um percentual que não comprometa a atividade empresarial. Lutamos judicialmente para garantir a aplicação desses limites e proteger o fluxo de caixa essencial.",
  },
  {
    question: "Os sócios podem ter seus bens pessoais atingidos?",
    answer:
      "Infelizmente, sim. Embora exija requisitos legais específicos, os bancos frequentemente pedem a desconsideração da personalidade jurídica para atingir o patrimônio pessoal dos sócios. Nossa atuação inclui blindar os sócios contra esse tipo de exposição.",
  },
  {
    question: "Quanto custa o serviço de vocês?",
    answer:
      "Cada caso possui características únicas, envolvendo diferentes valores, níveis de urgência e complexidade processual. Por isso, a análise inicial é feita de forma confidencial e sem compromisso, onde apresentamos as estratégias disponíveis e os valores de investimento de forma transparente.",
  },
  {
    question: "Vocês atuam em qual região?",
    answer:
      "Atuamos em todo o território nacional, com base principal no Rio de Janeiro. Processos judiciais podem ser geridos remotamente, e todos os alinhamentos estratégicos são feitos por videoconferência, garantindo agilidade independente da localização.",
  },
];

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-brand-gold/20">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-6 text-left cursor-pointer group"
        aria-expanded={isOpen}
      >
        <span className="text-brand-navy font-heading font-medium text-base md:text-lg pr-8 group-hover:text-brand-gold transition-colors duration-300">
          {question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-brand-gold shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-brand-navy/70 font-body leading-relaxed text-sm md:text-base max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqSection() {
  return (
    <SectionWrapper ice id="faq">
      <h2 className="text-brand-navy font-heading font-medium text-center mb-16">
        Dúvidas frequentes
      </h2>

      <div className="max-w-3xl mx-auto">
        {faqs.map((faq) => (
          <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </SectionWrapper>
  );
}
