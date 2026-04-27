
'use client';
import { motion } from 'motion/react';
import { ChevronRight, Wrench, Factory, ShieldCheck, Zap, Settings, BarChart3, Leaf, CloudRain, Target, Eye, Award, CheckCircle2, Flame, Hammer, ArrowRight, Play } from 'lucide-react';
import { ImagePlaceholder } from '@/components/image-placeholder';
import Link from 'next/link';


const Section = ({ id, className = "", children }: { id?: string, className?: string, children: React.ReactNode }) => (
  <section id={id} className={`py-20 md:py-28 ${className}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  </section>
);

export default function Home() {
  return (
    <>
      {/* 2. HERO PRINCIPAL */}
      <section id="inicio" className="relative pt-20 pb-20 md:pt-32 md:pb-32 lg:min-h-[85vh] lg:flex lg:items-center overflow-hidden bg-industrial-blue">
        <div className="absolute inset-0 z-0 opacity-40">
           {/* IMAGE PLACEHOLDER FOR HERO BACKGROUND */}
           <ImagePlaceholder 
             label="[IMAGEN HERO]" 
             path="public/images/hero/hero-bg.jpg" 
             className="w-full h-full object-cover rounded-none border-none opacity-40 mix-blend-overlay bg-black"
           />
        </div>
        
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-industrial-blue/95 via-industrial-blue/80 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl lg:max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-technical-green animate-pulse"></span>
              <span className="text-xs font-bold text-white uppercase tracking-wider">Expertos en Sistemas Térmicos</span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              Ingeniería térmica industrial y soluciones energéticas para la industria
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              Diseñamos, fabricamos e implementamos sistemas de combustión, control de emisiones, calderas, hornos, chimeneas, ductos industriales y soluciones de eficiencia energética.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="inline-flex justify-center items-center gap-2 bg-technical-green hover:bg-technical-green-hover text-white px-8 py-4 rounded-sm font-bold text-lg transition-all shadow-sm hover:shadow-sm hover:-translate-y-0.5">
                Solicitar cotización
                <ChevronRight className="w-5 h-5" />
              </Link>
              <Link href="/services" className="inline-flex justify-center items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-sm font-bold text-lg backdrop-blur-sm transition-all">
                Ver servicios
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. BLOQUE DE CONFIANZA / RESUMEN DE VALOR */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          {/* Slight overlap with hero on larger screens */}
          <div className="lg:-mt-16 bg-white rounded-sm lg:shadow-sm p-8 border border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              
              <div className="flex flex-col items-start">
                <div className="w-12 h-12 rounded-sm bg-slate-100 text-industrial-blue flex items-center justify-center mb-4 border border-slate-200">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2 text-slate-800">Ingeniería aplicada</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Diseño técnico y cálculo riguroso para sistemas térmicos eficientes.</p>
              </div>

              <div className="flex flex-col items-start">
                <div className="w-12 h-12 rounded-sm bg-slate-100 text-industrial-blue flex items-center justify-center mb-4 border border-slate-200">
                  <Factory className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2 text-slate-800">Fabricación especializada</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Construcción metalmecánica con altos estándares de calidad industrial.</p>
              </div>

              <div className="flex flex-col items-start">
                <div className="w-12 h-12 rounded-sm bg-slate-100 text-industrial-blue flex items-center justify-center mb-4 border border-slate-200">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2 text-slate-800">Implementación en campo</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Montaje, instalación y puesta en marcha asegurando integración total.</p>
              </div>

              <div className="flex flex-col items-start">
                <div className="w-12 h-12 rounded-sm bg-slate-100 text-industrial-blue flex items-center justify-center mb-4 border border-slate-200">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2 text-slate-800">Eficiencia y control</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Reducción de costos energéticos y control de emisiones atmosféricas.</p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 4. QUIÉNES SOMOS */}
      <Section id="quienes-somos" className="bg-slate-50">
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-industrial-blue-light uppercase tracking-widest mb-6">
                Quiénes somos
              </h2>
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
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className="h-[500px] lg:h-[600px] w-full bg-white rounded-sm shadow-sm overflow-hidden border border-slate-200"
            >
              <ImagePlaceholder 
                label="[IMAGEN QUIÉNES SOMOS]" 
                path="public/images/about/quienes-somos.jpg" 
              />
            </motion.div>

         </div>
      </Section>

      {/* 5. MISIÓN, VISIÓN Y VALORES */}
      <Section className="bg-white border-y border-slate-200">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Misión */}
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

          {/* Visión */}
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

        {/* Valores */}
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
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-white border border-slate-200 rounded-sm p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-sm transition-shadow hover:border-technical-green group"
              >
                <div className="text-technical-green mb-3 group-hover:scale-110 transition-transform">
                  {valor.icon}
                </div>
                <span className="font-heading font-bold text-slate-800">{valor.name}</span>
              </motion.div>
            ))}

          </div>
        </div>
      </Section>

      {/* 6. SERVICIOS PRINCIPALES */}
      <Section id="servicios" className="bg-slate-50">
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
      </Section>

      {/* 7. CAPACIDADES INDUSTRIALES */}
      <Section id="capacidades" className="bg-white border-t border-slate-200">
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
      </Section>

      
      {/* 7.5. MULTIMEDIA / VIDEOS DE PROCESO */}
      <Section className="bg-slate-100 border-y border-slate-200">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-wider text-technical-green mb-3">
            Garantía de Ejecución
          </h2>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-industrial-blue-light uppercase tracking-widest mb-6">
            Procesos Reales
          </h2>
          <div className="w-20 h-1.5 bg-technical-green mx-auto rounded-full"></div>
          <p className="text-slate-600 text-lg mt-6">
            Documentamos la fabricación, montaje y puesta en marcha de nuestros equipos. Así garantizamos que cada proceso cumpla con los estándares más exigentes de la industria.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Video 1 */}
          <div className="bg-white rounded-sm border border-slate-200 overflow-hidden shadow-sm group">
            <div className="relative aspect-video bg-slate-900 overflow-hidden">
               <ImagePlaceholder label="[THUMBNAIL VIDEO FABRICACIÓN]" className="opacity-60 group-hover:opacity-40 transition-opacity min-h-0 h-full border-none" path="public/images/home/video-fabricacion.jpg" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-technical-green text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer">
                    <Play className="w-8 h-8 ml-1 fill-white" />
                  </div>
               </div>
            </div>
            <div className="p-6">
              <h3 className="font-heading font-bold text-lg text-industrial-blue">Fabricación Metalmecánica</h3>
              <p className="text-sm text-slate-500 mt-2">Construcción y soldadura de equipos en nuestro taller especializado.</p>
            </div>
          </div>

          {/* Video 2 */}
          <div className="bg-white rounded-sm border border-slate-200 overflow-hidden shadow-sm group">
            <div className="relative aspect-video bg-slate-900 overflow-hidden">
               <ImagePlaceholder label="[THUMBNAIL VIDEO MONTAJE]" className="opacity-60 group-hover:opacity-40 transition-opacity min-h-0 h-full border-none" path="public/images/home/video-montaje.jpg" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-technical-green text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer">
                    <Play className="w-8 h-8 ml-1 fill-white" />
                  </div>
               </div>
            </div>
            <div className="p-6">
              <h3 className="font-heading font-bold text-lg text-industrial-blue">Instalación en Campo</h3>
              <p className="text-sm text-slate-500 mt-2">Montaje y ensamblaje de chimeneas y equipos térmicos en planta.</p>
            </div>
          </div>

          {/* Video 3 */}
          <div className="bg-white rounded-sm border border-slate-200 overflow-hidden shadow-sm group">
            <div className="relative aspect-video bg-slate-900 overflow-hidden">
               <ImagePlaceholder label="[THUMBNAIL VIDEO FUNCIONAMIENTO]" className="opacity-60 group-hover:opacity-40 transition-opacity min-h-0 h-full border-none" path="public/images/home/video-funcionamiento.jpg" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-technical-green text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer">
                    <Play className="w-8 h-8 ml-1 fill-white" />
                  </div>
               </div>
            </div>
            <div className="p-6">
              <h3 className="font-heading font-bold text-lg text-industrial-blue">Puesta en Marcha</h3>
              <p className="text-sm text-slate-500 mt-2">Pruebas de funcionamiento y automatización de sistemas térmicos.</p>
            </div>
          </div>

        </div>
        
        <div className="text-center mt-12">
           <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-industrial-blue font-bold hover:text-technical-green transition-colors">
              Explora más videos en YouTube <ChevronRight className="w-5 h-5" />
           </a>
        </div>
      </Section>
\n\n      {/* 8. DIFERENCIALES DE SITÉRMICA */}
      <Section className="bg-industrial-blue border-t border-industrial-blue-light text-white">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-white uppercase tracking-widest mb-6">
            ¿Qué hace diferente a SITÉRMICA?
          </h2>
          <div className="w-20 h-1.5 bg-technical-green mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          
          {[
            { title: "Ingeniería + Fabricación + Ejecución", icon: <Settings className="w-8 h-8" /> },
            { title: "Soluciones 100% a medida", icon: <Wrench className="w-8 h-8" /> },
            { title: "Reducción de costos energéticos", icon: <BarChart3 className="w-8 h-8" /> },
            { title: "Menor impacto ambiental", icon: <Leaf className="w-8 h-8" /> },
            { title: "Control estricto de emisiones", icon: <CloudRain className="w-8 h-8" /> },
            { title: "Soporte técnico especializado", icon: <ShieldCheck className="w-8 h-8" /> }
          ].map((dif, index) => (
             <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center p-6 border border-white/10 rounded-sm bg-white/5 hover:bg-white/10 transition-colors"
             >
                <div className="w-16 h-16 rounded-full bg-technical-green/20 flex items-center justify-center text-technical-green mb-4">
                  {dif.icon}
                </div>
                <h4 className="font-heading font-bold text-lg md:text-xl text-white">{dif.title}</h4>
             </motion.div>
          ))}

        </div>
      </Section>

      {/* 11. CTA INTERMEDIO */}
      <section className="bg-industrial-blue py-20 relative overflow-hidden border-t-4 border-technical-green">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            ¿Necesitas optimizar un sistema térmico industrial?
          </h2>
          <p className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto">
            Evaluamos tu operación y desarrollamos soluciones técnicas para mejorar eficiencia, seguridad y desempeño energético.
          </p>
          <Link href="/contact" className="inline-flex justify-center items-center bg-technical-green hover:bg-technical-green-hover text-white px-10 py-5 rounded-sm font-bold text-lg transition-transform hover:scale-105 shadow-sm">
            Solicitar evaluación técnica
          </Link>
        </div>
      </section>


    </>
  );
}
