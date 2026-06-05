import React, { useState } from 'react';
import { Term } from '../types';
import { ChevronLeft, ChevronRight, RotateCw, BookOpen, Layers, X } from 'lucide-react';

interface FlashcardModeProps {
  terms: Term[];
  onClose: () => void;
}

const FlashcardMode: React.FC<FlashcardModeProps> = ({ terms, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Safety Check
  if (!terms || terms.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-500 gap-4">
            <div className="p-4 bg-slate-100 rounded-full dark:bg-slate-800">
                <BookOpen size={48} className="opacity-50" />
            </div>
            <p className="font-bold">موردی برای نمایش وجود ندارد.</p>
            <button 
                onClick={onClose} 
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors"
            >
                بازگشت
            </button>
        </div>
    );
  }

  const currentTerm = terms[currentIndex];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(false);
    setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % terms.length);
    }, 150);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(false);
    setTimeout(() => {
        setCurrentIndex((prev) => (prev - 1 + terms.length) % terms.length);
    }, 150);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  // Safe access to chapter just in case
  const chapterName = currentTerm?.chapter ? currentTerm.chapter.split(':')[0] : 'General';

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-2xl mx-auto px-4 relative">
      
      {/* Close Button Mobile */}
      <button 
        onClick={onClose}
        className="md:hidden absolute top-0 left-0 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
      >
        <X size={24} />
      </button>

      {/* Progress */}
      <div className="mb-6 flex items-center justify-between w-full text-slate-500 dark:text-slate-400 text-sm font-bold">
         <span>کارت {currentIndex + 1} از {terms.length}</span>
         <span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-xs">
            {chapterName}
         </span>
      </div>

      {/* Card Container */}
      <div 
        className="relative w-full aspect-[16/10] cursor-pointer group perspective-1000"
        onClick={handleFlip}
      >
        <div className={`
            w-full h-full transition-all duration-500 transform-style-3d shadow-2xl rounded-3xl relative
            ${isFlipped ? 'rotate-y-180' : ''}
        `}>
            
            {/* Front (Question/Title) */}
            <div className="absolute inset-0 backface-hidden bg-white dark:bg-slate-800 rounded-3xl border-2 border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center p-8 text-center">
                <div className="text-indigo-500 mb-4 opacity-80">
                    <BookOpen size={48} />
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white mb-2 font-[Vazirmatn]">
                    {currentTerm?.titleFa}
                </h3>
                <span className="text-lg font-mono text-slate-500 dark:text-slate-400 dir-ltr">
                    {currentTerm?.titleEn}
                </span>
                <p className="absolute bottom-6 text-xs text-slate-400 font-bold animate-pulse">
                    برای مشاهده پاسخ کلیک کنید
                </p>
            </div>

            {/* Back (Answer/Definition) */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 bg-indigo-600 dark:bg-indigo-900 text-white rounded-3xl flex flex-col items-center justify-center p-8 text-center border-2 border-indigo-500 overflow-y-auto custom-scrollbar">
                <div className="text-indigo-200 mb-4 opacity-80">
                    <Layers size={48} />
                </div>
                <h4 className="text-xl font-bold mb-4 border-b border-white/20 pb-2 w-full">تعریف مفهومی</h4>
                <p className="text-base md:text-lg leading-8 font-medium">
                    {currentTerm?.shortDefinition}
                </p>
                <div className="mt-6 pt-4 border-t border-white/10 w-full text-xs text-indigo-200 text-right dir-rtl">
                    <span className="block font-bold mb-1 opacity-70">نکته کلیدی:</span>
                    {currentTerm?.visualPrompt}
                </div>
            </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 mt-10">
        <button 
            onClick={handlePrev}
            className="p-4 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:scale-110 transition-all shadow-lg"
        >
            <ChevronRight size={24} />
        </button>

        <button 
            onClick={handleFlip}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-lg shadow-indigo-500/30 transition-all active:scale-95"
        >
            <RotateCw size={18} />
            چرخاندن کارت
        </button>

        <button 
            onClick={handleNext}
            className="p-4 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:scale-110 transition-all shadow-lg"
        >
            <ChevronLeft size={24} />
        </button>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default FlashcardMode;