import React, { useState, useEffect } from 'react';
import { Question, Chapter, Term } from '../types';
import { X, Save, HelpCircle, List, CheckCircle2, Link } from 'lucide-react';

interface QuizCreatorProps {
  onSave: (question: Question) => void;
  onClose: () => void;
  isOpen: boolean;
  terms: Term[]; // To filter topics
}

const QuizCreator: React.FC<QuizCreatorProps> = ({ onSave, onClose, isOpen, terms }) => {
  const [formData, setFormData] = useState<Partial<Question>>({
    chapter: Chapter.GENERAL,
    type: 'multiple-choice',
    options: ['', '', '', ''],
    correctOptionIndex: 0,
    termId: '' // Default to generic
  });

  // Reset form when opened
  useEffect(() => {
    if (isOpen) {
        setFormData({
            chapter: Chapter.GENERAL,
            type: 'multiple-choice',
            options: ['', '', '', ''],
            correctOptionIndex: 0,
            termId: ''
        });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Filter terms based on selected chapter
  const availableTopics = terms.filter(t => t.chapter === formData.chapter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.questionText || !formData.options || formData.options.some(o => !o.trim())) {
        alert('لطفا متن سوال و تمام گزینه‌ها را پر کنید.');
        return;
    }

    const newQuestion: Question = {
        id: `custom-q-${Date.now()}`,
        termId: formData.termId || 'custom', // Use selected term ID or generic
        chapter: formData.chapter as Chapter,
        questionText: formData.questionText!,
        options: formData.options!,
        correctOptionIndex: formData.correctOptionIndex || 0,
        type: 'multiple-choice',
        explanation: formData.explanation
    };

    onSave(newQuestion);
    onClose();
  };

  const handleOptionChange = (index: number, value: string) => {
      const newOptions = [...(formData.options || [])];
      newOptions[index] = value;
      setFormData({...formData, options: newOptions});
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-slate-200 dark:border-slate-700">
        
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950">
          <h3 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
             <HelpCircle className="text-purple-600" />
             طراحی سوال آزمون
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto custom-scrollbar">
          <form id="quiz-form" onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">فصل مرتبط</label>
                  <select 
                    className="w-full bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-purple-500 rounded-xl py-2.5 px-2 text-sm outline-none dark:text-white transition-all cursor-pointer"
                    value={formData.chapter}
                    onChange={e => setFormData({...formData, chapter: e.target.value as Chapter, termId: ''})} // Reset term when chapter changes
                  >
                    {Object.values(Chapter).map(chap => (
                      <option key={chap} value={chap}>{chap}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 flex items-center gap-1">
                    <Link size={12}/> مبحث مرتبط (اختیاری)
                  </label>
                  <select 
                    className="w-full bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-purple-500 rounded-xl py-2.5 px-2 text-sm outline-none dark:text-white transition-all cursor-pointer disabled:opacity-50"
                    value={formData.termId}
                    onChange={e => setFormData({...formData, termId: e.target.value})}
                    disabled={availableTopics.length === 0}
                  >
                    <option value="">-- آزمون کلی فصل --</option>
                    {availableTopics.map(term => (
                      <option key={term.id} value={term.id}>{term.titleFa}</option>
                    ))}
                  </select>
                </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">متن سوال</label>
              <textarea 
                required
                rows={2}
                className="w-full bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-purple-500 rounded-xl p-3 text-sm outline-none dark:text-white transition-all resize-none"
                placeholder="سوال خود را اینجا بنویسید..."
                value={formData.questionText || ''}
                onChange={e => setFormData({...formData, questionText: e.target.value})}
              />
            </div>

            <div>
                <label className="block text-xs font-bold text-slate-500 mb-2 flex items-center gap-1">
                    <List size={14} /> گزینه‌ها (پاسخ صحیح را انتخاب کنید)
                </label>
                <div className="space-y-3">
                    {[0, 1, 2, 3].map((idx) => (
                        <div key={idx} className="flex items-center gap-2">
                            <input 
                                type="radio" 
                                name="correctOption"
                                checked={formData.correctOptionIndex === idx}
                                onChange={() => setFormData({...formData, correctOptionIndex: idx})}
                                className="w-5 h-5 accent-purple-600 cursor-pointer"
                            />
                            <input 
                                type="text"
                                required
                                placeholder={`گزینه ${idx + 1}`}
                                className={`flex-1 border-2 rounded-xl py-2 px-3 text-sm outline-none transition-all ${formData.correctOptionIndex === idx ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' : 'border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800'}`}
                                value={formData.options?.[idx] || ''}
                                onChange={(e) => handleOptionChange(idx, e.target.value)}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1 flex items-center gap-1">
                 <CheckCircle2 size={14}/> توضیح تشریحی (نمایش پس از پاسخ)
              </label>
              <textarea 
                rows={2}
                className="w-full bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-purple-500 rounded-xl p-3 text-sm outline-none dark:text-white transition-all resize-none"
                placeholder="توضیح دهید چرا این گزینه صحیح است..."
                value={formData.explanation || ''}
                onChange={e => setFormData({...formData, explanation: e.target.value})}
              />
            </div>

          </form>
        </div>

        <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-end gap-3">
          <button 
            type="submit"
            form="quiz-form"
            className="px-8 py-2.5 rounded-xl font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/30 transition-all flex items-center gap-2"
          >
            <Save size={18} />
            ثبت سوال
          </button>
        </div>

      </div>
    </div>
  );
};

export default QuizCreator;