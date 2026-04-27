import { Flame, MapPin, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <>
      <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-white text-slate-900 rounded-sm flex items-center justify-center shadow-sm">
                  <Flame className="w-5 h-5" />
                </div>
                <span className="font-heading font-bold text-xl tracking-tight text-white block leading-none">
                  SITÉRMICA
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                Liderando el desarrollo e implementación de tecnologías de combustión, eficiencia energética y control de emisiones para la industria.
              </p>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-wider text-sm">Menú Rápido</h4>
              <ul className="space-y-3">
                <li><Link href="/" className="text-sm hover:text-white transition-colors">Inicio</Link></li>
                <li><Link href="/about" className="text-sm hover:text-white transition-colors">Quiénes somos</Link></li>
                <li><Link href="/services" className="text-sm hover:text-white transition-colors">Servicios</Link></li>
                <li><Link href="/capabilities" className="text-sm hover:text-white transition-colors">Capacidades</Link></li>
                <li><Link href="/portfolio" className="text-sm hover:text-white transition-colors">Portafolio</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-wider text-sm">Servicios</h4>
              <ul className="space-y-3">
                <li><Link href="/services" className="text-sm hover:text-white transition-colors">Combustión industrial</Link></li>
                <li><Link href="/services" className="text-sm hover:text-white transition-colors">Control de emisiones</Link></li>
                <li><Link href="/services" className="text-sm hover:text-white transition-colors">Fabricación metalmecánica</Link></li>
                <li><Link href="/services" className="text-sm hover:text-white transition-colors">Eficiencia y automatización</Link></li>
                <li><Link href="/services" className="text-sm hover:text-white transition-colors">Redes de vapor</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-wider text-sm">Contacto</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-slate-500 shrink-0" />
                  <span className="text-sm">Medellín, Colombia</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-slate-500 shrink-0" />
                  <a href="tel:+" className="text-sm hover:text-white transition-colors">+57 (XXX) XXX-XXXX</a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-slate-500 shrink-0" />
                  <a href="mailto:contacto@sitermica.com" className="text-sm hover:text-white transition-colors">contacto@sitermica.com</a>
                </li>
              </ul>
            </div>

          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-500">
              &copy; {new Date().getFullYear()} SITÉRMICA Eficiencia Energética S.A.S. Todos los derechos reservados.
            </p>
            <div className="text-xs text-slate-500">
              Diseñado para la industria.
            </div>
          </div>
        </div>
      </footer>

      <a 
        href="https://wa.me/numerodecontacto" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-sm hover:bg-green-600 transition-all hover:scale-110 z-50 group hover:pr-32 pr-0 overflow-hidden"
        aria-label="Contactar por WhatsApp"
      >
         <div className="absolute inset-0 flex items-center justify-center w-14 h-14">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
         </div>
         <span className="opacity-0 group-hover:opacity-100 whitespace-nowrap ml-10 text-sm font-bold transition-opacity">Contactar</span>
      </a>
    </>
  );
}
