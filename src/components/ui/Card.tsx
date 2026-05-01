"use client";

import { motion } from "framer-motion";

interface CardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index?: number;
}

export default function Card({ icon, title, description, index = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
      className="bg-white border border-brand-gold/30 rounded-sm p-8 md:p-10 flex flex-col gap-4 hover:shadow-lg transition-shadow duration-300"
    >
      <div className="w-12 h-12 flex items-center justify-center text-brand-gold">
        {icon}
      </div>
      <h3 className="font-heading font-medium text-brand-navy text-lg">
        {title}
      </h3>
      <p className="text-brand-navy/70 font-body leading-relaxed text-sm">
        {description}
      </p>
    </motion.div>
  );
}
