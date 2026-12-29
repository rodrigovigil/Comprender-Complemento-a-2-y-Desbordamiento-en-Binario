/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BitWidth } from '../types';

/**
 * Obtiene el rango de valores representables para un número de bits dado.
 */
export function getBitRange(bits: BitWidth): { min: number; max: number } {
  const power = Math.pow(2, bits - 1);
  return {
    min: -power,
    max: power - 1,
  };
}

/**
 * Convierte un número decimal positivo (valor absoluto) a su representación binaria simple paddeada.
 */
export function decimalToPositiveBinary(dec: number, bits: BitWidth): string {
  const absVal = Math.abs(dec);
  const rawBin = absVal.toString(2);
  if (rawBin.length > bits) {
    return rawBin.slice(-bits);
  }
  return rawBin.padStart(bits, '0');
}

/**
 * Invierte todos los bits de una cadena binaria (Complemento a 1).
 */
export function invertBinaryString(bin: string): string {
  return bin
    .split('')
    .map((char) => (char === '0' ? '1' : '0'))
    .join('');
}

/**
 * Suma uno (+1) a una cadena binaria, respetando el tamaño de bits.
 */
export function addOneBinaryString(bin: string): string {
  const chars = bin.split('');
  let carry = 1;
  for (let i = chars.length - 1; i >= 0; i--) {
    if (carry === 0) break;
    const sum = parseInt(chars[i], 10) + carry;
    if (sum === 2) {
      chars[i] = '0';
      carry = 1;
    } else {
      chars[i] = sum.toString();
      carry = 0;
    }
  }
  return chars.join('');
}

/**
 * Convierte cualquier número decimal a su representación binaria con signo en Complemento a 2.
 */
export function decimalToTwoComplement(dec: number, bits: BitWidth): string {
  const { min, max } = getBitRange(bits);
  if (dec < min || dec > max) {
    throw new Error(`El número ${dec} está fuera del rango representable para ${bits} bits [${min}, ${max}].`);
  }

  if (dec >= 0) {
    return decimalToPositiveBinary(dec, bits);
  } else {
    // Para negativos:
    // 1. Binario positivo del valor absoluto
    const positiveBin = decimalToPositiveBinary(Math.abs(dec), bits);
    // 2. Complemento a 1 (invertir bits)
    const inverted = invertBinaryString(positiveBin);
    // 3. Sumar 1
    return addOneBinaryString(inverted);
  }
}

/**
 * Convierte una cadena binaria en representación de Complemento a 2 a su valor decimal con signo.
 */
export function twoComplementToDecimal(bin: string): number {
  const bits = bin.length;
  if (bits === 0) return 0;

  const msb = bin[0];
  // Valor de la posición del bit más significativo es negativo: - (msb * 2^(bits - 1))
  const msbValue = -parseInt(msb, 10) * Math.pow(2, bits - 1);

  // Sumar el valor de las posiciones restantes
  let sum = msbValue;
  for (let i = 1; i < bits; i++) {
    const bitValue = parseInt(bin[i], 10) * Math.pow(2, bits - 1 - i);
    sum += bitValue;
  }

  return sum;
}

/**
 * Detalla los pasos para convertir de Decimal con signo a Complemento a 2 (para fines explicativos interactivos).
 */
export interface ConversionSteps {
  decimal: number;
  bits: BitWidth;
  inRange: boolean;
  minRange: number;
  maxRange: number;
  absDecimal: number;
  positiveBinary: string;
  oneComplement: string;
  twoComplement: string;
}

export function getConversionSteps(dec: number, bits: BitWidth): ConversionSteps {
  const { min, max } = getBitRange(bits);
  const inRange = dec >= min && dec <= max;
  const absDecimal = Math.abs(dec);

  // Forzar entrada en rango para prevenir crashes/bucle de renders en UI
  const safeDec = Math.max(min, Math.min(max, dec));
  const safeAbsDecimal = Math.abs(safeDec);

  const positiveBinary = decimalToPositiveBinary(safeAbsDecimal, bits);
  const oneComplement = invertBinaryString(positiveBinary);
  const twoComplement = decimalToTwoComplement(safeDec, bits);

  return {
    decimal: dec,
    bits,
    inRange,
    minRange: min,
    maxRange: max,
    absDecimal: safeAbsDecimal,
    positiveBinary,
    oneComplement,
    twoComplement,
  };
}

/**
 * Detalla los pasos para deshacer la conversión de binario a decimal (conversión inversa).
 */
