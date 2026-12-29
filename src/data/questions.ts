/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question, BitWidth } from '../types';

export const STATIC_QUESTIONS: Question[] = [
  {
    id: 'theory_1',
    type: 'THEORY_MULTIPLE_CHOICE',
    difficulty: 'fácil',
    category: 'Fundamentos',
    prompt: 'Matemáticamente, ¿cómo se define el Complemento a la Base para un número N con n dígitos en base r?',
    options: [
      'C_r = r^n - N',
      'C_r = r^(n-1) - N',
      'C_r = r^N - n',
      'C_r = N / (r^n)'
    ],
    correctOptionIndex: 0,
    explanation: 'En términos formales, el complemento a la base r de un número N con n dígitos es r^n - N. Al sumarlo a N se completa una potencia exacta de la base, provocando un desbordamiento que pone el contador en cero.',
  },
  {
    id: 'theory_2',
    type: 'THEORY_MULTIPLE_CHOICE',
    difficulty: 'fácil',
    category: 'Fundamentos',
    prompt: '¿Por qué la representación de signo-magnitud (usar un bit para el signo y el resto para el valor absoluto) no es óptima en el hardware de computadoras?',
    options: [
      'Porque exige el doble de consumo eléctrico.',
      'Porque genera una doble representación para el cero (+0 y -0) y requiere circuitos sumadores y restadores independientes, aumentando la complejidad técnica.',
      'Porque solo permite representar números de hasta 4 bits.',
      'Porque no puede representar números pares.'
    ],
    correctOptionIndex: 1,
    explanation: 'El sistema de Signo-Magnitud tiene dos problemas técnicos graves: la existencia del doble cero (+0 es 0000 y -0 es 1000) lo que complica las comparaciones lógicas, y la necesidad de diseñar un circuito restador distinto al sumador.',
  },
  {
    id: 'theory_3',
    type: 'THEORY_MULTIPLE_CHOICE',
    difficulty: 'intermedio',
    category: 'La Magia de la Resta',
    prompt: '¿Cuál es la principal ventaja arquitectónica del Complemento a 2 en la Unidad Aritmético Lógica (ALU)?',
    options: [
      'Elimina por completo la necesidad de realizar operaciones matemáticas complejas.',
      'Hace que la multiplicación sea instantánea sin ciclos de reloj.',
      'Permite transformar cualquier operación de resta (A - B) en una suma (A + (-B)), de modo que el procesador solo necesita un circuito sumador básico.',
      'Aumenta el espacio en el disco duro automáticamente.'
    ],
    correctOptionIndex: 2,
    explanation: 'Al transformar la resta en una suma, el procesador se ahorra fabricar un chip dedicado a restar. Se reutiliza el sumador binario idénticamente para sumas y restas, simplificando drásticamente el espacio y costo del silicio.',
  },
  {
    id: 'theory_4',
    type: 'THEORY_MULTIPLE_CHOICE',
    difficulty: 'intermedio',
    category: 'Rangos y Límites',
    prompt: 'Si sumas el número positivo más grande y 1 en un registro de n bits en complemento a 2 (ej. 127 + 1 en 8 bits), ¿qué sucede físicamente?',
    options: [
      'La computadora se apaga de forma preventiva.',
      'El resultado simplemente se vuelve cero.',
      'Se produce un desbordamiento físico y el bit de signo cambia automáticamente a uno (1), cayendo de golpe en el número negativo más grande de su rango (-128).',
      'El número se duplica automáticamente a 256.'
    ],
    correctOptionIndex: 2,
    explanation: 'Debido al desbordamiento circular ("la calle de sentido único circular"), sumarle uno al límite representable positivo (01111111 = 127) causa un acarreo hacia el bit de signo, convirtiéndolo en 10000000, que representa el límite negativo absoluto (-128). Esto se conoce como Overflow por desbordamiento de signo.',
  },
  {
    id: 'pdf_dec_12',
    type: 'DECIMAL_TO_BINARY',
    difficulty: 'fácil',
    category: 'Conversión Directa',
    prompt: 'Representa el número decimal -12 utilizando un registro de 8 bits en Complemento a 2. Asegúrate de verificar el bit de signo (MSB).',
    bits: 8,
    decimalInput: -12,
    binaryTarget: '11110100',
    explanation: 'Conversión paso a paso de -12 en 8 bits:\n1. +12 en binario simple es: 00001100\n2. Invertimos todos los bits (complemento a 1): 11110011\n3. Sumamos 1: 11110011 + 1 = 11110100\nEl bit de más a la izquierda (MSB) es 1, lo cual confirma que es un número negativo.',
  },
  {
    id: 'pdf_dec_35',
    type: 'DECIMAL_TO_BINARY',
    difficulty: 'intermedio',
    category: 'Conversión Directa',
    prompt: 'Representa el número decimal -35 utilizando un registro de 8 bits en Complemento a 2 y comprueba su bit de signo.',
    bits: 8,
    decimalInput: -35,
    binaryTarget: '11011101',
    explanation: 'Conversión paso a paso de -35 en 8 bits:\n1. +35 en binario es: 00100011\n2. Invertimos todos los bits (complemento a 1): 11011100\n3. Sumamos 1: 11011100 + 1 = 11011101\nEl bit más significativo es 1, indicando polaridad negativa.',
  },
  {
    id: 'pdf_bin_11110100',
    type: 'BINARY_TO_DECIMAL',
    difficulty: 'intermedio',
    category: 'Operación Inversa',
    prompt: 'Dado el número binario con signo 11110100 (8 bits), determina cuál es su valor decimal original en Complemento a 2.',
    bits: 8,
    binaryInput: '11110100',
    decimalTarget: -12,
    explanation: 'Conversión inversa de 11110100:\n1. Como el MSB es 1, sabemos que es negativo.\n2. Invertimos todos los bits: 00001011 (que es 11 en decimal).\n3. Sumamos 1 al resultado absoluto: 00001011 + 1 = 00001100 (que equivale a 12).\n4. Agregamos el signo negativo: -12.',
  },
  {
    id: 'binary_to_dec_easy',
    type: 'BINARY_TO_DECIMAL',
    difficulty: 'fácil',
    category: 'Operación Inversa',
    prompt: 'Determina el valor decimal para la representación binaria en 4 bits: 1101',
    bits: 4,
    binaryInput: '1101',
    decimalTarget: -3,
    explanation: 'Para convertir 1101 en 4 bits:\n1. Empieza con 1 (el bit de signo está encendido, es negativo).\n2. Invierte los bits: 0010.\n3. Suma 1: 0010 + 1 = 0011 (que es 3 en decimal).\n4. Aplica el signo: -3.',
  },
  {
    id: 'overflow_analysis_pdf',
    type: 'THEORY_MULTIPLE_CHOICE',
    difficulty: 'difícil',
    category: 'Rango de Valores',
    prompt: '¿Qué sucede si intentamos representar el número decimal 130 en un sistema configurado para un registro de 8 bits en Complemento a 2?',
    options: [
      'Se representa perfectamente como 01101010.',
      'No se puede representar ya que el rango representable para 8 bits va de [-128 a 127], por lo que el número 130 sobrepasa este límite provocando un desbordamiento.',
      'Se agranda automáticamente el registro a 16 bits sin pérdidas.',
      'El número se trunca y se convierte en cero absoluto.'
    ],
    correctOptionIndex: 1,
    explanation: 'El rango de 8 bits en complemento a 2 es exactamente [-2^7, 2^7 - 1] = [-128, 127]. Tratar de representar +130 excede el límite máximo positivo (+127), causando un error por desbordamiento (overflow) si intentamos forzarlo.',
  },
  {
    id: 'arithmetic_easy_overflow',
    type: 'OVERFLOW_DETECTION',
    difficulty: 'difícil',
    category: 'Aritmética de la ALU',
    prompt: 'En un sistema de 4 bits (cuyo rango es de [-8 a 7]), realizamos la suma binaria de +5 (0101) y +4 (0100). ¿Ocurre desbordamiento (overflow)? ¿Cuál es el resultado interpretado final?',
    numA: 5,
    numB: 4,
    bits: 4,
    explanation: 'Suma de +5 (0101) y +4 (0100):\n  0101\n+ 0100\n  ====\n  1001\nEn el estándar de 4 bits, la resta de 5 + 4 es matemáticamente +9. Pero el rango máximo es +7. \nEl resultado binario 1001 tiene un 1 en el MSB (bit de signo), por lo que se interpreta como -7 (ya que 1001 -> invertido es 0110 + 1 => 0111 = 7, por ende -7).\nComo sumamos dos números positivos y obtuvimos uno negativo, ¡SE PRODUCE DESBORDAMIENTO (OVERFLOW)! Ocurrió que nos salimos físicamente del odómetro.',
  },
  {
    id: 'arithmetic_no_overflow',
    type: 'OVERFLOW_DETECTION',
    difficulty: 'intermedio',
    category: 'Aritmética de la ALU',
    prompt: 'En un sistema de 8 bits, sumamos -12 y -35. ¿Se produce desbordamiento (overflow) y cuál es el resultado interpretado en decimal?',
    numA: -12,
    numB: -35,
    bits: 8,
    explanation: 'Suma de -12 y -35:\n-12 = 11110100\n-35 = 11011101\n\nSuma binaria:\n  11110100\n+ 11011101\n  =========\n 111010001 (Se descarta el noveno bit extra y queda 11010001 en 8 bits).\n11010001 en decimal es -47. El valor real matemático es -47, el cual está perfectamente dentro del rango representable de 8 bits ([-128, 127]).\nLos sumandos son negativos y el resultado es negativo. ¡NO HAY DESBORDAMIENTO (OVERFLOW)!',
  },
  {
    id: 'theory_sign_extension',
    type: 'THEORY_MULTIPLE_CHOICE',
    difficulty: 'intermedio',
    category: 'Extensión de Signo',
    prompt: 'Al extender el signo de un número negativo en Complemento a 2 desde 4 bits (ej. 1101 = -3) a 8 bits, ¿qué regla debe aplicarse en los bits más significativos agregados?',
    options: [
      'Rellenar siempre con ceros a la izquierda (0000).',
      'Rellenar con unos (1) a la izquierda para preservar el bit de signo (11111101).',
      'Invertir todos los bits originales.',
      'Duplicar el número multiplicándolo por 16.'
    ],
    correctOptionIndex: 1,
    explanation: 'Para extender el signo de un número en complemento a 2 sin alterar su valor decimal, se debe replicar el bit de signo (MSB) en todas las posiciones nuevas añadidas a la izquierda. Como el MSB era 1, se rellena con unos (11111101 = -3).',
  },
  {
    id: 'theory_hex_twocomp',
    type: 'THEORY_MULTIPLE_CHOICE',
    difficulty: 'fácil',
    category: 'Representación Hexadecimal',
    prompt: '¿Cuál es el valor en notación hexadecimal de 8 bits para el número decimal -1 en Complemento a 2?',
    options: [
      '0x01',
      '0x7F',
      '0xFF',
      '0x80'
    ],
    correctOptionIndex: 2,
    explanation: '-1 en 8 bits en complemento a 2 es 11111111 en binario. En hexadecimal, cada grupo de 4 bits se traduce: 1111 es F y 1111 es F, por lo que resulta 0xFF.',
  }
];

