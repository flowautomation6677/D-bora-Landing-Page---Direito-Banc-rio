"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative bg-brand-navy min-h-[90vh] flex items-center overflow-hidden">
      {/* Subtle noise overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMC4xNSIvPjwvc3ZnPg==')]" />

      <div className="max-w-6xl mx-auto px-6 md:px-8 py-24 md:py-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          {/* Tagline */}
          <div className="flex items-center gap-2 mb-8">
            <Shield className="w-4 h-4 text-brand-gold" />
            <span className="uppercase tracking-[0.2em] text-brand-gold text-xs font-heading font-medium">
              Defesa Especializada para Empresas
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-white font-heading font-medium leading-tight mb-6">
            Chega de ser refém dos juros e bloqueios abusivos do seu banco.
          </h1>

          {/* Sub-headline */}
          <p className="text-gray-300 font-body text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
            Atuação jurídica especializada para destravar a operação da sua empresa ou proteger o patrimônio da sua família contra a asfixia financeira.
          </p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button href="https://wa.me/5521996642328?text=Sou%20Empresa%20(CNPJ)%20-%20Quero%20Proteger%20meu%20Neg%C3%B3cio" variant="primary">
              Sou Empresa (CNPJ) - Quero Proteger meu Negócio
            </Button>
            <Button href="https://wa.me/5521996642328?text=Sou%20Pessoa%20F%C3%ADsica%20(CPF)%20-%20Quero%20Proteger%20meus%20Bens" variant="ghost">
              Sou Pessoa Física (CPF) - Quero Proteger meus Bens
            </Button>
          </motion.div>

          {/* Micro-copy */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-sm text-gray-400 mt-6"
          >
            🔒 Sigilo absoluto garantido por sigilo profissional (OAB).
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
