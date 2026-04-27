
'use client';
import { MapPin, Phone, Mail, ChevronRight } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-20 bg-white min-h-screen">
             {/* 12. FORMULARIO DE CONTACTO */}
      <section className="py-20 md:py-28"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          
          <div className="lg:col-span-2">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-industrial-blue-light uppercase tracking-widest mb-6">
              Solicita una cotización
            </h2>
            <div className="w-16 h-1.5 bg-technical-green mb-8 rounded-full"></div>
            
            <p className="text-slate-600 text-lg mb-10">
              Déjanos tus datos y los detalles de tu proyecto. Nuestro equipo de ingenieros se pondrá en contacto para brindarte asesoría especializada.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-industrial-blue shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-industrial-blue mb-1">Ubicación</h4>
                  <p className="text-slate-600">Medellín - Colombia<br/>(Atendemos proyectos a nivel nacional)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-industrial-blue shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-industrial-blue mb-1">WhatsApp & Teléfono</h4>
                  <a href="https://wa.me/numerodecontacto" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-technical-green transition-colors">
                    +57 (XXX) XXX-XXXX
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-industrial-blue shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-industrial-blue mb-1">Correo Electrónico</h4>
                  <a href="mailto:contacto@sitermica.com" className="text-slate-600 hover:text-technical-green transition-colors">
                    contacto@sitermica.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form className="bg-slate-50 p-8 md:p-10 rounded-sm border border-slate-200 shadow-sm" onSubmit={(e) => { e.preventDefault(); alert('Formulario enviado con éxito.'); }}>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="nombre">Nombre completo *</label>
                  <input type="text" id="nombre" className="w-full px-4 py-3 rounded-sm border border-slate-300 focus:border-technical-green focus:ring-1 focus:ring-technical-green outline-none transition-colors" required placeholder="Ingresa tu nombre" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="empresa">Empresa *</label>
                  <input type="text" id="empresa" className="w-full px-4 py-3 rounded-sm border border-slate-300 focus:border-technical-green focus:ring-1 focus:ring-technical-green outline-none transition-colors" required placeholder="Nombre de la empresa" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="cargo">Cargo</label>
                  <input type="text" id="cargo" className="w-full px-4 py-3 rounded-sm border border-slate-300 focus:border-technical-green focus:ring-1 focus:ring-technical-green outline-none transition-colors" placeholder="Ej. Jefe de Mantenimiento" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="telefono">Teléfono / Celular *</label>
                  <input type="tel" id="telefono" className="w-full px-4 py-3 rounded-sm border border-slate-300 focus:border-technical-green focus:ring-1 focus:ring-technical-green outline-none transition-colors" required placeholder="Ingresa tu teléfono" />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="correo">Correo corporativo *</label>
                <input type="email" id="correo" className="w-full px-4 py-3 rounded-sm border border-slate-300 focus:border-technical-green focus:ring-1 focus:ring-technical-green outline-none transition-colors" required placeholder="correo@empresa.com" />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="servicio">Servicio de interés *</label>
                <select id="servicio" className="w-full px-4 py-3 rounded-sm border border-slate-300 focus:border-technical-green focus:ring-1 focus:ring-technical-green outline-none transition-colors bg-white hover:cursor-pointer">
                  <option value="">Selecciona un servicio</option>
                  <option value="combustion">Sistemas de combustión</option>
                  <option value="emisiones">Control de emisiones</option>
                  <option value="fabricacion">Fabricación metalmecánica</option>
                  <option value="eficiencia">Eficiencia energética / Automatización</option>
                  <option value="hornos_calderas">Hornos y Calderas</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="mensaje">Mensaje o descripción del requerimiento *</label>
                <textarea id="mensaje" rows={4} className="w-full px-4 py-3 rounded-sm border border-slate-300 focus:border-technical-green focus:ring-1 focus:ring-technical-green outline-none transition-colors" required placeholder="Describe brevemente tus necesidades..."></textarea>
              </div>

              <button type="submit" className="w-full bg-industrial-blue hover:bg-industrial-blue-light text-white font-bold py-4 px-8 rounded-sm transition-colors flex justify-center items-center gap-2 text-lg shadow-sm hover:cursor-pointer">
                Enviar solicitud
                <ChevronRight className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>
      </div></section>

    </div>
  );
}
