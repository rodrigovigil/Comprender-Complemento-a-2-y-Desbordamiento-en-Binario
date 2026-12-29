/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { BookOpen, Compass, AlertTriangle, Layers, Zap } from 'lucide-react';

export default function TheorySection() {
  return (
    <div className="space-y-8" id="theory_container">
      {/* Hero Header */}
      <div className="border border-[#1f2937] rounded-xl p-6 bg-gradient-to-br from-[#0c0c0e] via-[#080808] to-[#050505]">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-[#3b82f6] text-black p-1.5 rounded-lg font-bold">
            <BookOpen className="w-5 h-5 text-black" id="theory_icon_book" />
          </div>
          <span className="text-sm font-semibold tracking-wider text-[#3b82f6] uppercase font-mono">Unidades I & II</span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white font-sans mb-3">
          Aritmética Binaria y Representación de Números con Signo
        </h2>
        <p className="text-[#94a3b8] text-base leading-relaxed max-w-3xl">
          ¿Cómo logra un procesador, compuesto únicamente de interruptores de encendido y apagado (1/0),
          manejar restas y números negativos sin duplicar la complejidad de su diseño de circuitos?
          Aquí radica la belleza del <strong className="text-[#3b82f6]">Complemento a la Base</strong>.
        </p>
      </div>

      {/* Grid of Concepts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Concept 1 */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ duration: 0.2 }}
          className="bg-[#0a0a0a] border border-[#1f2937] rounded-xl p-6 shadow-sm hover:border-[#3b82f6]/45 hover:shadow-lg hover:shadow-[#3b82f6]/5 transition-all"
          id="theory_card_1"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#0f172a] text-[#3b82f6] rounded-xl">
              <Compass className="w-6 h-6" id="theory_icon_compass" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-lg text-white mb-2">1. El Concepto: ¿Qué es el Complemento?</h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed mb-4">
                El complemento a la base <code className="bg-[#050505] px-1.5 py-0.5 rounded text-[#60a5fa] border border-[#1f2937] font-mono text-xs">r</code> de un número <code className="bg-[#050505] px-1.5 py-0.5 rounded text-[#60a5fa] border border-[#1f2937] font-mono text-xs">N</code> con <code className="bg-[#050505] px-1.5 py-0.5 rounded text-[#60a5fa] border border-[#1f2937] font-mono text-xs">n</code> dígitos se define matemáticamente como:
              </p>
              <div className="bg-[#050505] border border-[#1f2937] p-4 rounded-xl text-center mb-4">
                <span className="font-mono text-xl font-bold text-white tracking-wider">r^n - N</span>
              </div>
              <p className="text-[#94a3b8] text-sm leading-relaxed">
                Este valor es el "ingrediente" que le falta al número para provocar un desbordamiento controlado que lo reinicie a cero.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Concept 2 */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ duration: 0.2 }}
          className="bg-[#0a0a0a] border border-[#1f2937] rounded-xl p-6 shadow-sm hover:border-[#3b82f6]/45 hover:shadow-lg hover:shadow-[#3b82f6]/5 transition-all"
          id="theory_card_2"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#451a03] text-amber-400 rounded-xl">
              <Layers className="w-6 h-6" id="theory_icon_odometer" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-lg text-white mb-2">La Analogía del Cuentakilómetros</h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed mb-2">
                Imagina un odómetro de 3 dígitos (rango <code className="font-mono bg-[#18110a] text-amber-300 border border-amber-900/30 px-1 py-0.5 rounded text-xs">000</code> a <code className="font-mono bg-[#18110a] text-amber-300 border border-amber-900/30 px-1 py-0.5 rounded text-xs">999</code>).
              </p>
              <p className="text-[#94a3b8] text-sm leading-relaxed">
                Si el auto marca <code className="font-bold text-white">995</code> y avanza 5 kilómetros de golpe, el odómetro llega a 1000, pero al carecer de un cuarto dígito físico, se "desborda" y marca <code className="font-mono font-bold text-[#60a5fa]">000</code>.
              </p>
              <div className="mt-3 bg-[#18110a] border-l-4 border-amber-500 rounded-r-xl p-3 text-xs leading-relaxed text-amber-200 font-mono">
                995 + 5 = 1000 ➔ (desborda) ➔ 000.<br/>
                Por lo tanto, "005" actúa como el número negativo "-995" respecto a la base.
              </div>
            </div>
          </div>
        </motion.div>

        {/* Concept 3 */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ duration: 0.2 }}
          className="bg-[#0a0a0a] border border-[#1f2937] rounded-xl p-6 shadow-sm hover:border-[#3b82f6]/45 hover:shadow-lg hover:shadow-[#3b82f6]/5 transition-all"
          id="theory_card_3"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#022c22] text-emerald-400 rounded-xl">
              <Zap className="w-6 h-6" id="theory_icon_zap" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-lg text-white mb-2">2. El "Bit de Signo" (MSB)</h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed">
                En lugar de alterar el hardware con símbolos complejos (+ y -), los sistemas digitales modernos asignan la polaridad al bit más a la izquierda, llamado <strong>Bit Más Significativo (MSB)</strong>:
              </p>
              <div className="grid grid-cols-2 gap-3 mt-4 text-center">
                <div className="bg-[#022c22]/30 border border-emerald-900/40 rounded-lg p-2.5">
                  <div className="text-xs text-[#94a3b8] font-mono mb-1">Si MSB = 0</div>
                  <div className="text-sm font-bold text-emerald-400 font-sans">Positivo o Cero</div>
                </div>
                <div className="bg-[#4c0519]/30 border border-rose-900/45 rounded-lg p-2.5">
                  <div className="text-xs text-[#94a3b8] font-mono mb-1">Si MSB = 1</div>
                  <div className="text-sm font-bold text-rose-400 font-sans">Negativo</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Concept 4 */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ duration: 0.2 }}
          className="bg-[#0a0a0a] border border-[#1f2937] rounded-xl p-6 shadow-sm hover:border-[#3b82f6]/45 hover:shadow-lg hover:shadow-[#3b82f6]/5 transition-all"
          id="theory_card_4"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#0f172a] text-[#3b82f6] rounded-xl">
              <BookOpen className="w-6 h-6" id="theory_icon_recipe" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-lg text-white mb-2">3. La Receta del Algoritmo</h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed">
                Para representar un número negativo (ejemplo: <strong className="text-white">-25</strong>) en un sistema de 8 bits en Complemento a 2:
              </p>
              <ol className="list-decimal text-xs text-slate-300 space-y-2 mt-3 pl-4">
                <li>
                  <strong>Decimal positivo:</strong> escribe el valor absoluto (25) en binario de 8 bits: <code className="font-mono bg-[#050505] px-1.5 py-0.5 rounded text-[#60a5fa] border border-[#1f2937] text-[11px]">00011001</code>
                </li>
                <li>
                  <strong>Invertir (Complemento a 1):</strong> cambia ceros por unos y viceversa: <code className="font-mono bg-[#050505] px-1.5 py-0.5 rounded text-[#60a5fa] border border-[#1f2937] text-[11px]">11100110</code>
                </li>
                <li>
                  <strong>Suma 1 (Complemento a 2):</strong> suma un uno binario al resultado anterior: <code className="font-mono bg-[#111827] text-emerald-450 px-1.5 py-0.5 rounded text-[11px] border border-emerald-900/30">11100111</code>
                </li>
              </ol>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bit Ranges Reference Table */}
      <div className="bg-[#0a0a0a] border border-[#1f2937] rounded-xl p-6 shadow-sm" id="theory_ranges_block">
        <h3 className="font-sans font-bold text-lg text-white mb-2">Rangos Exclusivos de Valores</h3>
        <p className="text-[#94a3b8] text-sm leading-relaxed mb-4 text-balance">
          Debido a que el cero (<code className="font-mono bg-[#050505] text-[#60a5fa] px-1 rounded-sm">00000000</code>) tiene el bit de signo en 0, la mitad superior de las combinaciones tiene espacio para un número positivo menos. ¡Por ello, el rango de valores negativos es siempre una unidad más amplio!
          La fórmula general es <code className="font-mono bg-[#050505] text-emerald-400 p-1 rounded font-bold">[-2^(n-1), 2^(n-1) - 1]</code>:
        </p>
        <div className="overflow-x-auto rounded-xl border border-[#1f2937]" id="ranges_table_wrapper">
          <table className="w-full text-left text-sm border-collapse" id="ranges_table">
            <thead>
              <tr className="bg-[#050505] text-[#94a3b8] font-mono text-xs border-b border-[#1f2937]">
                <th className="p-3 font-semibold">Bits (n)</th>
                <th className="p-3 font-semibold">Fórmula de Rango</th>
                <th className="p-3 font-semibold text-right">Rango Representable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f2937] font-sans text-slate-350">
              <tr>
                <td className="p-3 font-mono font-bold text-[#3b82f6]">4 bits</td>
                <td className="p-3 text-xs text-slate-500 font-mono">[-2^3, 2^3 - 1]</td>
                <td className="p-3 text-right font-mono font-medium text-white">[-8, 7]</td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-bold text-[#3b82f6]">8 bits</td>
                <td className="p-3 text-xs text-slate-500 font-mono">[-2^7, 2^7 - 1]</td>
                <td className="p-3 text-right font-mono font-medium text-[#3b82f6] font-bold">[-128, 127]</td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-bold text-[#3b82f6]">16 bits</td>
                <td className="p-3 text-xs text-slate-500 font-mono">[-2^15, 2^15 - 1]</td>
                <td className="p-3 text-right font-mono font-medium text-white">[-32,768, 32,767]</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Case Study Section / Real-World Alert */}
      <div className="bg-rose-950/20 border border-rose-905/40 rounded-xl p-6 flex flex-col md:flex-row gap-4 items-start" id="case_study_card">
        <div className="p-3 bg-rose-650 text-white rounded-xl flex-shrink-0 animate-pulse">
          <AlertTriangle className="w-6 h-6 text-rose-300" id="case_study_danger_icon" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase font-mono text-rose-400 tracking-wider">Estudio de Caso Real: El Error de la Aeronave</span>
          <h4 className="font-sans font-bold text-base text-white">
            ¿Por qué un desbordamiento lógico (Overflow) puede ser catastrófico?
          </h4>
          <p className="text-slate-350 text-sm leading-relaxed text-pretty">
            En un sistema automatizado de aviación real, la velocidad horizontal del avión se medía en un registro de <strong>16 bits con signo</strong> en Complemento a 2. El valor máximo posible a procesar era <strong>32,767</strong>. 
            Cuando la aceleración superó este récord, el registro sumó 1 de forma digital, desbordándose circularmente hacia el bit de signo (MSB = 1), interpretando de golpe una velocidad negativa extrema de <strong>-32,768</strong>. 
            El software de control, creyendo que el avión retrocedía descontroladamente a velocidad supersónica, aplicó frenos hidráulicos extremos, provocando un fallo total en la aeronave.
          </p>
          <div className="pt-2">
            <span className="text-xs bg-[#4c0519]/40 border border-rose-950 text-rose-400 px-2.5 py-1 rounded font-mono font-semibold inline-block">
              Lección técnica: Programar sabiendo elegir las dimensiones correctas de variables es crucial.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
