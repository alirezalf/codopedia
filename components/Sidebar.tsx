
import React, { useState, useEffect, useMemo } from 'react';
import { Chapter, Term, Question } from '../types';
import { Box, ShieldCheck, Layers, Database, PlayCircle, BookOpen, Wrench, Package, Server, Layout, Mail, BrainCircuit, ChevronDown, ChevronUp, Bookmark, Moon, Sun, Upload, Save, RotateCw, PlusCircle, PenTool, Code2, ChevronLeft, ChevronRight, BarChart2, Book, HelpCircle, Phone, User, AtSign } from 'lucide-react';

interface SidebarProps {
  selectedChapter: Chapter | 'All' | 'Quiz' | 'Bookmarks' | 'Flashcards' | 'Dashboard' | 'Glossary';
  onSelectChapter: (chap: any) => void;
  onSelectTerm?: (termId: string) => void;
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  completedCount: number;
  totalCount: number;
  bookmarkedTerms: string[];
  onImportProgress: () => void;
  onExportProgress: () => void;
  onOpenContentEditor: () => void;
  onOpenQuizCreator: () => void;
  onGenerateCode: () => void;
  onOpenGuide: () => void; // New Prop
  terms: Term[];
  questions: Question[];
  xp: number;
  streak: number;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  selectedChapter, onSelectChapter, onSelectTerm, isOpen, onClose, onToggle,
  isDarkMode, onToggleTheme, completedCount, totalCount, bookmarkedTerms,
  onImportProgress, onExportProgress, onOpenContentEditor, onOpenQuizCreator, onGenerateCode, onOpenGuide,
  terms, questions, xp, streak
}) => {
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);

  // OPTIMIZATION: Pre-calculate groupings to avoid heavy filtering during render loop
  const { termsByChapter, questionsByChapter, questionsByTerm } = useMemo(() => {
    const tByC: Record<string, Term[]> = {};
    const qByC: Record<string, number> = {};
    const qByT: Record<string, number> = {};

    // Group Terms by Chapter
    terms.forEach(term => {
      if (!tByC[term.chapter]) {
        tByC[term.chapter] = [];
      }
      tByC[term.chapter].push(term);
    });

    // Count Questions
    questions.forEach(q => {
      // By Chapter
      qByC[q.chapter] = (qByC[q.chapter] || 0) + 1;
      
      // By Term
      if (q.termId) {
        qByT[q.termId] = (qByT[q.termId] || 0) + 1;
      }
    });

    return { 
      termsByChapter: tByC, 
      questionsByChapter: qByC, 
      questionsByTerm: qByT 
    };
  }, [terms, questions]);

  useEffect(() => {
    if (!['All', 'Quiz', 'Bookmarks', 'Flashcards', 'Dashboard', 'Glossary'].includes(selectedChapter as string)) {
      setExpandedChapter(selectedChapter as string);
    }
  }, [selectedChapter]);

  const handleChapterClick = (id: string) => {
    if (['Dashboard', 'Glossary', 'All', 'Quiz', 'Bookmarks', 'Flashcards'].includes(id)) {
        onSelectChapter(id);
    } else {
        if (expandedChapter === id) {
            setExpandedChapter(null);
        } else {
            setExpandedChapter(id);
            onSelectChapter(id);
        }
    }
  };
  
  const chapters = [
    { id: 'Dashboard', label: 'داشبورد پیشرفت', icon: <BarChart2 size={18} />, isSpecial: false },
    { id: 'Glossary', label: 'واژه‌نامه الفبایی', icon: <Book size={18} />, isSpecial: false },
    { id: 'All', label: 'نقشه راه جامع', icon: <Layout size={18} /> },
    { id: 'Bookmarks', label: `نشان‌شده‌ها (${bookmarkedTerms.length})`, icon: <Bookmark size={18} />, isSpecial: false },
    { id: 'Flashcards', label: 'مرور با فلش‌کارت', icon: <RotateCw size={18} />, isSpecial: false }, 
    { id: 'Quiz', label: `آزمون جامع (${questions.length} سوال)`, icon: <BrainCircuit size={18} />, isSpecial: true },
    { id: Chapter.OOP, label: 'فصل ۱: مفاهیم پایه OOP', icon: <Box size={18} /> },
    { id: Chapter.SOLID, label: 'فصل ۲: اصول SOLID', icon: <ShieldCheck size={18} /> },
    { id: Chapter.PATTERNS, label: 'فصل ۳: دیزاین پترن‌ها', icon: <Layers size={18} /> },
    { id: Chapter.LARAVEL_CORE, label: 'فصل ۴: معماری لاراول', icon: <Database size={18} /> },
    { id: Chapter.LARAVEL_ADVANCED, label: 'فصل ۵: رویدادها و صف‌ها', icon: <PlayCircle size={18} /> },
    { id: Chapter.TESTING, label: 'فصل ۶: تست‌نویسی', icon: <BookOpen size={18} /> },
    { id: Chapter.GENERAL, label: 'فصل ۷: ابزارها و امنیت', icon: <Wrench size={18} /> },
    { id: Chapter.PACKAGES, label: 'فصل ۸: پکیج‌های لاراول', icon: <Package size={18} /> },
    { id: Chapter.DATABASE, label: 'فصل ۹: پایگاه داده', icon: <Server size={18} /> },
  ];

  return (
    <>
      {/* Backdrop for Mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden print:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`
            fixed top-0 right-0 h-full w-72 bg-slate-900 dark:bg-slate-950 text-white z-50 
            transform transition-transform duration-300 ease-in-out shadow-2xl print:hidden flex flex-col border-l border-slate-800
            ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Toggle Button */}
        <button 
            onClick={onToggle}
            className="absolute top-1/2 -left-10 w-10 h-16 bg-slate-900 dark:bg-slate-950 text-white rounded-l-xl flex items-center justify-center shadow-[-4px_0_10px_rgba(0,0,0,0.1)] hover:bg-indigo-600 hover:w-12 transition-all duration-300 focus:outline-none z-50 border-y border-l border-slate-800"
            style={{ transform: 'translateY(-50%)' }}
            aria-label="Toggle Sidebar"
        >
            {isOpen ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
        </button>

        {/* Header with Stats */}
        <div className="p-4 border-b border-slate-800 shrink-0 bg-slate-900/50 backdrop-blur relative overflow-hidden">
          <div className="relative z-10 flex justify-between items-start">
              <div>
                <h1 className="text-xl font-black text-indigo-400 font-[Vazirmatn] tracking-tight">CodeEnc</h1>
                <p className="text-[10px] text-slate-400 font-bold mt-0.5 opacity-80">دایره‌المعارف اصطلاحات برنامه‌نویسی</p>
                <div className="flex items-center gap-3 mt-3 text-xs font-mono text-slate-300">
                    <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700 text-yellow-400 font-bold">XP: {xp}</span>
                    <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700 text-red-400 font-bold">🔥 {streak}</span>
                </div>
              </div>
              <button 
                onClick={onToggleTheme}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                title="تغییر تم"
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
          </div>
        </div>

        {/* Contribution Actions */}
        <div className="p-3 border-b border-slate-800 grid grid-cols-2 gap-2 bg-slate-900/30">
            <button 
                onClick={() => { onOpenContentEditor(); onClose(); }}
                className="flex items-center justify-center gap-1 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 text-xs py-2 rounded-lg transition-colors border border-emerald-600/20 font-bold"
            >
                <PlusCircle size={14} /> افزودن مطلب
            </button>
            <button 
                onClick={() => { onOpenQuizCreator(); onClose(); }}
                className="flex items-center justify-center gap-1 bg-purple-600/10 hover:bg-purple-600/20 text-purple-400 text-xs py-2 rounded-lg transition-colors border border-purple-600/20 font-bold"
            >
                <PenTool size={14} /> طرح سوال
            </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-hide">
          <style>{` .scrollbar-hide::-webkit-scrollbar { display: none; } .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; } `}</style>
          
          {chapters.map((item: any) => {
            // Check if it's a content chapter to filter terms
            const isContentChapter = !['All', 'Quiz', 'Bookmarks', 'Flashcards', 'Dashboard', 'Glossary'].includes(item.id);
            
            // OPTIMIZATION: Use pre-calculated data
            const chapterTerms = isContentChapter
                ? (termsByChapter[item.id] || [])
                : [];
            
            const termCount = chapterTerms.length;
            
            // OPTIMIZATION: Use pre-calculated data
            const questionCount = isContentChapter
                ? (questionsByChapter[item.id] || 0)
                : 0;
            
            const isActive = selectedChapter === item.id;
            const isExpanded = expandedChapter === item.id;

            const [chapNum, chapTitle] = item.label.includes(':') 
                ? item.label.split(':').map((s: string) => s.trim()) 
                : [item.label, ''];

            return (
              <div key={item.id} className="mb-2">
                <button
                  onClick={() => handleChapterClick(item.id)}
                  className={`
                    w-full flex items-start gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm relative group
                    ${isActive 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' 
                      : item.isSpecial 
                        ? 'bg-emerald-900/30 text-emerald-400 hover:bg-emerald-900/50 border border-emerald-900/50 my-2'
                        : item.id === 'Dashboard' ? 'text-blue-400 hover:bg-slate-800'
                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                  `}
                >
                  <span className="shrink-0 mt-1">{item.icon}</span>
                  
                  <div className="flex-1 text-right flex flex-col min-w-0">
                     {chapTitle ? (
                        <>
                            <span className="text-[10px] opacity-70 font-bold mb-0.5">{chapNum}:</span>
                            <span className={`leading-5 font-bold ${isActive ? 'text-white' : 'text-slate-200 group-hover:text-white'}`}>
                                {chapTitle}
                            </span>
                        </>
                     ) : (
                        <span className={`leading-5 font-bold ${isActive ? 'text-white' : ''}`}>
                           {item.label}
                        </span>
                     )}
                  </div>
                  
                  {/* Chapter Stats */}
                  {(termCount > 0 || questionCount > 0) && (
                    <div className="flex flex-col items-end gap-1 shrink-0 mt-0.5">
                      {termCount > 0 && (
                          <span className="bg-slate-700/80 text-slate-300 text-[10px] px-1.5 py-0.5 rounded-md min-w-[20px] text-center" title="تعداد مباحث">
                              {termCount}
                          </span>
                      )}
                      {questionCount > 0 && (
                          <span className="bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 text-[10px] px-1.5 py-0.5 rounded-md min-w-[20px] text-center" title="تعداد سوالات">
                              {questionCount}?
                          </span>
                      )}
                    </div>
                  )}

                  {chapterTerms.length > 0 && (
                     <div className="shrink-0 mt-1.5 ml-1">
                        {isExpanded ? <ChevronUp size={14} className="text-white/70" /> : <ChevronDown size={14} className="text-white/30" />}
                     </div>
                  )}
                </button>

                {isExpanded && chapterTerms.length > 0 && (
                  <div className="mt-1 mr-2 border-r border-slate-700 pr-2 space-y-0.5 animate-in slide-in-from-right-2 duration-200 bg-slate-800/30 rounded-lg p-1">
                     {chapterTerms.map((term) => {
                       const termQCount = questionsByTerm[term.id] || 0;
                       
                       return (
                         <button
                           key={term.id}
                           onClick={(e) => {
                               e.stopPropagation();
                               if(onSelectTerm) onSelectTerm(term.id);
                               if (window.innerWidth < 768) onClose();
                           }}
                           className="w-full text-right text-[11px] text-slate-400 hover:text-white hover:bg-slate-700/50 px-3 py-2 rounded-md transition-colors truncate flex items-center justify-between gap-2 group/term"
                         >
                           <div className="flex items-center gap-2 truncate">
                               <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover/term:bg-indigo-400 shrink-0 transition-colors"></span>
                               <span className="truncate">{term.titleFa}</span>
                           </div>
                           
                           {/* Term Specific Question Count */}
                           {termQCount > 0 && (
                               <span className="text-[9px] bg-yellow-500/10 text-yellow-500 px-1.5 rounded border border-yellow-500/20 shrink-0 font-mono transition-colors group-hover/term:bg-yellow-500 group-hover/term:text-black">
                                   {termQCount}?
                               </span>
                           )}
                         </button>
                       );
                     })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-800 bg-slate-950/80 shrink-0">
           {/* Tools Grid */}
           <div className="grid grid-cols-4 gap-1 p-3 border-b border-slate-900/50">
              <button onClick={onExportProgress} className="bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-[9px] py-2 rounded flex flex-col items-center justify-center gap-1 transition-colors">
                 <Save size={14} /> بکاپ
              </button>
              <button onClick={onImportProgress} className="bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-[9px] py-2 rounded flex flex-col items-center justify-center gap-1 transition-colors">
                 <Upload size={14} /> بازیابی
              </button>
              <button onClick={onGenerateCode} className="bg-slate-900 hover:bg-slate-800 text-blue-400 hover:text-blue-300 text-[9px] py-2 rounded flex flex-col items-center justify-center gap-1 transition-colors">
                 <Code2 size={14} /> کد
              </button>
              <button onClick={onOpenGuide} className="bg-slate-900 hover:bg-slate-800 text-emerald-400 hover:text-emerald-300 text-[9px] py-2 rounded flex flex-col items-center justify-center gap-1 transition-colors">
                 <HelpCircle size={14} /> راهنما
              </button>
           </div>

           {/* Progress Bar */}
           <div className="px-4 py-2">
              <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                 <span>پیشرفت کل:</span>
                 <span className="font-mono">{Math.round((completedCount / totalCount) * 100) || 0}%</span>
              </div>
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                 <div className="h-full bg-emerald-500 transition-all duration-1000 shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{ width: `${(completedCount / totalCount) * 100}%` }}></div>
              </div>
           </div>

           {/* Author Info */}
           <div className="px-4 py-3 bg-slate-900/50 text-[10px] text-slate-500 flex flex-col gap-1.5 border-t border-slate-900">
               <div className="flex items-center gap-2 text-slate-400 font-bold">
                   <User size={10} className="text-indigo-500" />
                   <span>علیرضا لباف</span>
               </div>
               <div className="flex items-center justify-between font-mono opacity-70">
                   <div className="flex items-center gap-1">
                        <Phone size={10} />
                        <span dir="ltr" className="text-[9px] font-mono">+98 919 660 0545</span>
                   </div>
                   <div className="flex items-center gap-1">
                        <AtSign size={10} />
                        <span className="dir-ltr text-[9px]">alirezalf@gmail.com</span>
                   </div>
               </div>
           </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
