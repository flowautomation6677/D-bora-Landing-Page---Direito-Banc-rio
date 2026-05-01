"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

const WHATSAPP_LINK =
  "https://wa.me/5521996642328?text=Ol%C3%A1%2C%20preciso%20acionar%20defesa%20especializada%20para%20minha%20empresa.";

export default function BottomCTA() {
  return (
    <section className="bg-brand-navy py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="text-white font-heading font-medium text-3xl md:text-4xl leading-tight mb-6">
            Em execuções bancárias, o tempo é o maior aliado do banco.
          </h2>

          <p className="text-gray-300 font-body text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Cada dia de atraso na sua defesa é um risco a mais para a
            sobrevivência da sua operação. Pare de perder o sono.
          </p>

          <Button href={WHATSAPP_LINK} variant="primary" glow>
            Acionar Defesa Especializada
          </Button>

          <p className="text-gray-400 text-sm mt-6">
            Análise confidencial de risco.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
