"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function AuthorityBridge() {
  return (
    <SectionWrapper dark id="sobre">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Image Column */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-start order-2 lg:order-1"
        >
          <div className="relative w-72 h-96 md:w-80 md:h-[28rem] overflow-hidden rounded-sm">
            <Image
              src="/direitobancario/foto-advogada.jpg"
              alt="Dra. Débora Correia – Advogada especialista em Direito Bancário Empresarial"
              fill
              className="object-cover grayscale contrast-125 brightness-90"
              sizes="(max-width: 768px) 288px, 320px"
              priority
            />
            {/* Gold accent line */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-gold" />
          </div>
        </motion.div>

        {/* Text Column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="order-1 lg:order-2"
        >
          <h2 className="text-white font-heading font-medium leading-tight mb-8">
            Especialista em Litígios contra Instituições Financeiras
          </h2>

          <p className="text-gray-300 font-body leading-relaxed text-base md:text-lg mb-8">
            Bancos possuem exércitos de advogados trabalhando para garantir o lucro deles a qualquer custo. Você precisa de uma defesa tática que conheça as falhas do sistema bancário. Nossa metodologia de análise técnica de contratos e defesa processual ativa serve tanto para blindar o CNPJ quanto para resgatar a dignidade do CPF.
          </p>

          <span className="text-brand-gold uppercase tracking-[0.15em] text-sm font-heading font-medium block">
            Dra. Débora Correia — Especialista em Direito Bancário e Empresarial
            | OAB/RJ 214.428
          </span>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
