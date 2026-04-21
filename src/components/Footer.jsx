import Link from "next/link";
import { MessageCircle, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div>
            <Link href="/" className="text-2xl font-bold text-white flex items-center gap-2 mb-6">
              <span className="bg-brand-accent text-white p-1.5 rounded-lg">Kin</span>
              <span>Serena</span>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6">
              Expertos en rehabilitación física y deportiva en la Región de Coquimbo. Recupera tu movilidad con tratamientos comprobados.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li><Link href="#servicios" className="hover:text-brand-accent transition-colors">Servicios</Link></li>
              <li><Link href="#especialistas" className="hover:text-brand-accent transition-colors">Especialistas</Link></li>
              <li><Link href="#reserva" className="hover:text-brand-accent transition-colors">Agendar Hora</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div id="ubicacion">
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-brand-accent flex-shrink-0 mt-1" />
                <span>Av. Del Mar 1234, Of 402<br/>La Serena, Chile</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-brand-accent flex-shrink-0" />
                <span>+56 9 1234 5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-brand-accent flex-shrink-0" />
                <span>contacto@kinserena.cl</span>
              </li>
            </ul>
          </div>

          {/* Map (Grayscale) */}
          <div className="h-48 rounded-xl overflow-hidden relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110599.98971842323!2d-71.34149022646274!3d-29.904533038827364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9691ca63df0238dd%3A0x67ee1c0f05a1098b!2sLa%20Serena%2C%20Coquimbo!5e0!3m2!1ses-419!2scl!4v1714000000000!5m2!1ses-419!2scl" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "grayscale(100%) opacity(0.8)" }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </div>
      
      {/* Copyright */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} KinSerena. Todos los derechos reservados.
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/56900000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center animate-bounce"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={32} />
      </a>
    </footer>
  );
}
