"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";

const WHATSAPP_LINK =
  "https://wa.me/5521996642328?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20reuni%C3%A3o.";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-brand-navy/95 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 md:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <Image
          src="/direitobancario/logo.png"
          alt="Débora Correia Advocacia – Logo oficial"
          width={200}
          height={56}
          className="h-14 w-auto object-contain"
          priority
        />

        {/* CTA */}
        <Button href={WHATSAPP_LINK} variant="ghost" className="text-sm px-5 py-2.5">
          Agendar Reunião
        </Button>
      </nav>
    </motion.header>
  );
}
