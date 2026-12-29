/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { BitWidth } from '../types';
import { 
  getConversionSteps, 
  getReverseConversionSteps, 
  getBitRange, 
  twoComplementToDecimal 
} from '../utils/binaryUtils';
import { Sliders, HelpCircle, Binary, Code, CornerDownRight } from 'lucide-react';

export default function InteractiveSandbox() {
  const [bitWidth, setBitWidth] = useState<BitWidth>(8);
  const [decInput, setDecInput] = useState<string>('-12');
  const [activeTab, setActiveTab] = useState<'decToBin' | 'binToDec'>('decToBin');
  const [binInput, setBinInput] = useState<string>('11110100');

  const { min, max } = getBitRange(bitWidth);
  const numericDec = parseInt(decInput, 10);
  const isValidDec = !isNaN(numericDec);
  const isOutOfRange = isValidDec && (numericDec < min || numericDec > max);

  // Safe parameters to prevent rendering crash loops
  const safeDec = isValidDec ? Math.max(min, Math.min(max, numericDec)) : 0;
  const steps = getConversionSteps(safeDec, bitWidth);

  // Binary input cleanup helper
  const handleBinStringInput = (raw: string) => {
    const cleaned = raw.replace(/[^01]/g, '').slice(0, bitWidth);
    setBinInput(cleaned);
  };

  // Pads or truncates binInput if we change bitWidth
  const currentBinOfCorrectLength = binInput.padStart(bitWidth, '0').slice(-bitWidth);
  const revSteps = getReverseConversionSteps(currentBinOfCorrectLength);

  return (
    <div className="bg-[#0a0a0a] border border-[#1f2937] rounded-2xl p-6 shadow-sm space-y-6" id="sandbox_container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1f2937] pb-4" id="sandbox_header">
        <div>
          <h3 className="font-sans font-bold text-lg text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#3b82f6]" id="sandbox_header_icon" />
            Laboratorio de Conversión Paso a Paso
          </h3>
          <p className="text-[#6b7280] text-xs mt-0.5">
            Examina cómo se comportan los bits en tiempo real y usa esta calculadora como apoyo para el cuestionario.
          </p>
        </div>

        {/* Bit selector */}
        <div className="flex items-center gap-2" id="sandbox_bit_selector_wrapper">
          <span className="text-xs font-mono font-bold text-[#6b7280]">REGISTRO:</span>
          <div className="inline-flex bg-[#050505] p-1 rounded-xl border border-[#1f2937]" id="sandbox_bit_selector">
            {([4, 8, 16] as BitWidth[]).map((w) => (
              <button
                key={w}
                onClick={() => {
                  setBitWidth(w);
                  setBinInput((prev) => prev.padStart(w, '0').slice(-w));
                  // Ajustar entrada decimal si queda por fuera
                  const r = getBitRange(w);
                  const currentN = parseInt(decInput, 10);
                  if (!isNaN(currentN)) {
                     if (currentN < r.min) setDecInput(r.min.toString());
                     if (currentN > r.max) setDecInput(r.max.toString());
                  }
                }}
                className={`px-3 py-1 text-xs font-mono font-bold rounded-lg transition-all ${
                  bitWidth === w
                    ? 'bg-[#3b82f6] text-black shadow-sm'
                    : 'text-slate-400 hover:bg-[#111827] hover:text-white'
                }`}
              >
                {w} bits
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#1f2937] pb-2" id="sandbox_tabs">
        <button
          onClick={() => setActiveTab('decToBin')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'decToBin'
              ? 'bg-[#0f172a] text-[#60a5fa] border border-[#1e293b] font-bold'
              : 'text-slate-400 hover:text-white hover:bg-[#111827]'
          }`}
        >
          Decimal ➔ Complemento a 2
        </button>
        <button
          onClick={() => setActiveTab('binToDec')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'binToDec'
              ? 'bg-[#0f172a] text-[#60a5fa] border border-[#1e293b] font-bold'
              : 'text-slate-400 hover:text-white hover:bg-[#111827]'
          }`}
        >
          Complemento a 2 ➔ Decimal
        </button>
      </div>

      {/* Tab: Decimal to Binary */}
      {activeTab === 'decToBin' && (
        <div className="space-y-6" id="sandbox_dec_to_bin_tab">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Input Decimal */}
            <div className="md:col-span-1 space-y-2">
              <label className="text-xs font-semibold uppercase font-sans text-[#6b7280] tracking-wider block">
                Número Decimal con Signo (N)
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={decInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '' || val === '-' || !isNaN(Number(val))) {
                      setDecInput(val);
                    }
                  }}
                  placeholder="Ej: -25"
                  className={`w-full font-mono text-lg font-bold px-3 py-2 bg-[#0f172a] text-white focus:outline-none focus:ring-2 focus:ring-[#3b82f6] border rounded-xl ${
                    isOutOfRange ? 'border-rose-800 bg-rose-950/40 text-rose-200' : 'border-[#1e293b]'
                  }`}
                />
              </div>
              <div className="text-[11px] text-slate-400 leading-relaxed font-sans">
                Rango permitido para <strong>{bitWidth} bits</strong>:<br/>
                <code className="font-mono bg-[#050505] text-[#3b82f6] p-0.5 rounded text-[10px]/none inline-block mt-1">[{min} , {max}]</code>
              </div>

              {/* Range Status */}
              {isOutOfRange && (
                <div className="text-rose-450 text-xs font-semibold flex items-center gap-1.5 bg-rose-950/35 p-2.5 border border-rose-900/40 rounded-lg">
                  <span>¡Fuera de límites! Se limitó a {safeDec}.</span>
                </div>
              )}
            </div>

            {/* Binary Blocks Visualization */}
            <div className="md:col-span-2 bg-[#050505] rounded-2xl p-4 flex flex-col justify-between border border-[#1f2937]">
              <div>
                <span className="text-xs font-semibold text-[#6b7280] uppercase font-mono tracking-wider">Celdas de Registro Resultantes</span>
                <div className="flex flex-wrap gap-1.5 mt-3 font-mono" id="sandbox_bit_row">
                  {steps.twoComplement.split('').map((bit, idx) => {
                    const isSignBit = idx === 0;
                    // Valor posicional
                    const weight = isSignBit 
                      ? -Math.pow(2, bitWidth - 1) 
                      : Math.pow(2, bitWidth - 1 - idx);

                    return (
                      <div 
                        key={idx}
                        className={`flex-1 min-w-[36px] max-w-[64px] border rounded-xl overflow-hidden shadow-sm ${
                          isSignBit 
                            ? bit === '1' 
                              ? 'border-rose-900/40 bg-rose-950/40 text-rose-400' 
                              : 'border-emerald-900/40 bg-emerald-950/40 text-emerald-400'
                            : bit === '1'
                              ? 'border-[#3b82f6]/40 bg-[#0f172a] text-[#3b82f6]'
                              : 'border-[#1e293b] bg-[#0c0c0e] text-slate-500'
                        }`}
                      >
                        {/* Bit value */}
                        <div className="text-center py-2 text-xl font-bold font-mono">
                          {bit}
                        </div>
                        {/* Meta weight */}
                        <div className="bg-[#111827] text-[10px] text-slate-400 text-center py-0.5 border-t border-inherit">
                          {weight > 0 ? `+${weight}` : weight}
                        </div>
                        {/* MSB / LSB marker */}
                        <div className="text-center font-mono text-[8px] text-[#6b7280] py-0.5">
                          {isSignBit ? 'MSB' : idx === bitWidth - 1 ? 'LSB' : `b${bitWidth - 1 - idx}`}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Check Explanation */}
              <div className="mt-4 pt-3 border-t border-[#1f2937] flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-300 gap-2">
                <span className="flex items-center gap-1">
                  <Binary className="w-4 h-4 text-emerald-400 animate-pulse" id="sandbox_calc_icon" />
                  Signo: 
                  <strong className={safeDec < 0 ? "text-rose-400 font-bold" : "text-emerald-400 font-bold"}>
                    {safeDec < 0 ? " MSB = 1 (Negativo)" : " MSB = 0 (Positivo)"}
                  </strong>
                </span>

                <span className="font-mono text-[11px] font-bold text-slate-400">
                  Suma = {steps.twoComplement.split('').reduce((total, bit, idx) => {
                    const isSignBit = idx === 0;
                    const val = parseInt(bit, 10);
                    const weight = isSignBit ? -Math.pow(2, bitWidth - 1) : Math.pow(2, bitWidth - 1 - idx);
                    return total + (val * weight);
                  }, 0)} (Verificado)
                </span>
              </div>
            </div>
          </div>

          {/* Cooking Recipe Steps */}
          <div className="bg-[#0a0a0a] rounded-2xl p-5 border border-[#1f2937] space-y-4" id="sandbox_recipe_steps">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-sans">
              <Code className="w-4 h-4 text-[#3b82f6]" />
              Algoritmo de Conversión:
            </h4>

            {safeDec >= 0 ? (
              <div className="text-slate-350 text-sm py-2 leading-relaxed">
                Como <strong className="text-emerald-400 font-bold">{safeDec}</strong> es positivo (o cero), su representación en Complemento a 2 es exactamente igual a la conversión binaria convencional positiva. No requiere invertir bits ni sumar uno.
                <div className="mt-3 text-xs font-mono bg-[#050505] text-[#3b82f6] p-3 rounded-xl border border-[#1f2937] text-center">
                  {safeDec} (Decimal) = {steps.twoComplement} (Complemento a 2)
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-sm text-[#d1d5db]">
                {/* Step 1 */}
                <div className="flex items-start gap-3">
                  <span className="bg-[#1e293b] text-[#60a5fa] text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono mt-0.5 border border-[#3b82f6]/20">1</span>
                  <div className="flex-1">
                    <p className="font-medium text-white">Pasar el valor absoluto a binario positivo</p>
                    <p className="text-[#6b7280] text-xs">Tomamos el valor positivo |{safeDec}| = {steps.absDecimal} y lo convertimos en binario simple de {bitWidth} bits:</p>
                    <div className="mt-2 font-mono text-sm tracking-wider text-[#3b82f6] bg-[#0c0c0e] border border-[#1f2937] inline-block px-3 py-1 rounded-lg">
                      {steps.positiveBinary}
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex items-start gap-3">
                  <span className="bg-[#1e293b] text-[#60a5fa] text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono mt-0.5 border border-[#3b82f6]/20">2</span>
                  <div className="flex-1">
                    <p className="font-medium text-white">Invertir todos los bits (Complemento a 1)</p>
                    <p className="text-[#6b7280] text-xs">Físicamente cambiamos cada 0 por 1 y cada 1 por 0 en el registro:</p>
                    <div className="mt-2 font-mono text-sm tracking-wider text-slate-500 bg-[#0c0c0e] border border-[#1f2937] inline-flex items-center gap-3 px-3 py-1 rounded-lg">
                      <span className="line-through">{steps.positiveBinary}</span>
                      <CornerDownRight className="w-3.5 h-3.5 text-[#3b82f6]" />
                      <span className="text-[#3b82f6] font-bold">{steps.oneComplement}</span>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-3">
                  <span className="bg-[#1e293b] text-[#60a5fa] text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono mt-0.5 border border-[#3b82f6]/20">3</span>
                  <div className="flex-1">
                    <p className="font-medium text-white">Sumar un uno (1) al resultado anterior</p>
                    <p className="text-[#6b7280] text-xs">Para compensar que el cero ocupa una casilla, sumamos un bit en el extremo derecho:</p>
                    <div className="mt-2 font-mono text-sm tracking-wider bg-[#050505] border border-[#1f2937] text-[#d1d5db] px-4 py-2.5 rounded-lg inline-block">
                      <div className="text-right pb-1 text-slate-500">{steps.oneComplement}</div>
                      <div className="text-right border-b border-[#1f2937] pb-1 text-slate-500">+ 1</div>
                      <div className="text-right pt-1 font-bold text-emerald-400">{steps.twoComplement}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Binary to Decimal */}
      {activeTab === 'binToDec' && (
        <div className="space-y-6" id="sandbox_bin_to_dec_tab">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Input Binary */}
            <div className="md:col-span-1 space-y-2">
              <label className="text-xs font-semibold uppercase font-sans text-[#6b7280] tracking-wider block">
                Código Binario con Signo ({bitWidth} bits)
              </label>
              <input
                type="text"
                value={binInput}
                onChange={(e) => handleBinStringInput(e.target.value)}
                placeholder="Ej: 11110100"
                className="w-full font-mono text-lg font-bold px-3 py-2 bg-[#0f172a] text-white border border-[#1e293b] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
              />
              <div className="text-[11px] text-slate-400 leading-relaxed font-sans">
                Se autocompletará con ceros a la izquierda si ingresas menos de {bitWidth} bits.
              </div>

              {/* Quick Preset buttons */}
              <div className="pt-2">
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#6b7280] font-bold block mb-1">Preajustes Especiales:</span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setBinInput('1'.padEnd(bitWidth, '0'))}
                    className="bg-[#0f172a] hover:bg-[#1e293b] font-mono text-[10px] px-2.5 py-1 rounded border border-[#1e293b] text-slate-300 transition-colors"
                  >
                    Mínimo Negativo
                  </button>
                  <button
                    onClick={() => setBinInput('1'.padStart(bitWidth, '1'))}
                    className="bg-[#0f172a] hover:bg-[#1e293b] font-mono text-[10px] px-2.5 py-1 rounded border border-[#1e293b] text-slate-300 transition-colors"
                  >
                    -1 decimal
                  </button>
                  <button
                    onClick={() => setBinInput('0' + '1'.repeat(bitWidth - 1))}
                    className="bg-[#0f172a] hover:bg-[#1e293b] font-mono text-[10px] px-2.5 py-1 rounded border border-[#1e293b] text-slate-300 transition-colors"
                  >
                    Máximo Positivo
                  </button>
                </div>
              </div>
            </div>

            {/* Decimal Interpretation Card */}
            <div className="md:col-span-2 bg-[#0f172a] border border-[#1e293b] rounded-2xl p-6 text-white flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono font-semibold text-[#6b7280] uppercase tracking-wider block">Valor Traducido Interpretado</span>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-4xl font-bold tracking-tight text-[#3b82f6] font-sans">
                    {revSteps.finalDecimal >= 0 ? `+${revSteps.finalDecimal}` : revSteps.finalDecimal}
                  </span>
                  <span className="text-[#6b7280] text-xs font-mono">base 10</span>
                </div>
              </div>

              <div className="border-t border-[#1f2937] pt-4 mt-4 space-y-2 text-xs">
                <div className="text-slate-400">
                  ¿Cómo lo interpreta el cálculo aritmético matemático?
                </div>
                <div className="font-mono text-slate-300 bg-[#050505] p-2.5 rounded-lg border border-[#1f2937] leading-relaxed text-balance">
                  {/* Print weights summation */}
                  {currentBinOfCorrectLength.split('').map((bit, idx) => {
                    const isSignBit = idx === 0;
                    const weight = isSignBit ? -Math.pow(2, bitWidth - 1) : Math.pow(2, bitWidth - 1 - idx);
                    return `(${bit} × ${weight})`;
                  }).join(' + ')}<br/>
                  = {revSteps.finalDecimal}
                </div>
              </div>
            </div>
          </div>

          {/* Reverse Logic Recipe */}
          <div className="bg-[#0a0a0a] rounded-2xl p-5 border border-[#1f2937] space-y-4" id="sandbox_reverse_steps">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-sans">
              <Code className="w-4 h-4 text-[#3b82f6]" />
              ¿Cómo averiguamos el valor original desde papel?
            </h4>

            {!revSteps.isNegative ? (
              <p className="text-slate-300 text-sm leading-relaxed">
                Como el bit más significativo (MSB) es <strong className="text-emerald-400 font-bold">0</strong>, el número es positivo. No requiere ninguna fórmula complementaria: simplemente convertimos el código binario directamente a decimal convencional:
                <br/>
                <code className="mt-2 inline-block font-mono bg-[#050505] text-[#3b82f6] px-3 py-1.5 rounded border border-[#1f2937] text-xs">
                  {currentBinOfCorrectLength} = {revSteps.finalDecimal} (decimal)
                </code>
              </p>
            ) : (
              <div className="space-y-4 text-sm text-slate-300">
                <p className="text-[#6b7280] text-xs">
                  Como el bit de la izquierda es <strong className="text-rose-400 font-bold">1</strong>, el número es negativo. Para saber exactamente cuál, aplicamos la receta inversa:
                </p>

                {/* Step 1 */}
                <div className="flex items-start gap-3">
                  <span className="bg-[#1e293b] text-[#60a5fa] text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono mt-0.5 border border-[#3b82f6]/20">1</span>
                  <div className="flex-1">
                    <p className="font-medium text-white">Invertir todos los bits del código entregado</p>
                    <div className="mt-1 font-mono text-sm tracking-wider text-slate-500 bg-[#0c0c0e] border border-[#1f2937] inline-flex items-center gap-3 px-3 py-1 rounded-lg">
                      <span>{currentBinOfCorrectLength}</span>
                      <CornerDownRight className="w-3.5 h-3.5 text-[#3b82f6]" />
                      <span className="text-[#3b82f6] font-bold">{revSteps.inverted}</span>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex items-start gap-3">
                  <span className="bg-[#1e293b] text-[#60a5fa] text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono mt-0.5 border border-[#3b82f6]/20">2</span>
                  <div className="flex-1">
                    <p className="font-medium text-white">Sumar 1 al binario invertido</p>
                    <div className="mt-2 font-mono text-sm tracking-wider bg-[#050505] border border-[#1f2937] text-slate-200 px-3 py-1.5 rounded-lg inline-block">
                      <div className="text-right pb-1 text-slate-500">{revSteps.inverted}</div>
                      <div className="text-right border-b border-[#1f2937] pb-1 text-slate-500">+ 1</div>
                      <div className="text-right pt-1 font-bold text-emerald-400">{revSteps.addedOne}</div>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-3">
                  <span className="bg-[#1e293b] text-[#60a5fa] text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono mt-0.5 border border-[#3b82f6]/20">3</span>
                  <div className="flex-1">
                    <p className="font-medium text-white">Pasar a decimal e incorporar signo negativo</p>
                    <p className="text-slate-400 text-xs">Convertimos {revSteps.addedOne} a decimal y le ponemos un símbolo de menos:</p>
                    <div className="mt-2 text-xs font-mono bg-[#0c0c0e] border border-[#1f2937] text-slate-300 p-3 rounded-xl">
                      {revSteps.addedOne} ➔ {revSteps.absDecimalValue} (Decimal absoluto) ➔ Signo negativo = <strong className="text-rose-450 font-bold">-{revSteps.absDecimalValue}</strong>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
