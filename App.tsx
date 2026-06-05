
/**
 * @author Alireza Labbaf
 * @email alirezalf@gmail.com
 * @phone +989196600545
 * @license MIT - All Rights Reserved
 */

import React, { useState, useMemo, useEffect, useRef, Suspense, useCallback } from 'react';
import { terms as staticTerms } from './data';
import { allQuestions as staticQuestions } from './data_quiz';
import { customPermanentTerms, customPermanentQuestions } from './data_custom'; 
import { Chapter, Term, Question, UserProgress } from './types';
import Sidebar from './components/Sidebar';
import SourceModal from './components/SourceModal';
import GuideModal from './components/GuideModal';
import Loading from './components/Loading'; // Import the loading component
import { Search, Download, EyeOff, Eye, ArrowLeft, ArrowUp, Loader2, ChevronDown } from 'lucide-react';
import { QuizProgressState } from './components/QuizEngine';
import saveAs from 'file-saver';
import Fuse from 'fuse.js';

// --- LAZY LOADED COMPONENTS ---
// This splits the code into separate chunks, drastically reducing the initial load time.
const TermCard = React.lazy(() => import('./components/TermCard'));
const Roadmap = React.lazy(() => import('./components/Roadmap'));
const QuizEngine = React.lazy(() => import('./components/QuizEngine'));
const FlashcardMode = React.lazy(() => import('./components/FlashcardMode'));
const ContentEditor = React.lazy(() => import('./components/ContentEditor'));
const QuizCreator = React.lazy(() => import('./components/QuizCreator'));
const Dashboard = React.lazy(() => import('./components/Dashboard'));
const Glossary = React.lazy(() => import('./components/Glossary'));

interface HistoryState {
    viewMode: 'roadmap' | 'chapter' | 'single' | 'quiz' | 'chapter_quiz' | 'bookmarks' | 'flashcards' | 'dashboard' | 'glossary';
    selectedChapter: Chapter | 'All' | 'Quiz' | 'Bookmarks' | 'Flashcards' | 'Dashboard' | 'Glossary';
    selectedTermId: string | null;
    scrollPosition: number;
    searchQuery: string;
}

const ITEMS_PER_BATCH = 5; // Increased slightly to reduce fetch frequency

