"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function SocialProof() {
  const testimonials = [
    {
      name: "María Pérez",
      recovery: "Rehabilitación de Rodilla",
      text: "Después de mi cirugía pensaba que no volvería a correr. La dedicación y el trato humano hicieron toda la diferencia. Profesionales de verdad.",
      initial: "M",
      color: "bg-blue-100 text-blue-700"
    },
    {
      name: "Carlos Rivera",
      recovery: "Tratamiento Lumbar crónico",
      text: "Llevaba meses con dolor de espalda. En pocas sesiones de terapia manual y ejercicios específicos, mi calidad de vida cambió radicalmente.",
      initial: "C",
      color: "bg-teal-100 text-teal-700"
    },
    {
      name: "Andrea Soto",
      recovery: "Bursitis de Hombro",
      text: "Me explicaron paso a paso por qué me dolía y cómo evitarlo. Ya no siento " + '"pinchazos"' + " al levantar el brazo. 100% recomendados en La Serena.",
      initial: "A",
      color: "bg-brand-accent/20 text-brand-accent"
    }
  ];

  return (
    <section className="py-24 bg-background-light border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Testimonials */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-dark mb-4">
              Historias de Recuperación
            </h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              Nuestros pacientes son el mejor reflejo de nuestra dedicación clínica.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative"
              >
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-text-muted italic mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${testimonial.color}`}>
                    {testimonial.initial}
                  </div>
                  <div>
                    <h4 className="font-bold text-text-dark">{testimonial.name}</h4>
                    <span className="text-sm text-text-muted">{testimonial.recovery}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Logos Isapres / Fonasa */}
        <div className="text-center bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-text-muted font-medium mb-8">
            Atendemos con convenios y reembolsos en
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            {/* Mocking the typography layout since we don't have images */}
            <div className="text-2xl font-bold text-gray-500">FONASA</div>
            <div className="text-2xl font-bold text-gray-500">Consalud</div>
            <div className="text-2xl font-bold text-gray-500">Colmena</div>
            <div className="text-2xl font-bold text-gray-500">CruzBlanca</div>
            <div className="text-2xl font-bold text-gray-500">Banmédica</div>
          </div>
        </div>

      </div>
    </section>
  );
}
