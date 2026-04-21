"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ActivitySquare } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="Sesión de Kinesiología en La Serena"
          fill
          priority
          className="object-cover object-[center_35%]"
          sizes="100vw"
        />
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent md:from-white/90 md:via-white/70" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent font-medium mb-6">
              <ActivitySquare size={18} />
              <span>Atención Especializada en La Serena</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-text-dark leading-tight mb-6 tracking-tight">
              Recupera tu movilidad <span className="text-brand-accent">sin dolor</span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-muted mb-10 leading-relaxed max-w-lg">
              Kinesiología avanzada y personalizada diseñada para volver a tu ritmo de vida normal. Tratamientos basados en evidencia con foco en tu bienestar a largo plazo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#reserva"
                className="inline-flex align-center justify-center items-center gap-2 bg-brand-action hover:bg-brand-action-hover text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 min-w-[200px]"
              >
                Agendar Evaluación <ArrowRight size={20} />
              </Link>
              <Link
                href="#servicios"
                className="inline-flex align-center justify-center items-center gap-2 bg-white hover:bg-gray-50 text-text-dark border-2 border-gray-200 hover:border-gray-300 px-8 py-4 rounded-xl font-bold text-lg transition-all min-w-[200px]"
              >
                Ver Especialidades
              </Link>
            </div>
            
            {/* Trust Badges */}
            <div className="mt-12 flex items-center gap-6 text-sm font-medium text-text-muted opacity-80">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                Atención Inmediata
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                Reembolso con Isapres
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