const App: React.FC = () => {
  // --- STATE ---
  const [viewMode, setViewMode] = useState<'roadmap' | 'chapter' | 'single' | 'quiz' | 'chapter_quiz' | 'bookmarks' | 'flashcards' | 'dashboard' | 'glossary'>('roadmap');
  const [selectedChapter, setSelectedChapter] = useState<Chapter | 'All' | 'Quiz' | 'Bookmarks' | 'Flashcards' | 'Dashboard' | 'Glossary'>('All');
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [historyStack, setHistoryStack] = useState<HistoryState[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => window.innerWidth > 768);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Infinite Scroll State
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_BATCH);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadingTriggerRef = useRef<HTMLDivElement>(null);

  // Modals
  const [isContentEditorOpen, setIsContentEditorOpen] = useState(false);
  const [isQuizCreatorOpen, setIsQuizCreatorOpen] = useState(false);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false); 
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const [editingTerm, setEditingTerm] = useState<Term | null>(null);
  const [fontSizeScale, setFontSizeScale] = useState(1);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // --- USER PROGRESS STATE (Gamification & Notes) ---
  const [userProgress, setUserProgress] = useState<UserProgress>(() => {
      try {
          const saved = localStorage.getItem('code_encyclopedia_progress_v2');
          return saved ? JSON.parse(saved) : {
              xp: 0,
              level: 1,
              streakDays: 0,
              lastVisitDate: new Date().toISOString().split('T')[0],
              badges: [],
              notes: {},
              leitner: {},
              completedTerms: [],
              bookmarkedTerms: [],
              settings: { zenMode: false, theme: 'light', codeTheme: 'dark' }
          };
      } catch {
          return { xp: 0, level: 1, streakDays: 0, lastVisitDate: '', badges: [], notes: {}, leitner: {}, completedTerms: [], bookmarkedTerms: [], settings: { zenMode: false, theme: 'light', codeTheme: 'dark' } };
      }
  });

  const [quizSession, setQuizSession] = useState<{ isActive: boolean; currentBatch: Question[]; usedQuestionIds: Set<string>; round: number; }>({ isActive: false, currentBatch: [], usedQuestionIds: new Set(), round: 0 });
  
  // Persistent Quiz State to survive navigation
  const [activeQuizProgress, setActiveQuizProgress] = useState<QuizProgressState>({ index: 0, score: 0, history: [] });

  const [localCustomTerms, setLocalCustomTerms] = useState<Term[]>(() => { try { return JSON.parse(localStorage.getItem('code_encyclopedia_custom_terms') || '[]'); } catch { return []; } });
  const [localCustomQuestions, setLocalCustomQuestions] = useState<Question[]>(() => { try { return JSON.parse(localStorage.getItem('code_encyclopedia_custom_questions') || '[]'); } catch { return []; } });

  // --- DERIVED DATA ---
  const allTerms = useMemo(() => {
      const termMap = new Map();
      staticTerms.forEach(t => termMap.set(t.id, t));
      customPermanentTerms.forEach(t => termMap.set(t.id, t));
      localCustomTerms.forEach(t => termMap.set(t.id, t)); 
      return Array.from(termMap.values());
  }, [localCustomTerms]);

  const allQuestions = useMemo(() => [...staticQuestions, ...customPermanentQuestions, ...localCustomQuestions], [localCustomQuestions]);

  // Calculate term indices for absolute numbering (Chapter-Term)
  const termIndices = useMemo(() => {
      const indices = new Map<string, { c: number, t: number }>();
      const chapterCounters: Record<string, number> = {};
      
      allTerms.forEach(term => {
          let cNum = 0;
          // Extract number from chapter string (e.g., "فصل ۱: ...")
          const match = term.chapter.match(/فصل\s+([۰-۹0-9]+)/);
          if (match) {
             const numStr = match[1];
             // Convert Persian digits to English if needed
             const enNum = numStr.replace(/[۰-۹]/g, d => "0123456789"['۰۱۲۳۴۵۶۷۸۹'.indexOf(d)] || d);
             cNum = parseInt(enNum);
          }
          
          if (!chapterCounters[term.chapter]) chapterCounters[term.chapter] = 0;
          chapterCounters[term.chapter]++;
          
          indices.set(term.id, { c: cNum, t: chapterCounters[term.chapter] });
      });
      return indices;
  }, [allTerms]);

  // --- EFFECTS ---
  
  // Reset Infinite Scroll when view changes
  useEffect(() => {
    setVisibleCount(ITEMS_PER_BATCH);
  }, [selectedChapter, searchQuery, viewMode]);

  // Optimized Infinite Scroll Observer
  useEffect(() => {
    const handleObserver = (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      if (target.isIntersecting) {
        setVisibleCount((prev) => prev + ITEMS_PER_BATCH);
      }
    };

    observerRef.current = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: '200px', // Trigger load 200px before reaching the bottom
      threshold: 0.1
    });

    if (loadingTriggerRef.current) {
      observerRef.current.observe(loadingTriggerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [loadingTriggerRef.current]); // Re-run only if ref changes (usually once on mount/show)

  useEffect(() => {
      localStorage.setItem('code_encyclopedia_progress_v2', JSON.stringify(userProgress));
  }, [userProgress]);

  // Streak Logic
  useEffect(() => {
      const today = new Date().toISOString().split('T')[0];
      if (userProgress.lastVisitDate !== today) {
          const lastDate = new Date(userProgress.lastVisitDate);
          const diffTime = Math.abs(new Date(today).getTime() - lastDate.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

          let newStreak = userProgress.streakDays;
          if (diffDays === 1) newStreak++; 
          else if (diffDays > 1) newStreak = 1; // Reset if missed a day

          setUserProgress(prev => ({ ...prev, lastVisitDate: today, streakDays: newStreak }));
      }
  }, []);

  // Theme Sync
  useEffect(() => {
     if (userProgress.settings.theme === 'dark') {
        document.documentElement.classList.add('dark');
     } else {
        document.documentElement.classList.remove('dark');
     }
  }, [userProgress.settings.theme]);

  // Keyboard Shortcuts
  useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
          if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
          
          if (e.key === 'f' || e.key === 'F') {
              e.preventDefault();
              document.querySelector<HTMLInputElement>('input[type="text"]')?.focus();
          } else if (e.key === 'Escape') {
              if (isSettingsOpen) setIsSettingsOpen(false);
              else if (isCodeModalOpen) setIsCodeModalOpen(false);
              else if (isGuideOpen) setIsGuideOpen(false);
              else if (viewMode === 'single') handleBack();
          } else if ((e.key === 'j' || e.key === 'J') && viewMode === 'single') {
              handleNextPrevNav('next');
          } else if ((e.key === 'k' || e.key === 'K') && viewMode === 'single') {
              handleNextPrevNav('prev');
          }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, isSettingsOpen, isCodeModalOpen, isGuideOpen, selectedTermId]); 

  // Scroll
  const mainRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleScroll = () => { if (mainRef.current) setShowScrollTop(mainRef.current.scrollTop > 300); };
    const mainElement = mainRef.current;
    if (mainElement) mainElement.addEventListener('scroll', handleScroll);
    return () => mainElement?.removeEventListener('scroll', handleScroll);
  }, []);

  // --- ACTIONS ---
  const handleXP = (amount: number) => {
      setUserProgress(prev => {
          const newXP = prev.xp + amount;
          const newLevel = Math.floor(newXP / 1000) + 1;
          return { ...prev, xp: newXP, level: newLevel };
      });
  };

  const handleSaveNote = (termId: string, content: string) => {
      setUserProgress(prev => ({
          ...prev,
          notes: { ...prev.notes, [termId]: { termId, content, updatedAt: Date.now() } }
      }));
  };

  const toggleTermCompletion = (termId: string) => {
    setUserProgress(prev => {
      const isCompleted = prev.completedTerms.includes(termId);
      const newCompleted = isCompleted ? prev.completedTerms.filter(id => id !== termId) : [...prev.completedTerms, termId];
      if (!isCompleted) handleXP(50); // Award XP
      return { ...prev, completedTerms: newCompleted };
    });
  };

  const markTermAsCompleted = (termId: string) => {
      if (!userProgress.completedTerms.includes(termId)) {
        setUserProgress(prev => ({ ...prev, completedTerms: [...prev.completedTerms, termId] }));
        handleXP(50);
      }
  };

  const toggleBookmark = (termId: string) => {
     setUserProgress(prev => {
        const isBookmarked = prev.bookmarkedTerms.includes(termId);
        return { 
            ...prev, 
            bookmarkedTerms: isBookmarked ? prev.bookmarkedTerms.filter(id => id !== termId) : [...prev.bookmarkedTerms, termId] 
        };
     });
  };

  const handleResetProgress = () => {
      setUserProgress(prev => ({ ...prev, completedTerms: [], xp: 0, level: 1 }));
  };

  const handleExportProgress = () => {
     const data = { ...userProgress, customTerms: localCustomTerms, customQuestions: localCustomQuestions };
     const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
     saveAs(blob, "code_encyclopedia_full_backup.json");
  };

  const handleImportProgress = () => {
     const input = document.createElement('input');
     input.type = 'file';
     input.accept = '.json';
     input.onchange = (e: any) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onload = (event) => {
           try {
              const data = JSON.parse(event.target?.result as string);
              if (data.xp) setUserProgress(data); // Load full progress
              if (data.customTerms) { setLocalCustomTerms(data.customTerms); localStorage.setItem('code_encyclopedia_custom_terms', JSON.stringify(data.customTerms)); }
              if (data.customQuestions) { setLocalCustomQuestions(data.customQuestions); localStorage.setItem('code_encyclopedia_custom_questions', JSON.stringify(data.customQuestions)); }
              alert('اطلاعات با موفقیت بازیابی شد.');
           } catch { alert('فایل نامعتبر است.'); }
        };
        reader.readAsText(file);
     };
     input.click();
  };

  // --- NAVIGATION ---
  const handleNavigateToTerm = (termId: string) => {
    setHistoryStack(prev => [...prev, { viewMode, selectedChapter, selectedTermId, scrollPosition: mainRef.current?.scrollTop || 0, searchQuery }]);
    setSelectedTermId(termId);
    setViewMode('single');
    setSearchQuery('');
    markTermAsCompleted(termId);
    if (mainRef.current) mainRef.current.scrollTop = 0;
  };

  const handleBack = () => {
    if (historyStack.length > 0) {
        const prevState = historyStack[historyStack.length - 1];
        setHistoryStack(prev => prev.slice(0, -1));
        setViewMode(prevState.viewMode);
        setSelectedChapter(prevState.selectedChapter);
        setSelectedTermId(prevState.selectedTermId);
        setSearchQuery(prevState.searchQuery);
        setTimeout(() => { if (mainRef.current) mainRef.current.scrollTop = prevState.scrollPosition; }, 0);
    } else {
        if (viewMode === 'single') {
           if (selectedChapter === 'Bookmarks') setViewMode('bookmarks');
           else if (selectedChapter === 'Glossary') setViewMode('glossary');
           else if (searchQuery) setViewMode('chapter'); 
           else setViewMode('roadmap');
           setSelectedTermId(null);
        } else {
          setViewMode('roadmap');
          setSelectedChapter('All');
          setSearchQuery('');
        }
    }
  };

  const handleChapterSelect = (chapId: any) => {
    setHistoryStack([]);
    if (chapId === 'Quiz') handleStartQuiz();
    else if (chapId === 'Bookmarks') { setViewMode('bookmarks'); setSelectedChapter('Bookmarks'); }
    else if (chapId === 'Flashcards') { setViewMode('flashcards'); setSelectedChapter('Flashcards'); }
    else if (chapId === 'Dashboard') { setViewMode('dashboard'); setSelectedChapter('Dashboard'); }
    else if (chapId === 'Glossary') { setViewMode('glossary'); setSelectedChapter('Glossary'); }
    else if (chapId === 'All') { setViewMode('roadmap'); setSelectedChapter('All'); }
    else { setSelectedChapter(chapId); setViewMode('chapter'); }
    if (mainRef.current) mainRef.current.scrollTop = 0;
  };

  // --- QUIZ ---
  const handleStartQuiz = () => {
      const initialBatch = allQuestions.sort(() => 0.5 - Math.random()).slice(0, 20);
      const usedSet = new Set<string>(); initialBatch.forEach(q => usedSet.add(q.id));
      setQuizSession({ isActive: true, currentBatch: initialBatch, usedQuestionIds: usedSet, round: 1 });
      setActiveQuizProgress({ index: 0, score: 0, history: [] }); // Reset progress
      setViewMode('quiz');
  };

  const handleStartChapterQuiz = () => {
      const chapterQuestions = allQuestions.filter(q => q.chapter === selectedChapter);
      setQuizSession({ isActive: true, currentBatch: chapterQuestions, usedQuestionIds: new Set(), round: 1 });
      setActiveQuizProgress({ index: 0, score: 0, history: [] }); // Reset progress
      setViewMode('chapter_quiz'); 
  };

  // --- FUSE & RENDER HELPERS ---
  const fuse = useMemo(() => new Fuse(allTerms, { keys: ['titleFa', 'titleEn', 'shortDefinition', 'abbreviation'], threshold: 0.4, distance: 100 }), [allTerms]);
  const displayedTerms = useMemo(() => {
    if (viewMode === 'single' && selectedTermId) return allTerms.filter(t => t.id === selectedTermId);
    if (searchQuery) return fuse.search(searchQuery).map(result => result.item);
    if (viewMode === 'bookmarks') return allTerms.filter(t => userProgress.bookmarkedTerms.includes(t.id));
    if (selectedChapter !== 'All' && !['Quiz','Bookmarks','Flashcards','Dashboard','Glossary'].includes(selectedChapter as string)) return allTerms.filter(term => term.chapter === selectedChapter);
    return [];
  }, [selectedChapter, searchQuery, viewMode, selectedTermId, userProgress.bookmarkedTerms, allTerms]);

  // --- SLICE FOR INFINITE SCROLL ---
  const visibleTerms = useMemo(() => {
      if (viewMode === 'single') return displayedTerms;
      return displayedTerms.slice(0, visibleCount);
  }, [displayedTerms, visibleCount, viewMode]);

  const handleNextPrevNav = (direction: 'next' | 'prev') => {
      let list = allTerms;
      if(selectedChapter !== 'All' && !['Quiz','Bookmarks','Flashcards','Dashboard','Glossary'].includes(selectedChapter as string)) list = allTerms.filter(t => t.chapter === selectedChapter);
      
      const idx = list.findIndex(t => t.id === selectedTermId);
      if(idx === -1) return;
      const nextIdx = direction === 'next' ? idx + 1 : idx - 1;
      if(nextIdx >= 0 && nextIdx < list.length) {
          setSelectedTermId(list[nextIdx].id);
          markTermAsCompleted(list[nextIdx].id);
          if (mainRef.current) mainRef.current.scrollTop = 0;
      }
  };

  // --- CUSTOM CONTENT HANDLERS ---
  const handleSaveCustomTerm = (term: Term) => { setLocalCustomTerms(prev => { const n = [...prev, term]; localStorage.setItem('code_encyclopedia_custom_terms', JSON.stringify(n)); return n; }); };
  const handleSaveCustomQuestion = (q: Question) => { setLocalCustomQuestions(prev => { const n = [...prev, q]; localStorage.setItem('code_encyclopedia_custom_questions', JSON.stringify(n)); return n; }); };

  return (
    <div className={`flex min-h-screen ${userProgress.settings.theme === 'dark' ? 'dark' : ''} bg-slate-50 dark:bg-slate-900 font-sans text-slate-800 dark:text-slate-200 transition-colors duration-300 overflow-x-hidden`}>
      
      <Suspense fallback={null}>
        {isContentEditorOpen && <ContentEditor isOpen={isContentEditorOpen} onClose={() => { setIsContentEditorOpen(false); setEditingTerm(null); }} onSave={handleSaveCustomTerm} initialTerm={editingTerm} />}
        {isQuizCreatorOpen && <QuizCreator isOpen={isQuizCreatorOpen} onClose={() => setIsQuizCreatorOpen(false)} onSave={handleSaveCustomQuestion} terms={allTerms} />}
      </Suspense>
      
      <SourceModal isOpen={isCodeModalOpen} onClose={() => setIsCodeModalOpen(false)} />
      <GuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />

      {!userProgress.settings.zenMode && (
          <Sidebar 
            selectedChapter={selectedChapter} 
            onSelectChapter={handleChapterSelect}
            onSelectTerm={handleNavigateToTerm}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
            isDarkMode={userProgress.settings.theme === 'dark'}
            onToggleTheme={() => setUserProgress(prev => ({...prev, settings: {...prev.settings, theme: prev.settings.theme === 'dark' ? 'light' : 'dark'}}))}
            completedCount={userProgress.completedTerms.length}
            totalCount={allTerms.length}
            bookmarkedTerms={userProgress.bookmarkedTerms}
            onImportProgress={handleImportProgress}
            onExportProgress={handleExportProgress}
            onOpenContentEditor={() => { setEditingTerm(null); setIsContentEditorOpen(true); }}
            onOpenQuizCreator={() => setIsQuizCreatorOpen(true)}
            onGenerateCode={() => { setIsSidebarOpen(false); setIsCodeModalOpen(true); }}
            onOpenGuide={() => { setIsSidebarOpen(false); setIsGuideOpen(true); }}
            terms={allTerms}
            questions={allQuestions}
            xp={userProgress.xp}
            streak={userProgress.streakDays}
          />
      )}

      <div className={`flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300 ease-in-out ${!userProgress.settings.zenMode && isSidebarOpen ? 'md:mr-72' : ''}`}>
        
        {!userProgress.settings.zenMode && (
            <header className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-4 md:px-8 py-4 flex items-center justify-between shadow-sm z-30 shrink-0 transition-colors">
              <div className="flex items-center gap-4 flex-1">
                <div className="relative max-w-lg w-full hidden md:block group">
                  <input type="text" placeholder="جستجوی هوشمند (F)..." className="w-full bg-slate-100 dark:bg-slate-900 border-2 border-transparent focus:border-indigo-500 rounded-xl py-2.5 pr-11 pl-4 text-sm transition-all outline-none font-[Vazirmatn] dark:text-white" value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); if(e.target.value && viewMode === 'roadmap') setViewMode('chapter'); }} />
                  <Search className="absolute right-3 top-3 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setUserProgress(prev => ({...prev, settings: {...prev.settings, zenMode: true}}))} className="p-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors" title="حالت تمرکز (Zen Mode)"> <EyeOff size={20} /> </button>
                <button onClick={() => setIsSettingsOpen(true)} className="hidden sm:flex items-center gap-2 bg-slate-800 hover:bg-slate-900 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm transition-all shadow-lg active:scale-95"> <Download size={18} /> <span className="hidden lg:inline">دانلود کتابچه</span> </button>
              </div>
            </header>
        )}

        <main ref={mainRef} className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth relative">
          <div className={`mx-auto min-h-full pb-20 ${userProgress.settings.zenMode ? 'max-w-3xl' : 'max-w-4xl'}`}>
            
            {userProgress.settings.zenMode && (
                <div className="fixed top-4 right-4 z-50">
                    <button onClick={() => setUserProgress(prev => ({...prev, settings: {...prev.settings, zenMode: false}}))} className="flex items-center gap-2 bg-slate-800/80 backdrop-blur text-white px-4 py-2 rounded-full shadow-lg hover:bg-slate-900 transition-all"> <Eye size={18} /> خروج از تمرکز </button>
                </div>
            )}

            {!userProgress.settings.zenMode && (
                <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 dark:text-white flex items-center gap-2 font-[Vazirmatn]">
                      {viewMode === 'roadmap' ? 'نقشه راه جامع' : viewMode === 'single' ? 'بررسی عمیق مفهوم' : (viewMode === 'quiz' || viewMode === 'chapter_quiz') ? 'آزمون جامع' : viewMode === 'dashboard' ? 'داشبورد' : viewMode === 'glossary' ? 'واژه‌نامه' : selectedChapter}
                    </h2>
                  </div>
                  {viewMode !== 'roadmap' && <button onClick={handleBack} className="self-start md:self-auto flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-4 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"> <ArrowLeft size={16} /> بازگشت (Esc) </button>}
                </div>
            )}

            <Suspense fallback={<Loading />}>
              {viewMode === 'dashboard' ? (
                  <Dashboard progress={userProgress} totalTerms={allTerms.length} totalQuestions={allQuestions.length} onClose={handleBack} />
              ) : viewMode === 'glossary' ? (
                  <Glossary terms={allTerms} onTermClick={handleNavigateToTerm} onBack={handleBack} />
              ) : viewMode === 'roadmap' && !searchQuery ? (
                <Roadmap onChapterClick={handleNavigateToTerm} completedTerms={userProgress.completedTerms} onToggleTerm={toggleTermCompletion} onResetProgress={handleResetProgress} terms={allTerms} questions={allQuestions} />
              ) : viewMode === 'quiz' ? (
                 <QuizEngine 
                    key={`quiz-round-${quizSession.round}`} 
                    title="آزمون جامع" 
                    questions={quizSession.currentBatch} 
                    onClose={handleBack} 
                    isDarkMode={userProgress.settings.theme === 'dark'} 
                    onContinue={() => { /* logic */ }} 
                    onTermClick={handleNavigateToTerm} 
                    onComplete={(s) => handleXP(s * 10)} 
                    speedRun={true} 
                    initialProgress={activeQuizProgress}
                    onProgressUpdate={setActiveQuizProgress}
                 />
              ) : viewMode === 'flashcards' ? (
                  <FlashcardMode terms={allTerms} onClose={handleBack} />
              ) : viewMode === 'chapter_quiz' ? (
                  <QuizEngine 
                      title={`آزمون پایان فصل`} 
                      questions={quizSession.currentBatch} 
                      onClose={handleBack} 
                      isDarkMode={userProgress.settings.theme === 'dark'} 
                      onTermClick={handleNavigateToTerm} 
                      onComplete={(s) => handleXP(s * 10)} 
                      initialProgress={activeQuizProgress}
                      onProgressUpdate={setActiveQuizProgress}
                  />
              ) : (
                displayedTerms.length > 0 ? (
                  <div className="space-y-6">
                    {visibleTerms.map((term) => (
                      <TermCard 
                          key={term.id} term={term} 
                          chapterIndex={termIndices.get(term.id)?.c || 0} 
                          termIndex={termIndices.get(term.id)?.t || 0} 
                          isBookmarked={userProgress.bookmarkedTerms.includes(term.id)} onToggleBookmark={toggleBookmark}
                          onNext={viewMode === 'single' ? () => handleNextPrevNav('next') : undefined} onPrev={viewMode === 'single' ? () => handleNextPrevNav('prev') : undefined}
                          isDarkMode={userProgress.settings.theme === 'dark'} searchQuery={searchQuery} onSelectRelated={handleNavigateToTerm} fontSizeScale={fontSizeScale}
                          userNote={userProgress.notes[term.id]?.content} onSaveNote={handleSaveNote}
                          zenMode={userProgress.settings.zenMode} onToggleZen={() => setUserProgress(prev => ({...prev, settings: {...prev.settings, zenMode: !prev.settings.zenMode}}))}
                          allQuestions={allQuestions}
                      />
                    ))}
                    
                    {/* Loader / Sentinel for Infinite Scroll */}
                    {visibleCount < displayedTerms.length && (
                        <div 
                            ref={loadingTriggerRef}
                            onClick={() => setVisibleCount(prev => prev + ITEMS_PER_BATCH)} 
                            className="flex justify-center p-6 mt-4 cursor-pointer hover:opacity-80 transition-opacity"
                            title="اگر بارگذاری متوقف شد، کلیک کنید"
                        >
                            <div className="flex items-center gap-2 text-slate-400 font-bold bg-slate-100 dark:bg-slate-800/50 px-4 py-2 rounded-full text-sm">
                                <Loader2 className="animate-spin" size={18} />
                                <span>در حال بارگذاری موارد بیشتر... (کلیک برای لود دستی)</span>
                                <ChevronDown size={16} />
                            </div>
                        </div>
                    )}

                    {viewMode === 'chapter' && !searchQuery && selectedChapter !== 'Bookmarks' && visibleCount >= displayedTerms.length && (
                       <div className="mt-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                          <button onClick={handleStartChapterQuiz} className="bg-emerald-500 hover:bg-emerald-600 text-white text-lg font-bold px-10 py-4 rounded-xl shadow-lg transition-all transform hover:scale-105 active:scale-95">شروع آزمون فصل</button>
                       </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-slate-400 dark:text-slate-500 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900/50"> <Search size={48} className="mb-4 opacity-50" /> <p className="text-lg font-bold">نتیجه‌ای یافت نشد</p> </div>
                )
              )}
            </Suspense>
          </div>
          <button onClick={() => mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })} className={`fixed bottom-6 left-6 bg-indigo-600 text-white p-3 rounded-full shadow-xl hover:bg-indigo-700 transition-all duration-300 z-40 ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}> <ArrowUp size={24} /> </button>
        </main>
      </div>
    </div>
  );
};

export default App;
