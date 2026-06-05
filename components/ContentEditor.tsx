import React, { useState, useEffect } from 'react';
import { Term, Chapter } from '../types';
import { X, Save, Code, BookOpen, Layers, Type } from 'lucide-react';

interface ContentEditorProps {
  initialTerm?: Term | null;
  onSave: (term: Term) => void;
  onClose: () => void;
  isOpen: boolean;
}

const ContentEditor: React.FC<ContentEditorProps> = ({ initialTerm, onSave, onClose, isOpen }) => {
  const emptyTerm: Term = {
    id: '',
    chapter: Chapter.GENERAL,
    titleFa: '',
    titleEn: '',
    shortDefinition: '',
    deepExplanation: '',
    codeExample: '',
    abbreviation: ''
  };

  const [formData, setFormData] = useState<Term>(emptyTerm);

  useEffect(() => {
    if (initialTerm) {
      setFormData(initialTerm);
    } else {
      setFormData({ ...emptyTerm, id: `custom-${Date.now()}` });
    }
  }, [initialTerm, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-slate-200 dark:border-slate-700">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950">
          <h3 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
            {initialTerm ? <span className="text-blue-600">ویرایش مطلب</span> : <span className="text-emerald-600">افزودن مطلب جدید</span>}
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 overflow-y-auto custom-scrollbar">
          <form id="content-form" onSubmit={handleSubmit} className="space-y-5">
            
            {/* Titles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">عنوان فارسی</label>
                <div className="relative">
                    <Type className="absolute right-3 top-3 text-slate-400" size={16} />
                    <input 
                      required
                      type="text" 
                      className="w-full bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 rounded-xl py-2.5 pr-10 pl-4 text-sm outline-none dark:text-white transition-all"
                      placeholder="مثال: پلی‌مورفیسم"
                      value={formData.titleFa}
                      onChange={e => setFormData({...formData, titleFa: e.target.value})}
                    />
                </div>
              </div>
              <div dir="ltr">
                <label className="block text-xs font-bold text-slate-500 mb-1 text-right">English Title</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 rounded-xl py-2.5 px-4 text-sm outline-none dark:text-white transition-all"
                  placeholder="e.g. Polymorphism"
                  value={formData.titleEn}
                  onChange={e => setFormData({...formData, titleEn: e.target.value})}
                />
              </div>
            </div>

            {/* Chapter */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">فصل مرتبط</label>
              <select 
                className="w-full bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 rounded-xl py-2.5 px-2 text-sm outline-none dark:text-white transition-all cursor-pointer"
                value={formData.chapter}
                onChange={e => setFormData({...formData, chapter: e.target.value as Chapter})}
              >
                {Object.values(Chapter).map(chap => (
                  <option key={chap} value={chap}>{chap}</option>
                ))}
              </select>
            </div>

            {/* Definition */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1 flex items-center gap-1">
                 <BookOpen size={14}/> تعریف کوتاه (خلاصه)
              </label>
              <textarea 
                required
                rows={3}
                className="w-full bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 rounded-xl p-4 text-sm outline-none dark:text-white transition-all resize-none"
                placeholder="یک تعریف یک یا دو خطی بنویسید..."
                value={formData.shortDefinition}
                onChange={e => setFormData({...formData, shortDefinition: e.target.value})}
              />
            </div>

            {/* Deep Explanation */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1 flex items-center gap-1">
                 <Layers size={14}/> توضیحات عمیق و تخصصی
              </label>
              <textarea 
                required
                rows={6}
                className="w-full bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 rounded-xl p-4 text-sm outline-none dark:text-white transition-all leading-7"
                placeholder="توضیحات کامل، نکات مهم و جزئیات..."
                value={formData.deepExplanation}
                onChange={e => setFormData({...formData, deepExplanation: e.target.value})}
              />
            </div>

            {/* Code */}
            <div dir="ltr">
              <label className="block text-xs font-bold text-slate-500 mb-1 flex items-center gap-1 flex-row-reverse">
                 Code Example (Optional) <Code size={14}/>
              </label>
              <textarea 
                rows={5}
                className="w-full bg-slate-900 text-emerald-400 font-mono border-2 border-transparent focus:border-emerald-500 rounded-xl p-4 text-sm outline-none transition-all"
                placeholder="// Write your code example here..."
                value={formData.codeExample || ''}
                onChange={e => setFormData({...formData, codeExample: e.target.value})}
              />
            </div>

          </form>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl font-bold text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            انصراف
          </button>
          <button 
            type="submit"
            form="content-form"
            className="px-8 py-2.5 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/30 transition-all flex items-center gap-2"
          >
            <Save size={18} />
            ذخیره تغییرات
          </button>
        </div>

      </div>
    </div>
  );
};

export default ContentEditor;