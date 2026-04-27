
import { ArrowRight } from 'lucide-react';
import { ImagePlaceholder } from '@/components/image-placeholder';

export default function CapabilitiesPage() {
  return (
    <div className="pt-20 bg-white">
            {/* 7. CAPACIDADES INDUSTRIALES */}
      <section className="py-20 md:py-28 border-b border-slate-200"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-industrial-blue-light uppercase tracking-widest mb-6">
            Capacidades industriales
          </h2>
          <div className="w-20 h-1.5 bg-technical-green mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 text-lg md:text-xl leading-relaxed">
            Integramos ingeniería, fabricación e implementación para desarrollar soluciones térmicas industriales completas, asegurando calidad en cada etapa.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* A. Ingeniería */}
          <div className="flex flex-col bg-slate-50 border border-slate-100 rounded-sm overflow-hidden shadow-sm hover:shadow-sm transition-shadow">
            <div className="h-56 bg-slate-200">
               <ImagePlaceholder label="[IMAGEN CAPACIDAD INGENIERÍA]" path="public/images/about/capacidad-ingenieria.jpg" />
            </div>
            <div className="p-8 flex-1 border-t border-slate-100">
              <h3 className="font-heading text-2xl font-bold text-industrial-blue mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-industrial-blue text-white flex items-center justify-center text-sm">1</span>
                Ingeniería
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Diseño térmico y de procesos</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Modelado 3D</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Cálculo y selección de equipos</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Ingeniería aplicada</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Integración de sistemas industriales</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Optimización energética</li>
              </ul>
            </div>
          </div>

          {/* B. Fabricación */}
          <div className="flex flex-col bg-slate-50 border border-slate-100 rounded-sm overflow-hidden shadow-sm hover:shadow-sm transition-shadow">
            <div className="h-56 bg-slate-200">
               <ImagePlaceholder label="[IMAGEN CAPACIDAD FABRICACIÓN]" path="public/images/about/capacidad-fabricacion.jpg" />
            </div>
            <div className="p-8 flex-1 border-t border-slate-100">
              <h3 className="font-heading text-2xl font-bold text-industrial-blue mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-industrial-blue text-white flex items-center justify-center text-sm">2</span>
                Fabricación
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Acero inoxidable y al carbono</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Chimeneas industriales</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Ductería</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Calderas</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Sistemas de filtración</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Equipos térmicos</li>
              </ul>
            </div>
          </div>

          {/* C. Montaje */}
          <div className="flex flex-col bg-slate-50 border border-slate-100 rounded-sm overflow-hidden shadow-sm hover:shadow-sm transition-shadow">
             <div className="h-56 bg-slate-200">
               <ImagePlaceholder label="[IMAGEN CAPACIDAD CAMPO]" path="public/images/about/capacidad-campo.jpg" />
            </div>
            <div className="p-8 flex-1 border-t border-slate-100">
              <h3 className="font-heading text-2xl font-bold text-industrial-blue mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-industrial-blue text-white flex items-center justify-center text-sm">3</span>
                Montaje en campo
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Montaje industrial</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Instalación de sistemas térmicos</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Integración de equipos</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Automatización</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Pruebas de funcionamiento</li>
                <li className="flex gap-3"><ArrowRight className="w-5 h-5 text-slate-400 shrink-0" /> Optimización de procesos</li>
              </ul>
            </div>
          </div>

        </div>
      </div></section>

    </div>
  );
}
