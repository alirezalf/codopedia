
import React from 'react';
import { X, Github, FileCode, Copy, Check } from 'lucide-react';

interface SourceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SourceModal: React.FC<SourceModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-slate-200 dark:border-slate-700" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950">
          <h3 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
             <FileCode className="text-blue-600" />
             توسعه و ثبت دائمی تغییرات
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar text-right space-y-6">
            
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-xl">
                <p className="text-sm text-blue-800 dark:text-blue-200 leading-7 font-medium">
                    این برنامه متن‌باز است. شما می‌توانید اصطلاحات و سوالات جدیدی که اضافه کرده‌اید را به صورت دائمی به سورس‌کد اصلی اضافه کنید تا در نسخه‌های بعدی برای همه در دسترس باشد.
                </p>
            </div>

            <div>
                <h4 className="font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-xs">1</span>
                    مرحله اول: دریافت خروجی
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 leading-6">
                    ابتدا از منوی سایدبار، دکمه <b>"بکاپ"</b> را بزنید. فایل JSON دانلود شده را باز کنید و بخش‌های <code>customTerms</code> و <code>customQuestions</code> را پیدا کنید.
                </p>
            </div>

            <div>
                <h4 className="font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-xs">2</span>
                    مرحله دوم: جایگذاری در کد
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 leading-6">
                    فایل <code>data_custom.ts</code> را در سورس پروژه باز کنید و محتوای کپی شده را در آرایه‌های زیر قرار دهید:
                </p>
                <div className="bg-slate-950 text-emerald-400 p-4 rounded-xl text-xs font-mono dir-ltr text-left overflow-x-auto border border-slate-800">
<pre>{`// src/data_custom.ts

export const customPermanentTerms: Term[] = [
  // ... Paste your terms objects here
];

export const customPermanentQuestions: Question[] = [
  // ... Paste your questions objects here
];`}</pre>
                </div>
            </div>

            <div>
                <h4 className="font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-xs">3</span>
                    مرحله سوم: ارسال Pull Request
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-6">
                    تغییرات را کامیت کنید و یک Pull Request در گیت‌هاب ارسال کنید.
                </p>
                <a 
                    href="https://github.com/alirezalf/code-encyclopedia" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold transition-colors shadow-lg"
                >
                    <Github size={20} />
                    مشاهده مخزن گیت‌هاب
                </a>
            </div>

        </div>
      </div>
    </div>
  );
};

export default SourceModal;
