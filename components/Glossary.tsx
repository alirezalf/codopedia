
import React, { useMemo, useState } from 'react';
import { Term } from '../types';
import { Search, ArrowLeft } from 'lucide-react';

interface GlossaryProps {
  terms: Term[];
  onTermClick: (id: string) => void;
  onBack: () => void;
}

const Glossary: React.FC<GlossaryProps> = ({ terms, onTermClick, onBack }) => {
  const [filter, setFilter] = useState('');

  const groupedTerms = useMemo(() => {
    const groups: Record<string, Term[]> = {};
    const sorted = [...terms].sort((a, b) => a.titleEn.localeCompare(b.titleEn));
    
    sorted.forEach(term => {
      const firstChar = term.titleEn.charAt(0).toUpperCase();
      const key = /[A-Z]/.test(firstChar) ? firstChar : '#';
      if (!groups[key]) groups[key] = [];
      groups[key].push(term);
    });
    
    return groups;
  }, [terms]);

  const filteredGroups = useMemo(() => {
      if (!filter) return groupedTerms;
      const result: Record<string, Term[]> = {};
      Object.keys(groupedTerms).forEach(key => {
          const matches = groupedTerms[key].filter(t => 
              t.titleEn.toLowerCase().includes(filter.toLowerCase()) || 
              t.titleFa.includes(filter)
          );
          if (matches.length > 0) result[key] = matches;
      });
      return result;
  }, [groupedTerms, filter]);

  const handleScrollToGroup = (char: string) => {
      const element = document.getElementById(`group-${char}`);
      if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 pb-24">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-black text-slate-800 dark:text-white font-[Vazirmatn]">واژه‌نامه (Glossary)</h2>
        <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 bg-slate-200 dark:bg-slate-700 rounded-xl font-bold hover:bg-slate-300 transition-colors">
            <ArrowLeft size={18}/> بازگشت
        </button>
      </div>

      <div className="sticky top-0 z-10 bg-slate-50 dark:bg-slate-900 py-4 mb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="relative">
            <input 
                type="text" 
                placeholder="جستجو در واژه‌نامه..." 
                className="w-full bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl py-3 pr-10 pl-4 outline-none focus:border-indigo-500 transition-all dark:text-white"
                value={filter}
                onChange={e => setFilter(e.target.value)}
            />
            <Search className="absolute right-3 top-3.5 text-slate-400" size={20}/>
        </div>
        <div className="flex flex-wrap gap-1 mt-4 justify-center">
            {Object.keys(groupedTerms).sort().map(char => (
                <button 
                    type="button"
                    key={char} 
                    onClick={() => handleScrollToGroup(char)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-indigo-500 hover:text-white text-xs font-bold transition-colors"
                >
                    {char}
                </button>
            ))}
        </div>
      </div>

      <div className="space-y-8">
        {Object.keys(filteredGroups).sort().map(char => (
            <div key={char} id={`group-${char}`} className="scroll-mt-40">
                <h3 className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">
                    {char}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filteredGroups[char].map(term => (
                        <div 
                            key={term.id} 
                            onClick={() => onTermClick(term.id)}
                            className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 cursor-pointer transition-all hover:shadow-md group"
                        >
                            <div className="flex justify-between items-start">
                                <div className="font-bold text-slate-800 dark:text-white group-hover:text-indigo-600">{term.titleFa}</div>
                                {term.abbreviation && <span className="text-xs bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded text-slate-500 font-mono">{term.abbreviation}</span>}
                            </div>
                            <div className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-mono dir-ltr text-right">{term.titleEn}</div>
                        </div>
                    ))}
                </div>
            </div>
        ))}
        {Object.keys(filteredGroups).length === 0 && (
            <div className="text-center text-slate-500 py-10">نتیجه‌ای یافت نشد.</div>
        )}
      </div>
    </div>
  );
};

export default Glossary;
