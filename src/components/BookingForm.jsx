"use client";

import { useState } from "react";
import { Send, Calendar, Clock, User, Phone, Mail } from "lucide-react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) throw new Error("Error al enviar el formulario");
      
      setSuccess(true);
      setFormData({ name: "", phone: "", email: "", service: "", date: "" });
    } catch (err) {
      console.error(err);
      setError("Hubo un problema al solicitar tu hora. Por favor, intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reserva" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-brand-accent/5 skew-y-3 transform origin-bottom-right -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
          
          {/* Left panel info */}
          <div className="bg-brand-accent p-10 md:w-2/5 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-4">Agenda tu Evaluación</h3>
              <p className="text-brand-accent-100 mb-8 opacity-90 leading-relaxed">
                Da el primer paso hacia tu recuperación. Completa este formulario y nos pondremos en contacto contigo de inmediato para confirmar tu hora.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Clock className="text-white/80" />
                  <div>
                    <p className="font-medium">Lunes a Viernes</p>
                    <p className="text-sm opacity-80">09:00 - 19:00 hrs</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Calendar className="text-white/80" />
                  <div>
                    <p className="font-medium">Sábados</p>
                    <p className="text-sm opacity-80">10:00 - 14:00 hrs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-10 md:w-3/5">
            {success ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 min-h-[300px]">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
                  <Send size={28} />
                </div>
                <h4 className="text-2xl font-bold text-text-dark">¡Solicitud Enviada!</h4>
                <p className="text-text-muted">Hemos recibido tu solicitud de cita. Nos pondremos en contacto contigo pronto para confirmarla.</p>
                <button onClick={() => setSuccess(false)} className="text-brand-accent font-medium hover:underline mt-4">
                  Agendar otra cita
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">
                    {error}
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Nombre Completo</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <User size={18} />
                    </div>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="pl-10 block w-full rounded-xl border border-gray-200 py-3 px-4 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all"
                      placeholder="Ej. Juan Pérez"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">Teléfono o WhatsApp</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <Phone size={18} />
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="pl-10 block w-full rounded-xl border border-gray-200 py-3 px-4 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all"
                        placeholder="+56 9 1234 5678"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">Correo Electrónico</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <Mail size={18} />
                      </div>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="pl-10 block w-full rounded-xl border border-gray-200 py-3 px-4 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all"
                        placeholder="tu@correo.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">Motivo de Consulta</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="block w-full rounded-xl border border-gray-200 py-3 px-4 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none bg-white transition-all"
                    >
                      <option value="">Seleccione...</option>
                      <option value="Dolor Lumbar">Dolor Lumbar/Cervical</option>
                      <option value="Post-Cirugía">Rehabilitación Post-Cirugía</option>
                      <option value="Lesión Deportiva">Lesión Deportiva</option>
                      <option value="Kine Respiratoria">Kinesiología Respiratoria</option>
                      <option value="Otro">Otro malestar</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">Preferencia de Fecha</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="block w-full rounded-xl border border-gray-200 py-3 px-4 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all text-gray-600"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-4 flex justify-center items-center gap-2 bg-brand-action hover:bg-brand-action-hover text-white py-3.5 px-4 rounded-xl font-bold transition-all shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Procesando..." : "Solicitar Hora"}
                </button>
                <p className="text-xs text-center text-text-muted mt-4">
                  Tus datos son gestionados de forma segura y confidencial.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
