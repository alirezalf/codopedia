
import React from 'react';
import { X, MapPin, BrainCircuit, RotateCw, PlusCircle, PenTool, Save, Upload, Code2 } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-3xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden border border-slate-200 dark:border-slate-700" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950">
          <h3 className="text-xl font-black text-slate-800 dark:text-white font-[Vazirmatn]">
             راهنمای استفاده از برنامه
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar space-y-8">
            
            <section className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-lg">
                    <MapPin size={24} />
                    <h4>۱. نقشه راه (Roadmap)</h4>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-7 text-justify bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                    این بخش مسیر اصلی یادگیری شماست. مباحث به ترتیب منطقی (از مبانی تا پیشرفته) چیده شده‌اند. با کلیک روی هر ایستگاه، وارد درس مربوطه می‌شوید. تیک سبز نشان‌دهنده مطالعه کامل آن مبحث است.
                </p>
            </section>

            <section className="space-y-3">
                <div className="flex items-center gap-2 text-pink-600 dark:text-pink-400 font-bold text-lg">
                    <BrainCircuit size={24} />
                    <h4>۲. آزمون‌ساز هوشمند</h4>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-7 text-justify bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                    با کلیک روی گزینه <b>"آزمون جامع"</b> در سایدبار، سیستم به صورت تصادفی ۲۰ سوال از کل مباحث برای شما تولید می‌کند. همچنین در پایان هر کارت آموزشی، یک آزمونک کوچک برای تثبیت یادگیری وجود دارد.
                </p>
            </section>

            <section className="space-y-3">
                <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 font-bold text-lg">
                    <RotateCw size={24} />
                    <h4>۳. مرور با فلش‌کارت</h4>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-7 text-justify bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                    برای مرور سریع مفاهیم، از بخش <b>"فلش‌کارت"</b> استفاده کنید. روی کارت کلیک کنید تا تعریف آن نمایان شود. این بهترین روش برای به خاطر سپردن تعاریف کوتاه است.
                </p>
            </section>

            <section className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-lg">
                    <PlusCircle size={24} />
                    <h4>۴. شخصی‌سازی و توسعه</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                        <div className="flex items-center gap-2 font-bold mb-2 text-slate-700 dark:text-slate-200">
                            <PlusCircle size={16} className="text-emerald-500"/> افزودن مطلب
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-5">
                            می‌توانید مقالات و اصطلاحات جدیدی را خودتان به برنامه اضافه کنید. این اطلاعات در مرورگر شما ذخیره می‌شوند.
                        </p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                        <div className="flex items-center gap-2 font-bold mb-2 text-slate-700 dark:text-slate-200">
                            <PenTool size={16} className="text-purple-500"/> طرح سوال
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-5">
                            برای هر مبحث می‌توانید سوالات چهارگزینه‌ای طراحی کنید تا بانک سوالات خود را غنی‌تر کنید.
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-3">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-lg">
                    <Save size={24} />
                    <h4>۵. مدیریت داده‌ها</h4>
                </div>
                <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-300 leading-7 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                    <li><b>بکاپ (<Save size={14} className="inline"/>):</b> تمام پیشرفت‌ها، مطالب و سوالات جدید شما را در یک فایل JSON دانلود می‌کند.</li>
                    <li><b>بازیابی (<Upload size={14} className="inline"/>):</b> فایل بکاپ را برمی‌گرداند.</li>
                    <li><b>کد (<Code2 size={14} className="inline"/>):</b> کدهای تولید شده (مطالب و سوالات جدید) را برای اضافه کردن دائمی به سورس برنامه در اختیار شما می‌گذارد.</li>
                </ul>
            </section>

        </div>
      </div>
    </div>
  );
};

export default GuideModal;
