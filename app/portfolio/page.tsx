
import { ImagePlaceholder } from '@/components/image-placeholder';

export default function PortfolioPage() {
  return (
    <div className="pt-20 bg-white">
              {/* 9. PORTAFOLIO / PROYECTOS */}
      <section className="py-20 md:py-28"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-industrial-blue-light uppercase tracking-widest mb-6">
            Portafolio de proyectos industriales
          </h2>
          <div className="w-20 h-1.5 bg-technical-green mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 text-lg">
            Conoce nuestra experiencia en el diseño y ejecución de sistemas térmicos críticos para la industria.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* A. Hornos */}
          <div className="group relative overflow-hidden rounded-sm border border-slate-200">
            <div className="h-72 w-full bg-slate-100">
               <ImagePlaceholder label="[IMAGEN PORTAFOLIO HORNOS]" path="public/images/portfolio/hornos.jpg" className="border-0" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-industrial-blue/90 via-industrial-blue/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full text-white transform translate-y-4 group-hover:translate-y-0 transition-transform">
              <h3 className="font-heading text-xl font-bold mb-2">Hornos industriales</h3>
              <p className="text-sm text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                Diseño, fabricación, adecuación y optimización de hornos industriales para diferentes procesos productivos.
              </p>
            </div>
          </div>

          {/* B. Calderas */}
          <div className="group relative overflow-hidden rounded-sm border border-slate-200">
            <div className="h-72 w-full bg-slate-100">
               <ImagePlaceholder label="[IMAGEN PORTAFOLIO CALDERAS]" path="public/images/portfolio/calderas.jpg" className="border-0" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-industrial-blue/90 via-industrial-blue/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full text-white transform translate-y-4 group-hover:translate-y-0 transition-transform">
              <h3 className="font-heading text-xl font-bold mb-2">Calderas</h3>
              <p className="text-sm text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                Soluciones para generación de vapor, agua caliente y aceite térmico, integradas a las necesidades de cada operación.
              </p>
            </div>
          </div>

          {/* C. Chimeneas */}
          <div className="group relative overflow-hidden rounded-sm border border-slate-200">
            <div className="h-72 w-full bg-slate-100">
               <ImagePlaceholder label="[IMAGEN PORTAFOLIO CHIMENEAS]" path="public/images/portfolio/chimeneas.jpg" className="border-0" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-industrial-blue/90 via-industrial-blue/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full text-white transform translate-y-4 group-hover:translate-y-0 transition-transform">
              <h3 className="font-heading text-xl font-bold mb-2">Chimeneas industriales</h3>
              <p className="text-sm text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                Diseño, fabricación e instalación de chimeneas industriales para evacuación de gases y partículas.
              </p>
            </div>
          </div>

          {/* D. Redes de vapor */}
          <div className="group relative overflow-hidden rounded-sm border border-slate-200 lg:col-span-1 md:col-span-2 lg:col-start-1">
            <div className="h-72 w-full bg-slate-100">
               <ImagePlaceholder label="[IMAGEN PORTAFOLIO REDES DE VAPOR]" path="public/images/portfolio/redes-vapor.jpg" className="border-0" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-industrial-blue/90 via-industrial-blue/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full text-white transform translate-y-4 group-hover:translate-y-0 transition-transform">
              <h3 className="font-heading text-xl font-bold mb-2">Redes de vapor</h3>
              <p className="text-sm text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                Diseño, fabricación, optimización y mantenimiento de redes de vapor para mejorar eficiencia y reducir pérdidas térmicas.
              </p>
            </div>
          </div>

          {/* E. Automatización */}
          <div className="group relative overflow-hidden rounded-sm border border-slate-200 lg:col-span-2 md:col-span-2">
            <div className="h-72 w-full bg-slate-100">
               <ImagePlaceholder label="[IMAGEN PORTAFOLIO AUTOMATIZACIÓN]" path="public/images/portfolio/automatizacion.jpg" className="border-0" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-industrial-blue/90 via-industrial-blue/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full text-white transform translate-y-4 group-hover:translate-y-0 transition-transform">
              <h3 className="font-heading text-xl font-bold mb-2">Automatización y optimización</h3>
              <p className="text-sm text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                Automatización, control y optimización de hornos, calderas y sistemas térmicos industriales.
              </p>
            </div>
          </div>

        </div>
      </div></section>

    </div>
  );
}
