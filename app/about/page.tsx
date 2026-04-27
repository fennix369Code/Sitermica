import { Target, Eye, ShieldCheck, CheckCircle2, Zap, Award } from 'lucide-react';
import { ImagePlaceholder } from '@/components/image-placeholder';
import { motion } from 'motion/react';

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="bg-slate-50 py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-industrial-blue-light uppercase tracking-widest mb-6">
                Quiénes somos
              </h1>
              <div className="w-20 h-1.5 bg-technical-green mb-8 rounded-full"></div>
              
              <div className="prose prose-slate prose-lg max-w-none text-slate-600">
                <p className="font-medium text-slate-800 text-xl leading-relaxed mb-6">
                  SITÉRMICA Eficiencia Energética S.A.S. es una empresa especializada en ingeniería térmica industrial, enfocada en el diseño, fabricación e implementación de sistemas de combustión, control de emisiones, fabricación metalmecánica y soluciones de eficiencia energética para procesos industriales.
                </p>
                <p className="leading-relaxed">
                  Integramos ingeniería aplicada, fabricación especializada y ejecución en campo para desarrollar sistemas industriales confiables, eficientes y adaptados a las necesidades operativas de cada cliente.
                </p>
              </div>

              <div className="mt-8 flex gap-4">
                <div className="bg-white p-4 rounded-sm border border-slate-200 flex-1 shadow-sm">
                  <div className="font-heading text-3xl font-bold text-industrial-blue-light mb-1">100%</div>
                  <div className="text-sm font-semibold text-slate-500">Compromiso industrial</div>
                </div>
                <div className="bg-white p-4 rounded-sm border border-slate-200 flex-1 shadow-sm">
                  <div className="font-heading text-3xl font-bold text-industrial-blue-light mb-1">360°</div>
                  <div className="text-sm font-semibold text-slate-500">Soluciones integrales</div>
                </div>
              </div>
            </div>

            <div className="h-[500px] lg:h-[600px] w-full bg-white rounded-sm shadow-sm overflow-hidden border border-slate-200">
              <ImagePlaceholder 
                label="[IMAGEN QUIÉNES SOMOS]" 
                path="public/images/about/quienes-somos.jpg" 
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="bg-slate-50 p-8 rounded-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-industrial-blue text-white rounded-sm shadow-sm">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-industrial-blue">Misión</h3>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg">
                Desarrollar soluciones de ingeniería térmica industrial que mejoren la eficiencia energética, optimicen los procesos productivos y reduzcan el impacto ambiental de la industria, integrando diseño de ingeniería, fabricación especializada e implementación en campo.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-industrial-blue text-white rounded-sm shadow-sm">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-industrial-blue">Visión</h3>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg">
                Consolidarnos como una empresa referente en ingeniería térmica industrial en América Latina, liderando el desarrollo e implementación de tecnologías de combustión, eficiencia energética y control de emisiones para la industria.
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-2xl font-bold text-center text-industrial-blue mb-10">Nuestros Valores</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
              {[
                { name: "Profesionalismo", icon: <Award className="w-5 h-5"/> },
                { name: "Responsabilidad", icon: <ShieldCheck className="w-5 h-5"/> },
                { name: "Compromiso", icon: <Target className="w-5 h-5"/> },
                { name: "Honestidad", icon: <CheckCircle2 className="w-5 h-5"/> },
                { name: "Excelencia", icon: <Zap className="w-5 h-5"/> }
              ].map((valor, i) => (
                <div 
                  key={i}
                  className="bg-white border border-slate-200 rounded-sm p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-sm transition-shadow hover:border-technical-green group"
                >
                  <div className="text-technical-green mb-3 group-hover:scale-110 transition-transform">
                    {valor.icon}
                  </div>
                  <span className="font-heading font-bold text-slate-800">{valor.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
