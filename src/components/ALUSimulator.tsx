/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { BitWidth } from '../types';
import { 
  getBitRange, 
  performBinaryAddition 
} from '../utils/binaryUtils';
import { Cpu, AlertOctagon, CheckCircle2, ArrowRight, HelpCircle } from 'lucide-react';

export default function ALUSimulator() {
  const [bits, setBits] = useState<BitWidth>(8);
  const [valA, setValA] = useState<number>(15);
  const [valB, setValB] = useState<number>(7);
  const [operation, setOperation] = useState<'ADD' | 'SUB'>('ADD');

  const [textA, setTextA] = useState<string>('15');
  const [textB, setTextB] = useState<string>('7');

  const { min, max } = getBitRange(bits);

  // Asegurar límites según el selector de bits
  const safeA = Math.max(min, Math.min(max, valA));
  const safeB = Math.max(min, Math.min(max, valB));

  // Para restar A - B, sumamos A + (-B)
  const actualOperandB = operation === 'ADD' ? safeB : -safeB;
  const clampedOperandB = Math.max(min, Math.min(max, actualOperandB));
  const result = performBinaryAddition(safeA, clampedOperandB, bits);

  return (
    <div className="bg-[#0a0a0a] border border-[#1f2937] rounded-2xl p-6 shadow-sm space-y-6" id="alu_container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1f2937] pb-4" id="alu_header">
        <div>
          <h3 className="font-sans font-bold text-lg text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#3b82f6] animate-pulse" id="alu_header_icon" />
            Simulador de ALU: Resta y Desbordamiento
          </h3>
          <p className="text-[#6b7280] text-xs mt-0.5">
            Descubre cómo el procesador realiza restas usando solo sumadores físicos y detecta desbordamientos en tiempo real.
          </p>
        </div>

        {/* Bit width selector */}
        <div className="flex items-center gap-2" id="alu_bit_width_wrapper">
          <span className="text-[10px] font-mono font-bold text-[#6b7280]">REGISTRO:</span>
          <div className="inline-flex bg-[#050505] p-1 rounded-xl border border-[#1f2937]" id="alu_bit_selector">
            {([4, 8, 16] as BitWidth[]).map((w) => (
              <button
                key={w}
                onClick={() => {
                  setBits(w);
                  const r = getBitRange(w);
                  const newA = Math.max(r.min, Math.min(r.max, valA));
                  const newB = Math.max(r.min, Math.min(r.max, valB));
                  setValA(newA);
                  setValB(newB);
                  setTextA(newA.toString());
                  setTextB(newB.toString());
                }}
                className={`px-3 py-1 text-xs font-mono font-bold rounded-lg transition-all ${
                  bits === w
                    ? 'bg-[#3b82f6] text-black shadow-sm font-bold'
                    : 'text-slate-400 hover:bg-[#111827] hover:text-white'
                }`}
              >
                {w} bits
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Operands Interface Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="alu_grid_inputs">
        {/* Input sliders and text boxes */}
        <div className="space-y-5" id="alu_inputs">
          
          {/* Operando A */}
          <div className="space-y-2 bg-[#050505] p-4 rounded-2xl border border-[#1f2937]">
            <div className="flex justify-between items-center text-xs text-slate-300 font-sans font-semibold">
              <span>Operando A (Decimal):</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-slate-500">Rango: [{min}, {max}]</span>
                <input
                  type="text"
                  value={textA}
                  onChange={(e) => {
                    const raw = e.target.value;
                    setTextA(raw);
                    if (raw !== '' && raw !== '-') {
                      const n = parseInt(raw, 10);
                      if (!isNaN(n)) {
                        setValA(n);
                      }
                    }
                  }}
                  className="w-16 px-2 py-1 bg-[#0f172a] border border-[#1e293b] text-white font-mono text-xs font-bold rounded text-center focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
                />
              </div>
            </div>
            <input
              type="range"
              min={min}
              max={max}
              value={safeA}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                setValA(v);
                setTextA(v.toString());
              }}
              className="w-full h-1.5 bg-[#1e293b] rounded-lg appearance-none cursor-pointer accent-[#3b82f6]"
            />
          </div>

          {/* Operando B */}
          <div className="space-y-2 bg-[#050505] p-4 rounded-2xl border border-[#1f2937]">
            <div className="flex justify-between items-center text-xs text-slate-300 font-sans font-semibold">
              <span>Operando B (Decimal):</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-slate-500">Rango: [{min}, {max}]</span>
                <input
                  type="text"
                  value={textB}
                  onChange={(e) => {
                    const raw = e.target.value;
                    setTextB(raw);
                    if (raw !== '' && raw !== '-') {
                      const n = parseInt(raw, 10);
                      if (!isNaN(n)) {
                        setValB(n);
                      }
                    }
                  }}
                  className="w-16 px-2 py-1 bg-[#0f172a] border border-[#1e293b] text-white font-mono text-xs font-bold rounded text-center focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
                />
              </div>
            </div>
            <input
              type="range"
              min={min}
              max={max}
              value={safeB}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                setValB(v);
                setTextB(v.toString());
              }}
              className="w-full h-1.5 bg-[#1e293b] rounded-lg appearance-none cursor-pointer accent-[#3b82f6]"
            />
          </div>

          {/* Operation type toggles */}
          <div className="pt-1">
            <span className="text-[10px] font-mono font-bold text-[#6b7280] uppercase tracking-widest block mb-2">OPERACIÓN DE LA ALU:</span>
            <div className="grid grid-cols-2 gap-3" id="operation_toggles">
              <button
                onClick={() => setOperation('ADD')}
                className={`py-2 px-3 text-xs font-sans font-medium rounded-xl border transition-all flex items-center justify-center gap-2 ${
                  operation === 'ADD'
                    ? 'bg-[#3b82f6] text-black border-[#3b82f6] shadow-sm font-bold'
                    : 'bg-[#0a0a0a] text-slate-400 border-[#1f2937] hover:bg-[#111827] hover:text-white'
                }`}
              >
                Suma: A + B
              </button>
              <button
                onClick={() => setOperation('SUB')}
                className={`py-2 px-3 text-xs font-sans font-medium rounded-xl border transition-all flex items-center justify-center gap-2 ${
                  operation === 'SUB'
                    ? 'bg-[#3b82f6] text-black border-[#3b82f6] shadow-sm font-bold'
                    : 'bg-[#0a0a0a] text-slate-400 border-[#1f2937] hover:bg-[#111827] hover:text-white'
                }`}
              >
                Resta: A - B
              </button>
            </div>
          </div>
        </div>

        {/* Reduction Explanation Box */}
        <div className="bg-[#050505] rounded-2xl p-5 border border-[#1f2937] flex flex-col justify-between" id="alu_math_bridge">
          <div>
            <span className="text-xs font-mono font-bold text-[#3b82f6] uppercase tracking-wider block">Conversión de la Operación</span>
            
            {operation === 'SUB' ? (
              <div className="mt-3 space-y-2">
                <p className="text-white font-sans text-sm font-semibold">
                  La resta se transforma en suma: <br />
                  <code className="text-lg font-mono text-[#60a5fa]">{safeA} - ({safeB}) ➔ {safeA} + ({clampedOperandB})</code>
                </p>
                <p className="text-[#94a3b8] text-xs text-balance leading-relaxed">
                  El procesador convierte el sustraendo <strong className="text-slate-350">{safeB}</strong> en su negativo calculando su Complemento a 2 (<strong className="text-slate-350 font-mono">{result.binaryB}</strong>). De este modo, la máquina solo implementa sumadores físicos.
                </p>
              </div>
            ) : (
              <div className="mt-3 space-y-2">
                <p className="text-white font-sans text-sm font-semibold">
                  Suma ordinaria directa en binario: <br />
                  <code className="text-lg font-mono text-[#60a5fa]">{safeA} + ({clampedOperandB})</code>
                </p>
                <p className="text-[#94a3b8] text-xs text-balance leading-relaxed">
                  Se suman los códigos binarios con signo de ambos operandos en el sistema. El acarreo que sobresale del registro por la izquierda simplemente se descarta.
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-[#1f2937] flex items-center justify-between text-xs font-mono text-[#6b7280] overflow-x-auto">
            <span>A = {result.binaryA}</span>
            <span>B = {result.binaryB}</span>
          </div>
        </div>
      </div>

      {/* Grid Bit Addition Output (the actual paper-like ALU layout) */}
      <div className="bg-[#050505] rounded-2xl p-6 border border-[#1f2937] space-y-4" id="alu_visual_grid">
        <h4 className="text-xs font-bold font-mono text-[#6b7280] uppercase tracking-widest">Aritmética Bit a Bit en el Canal de Datos</h4>
        
        {/* Binary addition spreadsheet table */}
        <div className="flex justify-center py-2 overflow-x-auto min-w-full">
          <div className="font-mono text-base inline-block">
            {/* Carrying row */}
            <div className="flex justify-end gap-1 mb-1 text-slate-400 font-mono text-xs text-right pr-2">
              <span className="w-18 text-left text-[#6b7280] font-sans font-semibold">ACARREOS</span>
              {/* Carry bits from left to right */}
              {result.carries.slice(0, bits).map((c, idx) => (
                <span 
                  key={idx} 
                  className={`w-7 text-center rounded text-xs py-0.5 font-bold ${
                    c === 1 ? 'bg-[#451a03] text-amber-400 border border-amber-900/50' : 'text-slate-600'
                  }`}
                >
                  {c}
                </span>
              ))}
              <span className="w-7"></span> {/* Spacer for negative label or sign */}
            </div>

            {/* A Operando row */}
            <div className="flex justify-end gap-1 mb-1 font-mono pr-2">
              <span className="w-18 text-xs text-slate-400 font-sans self-center font-semibold">VALOR A ({safeA})</span>
              {result.binaryA.split('').map((bit, idx) => (
                <span 
                  key={idx} 
                  className={`w-7 text-center py-1 rounded font-bold text-xs sm:text-sm ${
                    idx === 0 ? 'bg-[#1f2937] text-white font-extrabold border-b-2 border-slate-500' : 'bg-[#0f172a] text-[#d1d5db] border border-[#1e293b]'
                  }`}
                >
                  {bit}
                </span>
              ))}
              <span className="w-7 text-[11px] font-sans text-slate-400 self-center pl-1">A</span>
            </div>

            {/* B Operando row */}
            <div className="flex justify-end gap-1 mb-2 font-mono pr-2">
              <span className="w-18 text-xs text-slate-400 font-sans self-center font-semibold">
                VALOR B ({clampedOperandB})
              </span>
              {result.binaryB.split('').map((bit, idx) => (
                <span 
                  key={idx} 
                  className={`w-7 text-center py-1 rounded font-bold text-xs sm:text-sm ${
                    idx === 0 ? 'bg-[#1f2937] text-white font-extrabold border-b-2 border-slate-500' : 'bg-[#0f172a] text-[#d1d5db] border border-[#1e293b]'
                  }`}
                >
                  {bit}
                </span>
              ))}
              <span className="w-7 text-[10px] font-sans text-slate-400 self-center pl-1 font-bold">+</span>
            </div>

            {/* Divider */}
            <div className="border-t-2 border-[#1f2937] my-2 pr-2"></div>

            {/* Sum result row */}
            <div className="flex justify-end gap-1 font-mono pr-2">
              <span className="w-18 text-xs text-[#94a3b8] font-sans self-center font-bold">ALU SUMA</span>
              {result.sumBinary.split('').map((bit, idx) => (
                <span 
                  key={idx} 
                  className={`w-7 text-center py-1.5 rounded font-bold text-xs sm:text-sm ${
                    idx === 0 
                      ? result.hasOverflow
                        ? 'bg-rose-600 text-white font-extrabold'
                        : 'bg-[#3b82f6] text-black font-extrabold'
                      : 'bg-[#111827] text-[#d1d5db] border border-[#1e293b] font-bold'
                  }`}
                >
                  {bit}
                </span>
              ))}
              <span className="w-7 text-[11px] font-sans text-[#3b82f6] self-center pl-1 font-bold">Res</span>
            </div>

            {/* Carry out overflow bit display (if 9th bit) */}
            {result.carries[0] === 1 && (
              <div className="text-right text-[10px] text-[#6b7280] font-sans mt-2 pr-10">
                ⚠️ El bit extra de acarreo final se <span className="bg-[#050505] px-1 py-0.5 rounded text-[#94a3b8] border border-[#1f2937] font-mono">descarta</span> porque excede los {bits} bits físicos de almacenamiento.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Diagnostic & Overflow card */}
      <div 
        className={`rounded-2xl p-5 border flex flex-col sm:flex-row gap-4 items-start ${
          result.hasOverflow
            ? 'bg-rose-950/30 border-rose-900/40 text-rose-100'
            : 'bg-emerald-950/30 border-emerald-900/40 text-emerald-100'
        }`}
        id="alu_diagnostic_card"
      >
        <div className={`p-3 rounded-xl flex-shrink-0 ${
          result.hasOverflow ? 'bg-rose-600 text-white animate-bounce' : 'bg-emerald-600 text-white'
        }`}>
          {result.hasOverflow ? (
            <AlertOctagon className="w-6 h-6" id="alu_diag_err" />
          ) : (
            <CheckCircle2 className="w-6 h-6" id="alu_diag_ok" />
          )}
        </div>

        <div className="space-y-1">
          <span className="text-xs font-mono font-bold tracking-wider uppercase opacity-80 block">
            DIAGNÓSTICO ARITMÉTICO DE DESBORDAMIENTO (OVERFLOW)
          </span>
          <h4 className="font-sans font-bold text-base text-white">
            {result.hasOverflow 
              ? '⚠️ ¡DESBORDAMIENTO DETECTADO!' 
              : '✅ Operación Aritmética Correcta (Sin Desbordamiento)'
            }
          </h4>
          <p className="text-slate-350 text-sm leading-relaxed text-pretty">
            {result.hasOverflow ? (
              <>
                El resultado matemático real de la operación es <strong>{result.decimalSumReal}</strong>, pero el registro de {bits} bits solo puede representar valores entre <strong>[{min} y {max}]</strong>. 
                Debido a esto, la suma desbordó e interpretó físicamente <strong>{result.decimalSumTwoComplement}</strong> en los registros de memoria. 
                <br/>
                <span className="text-rose-400 font-bold block mt-2 text-xs">
                  Regla de la ALU: Al sumar two números del mismo signo, si el código resultante tiene el bit de signo opuesto (como sumando positivos y obteniendo MSB=1), ¡hay desbordamiento!
                </span>
              </>
            ) : (
              <>
                El resultado real matemático es <strong>{result.decimalSumReal}</strong>, el cual se puede representar perfectamente dentro del rango de {bits} bits (<strong>[{min} a {max}]</strong>).
                Los registros guardan y recuperan la información de manera fidedigna e integrada.
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