/**
 * Genera una pregunta aleatoria y matemáticamente válida sobre conversión o desbordamiento,
 * garantizando rejugabilidad ilimitada.
 */
export function generateRandomQuestion(seedId: string): Question {
  const types: ('DECIMAL_TO_BINARY' | 'BINARY_TO_DECIMAL' | 'OVERFLOW_DETECTION')[] = [
    'DECIMAL_TO_BINARY',
    'BINARY_TO_DECIMAL',
    'OVERFLOW_DETECTION'
  ];
  const type = types[Math.floor(Math.random() * types.length)];
  const bitOption: BitWidth[] = [4, 8];
  const bits = bitOption[Math.floor(Math.random() * bitOption.length)];

  const power = Math.pow(2, bits - 1);
  const min = -power;
  const max = power - 1;

  if (type === 'DECIMAL_TO_BINARY') {
    // Generar un número negativo aleatorio en el rango
    const decVal = Math.floor(Math.random() * (power - 2)) + 2; // de 2 a power-1
    const negativeDec = -decVal;

    // Calcular binario correcto
    // Binario positivo
    const posBin = Math.abs(negativeDec).toString(2).padStart(bits, '0');
    // Complemento a 1
    const oneComp = posBin.split('').map(c => c === '0' ? '1' : '0').join('');
    // Complemento a 2
    let carry = 1;
    const twoCompChars = oneComp.split('');
    for (let i = bits - 1; i >= 0; i--) {
      const sum = parseInt(twoCompChars[i], 10) + carry;
      if (sum === 2) {
        twoCompChars[i] = '0';
        carry = 1;
      } else {
        twoCompChars[i] = sum.toString();
        carry = 0;
      }
    }
    const binaryTarget = twoCompChars.join('');

    return {
      id: `dyn_dec2bin_${seedId}`,
      type: 'DECIMAL_TO_BINARY',
      difficulty: bits === 4 ? 'fácil' : 'intermedio',
      category: 'Conversor de IA (Aleatorio)',
      prompt: `Calcula la representación en Complemento a 2 para el número decimal con signo: ${negativeDec} utilizando un registro de ${bits} bits.`,
      bits,
      decimalInput: negativeDec,
      binaryTarget,
      explanation: `Pasos para ${negativeDec} (${bits} bits):\n1. Representación positiva de ${decVal}: ${posBin}\n2. Inversión (Complemento a 1): ${oneComp}\n3. Sumanos 1: ${oneComp} + 1 = ${binaryTarget}.\nComprobamos que el bit más significativo es 1.`,
    };
  } else if (type === 'BINARY_TO_DECIMAL') {
    // Generar un binario negativo aleatorio
    // Sign bit = 1, resto aleatorio
    const binChars = ['1'];
    for (let i = 1; i < bits; i++) {
      binChars.push(Math.random() > 0.5 ? '1' : '0');
    }
    const binStr = binChars.join('');

    // Traducir a decimal con signo
    const msbVal = -Math.pow(2, bits - 1);
    let sum = msbVal;
    for (let i = 1; i < bits; i++) {
      sum += parseInt(binStr[i], 10) * Math.pow(2, bits - 1 - i);
    }

    return {
      id: `dyn_bin2dec_${seedId}`,
      type: 'BINARY_TO_DECIMAL',
      difficulty: bits === 4 ? 'fácil' : 'intermedio',
      category: 'Conversor de IA (Aleatorio)',
      prompt: `Determina el valor decimal con signo que representa este código binario de ${bits} bits en Complemento a 2:\n[ ${binStr} ]`,
      bits,
      binaryInput: binStr,
      decimalTarget: sum,
      explanation: `Para interpretar ${binStr} de ${bits} bits:\n1. Como el MSB es 1, es negativo.\n2. Al invertir sus bits obtenemos: ${binStr.split('').map(c => c === '0' ? '1' : '0').join('')}.\n3. Al sumarle 1 resulta el binario absoluto con valor decimal ${Math.abs(sum)}.\n4. Al aplicar la polaridad negativa del bit de peso ${msbVal} resulta exactamente: ${sum}.`,
    };
  } else {
    // Aritmética y Overflow aleatorio
    // Tomar dos números aleatorios en el rango
    const rangeHalf = Math.floor(power / 2);
    // Para que a veces haya overflow, tomamos valores de tanda grande o del mismo signo
    const sameSign = Math.random() > 0.4;
    let decA = 0;
    let decB = 0;

    if (sameSign) {
      const positive = Math.random() > 0.5;
      if (positive) {
        decA = Math.floor(Math.random() * (rangeHalf - 1)) + 2;
        decB = Math.floor(Math.random() * (rangeHalf - 1)) + 2;
        // Posiblemente hacerlo desbordar estirando uno de ellos
        if (Math.random() > 0.5) {
          decA += rangeHalf;
        }
      } else {
        decA = -(Math.floor(Math.random() * (rangeHalf - 1)) + 2);
        decB = -(Math.floor(Math.random() * (rangeHalf - 1)) + 2);
        if (Math.random() > 0.5) {
          decA -= rangeHalf;
        }
      }
    } else {
      // signos opuestos (nunca desbordan en suma)
      decA = Math.floor(Math.random() * (power - 1));
      decB = -(Math.floor(Math.random() * (power - 1)));
    }

    // Forzar desbordamientos exactos para que la aritmética matemática real supere el rango representable
    const realSum = decA + decB;
    const overflowExpected = realSum < min || realSum > max;

    return {
      id: `dyn_over_${seedId}`,
      type: 'OVERFLOW_DETECTION',
      difficulty: 'difícil',
      category: 'Aritmética de la ALU',
      prompt: `En un registro de ${bits} bits (rango [${min} , ${max}]), realizamos la operación de suma: (${decA >= 0 ? `+${decA}` : decA}) + (${decB >= 0 ? `+${decB}` : decB}). ¿Se produce un DESBORDAMIENTO (Overflow)?`,
      bits,
      numA: decA,
      numB: decB,
      explanation: `Calculando (${decA}) + (${decB}) en ${bits} bits:\n- Valor real matemático: ${realSum}.\n- Rango permitido: [${min}, ${max}].\n- ¿Supera los límites?: ${overflowExpected ? 'Sí, excede, por lo tanto SÍ HAY OVERFLOW' : 'No, cabe perfecto, NO HAY OVERFLOW'}.\nFórmula técnica complementaria: al sumar dos valores de igual signo, si el bit de signo del resultado difiere del de los sumandos, se ha producido desbordamiento.`,
    };
  }
}
