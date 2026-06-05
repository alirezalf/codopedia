
import React from 'react';
import { UserProgress, Badge, Chapter, LeitnerData } from '../types';
import { Trophy, TrendingUp, Calendar, Zap, Activity, Star, Award, Target } from 'lucide-react';

interface DashboardProps {
  progress: UserProgress;
  totalTerms: number;
  totalQuestions: number;
  onClose: () => void;
}

const badges: Badge[] = [
  { id: 'novice', title: 'شروع کننده', icon: '🌱', description: 'مطالعه اولین مطلب', condition: (p) => p.completedTerms.length > 0 },
  { id: 'scholar', title: 'محقق', icon: '📚', description: 'مطالعه ۵۰ مطلب', condition: (p) => p.completedTerms.length >= 50 },
  { id: 'master', title: 'استاد تمام', icon: '🎓', description: 'مطالعه ۱۰۰ مطلب', condition: (p) => p.completedTerms.length >= 100 },
  { id: 'streak_3', title: 'پیگیر', icon: '🔥', description: '۳ روز مطالعه متوالی', condition: (p) => p.streakDays >= 3 },
  { id: 'streak_7', title: 'شکست‌ناپذیر', icon: '⚡', description: '۷ روز مطالعه متوالی', condition: (p) => p.streakDays >= 7 },
  { id: 'level_5', title: 'لول ۵', icon: '⭐', description: 'رسیدن به سطح ۵', condition: (p) => p.level >= 5 },
  { id: 'note_taker', title: 'نویسنده', icon: '📝', description: 'نوشتن ۱۰ یادداشت', condition: (p) => Object.keys(p.notes).length >= 10 },
];

const Dashboard: React.FC<DashboardProps> = ({ progress, totalTerms, totalQuestions, onClose }) => {
  const completionRate = Math.round((progress.completedTerms.length / totalTerms) * 100);
  const nextLevelXp = progress.level * 1000;
  const xpProgress = Math.round((progress.xp % 1000) / 10); // Simple % visualization

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto pb-24">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h2 className="text-3xl font-black text-slate-800 dark:text-white font-[Vazirmatn]">داشبورد پیشرفت</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">آمار عملکرد و دستاوردهای شما</p>
        </div>
        <button onClick={onClose} className="px-4 py-2 bg-slate-200 dark:bg-slate-700 rounded-xl font-bold hover:bg-slate-300 transition-colors">
            بازگشت
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-white/20 rounded-lg"><Trophy size={24}/></div>
                <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded">سطح {progress.level}</span>
            </div>
            <div className="text-3xl font-black mb-1">{progress.xp.toLocaleString()} XP</div>
            <div className="text-xs opacity-80 mb-2">تا سطح بعدی: {1000 - (progress.xp % 1000)} XP</div>
            <div className="w-full bg-black/20 h-1.5 rounded-full overflow-hidden">
                <div className="bg-yellow-400 h-full transition-all" style={{ width: `${xpProgress}%` }}></div>
            </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-3 mb-2 text-slate-500 dark:text-slate-400 font-bold text-sm">
                <Activity size={18} className="text-emerald-500"/> پیشرفت کل
            </div>
            <div className="text-3xl font-black text-slate-800 dark:text-white mb-2">{completionRate}%</div>
            <div className="text-xs text-slate-400">{progress.completedTerms.length} از {totalTerms} مطلب خوانده شده</div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-3 mb-2 text-slate-500 dark:text-slate-400 font-bold text-sm">
                <Zap size={18} className="text-yellow-500"/> زنجیره مطالعه (Streak)
            </div>
            <div className="text-3xl font-black text-slate-800 dark:text-white mb-2">{progress.streakDays} روز</div>
            <div className="text-xs text-slate-400">بدون وقفه ادامه دهید!</div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-3 mb-2 text-slate-500 dark:text-slate-400 font-bold text-sm">
                <Target size={18} className="text-red-500"/> یادداشت‌ها
            </div>
            <div className="text-3xl font-black text-slate-800 dark:text-white mb-2">{Object.keys(progress.notes).length}</div>
            <div className="text-xs text-slate-400">نکته‌های شخصی ثبت شده</div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <Award className="text-yellow-500"/> نشان‌های افتخار (Badges)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {badges.map(badge => {
                const isUnlocked = progress.badges.includes(badge.id) || badge.condition(progress);
                return (
                    <div key={badge.id} className={`
                        relative p-4 rounded-xl border text-center transition-all duration-300 group
                        ${isUnlocked 
                            ? 'bg-gradient-to-b from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 border-yellow-400/50 shadow-md' 
                            : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-60 grayscale'}
                    `}>
                        <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">{badge.icon}</div>
                        <div className="font-bold text-sm text-slate-800 dark:text-white mb-1">{badge.title}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">{badge.description}</div>
                        {isUnlocked && <div className="absolute top-2 right-2 text-yellow-500"><Star size={12} fill="currentColor"/></div>}
                    </div>
                );
            })}
        </div>
      </div>

      {/* Leitner / Spaced Repetition Info */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl p-6 border border-indigo-100 dark:border-indigo-800">
         <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-300 mb-4 flex items-center gap-2">
            <Calendar size={20}/> وضعیت جعبه لایتنر
         </h3>
         <div className="grid grid-cols-5 gap-2 text-center">
            {[1, 2, 3, 4, 5].map(box => {
                const count = Object.values(progress.leitner).filter((l: LeitnerData) => l.box === box).length;
                return (
                    <div key={box} className="bg-white dark:bg-slate-800 rounded-xl p-3 shadow-sm">
                        <div className="text-xs text-slate-400 mb-1">جعبه {box}</div>
                        <div className="text-xl font-black text-indigo-600 dark:text-indigo-400">{count}</div>
                    </div>
                )
            })}
         </div>
         <p className="text-xs text-indigo-700 dark:text-indigo-400 mt-4 text-center">
            کارت‌هایی که در جعبه‌های بالاتر هستند، کمتر مرور می‌شوند. (جعبه ۵ = تسلط کامل)
         </p>
      </div>

    </div>
  );
};

export default Dashboard;
