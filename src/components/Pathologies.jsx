"use client";

import { motion } from "framer-motion";
import { Activity, Bone, PersonStanding, HeartPulse, Stethoscope, HelpingHand } from "lucide-react";

export default function Pathologies() {
  const problems = [
    {
      title: "Dolor Lumbar y Cervical",
      description: "Tratamiento enfocado en aliviar molestias de columna, hernias y contracturas crónicas por malas posturas.",
      icon: <Bone size={32} className="text-brand-accent" />,
      color: "bg-blue-50"
    },
    {
      title: "Rehabilitación Post-Cirugía",
      description: "Acompañamiento clínico para recuperar fuerza y rango de movimiento tras intervenciones quirúrgicas.",
      icon: <Activity size={32} className="text-teal-600" />,
      color: "bg-teal-50"
    },
    {
      title: "Lesiones Deportivas",
      description: "Recuperación acelerada para desgarros, esguinces y tendinopatías. Vuelve a entrenar con seguridad.",
      icon: <PersonStanding size={32} className="text-orange-500" />,
      color: "bg-orange-50"
    },
    {
      title: "Kinesiología Geriátrica",
      description: "Prevención de caídas y mantención de la autonomía y funcionalidad en adultos mayores.",
      icon: <HeartPulse size={32} className="text-rose-500" />,
      color: "bg-rose-50"
    },
    {
      title: "Kinesiología Respiratoria",
      description: "Manejo de asma, EPOC y secuelas respiratorias tanto en niños como en adultos.",
      icon: <Stethoscope size={32} className="text-indigo-500" />,
      color: "bg-indigo-50"
    },
    {
      title: "Dolor Crónico",
      description: "Estrategias de neuroeducación y ejercicio terapéutico para reducir el dolor persistente.",
      icon: <HelpingHand size={32} className="text-amber-500" />,
      color: "bg-amber-50"
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-6">
            Especialistas en Volver a Moverte
          </h2>
          <p className="text-lg text-text-muted">
            No somos una fábrica de tratamientos genéricos. Analizamos el origen de tu problema para ofrecerte una solución que perdure en el tiempo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {problems.map((problem, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${problem.color} group-hover:scale-110 transition-transform duration-300`}>
                {problem.icon}
              </div>
              <h3 className="text-xl font-bold text-text-dark mb-3">
                {problem.title}
              </h3>
              <p className="text-text-muted leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
