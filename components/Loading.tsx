
import React from 'react';
import { Loader2 } from 'lucide-react';

const Loading: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-64 md:h-96 gap-4 animate-in fade-in duration-500">
      <div className="relative">
        <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
        <Loader2 className="w-12 h-12 text-indigo-600 dark:text-indigo-400 animate-spin relative z-10" />
      </div>
      <p className="text-sm font-bold text-slate-500 dark:text-slate-400 animate-pulse">
        در حال بارگذاری محتوا...
      </p>
    </div>
  );
};

export default Loading;
