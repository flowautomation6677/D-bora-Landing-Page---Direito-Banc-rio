"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";

interface CounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

function AnimatedCounter({ target, prefix = "", suffix = "", label }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-center"
    >
      <div className="text-5xl md:text-6xl font-heading font-medium text-brand-gold mb-3">
        {prefix}
        {count}
        {suffix}
      </div>
      <p className="text-gray-300 font-body text-base md:text-lg max-w-xs mx-auto">
        {label}
      </p>
    </motion.div>
  );
}

export default function SocialProofOAB() {
  return (
    <SectionWrapper dark id="resultados">
      <h2 className="text-white font-heading font-medium text-center mb-20">
        Resultados reais na defesa do caixa empresarial:
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-3xl mx-auto">
        <AnimatedCounter
          target={10}
          prefix="+ R$ "
          suffix=" Milhões"
          label="em passivos bancários reestruturados"
        />
        <AnimatedCounter
          target={20}
          suffix="+"
          label="CNPJs defendidos contra execuções abusivas"
        />
      </div>
    </SectionWrapper>
  );
}
