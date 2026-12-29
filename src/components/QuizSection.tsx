/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question, QuizProgress } from '../types';
import { STATIC_QUESTIONS, generateRandomQuestion } from '../data/questions';
import { twoComplementToDecimal } from '../utils/binaryUtils';
import { 
  Trophy, 
  ArrowRight, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Sparkles, 
  Flame,
  Binary,
  Compass
} from 'lucide-react';

export default function QuizSection() {
  const [quizMode, setQuizMode] = useState<'STATIC' | 'DYNAMIC'>('STATIC');
  const [questions, setQuestions] = useState<Question[]>(STATIC_QUESTIONS);
  const [seed, setSeed] = useState<number>(1);
  const [currentQuestion, setCurrentQuestion] = useState<Question>(STATIC_QUESTIONS[0]);
  
  const [progress, setProgress] = useState<QuizProgress>({
    currentQuestionIndex: 0,
    score: 0,
    attempts: 0,
    isCorrect: null,
    selectedAnswerIndex: null,
    userBinaryAnswer: [],
    userDecimalAnswer: '',
    userBooleanAnswer: null,
    showAnswerDetails: false,
    history: [],
  });

  // Cada vez que cambia la pregunta activa, reseteamos el estado de respuesta parcial
  useEffect(() => {
    if (currentQuestion) {
      const size = currentQuestion.bits || 8;
      setProgress(prev => ({
        ...prev,
        isCorrect: null,
        selectedAnswerIndex: null,
        userBinaryAnswer: new Array(size).fill('0'),
        userDecimalAnswer: '',
        userBooleanAnswer: null,
        showAnswerDetails: false,
      }));
    }
  }, [currentQuestion]);

  // Cambiar entre modo Fijo (Libro de texto) y modo de IA dinámico e ilimitado
  const handleModeChange = (mode: 'STATIC' | 'DYNAMIC') => {
    setQuizMode(mode);
    if (mode === 'STATIC') {
      setQuestions(STATIC_QUESTIONS);
      setCurrentQuestion(STATIC_QUESTIONS[0]);
      setProgress({
        currentQuestionIndex: 0,
        score: 0,
        attempts: 0,
        isCorrect: null,
        selectedAnswerIndex: null,
        userBinaryAnswer: new Array(STATIC_QUESTIONS[0].bits || 8).fill('0'),
        userDecimalAnswer: '',
        userBooleanAnswer: null,
        showAnswerDetails: false,
        history: [],
      });
    } else {
      const firstDyn = generateRandomQuestion(`seed_${seed}`);
      setSeed(prev => prev + 1);
      setCurrentQuestion(firstDyn);
      setProgress({
        currentQuestionIndex: 0,
        score: 0,
        attempts: 0,
        isCorrect: null,
        selectedAnswerIndex: null,
        userBinaryAnswer: new Array(firstDyn.bits || 8).fill('0'),
        userDecimalAnswer: '',
        userBooleanAnswer: null,
        showAnswerDetails: false,
        history: [],
      });
    }
  };

  // Comprobar la respuesta entregada por el alumno
  const checkAnswer = () => {
    let correct = false;
    if (currentQuestion.type === 'THEORY_MULTIPLE_CHOICE') {
      correct = progress.selectedAnswerIndex === currentQuestion.correctOptionIndex;
    } else if (currentQuestion.type === 'DECIMAL_TO_BINARY') {
      const userStr = progress.userBinaryAnswer.join('');
      correct = userStr === currentQuestion.binaryTarget;
    } else if (currentQuestion.type === 'BINARY_TO_DECIMAL') {
      const userNum = parseInt(progress.userDecimalAnswer, 10);
      correct = userNum === currentQuestion.decimalTarget;
    } else if (currentQuestion.type === 'OVERFLOW_DETECTION') {
      // Calcular si la suma de A + B produce overflow real
      const range = currentQuestion.bits === 4 ? { min: -8, max: 7 } : { min: -128, max: 127 };
      const realSum = (currentQuestion.numA || 0) + (currentQuestion.numB || 0);
      const isOverflow = realSum < range.min || realSum > range.max;
      correct = progress.userBooleanAnswer === isOverflow;
    }

    setProgress(prev => {
      const nextScore = correct ? prev.score + 1 : prev.score;
      const updatedHistory = [
        ...prev.history,
        { questionId: currentQuestion.id, isCorrect: correct }
      ];
      return {
        ...prev,
        isCorrect: correct,
        score: nextScore,
        attempts: prev.attempts + 1,
        showAnswerDetails: true,
        history: updatedHistory,
      };
    });
  };

  // Avanzar a la siguiente pregunta
  const handleNext = () => {
    if (quizMode === 'STATIC') {
      const nextIdx = progress.currentQuestionIndex + 1;
      if (nextIdx < questions.length) {
        setProgress(prev => ({
          ...prev,
          currentQuestionIndex: nextIdx,
        }));
        setCurrentQuestion(questions[nextIdx]);
      }
    } else {
      // Modo dinámico e infinito
      const nextDyn = generateRandomQuestion(`seed_${seed}`);
      setSeed(prev => prev + 1);
      setProgress(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
      }));
      setCurrentQuestion(nextDyn);
    }
  };

  // Reiniciar el cuestionario
  const handleReset = () => {
    handleModeChange(quizMode);
  };

  // Cálculos para la barra de progreso
  const totalLength = quizMode === 'STATIC' ? questions.length : 10; // límite de muestra para dinámico
  const currentNum = progress.currentQuestionIndex + 1;
  const progressPercent = Math.min(100, (currentNum / totalLength) * 100);

  // Valor decimal interpretado actualmente en DECIMAL_TO_BINARY por las celdas marcadas
  const size = currentQuestion.bits || 8;
  const currentBinaryCalculated = progress.userBinaryAnswer.join('');
  let currentInterpretedDecimal = 0;
  try {
    currentInterpretedDecimal = twoComplementToDecimal(currentBinaryCalculated);
  } catch(e) {}

  return (
    <div className="space-y-6" id="quiz_section_container">
      {/* Top Banner Control */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0a0a0a] text-[#d1d5db] rounded-2xl p-5 border border-[#1f2937] shadow-sm">
        <div>
          <h3 className="font-sans font-bold text-lg text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#3b82f6]" />
            Cuestionario de Evaluación
          </h3>
          <p className="text-[#6b7280] text-xs mt-0.5">
            Verifica tus conocimientos con retos interactivos de conversión, aritmética y overflow binario.
          </p>
        </div>

        {/* Toggle Quiz Type */}
        <div className="inline-flex bg-[#050505] p-1 rounded-xl border border-[#1f2937]" id="quiz_type_selector">
          <button
            onClick={() => handleModeChange('STATIC')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              quizMode === 'STATIC'
                ? 'bg-[#3b82f6] text-black font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Examen Fijo
          </button>
          <button
            onClick={() => handleModeChange('DYNAMIC')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 ${
              quizMode === 'DYNAMIC'
                ? 'bg-[#3b82f6] text-black font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Práctica Libre
          </button>
        </div>
      </div>

      {/* Score Tracker Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" id="quiz_stats">
        <div className="bg-[#0a0a0a] border border-[#1f2937] rounded-2xl p-4">
          <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-[#6b7280] block">Puntaje</span>
          <span className="text-2xl font-bold font-sans text-white">{progress.score}</span>
          <span className="text-[#6b7280] text-xs font-mono ml-1">correctos</span>
        </div>
        <div className="bg-[#0a0a0a] border border-[#1f2937] rounded-2xl p-4">
          <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-[#6b7280] block">Resueltas</span>
          <span className="text-2xl font-bold font-sans text-white">{progress.attempts}</span>
          <span className="text-[#6b7280] text-xs font-mono ml-1">intentos</span>
        </div>
        <div className="bg-[#0a0a0a] border border-[#1f2937] rounded-2xl p-4">
          <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-[#6b7280] block">Tasa de Acierto</span>
          <span className="text-2xl font-bold font-sans text-white">
            {progress.attempts > 0 ? Math.round((progress.score / progress.attempts) * 100) : 0}%
          </span>
        </div>
        <div className="bg-[#0a0a0a] border border-[#1f2937] rounded-2xl p-4">
          <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-[#6b7280] block">Eficiencia</span>
          <span className="text-sm font-semibold font-sans text-white flex items-center gap-1 mt-1">
            <Flame className="w-4 h-4 text-orange-500" />
            {progress.score >= 5 ? 'Avanzado' : 'En Aprendizaje'}
          </span>
        </div>
      </div>

      {/* Progress Bar & Index */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-mono font-bold text-[#6b7280]">
          <span>PREGUNTA {currentNum} {quizMode === 'STATIC' ? `de ${totalLength}` : '(Modo Práctica Libre)'}</span>
          <span>{Math.round(progressPercent)}% Completado</span>
        </div>
        <div className="h-2 bg-[#1f2937] rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-[#3b82f6]"
          />
        </div>
      </div>

      {/* Finished Exam screen (if STATIC and finished) */}
      {quizMode === 'STATIC' && progress.attempts >= totalLength && progress.isCorrect !== null && progress.showAnswerDetails ? (
        <div className="bg-[#0a0a0a] border border-[#1f2937] rounded-2xl p-8 text-center space-y-6" id="exam_finished">
          <div className="w-16 h-16 bg-[#111827] border border-[#1e293b] rounded-full flex items-center justify-center mx-auto text-[#60a5fa] shadow-sm">
            <Trophy className="w-8 h-8 text-[#3b82f6]" />
          </div>
          <div className="space-y-2">
            <h4 className="font-sans font-bold text-2xl text-white">¡Cuestionario de Examen Completado!</h4>
            <p className="text-[#94a3b8] text-sm max-w-md mx-auto text-balance leading-relaxed">
              Has respondido las {totalLength} preguntas del plan temático de Aritmética Binaria y Representación de Números con Signo de Arquitectura de Computadoras.
            </p>
          </div>

          <div className="bg-[#050505] border border-[#1f2937] rounded-xl p-4 inline-flex gap-8 divide-x divide-[#1f2937] font-sans shadow-sm">
            <div className="px-4">
              <span className="text-[#6b7280] text-xs block font-mono">PUNTOS</span>
              <strong className="text-xl text-[#3b82f6]">{progress.score} / {totalLength}</strong>
            </div>
            <div className="px-4">
              <span className="text-[#6b7280] text-xs block font-mono">PORCENTAJE</span>
              <strong className="text-xl text-white">{Math.round((progress.score / totalLength) * 100)}%</strong>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={handleReset}
              className="bg-[#3b82f6] hover:bg-[#60a5fa] text-black font-sans text-xs font-bold py-2 px-4 rounded-xl shadow transition-colors inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reiniciar Examen Temático
            </button>
          </div>
        </div>
      ) : (
        /* Active Question Display Card */
        <div className="bg-[#0a0a0a] border border-[#1f2937] rounded-2xl p-6 shadow-sm space-y-6" id="active_question_card">
          
          {/* Question Meta */}
          <div className="flex items-center justify-between border-b border-[#1f2937] pb-3">
            <span className="bg-[#1e293b] border border-[#3b82f6]/20 text-[#60a5fa] font-mono text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              {currentQuestion.category}
            </span>

            <span className={`font-mono text-[10px] font-bold px-2 py-1 rounded border uppercase ${
              currentQuestion.difficulty === 'fácil' 
                ? 'bg-emerald-950/40 border-emerald-800/40 text-emerald-400'
                : currentQuestion.difficulty === 'intermedio'
                  ? 'bg-amber-950/40 border-amber-800/40 text-amber-400'
                  : 'bg-rose-950/45 border-rose-900/40 text-rose-400'
            }`}>
              Dificultad: {currentQuestion.difficulty}
            </span>
          </div>

          {/* Question Prompt */}
          <div className="space-y-3">
            <h4 className="text-white font-sans font-medium text-lg leading-relaxed text-pretty">
              {currentQuestion.prompt}
            </h4>
          </div>

          {/* QUESTION INTERACTOR AREA (DYNAMIC BY TYPE) */}
          <div className="pt-2" id="question_interactor_area">
            {/* TYPE 1: THEORY_MULTIPLE_CHOICE */}
            {currentQuestion.type === 'THEORY_MULTIPLE_CHOICE' && currentQuestion.options && (
              <div className="space-y-3" id="multiple_choice_wrapper">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = progress.selectedAnswerIndex === idx;
                  const isAnswered = progress.isCorrect !== null;
                  const isCorrectOption = idx === currentQuestion.correctOptionIndex;

                  let buttonStyles = "border-[#1e293b] bg-[#0f172a] text-slate-200 hover:bg-[#1e293b]";
                  if (isSelected && !isAnswered) {
                    buttonStyles = "border-[#3b82f6] bg-[#1e293b] text-white font-medium";
                  } else if (isAnswered) {
                    if (isCorrectOption) {
                      buttonStyles = "border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold";
                    } else if (isSelected) {
                      buttonStyles = "border-rose-500 bg-rose-950/40 text-rose-200";
                    } else {
                      buttonStyles = "border-[#1f2937] bg-[#050505]/50 text-[#4b5563] cursor-not-allowed";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => setProgress(prev => ({ ...prev, selectedAnswerIndex: idx }))}
                      className={`w-full text-left p-5 rounded-2xl border text-sm leading-relaxed transition-all flex items-start justify-between gap-3 ${buttonStyles}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs font-bold text-[#6b7280] mt-0.5">{String.fromCharCode(65 + idx)}.</span>
                        <span className="flex-1">{option}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border border-[#3b82f6] flex items-center justify-center transition-all ${
                        isSelected || (isAnswered && isCorrectOption) ? 'opacity-100' : 'opacity-0'
                      }`}>
                        <div className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full"></div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* TYPE 2: DECIMAL_TO_BINARY (Clickable binary bits calculator) */}
            {currentQuestion.type === 'DECIMAL_TO_BINARY' && (
              <div className="space-y-5" id="decimal_to_binary_wrapper">
                <div className="bg-[#050505] border border-[#1f2937] rounded-2xl p-5 flex flex-col items-center">
                  <span className="text-[10px] font-mono font-bold text-[#6b7280] uppercase tracking-widest block mb-4 text-center">
                    Configura las Celdas del Registro haciendo click en ellas (MSB a la izquierda)
                  </span>

                  <div className="flex flex-wrap gap-2 justify-center font-mono">
                    {progress.userBinaryAnswer.map((bit, idx) => {
                      const isSignBit = idx === 0;
                      const isAnswered = progress.isCorrect !== null;

                      return (
                        <button
                          key={idx}
                          disabled={isAnswered}
                          onClick={() => {
                            setProgress(prev => {
                              const copy = [...prev.userBinaryAnswer];
                              copy[idx] = copy[idx] === '0' ? '1' : '0';
                              return { ...prev, userBinaryAnswer: copy };
                            });
                          }}
                          className={`w-12 h-16 rounded-xl border flex flex-col items-center justify-between py-1.5 transition-all shadow-md ${
                            isAnswered
                              ? currentQuestion.binaryTarget?.[idx] === bit
                                ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300'
                                : 'bg-rose-950/60 border-rose-500 text-rose-300'
                              : bit === '1'
                                ? 'bg-[#3b82f6] border-[#3b82f6] text-black font-extrabold scale-102 shadow'
                                : 'bg-[#0f172a] border-[#1e293b] text-slate-400 hover:border-[#3b82f6]/40 hover:text-white'
                          }`}
                        >
                          {/* Bit */}
                          <span className="text-xl font-bold font-mono">{bit}</span>
                          {/* Sub bit details */}
                          <span className="text-[8px] font-mono opacity-60">
                            {isSignBit ? 'MSB' : idx === size - 1 ? 'LSB' : `b${size - 1 - idx}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Reactive current interpretation helper */}
                  {progress.isCorrect === null && (
                    <div className="mt-4 text-xs text-[#94a3b8] font-mono flex items-center gap-1.5 bg-[#0f172a] border border-[#1e293b] px-4 py-2 rounded-full">
                      <Binary className="w-4 h-4 text-[#3b82f6]" />
                      Código representa: <strong className="text-white">{currentInterpretedDecimal}</strong> (decimal con signo)
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TYPE 3: BINARY_TO_DECIMAL */}
            {currentQuestion.type === 'BINARY_TO_DECIMAL' && (
              <div className="space-y-4" id="binary_to_decimal_wrapper">
                <div className="bg-[#050505] border border-[#1f2937] rounded-2xl p-6 text-center space-y-3">
                  <span className="text-[#6b7280] font-mono text-[10px] uppercase font-semibold tracking-wider block">CÓDIGO BINARIO ENTREGADO EN COMPLEMENTO A 2</span>
                  <div className="font-mono text-2.5xl font-bold tracking-widest text-[#3b82f6] bg-[#0c0c0e] p-3 rounded-xl border border-[#1f2937] inline-block px-8">
                    {currentQuestion.binaryInput}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase font-sans text-[#6b7280] tracking-wider block">
                    Escribe el valor decimal correspondiente (utiliza signo menos "-" si lo requiere):
                  </label>
                  <input
                    type="text"
                    disabled={progress.isCorrect !== null}
                    value={progress.userDecimalAnswer}
                    onChange={(e) => setProgress(prev => ({ ...prev, userDecimalAnswer: e.target.value }))}
                    placeholder="Ej: -12 o 5"
                    className="w-full font-mono text-lg font-bold px-4 py-3 bg-[#0f172a] border border-[#1e293b] text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  />
                </div>
              </div>
            )}

            {/* TYPE 4: OVERFLOW_DETECTION */}
            {currentQuestion.type === 'OVERFLOW_DETECTION' && (
              <div className="space-y-4" id="overflow_detection_wrapper">
                <div className="bg-[#050505] border border-[#1f2937] rounded-2xl p-5" id="carry_arith_simulator_card">
                  <span className="text-[10px] font-mono font-bold text-[#6b7280] block mb-2 uppercase tracking-widest">Suma en la ALU:</span>
                  <div className="font-mono text-base font-semibold text-slate-200">
                    Operación decimal: ({currentQuestion.numA}) + ({currentQuestion.numB}) <br />
                    Límites del registro de {currentQuestion.bits} bits: <code className="bg-[#1e293b] rounded px-2 py-0.5 text-xs text-[#60a5fa]">[{currentQuestion.bits === 4 ? '-8, 7' : '-128, 127'}]</code>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    disabled={progress.isCorrect !== null}
                    onClick={() => setProgress(prev => ({ ...prev, userBooleanAnswer: true }))}
                    className={`py-3.5 px-4 rounded-xl border text-sm font-semibold transition-all text-center ${
                      progress.userBooleanAnswer === true
                        ? 'border-[#3b82f6] bg-[#0f172a] text-white font-bold'
                        : 'border-[#1e293b] bg-[#0a0a0a] text-slate-300 hover:bg-[#111827]'
                    }`}
                  >
                    Sí, hay Desbordamiento (Overflow)
                  </button>
                  <button
                    disabled={progress.isCorrect !== null}
                    onClick={() => setProgress(prev => ({ ...prev, userBooleanAnswer: false }))}
                    className={`py-3.5 px-4 rounded-xl border text-sm font-semibold transition-all text-center ${
                      progress.userBooleanAnswer === false
                        ? 'border-[#3b82f6] bg-[#0f172a] text-white font-bold'
                        : 'border-[#1e293b] bg-[#0a0a0a] text-slate-300 hover:bg-[#111827]'
                    }`}
                  >
                    No, se representa bien (Sin Overflow)
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* COMPROBAR ANSWER ACTION TRIGGER */}
          {progress.isCorrect === null && (
            <div className="pt-3 border-t border-[#1f2937]" id="quiz_submit_btn_wrapper">
              <button
                onClick={checkAnswer}
                disabled={
                  (currentQuestion.type === 'THEORY_MULTIPLE_CHOICE' && progress.selectedAnswerIndex === null) ||
                  (currentQuestion.type === 'BINARY_TO_DECIMAL' && progress.userDecimalAnswer === '') ||
                  (currentQuestion.type === 'OVERFLOW_DETECTION' && progress.userBooleanAnswer === null)
                }
                className="w-full bg-white text-black hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed font-sans text-sm font-bold py-3.5 px-4 rounded-xl transition-all shadow flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Comprobar Respuesta
              </button>
            </div>
          )}

          {/* DETAILED EXPLANATION PANEL (AFTER ANSWERS) */}
          <AnimatePresence>
            {progress.showAnswerDetails && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className={`rounded-2xl p-5 border space-y-3 ${
                  progress.isCorrect
                    ? 'bg-emerald-950/35 border-emerald-800/40 text-emerald-200'
                    : 'bg-rose-950/35 border-rose-800/40 text-rose-200'
                }`}
                id="answer_explanation_card"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-1.5 rounded-lg ${
                    progress.isCorrect ? 'bg-emerald-650 text-white' : 'bg-rose-650 text-white'
                  }`}>
                    {progress.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-400" />
                    )}
                  </div>
                  <div className="space-y-1 flex-1">
                    <span className="text-[10px] font-mono uppercase font-bold tracking-wider opacity-80 block">
                      Resultado de la Comprobación:
                    </span>
                    <h5 className="font-sans font-bold text-sm text-white">
                      {progress.isCorrect 
                        ? '¡EXCELENTE TRABAJO! RESPUESTA CORRECTA.' 
                        : 'RESPUESTA INCORRECTA. ¡ASÍ SE APRENDE!'
                      }
                    </h5>
                  </div>
                </div>

                <div className="text-slate-300 text-xs leading-relaxed py-2.5 whitespace-pre-line border-t border-[#1f2937] pt-2 font-sans">
                  {currentQuestion.explanation}
                </div>

                {/* Progress actions */}
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleNext}
                    className="bg-[#3b82f6] text-black font-sans text-xs font-bold py-2.5 px-5 rounded-xl shadow hover:bg-[#60a5fa] transition-colors inline-flex items-center gap-1.5"
                  >
                    Siguiente Pregunta
                    <ArrowRight className="w-4 h-4 text-black" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
