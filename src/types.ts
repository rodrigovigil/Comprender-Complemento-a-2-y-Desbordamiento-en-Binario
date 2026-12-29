/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type BitWidth = 4 | 8 | 16;

export type QuestionType = 
  | 'THEORY_MULTIPLE_CHOICE' // Multiple choice text questions
  | 'DECIMAL_TO_BINARY'     // Build Two's Complement binary string interactively
  | 'BINARY_TO_DECIMAL'     // Find decimal value of Two's Complement binary
  | 'OVERFLOW_DETECTION';   // Predict if an addition overflows and find result

export interface Question {
  id: string;
  type: QuestionType;
  difficulty: 'fácil' | 'intermedio' | 'difícil';
  category: string;
  prompt: string;
  // Multiple choice fields
  options?: string[];
  correctOptionIndex?: number;
  explanation: string;
  // Conversions and Arithmetic fields
  bits?: BitWidth;
  decimalInput?: number; // Input for conversion
  binaryTarget?: string; // Correct binary string
  binaryInput?: string;  // Input binary for decoding
  decimalTarget?: number; // Correct decimal target
  // Arithmetic fields
  numA?: number;
  numB?: number;
  isSubtraction?: boolean;
}

export interface QuizProgress {
  currentQuestionIndex: number;
  score: number;
  attempts: number;
  isCorrect: boolean | null;
  selectedAnswerIndex: number | null; // For multiple choice
  userBinaryAnswer: string[]; // Bit array for 'DECIMAL_TO_BINARY'
  userDecimalAnswer: string; // Text field for 'BINARY_TO_DECIMAL'
  userBooleanAnswer: boolean | null; // For overflow/true/false questions
  showAnswerDetails: boolean;
  history: {
    questionId: string;
    isCorrect: boolean;
  }[];
}
