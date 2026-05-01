"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import Button from "@/components/ui/Button";

const WHATSAPP_LINK =
  "https://wa.me/5521996642328?text=Ol%C3%A1%2C%20preciso%20de%20uma%20an%C3%A1lise%20de%20risco%20para%20minha%20empresa.";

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
            Sua operação travou por causa de um bloqueio judicial ou execução
            bancária?
          </h1>

          {/* Sub-headline */}
          <p className="text-gray-300 font-body text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
            Proteja o caixa da sua empresa hoje. Aplicamos estratégias jurídicas
            avançadas para suspender penhoras, liberar contas e reestruturar
            passivos bancários.
          </p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <Button href={WHATSAPP_LINK} variant="primary">
              Analisar Risco da Minha Empresa Agora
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
