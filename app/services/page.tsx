
import { CheckCircle2, Flame, CloudRain, Hammer, Settings } from 'lucide-react';
import { ImagePlaceholder } from '@/components/image-placeholder';

export default function ServicesPage() {
  return (
    <div className="pt-20 bg-slate-50">
            {/* 6. SERVICIOS PRINCIPALES */}
      <section className="py-20 md:py-28"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-industrial-blue-light uppercase tracking-widest mb-6">
            Soluciones térmicas industriales
          </h2>
          <div className="w-20 h-1.5 bg-technical-green mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 text-lg">
            Cubrimos todas las necesidades del ciclo térmico, desde la combustión hasta el control de emisiones y eficiencia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Card A */}
          <div className="bg-white rounded-sm shadow-sm border border-slate-200 overflow-hidden flex flex-col group">
            <div className="h-64 sm:h-72 w-full relative overflow-hidden bg-slate-100">
               <ImagePlaceholder label="[IMAGEN SERVICIO COMBUSTIÓN]" path="public/images/services/combustion.jpg" />
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-red-50 text-red-600 rounded">
                  <Flame className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-industrial-blue">Sistemas de combustión industrial</h3>
              </div>
              <ul className="space-y-3 mb-6 flex-1 text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Quemadores industriales</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Hornos industriales</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Retrofit de sistemas térmicos</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Optimización de combustión</li>
              </ul>
            </div>
          </div>

          {/* Card B */}
          <div className="bg-white rounded-sm shadow-sm border border-slate-200 overflow-hidden flex flex-col group">
            <div className="h-64 sm:h-72 w-full relative overflow-hidden bg-slate-100">
               <ImagePlaceholder label="[IMAGEN SERVICIO CONTROL DE EMISIONES]" path="public/images/services/emisiones.jpg" />
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded">
                  <CloudRain className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-industrial-blue">Control de emisiones atmosféricas</h3>
              </div>
              <ul className="space-y-3 mb-6 flex-1 text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Colectores de polvo</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Ciclones</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Sistemas de filtración</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Evacuación de gases</li>
              </ul>
            </div>
          </div>

          {/* Card C */}
          <div className="bg-white rounded-sm shadow-sm border border-slate-200 overflow-hidden flex flex-col group">
            <div className="h-64 sm:h-72 w-full relative overflow-hidden bg-slate-100">
               <ImagePlaceholder label="[IMAGEN SERVICIO FABRICACIÓN]" path="public/images/services/fabricacion.jpg" />
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-slate-100 text-slate-600 rounded">
                  <Hammer className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-industrial-blue">Fabricación metalmecánica</h3>
              </div>
              <ul className="space-y-3 mb-6 flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-3 text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Equipos inoxidable</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Equipos acero carbono</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Ductos industriales</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Chimeneas</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Calderas</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Filtración</li>
              </ul>
            </div>
          </div>

          {/* Card D */}
          <div className="bg-white rounded-sm shadow-sm border border-slate-200 overflow-hidden flex flex-col group">
            <div className="h-64 sm:h-72 w-full relative overflow-hidden bg-slate-100">
               <ImagePlaceholder label="[IMAGEN SERVICIO AUTOMATIZACIÓN]" path="public/images/services/automatizacion.jpg" />
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-technical-green/10 text-technical-green rounded">
                  <Settings className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-industrial-blue">Ingeniería y automatización</h3>
              </div>
              <ul className="space-y-3 mb-6 flex-1 text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Optimización térmica</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Eficiencia energética</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Automatización de combustión</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Control de hornos y calderas</li>
                <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-technical-green shrink-0" /> Monitoreo de procesos térmicos</li>
              </ul>
            </div>
          </div>

        </div>
      </div></section>

            {/* 10. SERVICIOS DETALLADOS LIS */}
      <section className="py-20 md:py-28 border-t border-slate-200"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-industrial-blue-light mb-8 text-center">
            Alcance detallado de nuestros servicios
          </h3>
          
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-slate-200">
            <ul className="space-y-5">
              {[
                "Fabricaciones metalmecánicas: hornos, chimeneas, sistemas de extracción y sistemas de filtrado.",
                "Asesoría, consultoría y ejecución de proyectos de eficiencia energética.",
                "Planes de mantenimiento preventivo y predictivo para equipos de alta criticidad en procesos térmicos.",
                "Mantenimiento overhaul para quemadores industriales.",
                "Instalación y calibración de quemadores industriales y hornos.",
                "Automatización y optimización de calderas y hornos.",
                "Diseño y fabricación de redes de vapor.",
                "Integración de sistemas industriales."
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="mt-1 bg-technical-green/10 text-technical-green p-1 rounded">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <span className="text-slate-700 md:text-lg leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div></section>

    </div>
  );
}
