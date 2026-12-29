/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import QuizSection from './components/QuizSection';
import InteractiveSandbox from './components/InteractiveSandbox';
import ALUSimulator from './components/ALUSimulator';
import TheorySection from './components/TheorySection';
import { 
  Sliders, 
  Cpu, 
  BookOpen, 
  HelpCircle,
  Binary
} from 'lucide-react';

export default function App() {
  const [activeNavTab, setActiveNavTab] = useState<'QUIZ' | 'SANDBOX' | 'ALU' | 'THEORY'>('THEORY');

  return (
    <div className="min-h-screen bg-[#050505] text-[#d1d5db] antialiased font-sans flex flex-col" id="app_root">
      
      {/* Top Header Navigation bar */}
      <header className="bg-[#0a0a0a] border-b border-[#1f2937] sticky top-0 z-40" id="app_header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex flex-col sm:flex-row items-center justify-between gap-4 py-2 sm:py-0">
          
          {/* Logo & Subject */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#3b82f6] rounded-xl flex items-center justify-center font-mono font-bold text-black shadow-md shadow-[#3b82f6]/20" id="main_logo_icon">
                01
              </div>
              <div>
                <h1 className="font-display font-semibold text-base sm:text-lg tracking-tight text-white flex items-center gap-1.5 leading-none">
                  Sistemas Binarios <span className="text-[#6b7280] font-normal font-sans">/ Complemento a dos</span>
                </h1>
                <span className="text-[10px] font-mono tracking-widest text-[#3b82f6] uppercase font-semibold block mt-1">
                  Arquitectura de Computadoras ➔ UTN FRRe
                </span>
              </div>
            </div>
          </div>

          {/* Horizontal Top Navigation Menu (Teoría -> Lab de Pasos -> Simulador ALU -> Cuestionario) */}
          <nav className="flex items-center gap-1.5 bg-[#050505] p-1.5 rounded-2xl border border-[#1f2937] overflow-x-auto max-w-full" id="top_horizontal_nav">
            <button
              onClick={() => setActiveNavTab('THEORY')}
              className={`px-4 py-2 text-xs font-sans font-bold rounded-xl transition-all flex items-center gap-2 whitespace-nowrap ${
                activeNavTab === 'THEORY'
                  ? 'bg-[#3b82f6] text-black shadow-sm font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-[#111827]'
              }`}
            >
              <BookOpen className="w-4 h-4 flex-shrink-0" />
              Teoría y Apuntes
            </button>
            <button
              onClick={() => setActiveNavTab('SANDBOX')}
              className={`px-4 py-2 text-xs font-sans font-bold rounded-xl transition-all flex items-center gap-2 whitespace-nowrap ${
                activeNavTab === 'SANDBOX'
                  ? 'bg-[#3b82f6] text-black shadow-sm font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-[#111827]'
              }`}
            >
              <Sliders className="w-4 h-4 flex-shrink-0" />
              Laboratorio de Pasos
            </button>
            <button
              onClick={() => setActiveNavTab('ALU')}
              className={`px-4 py-2 text-xs font-sans font-bold rounded-xl transition-all flex items-center gap-2 whitespace-nowrap ${
                activeNavTab === 'ALU'
                  ? 'bg-[#3b82f6] text-black shadow-sm font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-[#111827]'
              }`}
            >
              <Cpu className="w-4 h-4 flex-shrink-0" />
              Simulador ALU (Sumas)
            </button>
            <button
              onClick={() => setActiveNavTab('QUIZ')}
              className={`px-4 py-2 text-xs font-sans font-bold rounded-xl transition-all flex items-center gap-2 whitespace-nowrap ${
                activeNavTab === 'QUIZ'
                  ? 'bg-[#3b82f6] text-black shadow-sm font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-[#111827]'
              }`}
            >
              <HelpCircle className="w-4 h-4 flex-shrink-0" />
              Cuestionario
            </button>
          </nav>

        </div>
      </header>

      {/* Main Container Dashboard */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="app_main">
        <div className="w-full" id="active_tab_content_wrapper">
          {activeNavTab === 'THEORY' && (
            <div className="space-y-6 animate-fadeIn">
              <TheorySection />
            </div>
          )}

          {activeNavTab === 'SANDBOX' && (
            <div className="space-y-6 animate-fadeIn">
              <InteractiveSandbox />
            </div>
          )}

          {activeNavTab === 'ALU' && (
            <div className="space-y-6 animate-fadeIn">
              <ALUSimulator />
            </div>
          )}

          {activeNavTab === 'QUIZ' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-[#0a0a0a] border border-[#1f2937] rounded-2xl p-6 shadow-sm relative overflow-hidden">
                <div className="relative z-10 space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#1e293b] text-[#60a5fa] text-[10px] font-bold tracking-widest uppercase border border-[#3b82f6]/20">
                    Prácticas Binarias Activas
                  </span>
                  <h2 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-white">Cuestionario de Complemento a Dos</h2>
                  <p className="text-slate-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
                    Responde preguntas sobre representación, inversión, rangos y desbordamientos (overflow). Utiliza el Laboratorio y el Simulador ALU del menú superior si necesitas consultar cálculos de apoyo.
                  </p>
                </div>
                <div className="absolute right-0 bottom-0 opacity-10 translate-x-4 translate-y-4 pointer-events-none font-mono text-[120px] font-bold select-none text-[#3b82f6]">
                  01
                </div>
              </div>

              <QuizSection />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] border-t border-[#1f2937] py-6 mt-12 text-center text-[11px] uppercase tracking-widest text-[#4b5563] font-mono" id="app_footer">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p style={{ color: '#f0f5ff' }}>Desarrollado con AI Studio por Ing. Rodrigo Vigil para cátedra de Arquitectura de Computadoras de la UTN FRRe.</p>
        </div>
      </footer>

    </div>
  );
}
