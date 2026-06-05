
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Question } from '../types';
import { CheckCircle2, XCircle, RefreshCw, Trophy, ArrowLeft, BrainCircuit, Check, Info, ArrowRightCircle, Timer, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import SmartText from './SmartText';

// Define the shape of a saved answer
export interface QuizHistoryItem {
    qId: string;
    correct: boolean;
    selectedOption: number;
}

// Define the progress object passed from parent
export interface QuizProgressState {
    index: number;
    score: number;
    history: QuizHistoryItem[];
}

interface QuizEngineProps {
  title: string;
  questions: Question[];
  onClose?: () => void;
  isEmbedded?: boolean; 
  isDarkMode?: boolean;
  onComplete?: (score: number, total: number) => void;
  onContinue?: () => void;
  hasMoreQuestions?: boolean;
  onTermClick?: (termId: string) => void; 
  speedRun?: boolean;
  // New props for state persistence
  initialProgress?: QuizProgressState;
  onProgressUpdate?: (state: QuizProgressState) => void;
}

const QUESTION_DURATION = 20; // 20 Seconds per question

const QuizEngine: React.FC<QuizEngineProps> = ({ 
    title, questions, onClose, isEmbedded = false, isDarkMode = false, onComplete, 
    onContinue, hasMoreQuestions = false, onTermClick, speedRun = false,
    initialProgress, onProgressUpdate
}) => {
  
  // --- SHUFFLING LOGIC ---
  // We shuffle options only once when the questions prop changes.
  const shuffledQuestions = useMemo(() => {
      return questions.map(q => {
          // Create an array of objects to keep track of original indices
          const optionsWithIndex = q.options.map((opt, i) => ({
              text: opt,
              originalIndex: i
          }));

          // Shuffle the options array
          for (let i = optionsWithIndex.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [optionsWithIndex[i], optionsWithIndex[j]] = [optionsWithIndex[j], optionsWithIndex[i]];
          }

          // Find where the correct answer moved to
          const newCorrectIndex = optionsWithIndex.findIndex(item => item.originalIndex === q.correctOptionIndex);

          // Return new question object with shuffled options and updated correct index
          return {
              ...q,
              options: optionsWithIndex.map(item => item.text),
              correctOptionIndex: newCorrectIndex
          };
      });
  }, [questions]);

  // Initialize state from props if available
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(initialProgress?.index || 0);
  const [score, setScore] = useState(initialProgress?.score || 0);
  const [userAnswers, setUserAnswers] = useState<QuizHistoryItem[]>(initialProgress?.history || []);
  
  // UI State (Derived or Local)
  const currentHistoryItem = userAnswers[currentQuestionIndex];
  // selectedOption can be -1 if time ran out
  const [selectedOption, setSelectedOption] = useState<number | null>(currentHistoryItem ? currentHistoryItem.selectedOption : null);
  const [isAnswered, setIsAnswered] = useState(!!currentHistoryItem);
  const [showResult, setShowResult] = useState(false);
  
  // Timer State (Per Question)
  const [timeLeft, setTimeLeft] = useState(QUESTION_DURATION);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Sync state changes to parent
  const updateParent = (newIndex: number, newScore: number, newHistory: QuizHistoryItem[]) => {
      if (onProgressUpdate) {
          onProgressUpdate({
              index: newIndex,
              score: newScore,
              history: newHistory
          });
      }
  };

  // Timer Logic
  useEffect(() => {
      // If NOT speedRun, do not start timer logic
      if (!speedRun) return;

      // If already answered or showing result, stop timer
      if (isAnswered || showResult) {
          if (timerRef.current) clearInterval(timerRef.current);
          return;
      }

      // Reset timer if it's a new question (and not answered yet)
      // Note: We handle the reset in handleNext usually, but if we navigate back/forth or init:
      if (!currentHistoryItem && timeLeft === 0) {
           setTimeLeft(QUESTION_DURATION);
      }

      timerRef.current = setInterval(() => {
          setTimeLeft(prev => {
              if (prev <= 1) {
                  handleTimeUp();
                  return 0;
              }
              return prev - 1;
          });
      }, 1000);

      return () => { if(timerRef.current) clearInterval(timerRef.current); };
  }, [currentQuestionIndex, isAnswered, showResult, speedRun]);

  // Handle Time Out
  const handleTimeUp = () => {
      if(timerRef.current) clearInterval(timerRef.current);
      
      if (!isAnswered) {
          setIsAnswered(true);
          setSelectedOption(-1); // -1 indicates timeout/no selection

          const newHistory = [...userAnswers];
          // Save as incorrect (or timeout)
          newHistory[currentQuestionIndex] = { 
              qId: shuffledQuestions[currentQuestionIndex].id, 
              correct: false,
              selectedOption: -1 
          };
          
          setUserAnswers(newHistory);
          // Score does NOT increase
          updateParent(currentQuestionIndex, score, newHistory);
      }
  };

  if (!shuffledQuestions || shuffledQuestions.length === 0) {
    return (
      <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 rounded-xl border border-yellow-200 dark:border-yellow-800 text-center">
        <p className="font-bold">هنوز سوالی برای این بخش طراحی نشده است.</p>
      </div>
    );
  }

  const currentQuestion = shuffledQuestions[currentQuestionIndex];

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null || selectedOption === -1) return;
    if (timerRef.current) clearInterval(timerRef.current);

    const isCorrect = selectedOption === currentQuestion.correctOptionIndex;
    setIsAnswered(true);
    
    const newHistory = [...userAnswers];
    if (!newHistory[currentQuestionIndex]) {
        newHistory[currentQuestionIndex] = { 
            qId: currentQuestion.id, 
            correct: isCorrect,
            selectedOption: selectedOption 
        };
    }

    const newScore = isCorrect ? score + 1 : score;
    
    setUserAnswers(newHistory);
    setScore(newScore);
    updateParent(currentQuestionIndex, newScore, newHistory);
  };

  const handleNext = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      
      // Check history for next question
      const nextHistoryItem = userAnswers[nextIndex];
      if (nextHistoryItem) {
          setSelectedOption(nextHistoryItem.selectedOption);
          setIsAnswered(true);
          // Don't reset timer visually if already answered, but technically it doesn't matter as logic stops it
          setTimeLeft(0); 
      } else {
          setSelectedOption(null);
          setIsAnswered(false);
          setTimeLeft(QUESTION_DURATION); // Reset timer for new question
      }
      
      updateParent(nextIndex, score, userAnswers);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
      setShowResult(true);
      if(onComplete) onComplete(score, shuffledQuestions.length);
      
      const percentage = Math.round((score / shuffledQuestions.length) * 100);
      if (percentage >= 70) {
          try {
            const fireConfetti = (confetti as any).default || confetti;
            if (typeof fireConfetti === 'function') {
                fireConfetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 }
                });
            }
          } catch (e) {
              console.warn('Confetti animation failed:', e);
          }
      }
  }

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
    setUserAnswers([]);
    setTimeLeft(QUESTION_DURATION);
    updateParent(0, 0, []);
  };

  // Result View
  if (showResult) {
    const percentage = Math.round((score / shuffledQuestions.length) * 100);
    let message = '';
    let colorClass = '';

    if (percentage === 100) { message = 'فوق‌العاده! استاد تمام!'; colorClass = 'text-emerald-600 dark:text-emerald-400'; }
    else if (percentage >= 70) { message = 'آفرین! تسلط خوبی دارید.'; colorClass = 'text-blue-600 dark:text-blue-400'; }
    else if (percentage >= 50) { message = 'بد نبود، اما جای تمرین دارد.'; colorClass = 'text-yellow-600 dark:text-yellow-400'; }
    else { message = 'نیاز به مطالعه بیشتر دارید.'; colorClass = 'text-red-600 dark:text-red-400'; }

    return (
      <div className={`bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden ${isEmbedded ? 'border-2 border-dashed border-slate-200 dark:border-slate-700' : 'max-w-md mx-auto mt-10 border border-slate-200 dark:border-slate-700'}`}>
        <div className="bg-slate-900 dark:bg-slate-950 text-white p-6 text-center">
          <Trophy size={48} className={`mx-auto mb-4 ${percentage >= 70 ? 'text-yellow-400' : 'text-slate-500'}`} />
          <h2 className="text-2xl font-black font-[Vazirmatn]">نتیجه آزمون</h2>
        </div>
        <div className="p-8 text-center space-y-6">
          <div>
            <span className={`text-5xl font-black ${colorClass}`}>{score}</span>
            <span className="text-slate-400 dark:text-slate-500 text-xl font-bold"> / {shuffledQuestions.length}</span>
          </div>
          <p className={`font-bold text-lg ${colorClass}`}>{message}</p>
          
          <div className="flex gap-4 justify-center text-sm font-bold text-slate-500 dark:text-slate-400">
             <div className="flex items-center gap-1"><CheckCircle2 size={16} className="text-emerald-500"/> {score} صحیح</div>
             <div className="flex items-center gap-1"><XCircle size={16} className="text-red-500"/> {shuffledQuestions.length - score} غلط</div>
          </div>

          <div className="flex flex-col gap-2 pt-4">
            {onContinue && hasMoreQuestions && (
                <button 
                    onClick={onContinue}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/30 animate-pulse"
                >
                    <ArrowRightCircle size={20} /> ادامه آزمون (۲۰ سوال بعدی)
                </button>
            )}

            <div className="flex gap-2">
                <button onClick={handleRetry} className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-6 py-3 rounded-xl font-bold transition-colors">
                <RefreshCw size={18} /> تلاش مجدد
                </button>
                {onClose && (
                <button onClick={onClose} className="flex-1 bg-white border-2 border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 px-6 py-3 rounded-xl font-bold transition-colors">
                    بازگشت
                </button>
                )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Calculate timer color
  let timerColor = 'text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700';
  if (timeLeft <= 5 && !isAnswered) timerColor = 'text-red-600 bg-red-100 dark:bg-red-900/30 animate-pulse';
  else if (timeLeft <= 10 && !isAnswered) timerColor = 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30';

  return (
    <div className={`bg-white dark:bg-slate-800 rounded-2xl overflow-hidden ${isEmbedded ? 'border-2 border-indigo-100 dark:border-indigo-900/30 mt-8' : 'shadow-2xl max-w-2xl mx-auto my-8 border border-slate-200 dark:border-slate-700'}`}>
      
      {/* Header */}
      <div className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700 p-4 flex flex-col gap-3">
         <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
                <BrainCircuit className="text-indigo-600 dark:text-indigo-400" size={24} />
                <h3 className="font-black text-slate-700 dark:text-slate-200 font-[Vazirmatn]">{title}</h3>
            </div>
            <span className="text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded-md">
                سوال {currentQuestionIndex + 1} از {shuffledQuestions.length}
            </span>
         </div>

         {/* Timer Bar - Only show if speedRun is active */}
         {speedRun && (
             <div className="flex items-center gap-3">
                 <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono font-bold text-sm transition-colors ${timerColor}`}>
                     <Timer size={16} />
                     <span>00:{timeLeft.toString().padStart(2, '0')}</span>
                 </div>
                 <div className="flex-1 h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                     <div 
                        className={`h-full transition-all duration-1000 ease-linear ${timeLeft <= 5 ? 'bg-red-500' : timeLeft <= 10 ? 'bg-yellow-500' : 'bg-emerald-500'}`}
                        style={{ width: `${(timeLeft / QUESTION_DURATION) * 100}%` }}
                     ></div>
                 </div>
             </div>
         )}
      </div>

      <div className="p-6 md:p-8">
        <h4 className="text-lg md:text-xl font-bold text-slate-800 dark:text-white mb-8 leading-8 text-right font-[Vazirmatn]">
           {currentQuestion.type === 'fill-blank' && <span className="text-xs text-blue-500 dark:text-blue-400 block mb-2">جای خالی را پر کنید:</span>}
           <SmartText text={currentQuestion.questionText} onTermClick={onTermClick} />
        </h4>

        {/* Timeout Message */}
        {isAnswered && selectedOption === -1 && speedRun && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-2 text-red-600 dark:text-red-300 text-sm font-bold animate-in fade-in slide-in-from-top-2">
                <AlertCircle size={18} />
                <span>زمان شما تمام شد! امتیاز این سوال را از دست دادید.</span>
            </div>
        )}

        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
             let optionClass = "border-2 p-4 rounded-xl w-full text-right font-medium transition-all duration-200 flex justify-between items-center ";
             const isSelected = selectedOption === index;
             const isCorrect = index === currentQuestion.correctOptionIndex;

             if (isAnswered) {
                if (isCorrect) {
                   optionClass += "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500 text-emerald-800 dark:text-emerald-300";
                } else if (isSelected && !isCorrect) {
                   optionClass += "bg-red-50 dark:bg-red-900/20 border-red-500 text-red-800 dark:text-red-300";
                } else {
                   optionClass += "bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-700 text-slate-400 opacity-60";
                }
             } else {
                if (isSelected) {
                   optionClass += "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-900 dark:text-indigo-200 shadow-md transform scale-[1.01]";
                } else {
                   optionClass += "border-slate-200 dark:border-slate-600 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300";
                }
             }

             return (
              <button 
                key={index} 
                onClick={() => handleOptionClick(index)}
                disabled={isAnswered} // Disabled if answered or timed out
                className={optionClass}
              >
                <span>
                    <SmartText text={option} onTermClick={undefined} /> 
                </span>
                
                <div className="shrink-0">
                    {!isAnswered && isSelected && <Check size={20} className="text-indigo-600 dark:text-indigo-400" />}
                    {isAnswered && isCorrect && <CheckCircle2 size={20} className="text-emerald-600 dark:text-emerald-400"/>}
                    {isAnswered && isSelected && !isCorrect && <XCircle size={20} className="text-red-500 dark:text-red-400"/>}
                </div>
              </button>
             );
          })}
        </div>

        {/* Explanation Section */}
        {isAnswered && currentQuestion.explanation && (
           <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl animate-in fade-in slide-in-from-top-2">
              <div className="flex items-start gap-3">
                 <Info size={20} className="text-blue-600 dark:text-blue-400 shrink-0 mt-1" />
                 <div>
                    <h5 className="font-bold text-blue-800 dark:text-blue-300 mb-1">توضیح تکمیلی:</h5>
                    <div className="text-sm text-blue-700 dark:text-blue-200 leading-6">
                        <SmartText text={currentQuestion.explanation} onTermClick={onTermClick} />
                    </div>
                 </div>
              </div>
           </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-700 flex justify-end">
         {!isAnswered ? (
            <button 
               onClick={handleSubmit} 
               disabled={selectedOption === null}
               className={`px-8 py-3 rounded-xl font-bold transition-all ${selectedOption !== null ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg hover:shadow-indigo-500/30' : 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'}`}
            >
               ثبت پاسخ
            </button>
         ) : (
            <button 
               onClick={handleNext} 
               className="px-8 py-3 rounded-xl font-bold bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-900 dark:hover:bg-slate-600 shadow-lg flex items-center gap-2"
            >
               {currentQuestionIndex < shuffledQuestions.length - 1 ? 'سوال بعدی' : 'مشاهده نتیجه'} <ArrowLeft size={18}/>
            </button>
         )}
      </div>
    </div>
  );
};

export default QuizEngine;
