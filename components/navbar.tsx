'use client';

import { useState } from 'react';
import { Menu, X, Flame } from 'lucide-react';
import Link from 'next/link';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-industrial-blue text-white rounded-sm flex items-center justify-center shadow-sm">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <span className="font-heading font-bold text-2xl tracking-tight text-industrial-blue block leading-none">
                  SITÉRMICA
                </span>
                <span className="text-[0.6rem] font-bold text-technical-green uppercase tracking-widest hidden sm:block mt-1">
                  Eficiencia Energética
                </span>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-industrial-blue transition-colors">Inicio</Link>
            <Link href="/about" className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-industrial-blue transition-colors">Quiénes somos</Link>
            <Link href="/services" className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-industrial-blue transition-colors">Servicios</Link>
            <Link href="/capabilities" className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-industrial-blue transition-colors">Capacidades</Link>
            <Link href="/portfolio" className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-industrial-blue transition-colors">Portafolio</Link>
            <Link href="/contact" className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-industrial-blue transition-colors">Contacto</Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Link href="/contact" className="bg-industrial-blue hover:bg-industrial-blue-light text-white px-5 py-2.5 rounded-sm text-sm font-bold transition-colors shadow-sm">
              Solicitar cotización
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-industrial-blue focus:outline-none"
            >
              {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-sm absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link href="/" className="block px-3 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-industrial-blue rounded-sm" onClick={() => setIsMenuOpen(false)}>Inicio</Link>
            <Link href="/about" className="block px-3 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-industrial-blue rounded-sm" onClick={() => setIsMenuOpen(false)}>Quiénes somos</Link>
            <Link href="/services" className="block px-3 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-industrial-blue rounded-sm" onClick={() => setIsMenuOpen(false)}>Servicios</Link>
            <Link href="/capabilities" className="block px-3 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-industrial-blue rounded-sm" onClick={() => setIsMenuOpen(false)}>Capacidades</Link>
            <Link href="/portfolio" className="block px-3 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-industrial-blue rounded-sm" onClick={() => setIsMenuOpen(false)}>Portafolio</Link>
            <Link href="/contact" className="block px-3 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-industrial-blue rounded-sm" onClick={() => setIsMenuOpen(false)}>Contacto</Link>
            <div className="pt-4 px-3">
              <Link href="/contact" className="w-full block text-center bg-industrial-blue hover:bg-industrial-blue-light text-white px-5 py-3 rounded-sm text-sm font-bold transition-colors shadow-sm" onClick={() => setIsMenuOpen(false)}>
                Solicitar cotización
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
