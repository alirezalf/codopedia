
import React, { useMemo, useState, useEffect } from 'react';
import { Term, Chapter, Question } from '../types';
import { BookOpen, Code, Layers, Zap, BrainCircuit, Bookmark, AlertTriangle, Clock, Link, Highlighter, Volume2, Maximize, Minimize, Edit3, Save, Share2 } from 'lucide-react';
import QuizEngine from './QuizEngine';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, coy } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { terms } from '../data'; 
import SmartText from './SmartText'; 

interface TermCardProps {
  term: Term;
  chapterIndex: number;
  termIndex: number;
  isPdfMode?: boolean; 
  isBookmarked?: boolean;
  onToggleBookmark?: (id: string) => void;
  onNext?: () => void;
  onPrev?: () => void;
  isDarkMode?: boolean;
  searchQuery?: string;
  onSelectRelated?: (id: string) => void;
  fontSizeScale?: number;
  
  // New Props
  userNote?: string;
  onSaveNote?: (id: string, text: string) => void;
  zenMode?: boolean;
  onToggleZen?: () => void;
  
  // Dynamic Content Props
  allQuestions: Question[]; // Changed: Receive all questions as prop
}

const TermCard: React.FC<TermCardProps> = ({ 
  term, chapterIndex, termIndex, isPdfMode = false, 
  isBookmarked, onToggleBookmark, onNext, onPrev, isDarkMode,
  searchQuery = '', onSelectRelated, fontSizeScale = 1,
  userNote = '', onSaveNote, zenMode = false, onToggleZen,
  allQuestions = [] // Default to empty array
}) => {
  
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [noteText, setNoteText] = useState(userNote);
  const [isNoteOpen, setIsNoteOpen] = useState(false);

  useEffect(() => {
      setNoteText(userNote);
  }, [userNote, term.id]);

  const getChapterColor = (chap: Chapter) => {
    switch (chap) {
      case Chapter.OOP: return 'bg-blue-100 text-blue-900 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800';
      case Chapter.SOLID: return 'bg-emerald-100 text-emerald-900 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800';
      case Chapter.PATTERNS: return 'bg-purple-100 text-purple-900 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800';
      case Chapter.LARAVEL_CORE: return 'bg-orange-100 text-orange-900 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800';
      case Chapter.LARAVEL_ADVANCED: return 'bg-red-100 text-red-900 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800';
      case Chapter.TESTING: return 'bg-cyan-100 text-cyan-900 border-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-300 dark:border-cyan-800';
      case Chapter.GENERAL: return 'bg-slate-300 text-slate-900 border-slate-400 font-extrabold dark:bg-slate-700 dark:text-slate-200';
      case Chapter.PACKAGES: return 'bg-pink-100 text-pink-900 border-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-800';
      case Chapter.DATABASE: return 'bg-indigo-100 text-indigo-900 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800';
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200';
    }
  };

  const sectionNumber = `${chapterIndex}-${termIndex}`;
  
  // Dynamic Filtering of Questions
  const termQuestions = useMemo(() => {
      return allQuestions.filter(q => q.termId === term.id);
  }, [allQuestions, term.id]);

  const readingTime = useMemo(() => {
    const text = term.shortDefinition + ' ' + term.deepExplanation;
    const words = text.trim().split(/\s+/).length;
    const time = Math.ceil(words / 200); 
    return time < 1 ? 1 : time;
  }, [term]);

  const relatedTerms = useMemo(() => {
    if (isPdfMode) return [];
    return terms
      .filter(t => t.chapter === term.chapter && t.id !== term.id)
      .sort(() => 0.5 - Math.random()) 
      .slice(0, 2); 
  }, [term, isPdfMode]);

  // Backlinks Logic: Find terms that mention THIS term in their description
  const backlinks = useMemo(() => {
      if(isPdfMode) return [];
      const currentTitle = term.titleFa.toLowerCase();
      return terms.filter(t => t.id !== term.id && (
          t.shortDefinition.toLowerCase().includes(currentTitle) || 
          t.deepExplanation.toLowerCase().includes(currentTitle)
      )).slice(0, 3);
  }, [term, isPdfMode]);

  const highlightText = (text: string, query: string) => {
    if (!text) return ''; 
    if (!query || query.length < 2) return text;
    try {
        const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const parts = text.split(new RegExp(`(${escapedQuery})`, 'gi'));
        return parts.map((part, index) => 
          part.toLowerCase() === query.toLowerCase() ? 
          <mark key={index} className="bg-yellow-300 text-black rounded px-0.5">{part}</mark> : 
          part
        );
    } catch (e) {
        return text;
    }
  };

  const handleSpeak = () => {
      if (isSpeaking) {
          window.speechSynthesis.cancel();
          setIsSpeaking(false);
          return;
      }

      const textToRead = `${term.titleEn}. ${term.titleFa}. ${term.shortDefinition}. ${term.deepExplanation}`;
      const utterance = new SpeechSynthesisUtterance(textToRead);
      // Try to find a Persian voice, fallback to default (mostly English focused, but browser dependent)
      // Note: Browsers handle multi-language TTS differently.
      utterance.lang = 'fa-IR'; 
      utterance.rate = 0.9;
      
      utterance.onend = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
  };

  const handleSaveNoteAction = () => {
      if(onSaveNote) {
          onSaveNote(term.id, noteText || '');
          setIsNoteOpen(false);
      }
  };

  const baseFontSize = 16 * fontSizeScale;

  return (
    <article 
      id={`term-${term.id}`}
      className={`
        term-card rounded-2xl overflow-hidden mb-10 transition-all duration-300
        ${isPdfMode 
          ? 'bg-white border-b-2 border-slate-800 shadow-none mb-8 break-inside-avoid' 
          : 'bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md scroll-mt-24'}
        ${zenMode && !isPdfMode ? 'fixed inset-0 z-50 rounded-none m-0 h-full overflow-y-auto' : ''}
      `}
      style={{ fontSize: `${baseFontSize}px` }}
    >
      {/* Header */}
      <div className={`
        p-6 
        ${isPdfMode 
          ? 'border-b-2 border-slate-800 bg-white' 
          : 'border-b border-slate-100 dark:border-slate-700 bg-gradient-to-l from-white to-slate-50/50 dark:from-slate-800 dark:to-slate-800/50'}
      `}>
        <div className="flex flex-wrap gap-2 items-center justify-between mb-4">
          <span className={`px-3 py-1.5 rounded-lg text-[11px] font-black border ${getChapterColor(term.chapter)}`}>
            {term.chapter}
          </span>
          <div className="flex items-center gap-3">
             {/* Zen Mode Toggle */}
             {!isPdfMode && onToggleZen && (
                 <button onClick={onToggleZen} className="p-2 text-slate-400 hover:text-indigo-500" title={zenMode ? "خروج از حالت تمرکز" : "حالت تمرکز (Zen Mode)"}>
                     {zenMode ? <Minimize size={18} /> : <Maximize size={18} />}
                 </button>
             )}

             {/* TTS */}
             {!isPdfMode && (
                 <button onClick={handleSpeak} className={`p-2 rounded-full transition-colors ${isSpeaking ? 'text-green-500 animate-pulse' : 'text-slate-400 hover:text-indigo-500'}`} title="خواندن متن">
                     <Volume2 size={20} />
                 </button>
             )}

             {/* Estimated Time */}
             {!isPdfMode && (
                <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-700/50 px-2 py-1 rounded-full" title="زمان تخمینی مطالعه">
                    <Clock size={12} />
                    <span>{readingTime} دقیقه</span>
                </div>
             )}

             {/* Bookmark Button */}
             {!isPdfMode && onToggleBookmark && (
                <button 
                  onClick={() => onToggleBookmark(term.id)}
                  className={`p-2 rounded-full transition-colors ${isBookmarked ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                  title={isBookmarked ? "حذف از نشان‌شده‌ها" : "نشان کردن برای مرور"}
                >
                   <Bookmark size={20} fill={isBookmarked ? "currentColor" : "none"} />
                </button>
             )}
             <span className={`text-2xl font-black font-mono dir-ltr ${isPdfMode ? 'text-black' : 'text-red-600 dark:text-red-400'}`}>
               {sectionNumber}
             </span>
          </div>
        </div>
        
        {/* Title */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-end">
             <h2 className={`text-3xl font-black tracking-tight font-[Vazirmatn] leading-tight text-right w-full ${isPdfMode ? 'text-black' : 'text-slate-900 dark:text-white'}`} dir="rtl">
              {highlightText(term.titleFa, searchQuery)}
            </h2>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap direction-ltr text-left justify-end mt-1" dir="ltr">
            {term.abbreviation && (
               <span className={`px-2 py-0.5 rounded text-xs font-bold font-mono ${isPdfMode ? 'border border-black text-black bg-white' : 'bg-slate-800 text-white dark:bg-slate-700'}`}>
                 {highlightText(term.abbreviation, searchQuery)}
               </span>
            )}
            <h3 className={`text-lg font-sans font-bold unicode-bidi-isolate ${isPdfMode ? 'text-slate-900' : 'text-slate-500 dark:text-slate-400'}`}>
              {highlightText(term.titleEn, searchQuery)}
            </h3>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={`p-6 md:p-8 space-y-8 ${zenMode ? 'max-w-4xl mx-auto' : ''}`}>
        
        {/* Definition */}
        <div className={`
          p-5 rounded-r-xl border-r-4 text-right
          ${isPdfMode 
            ? 'bg-white border-black border-r-4 pl-0' 
            : 'bg-slate-50 dark:bg-slate-700/30 border-indigo-500 dark:border-indigo-400'}
        `} dir="rtl">
          <h4 className={`text-sm font-black mb-3 flex items-center gap-2 uppercase tracking-wider font-[Vazirmatn] ${isPdfMode ? 'text-black' : 'text-slate-500 dark:text-slate-300'}`}>
            <BookOpen size={16} />
            تعریف مفهومی
          </h4>
          <p className={`leading-8 font-bold text-right ${isPdfMode ? 'text-black' : 'text-slate-800 dark:text-slate-200'}`}>
            {isPdfMode || searchQuery ? highlightText(term.shortDefinition, searchQuery) : (
                <SmartText text={term.shortDefinition} onTermClick={onSelectRelated} currentTermId={term.id} />
            )}
          </p>
        </div>

        {/* Deep Dive */}
        <div dir="rtl" className="text-right">
          <h4 className={`text-lg font-black mb-4 flex items-center gap-2 font-[Vazirmatn] ${isPdfMode ? 'text-black' : 'text-slate-800 dark:text-white'}`}>
            <Layers size={20} className={isPdfMode ? 'text-black' : 'text-indigo-600 dark:text-indigo-400'} />
            تحلیل عمیق و تخصصی
          </h4>
          <div className={`leading-9 text-right space-y-4 ${isPdfMode ? 'text-black' : 'text-slate-600 dark:text-slate-300'}`}>
            {term.deepExplanation.split('\n').map((paragraph, idx) => (
              paragraph.trim() && <p key={idx}>
                  {isPdfMode || searchQuery ? highlightText(paragraph, searchQuery) : (
                      <SmartText text={paragraph} onTermClick={onSelectRelated} currentTermId={term.id} />
                  )}
              </p>
            ))}
          </div>
        </div>

        {/* Private Notes Section */}
        {!isPdfMode && onSaveNote && (
            <div className="border-t border-slate-100 dark:border-slate-700 pt-6">
                {!isNoteOpen && !userNote ? (
                    <button onClick={() => setIsNoteOpen(true)} className="flex items-center gap-2 text-xs font-bold text-indigo-500 hover:text-indigo-600">
                        <Edit3 size={14}/> افزودن یادداشت شخصی
                    </button>
                ) : (
                    <div className="bg-yellow-50 dark:bg-yellow-900/10 p-4 rounded-xl border border-yellow-200 dark:border-yellow-800">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-bold text-yellow-700 dark:text-yellow-500 flex items-center gap-1"><Edit3 size={12}/> یادداشت شما</span>
                            {userNote && !isNoteOpen && <button onClick={() => setIsNoteOpen(true)} className="text-xs text-slate-400">ویرایش</button>}
                        </div>
                        
                        {isNoteOpen ? (
                            <div>
                                <textarea 
                                    className="w-full bg-white dark:bg-slate-900 border border-yellow-300 dark:border-yellow-700 rounded-lg p-2 text-sm outline-none mb-2"
                                    rows={3}
                                    value={noteText}
                                    onChange={(e) => setNoteText(e.target.value)}
                                    placeholder="نکته‌ای برای خودتان بنویسید..."
                                />
                                <div className="flex justify-end gap-2">
                                    <button onClick={() => setIsNoteOpen(false)} className="text-xs text-slate-500">انصراف</button>
                                    <button onClick={handleSaveNoteAction} className="flex items-center gap-1 text-xs bg-indigo-600 text-white px-3 py-1 rounded shadow">
                                        <Save size={12}/> ذخیره
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{userNote}</p>
                        )}
                    </div>
                )}
            </div>
        )}

        {/* Visual / Image */}
        {term.visualPrompt && (
          <div className={`
            my-6 p-5 rounded-2xl text-right
            ${isPdfMode 
              ? 'border border-black bg-white' 
              : 'border-2 border-dashed border-slate-300 dark:border-slate-600 bg-slate-50/30 dark:bg-slate-700/20'}
          `} dir="rtl">
             <div className={`flex items-center gap-2 text-xs font-black mb-3 ${isPdfMode ? 'text-black' : 'text-slate-400 dark:text-slate-400'}`}>
                <Zap size={16} />
                تصویرسازی ذهنی (Visual Mnemonic)
             </div>
             <p className={`text-sm text-center font-medium leading-7 ${isPdfMode ? 'text-black' : 'text-slate-700 dark:text-slate-300'}`}>
               <span className={`block mb-1 font-bold ${isPdfMode ? 'text-black' : 'text-slate-900 dark:text-white'}`}>
                   {isPdfMode || searchQuery ? highlightText(term.visualPrompt, searchQuery) : (
                       <SmartText text={term.visualPrompt} onTermClick={onSelectRelated} currentTermId={term.id} />
                   )}
               </span>
             </p>
          </div>
        )}

        {/* Code Example (With Syntax Highlighting) */}
        {term.codeExample && (
          <div className="mt-6 dir-ltr text-left break-inside-avoid">
             <h4 className={`text-xs font-black mb-3 flex items-center gap-2 dir-rtl font-[Vazirmatn] justify-end ${isPdfMode ? 'text-black' : 'text-slate-400 dark:text-slate-400'}`}>
              <Code size={16} />
              مثال کد
            </h4>
            <div className={`
              rounded-xl overflow-hidden relative group text-sm
              ${isPdfMode ? 'border border-black' : 'shadow-xl'}
            `}>
              {isPdfMode ? (
                 <pre className="p-4 bg-white text-black font-mono whitespace-pre-wrap">{term.codeExample}</pre>
              ) : (
                 <SyntaxHighlighter 
                    language="php" 
                    style={isDarkMode ? vscDarkPlus : coy}
                    customStyle={{ margin: 0, borderRadius: '0.75rem', padding: '1.5rem', fontSize: `${baseFontSize * 0.9}px` }}
                    wrapLongLines={true}
                 >
                    {term.codeExample}
                 </SyntaxHighlighter>
              )}
            </div>
          </div>
        )}

        {/* Embedded Quiz Section */}
        {!isPdfMode && termQuestions.length > 0 && (
          <div className="mt-12 pt-8 border-t-2 border-dashed border-slate-200 dark:border-slate-700">
             <div className="mb-6 flex items-center gap-3">
                <div className="p-2.5 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl text-indigo-600 dark:text-indigo-400 shadow-sm">
                  <BrainCircuit size={24} />
                </div>
                <div>
                   <h3 className="text-xl font-black text-slate-800 dark:text-white font-[Vazirmatn]">
                     سنجش یادگیری: {term.titleFa}
                   </h3>
                   <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                     با پاسخ دادن به سوالات زیر، یادگیری خود را تثبیت کنید.
                   </p>
                </div>
             </div>
             
             <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <QuizEngine 
                 title="" 
                 questions={termQuestions} 
                 isEmbedded={true}
                 isDarkMode={isDarkMode}
                 onTermClick={onSelectRelated}
                 speedRun={zenMode} // Auto enable speed run in Zen mode
               />
             </div>
          </div>
        )}

        {/* Backlinks (Reversed Links) */}
        {!isPdfMode && backlinks.length > 0 && onSelectRelated && (
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <h5 className="text-xs font-black text-slate-400 mb-3 flex items-center gap-2">
                    <Link size={12} /> ارجاعات به این مطلب (Backlinks):
                </h5>
                <div className="flex flex-wrap gap-2">
                    {backlinks.map(bl => (
                        <button 
                            key={bl.id}
                            onClick={() => onSelectRelated(bl.id)}
                            className="text-xs bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-slate-600 dark:text-slate-300 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors"
                        >
                            {bl.titleFa}
                        </button>
                    ))}
                </div>
            </div>
        )}

        {/* Auto Related Terms Suggestion */}
        {!isPdfMode && relatedTerms.length > 0 && onSelectRelated && (
           <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
              <h5 className="text-sm font-black text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
                 <Link size={14} /> مطالب مرتبط پیشنهادی:
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                 {relatedTerms.map(rt => (
                    <button 
                       key={rt.id} 
                       onClick={() => onSelectRelated(rt.id)}
                       className="text-right p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all group"
                    >
                       <div className="font-bold text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 text-sm">
                          {rt.titleFa}
                       </div>
                       <div className="text-xs text-slate-400 mt-1 truncate font-mono dir-ltr">{rt.titleEn}</div>
                    </button>
                 ))}
              </div>
           </div>
        )}

        {/* Footer Actions */}
        {!isPdfMode && (
           <div className="pt-6 border-t border-slate-100 dark:border-slate-700 flex flex-wrap justify-between items-center gap-4">
              <div className="flex gap-4">
                  <button 
                     onClick={() => {
                         const subject = `گزارش اشکال: ${term.titleFa} (${term.id})`;
                         window.open(`mailto:alirezalf@gmail.com?subject=${encodeURIComponent(subject)}`);
                     }}
                     className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-red-500 transition-colors"
                  >
                     <AlertTriangle size={14} />
                     گزارش اشکال
                  </button>
                  <button 
                     onClick={() => {
                         // Simple share logic using clipboard
                         navigator.clipboard.writeText(`${term.titleFa}\n${term.shortDefinition}\n\nRead more in CodeEncyclopedia`);
                         alert('خلاصه مطلب در کلیپ‌بورد کپی شد.');
                     }}
                     className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-blue-500 transition-colors"
                  >
                     <Share2 size={14} />
                     اشتراک
                  </button>
              </div>

              <div className="flex gap-2">
                 {onPrev && (
                    <button onClick={onPrev} className="text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors">
                       قبلی
                    </button>
                 )}
                 {onNext && (
                    <button onClick={onNext} className="text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-800 dark:bg-indigo-600 text-white hover:bg-slate-900 dark:hover:bg-indigo-700 transition-colors">
                       بعدی
                    </button>
                 )}
              </div>
           </div>
        )}

      </div>
    </article>
  );
};

export default TermCard;