export interface ReverseConversionSteps {
  binary: string;
  bits: number;
  isNegative: boolean;
  inverted: string;
  addedOne: string;
  absDecimalValue: number;
  finalDecimal: number;
}

export function getReverseConversionSteps(bin: string): ReverseConversionSteps {
  const bits = bin.length;
  const isNegative = bin[0] === '1';

  if (!isNegative) {
    const dec = parseInt(bin, 2);
    return {
      binary: bin,
      bits,
      isNegative: false,
      inverted: bin,
      addedOne: bin,
      absDecimalValue: dec,
      finalDecimal: dec,
    };
  } else {
    const inverted = invertBinaryString(bin);
    const addedOne = addOneBinaryString(inverted);
    const absDecimalValue = parseInt(addedOne, 2);
    const finalDecimal = -absDecimalValue;

    return {
      binary: bin,
      bits,
      isNegative: true,
      inverted,
      addedOne,
      absDecimalValue,
      finalDecimal,
    };
  }
}

/**
 * Realiza la suma binaria bit por bit detallando sumas parciales y acarreos (carry).
 */
export interface BinaryAdditionStep {
  bitA: string;
  bitB: string;
  carryIn: number;
  carryOut: number;
  sumBit: string;
  explanation: string;
}

export interface BinaryAdditionResult {
  binaryA: string;
  binaryB: string;
  sumBinary: string;
  carries: number[]; // Acarreos en cada posición (de derecha a izquierda, indexado igual que el string de der a izq)
  steps: BinaryAdditionStep[];
  decimalA: number;
  decimalB: number;
  decimalSumReal: number; // Suma matemática pura
  decimalSumTwoComplement: number; // Suma interpretada por los bits resultantes
  hasOverflow: boolean;
}

export function performBinaryAddition(
  decA: number,
  decB: number,
  bits: BitWidth
): BinaryAdditionResult {
  const binA = decimalToTwoComplement(decA, bits);
  const binB = decimalToTwoComplement(decB, bits);

  const charsA = binA.split('');
  const charsB = binB.split('');
  const sumChars: string[] = new Array(bits);
  const carries: number[] = new Array(bits + 1).fill(0); // De derecha a izquierda, de i = bits down to 0
  const steps: BinaryAdditionStep[] = [];

  let carry = 0;
  carries[bits] = 0; // Acarreo inicial en la posición más a la derecha

  // Suma bit por bit de derecha a izquierda
  for (let i = bits - 1; i >= 0; i--) {
    const bitValA = parseInt(charsA[i], 10);
    const bitValB = parseInt(charsB[i], 10);
    const currentCarryIn = carry;

    const totalSum = bitValA + bitValB + currentCarryIn;
    let sumBit = '0';
    if (totalSum === 1 || totalSum === 3) {
      sumBit = '1';
    }
    carry = totalSum >= 2 ? 1 : 0;
    carries[i] = carry; // Acarreo que sale de la posición i hacia la i-1

    sumChars[i] = sumBit;

    steps.unshift({
      bitA: charsA[i],
      bitB: charsB[i],
      carryIn: currentCarryIn,
      carryOut: carry,
      sumBit,
      explanation: `Columna ${bits - 1 - i}: ${bitValA} + ${bitValB}${(currentCarryIn > 0 ? ` + ${currentCarryIn} (lleva)` : '')} = ${totalSum}. Se escribe ${sumBit} y se lleva ${carry}.`,
    });
  }

  const sumBinary = sumChars.join('');
  const decimalSumReal = decA + decB;
  const decimalSumTwoComplement = twoComplementToDecimal(sumBinary);

  // Detección de overflow en Complemento a 2:
  // Se da overflow si sumamos dos números del mismo signo y el resultado tiene signo opuesto.
  // Es decir: si A y B son positivos pero el resultado es negativo,
  // o si A y B son negativos pero el resultado es positivo o cero.
  const isA_Positive = decA >= 0;
  const isB_Positive = decB >= 0;
  const isSum_Positive = decimalSumTwoComplement >= 0;

  let hasOverflow = false;
  if (isA_Positive === isB_Positive) {
    if (isA_Positive !== isSum_Positive) {
      hasOverflow = true;
    }
  }

  return {
    binaryA: binA,
    binaryB: binB,
    sumBinary,
    carries,
    steps,
    decimalA: decA,
    decimalB: decB,
    decimalSumReal,
    decimalSumTwoComplement,
    hasOverflow,
  };
}
