
import React, { useMemo, useState } from 'react';
import { Term, Question } from '../types';
import QuizEngine from './QuizEngine';
import { 
  Zap, Database, Server, Code, ChevronDown, ChevronUp, Flag, 
  MapPin, Layers, Shield, Cloud, Globe, Terminal, CheckCircle2, Circle, RotateCcw, BrainCircuit, AlertTriangle, PlusCircle
} from 'lucide-react';

interface RoadmapProps {
  onChapterClick: (termId: string) => void;
  completedTerms: string[];
  onToggleTerm: (termId: string) => void;
  onResetProgress: () => void;
  terms: Term[]; // Dynamic list of all terms
  questions: Question[]; // Dynamic list of all questions
}

// STRICT LOGICAL PATH: CS -> DB -> PHP -> OOP -> SOLID -> Laravel -> Advanced -> JS -> Arch
const goldenPathIds = [
  // --- 1. Computer Science Foundations ---
  { id: 'cs-high-low', reason: 'درک سطوح زبان‌های برنامه‌نویسی' },
  { id: 'cs-comp-inter', reason: 'تفاوت اجرای کد: کامپایلر vs مفسر' },
  { id: 'cs-block-text', reason: 'شیوه‌های کدنویسی (متنی vs بلوکی)' },
  { id: 'cs-pseudo', reason: 'تفکر الگوریتمی قبل از کدنویسی' },
  { id: 'cs-decomp', reason: 'هنر شکستن مسائل بزرگ به کوچک' },
  { id: 'cs-statement', reason: 'مفهوم دستور (Statement)' },
  { id: 'cs-errors', reason: 'انواع خطاها (Syntax, Runtime, Logic)' },
  { id: 'code-bracket', reason: 'کاربرد براکت‌ها و بلوک‌بندی کد' },
  { id: 'cs-functional', reason: 'آشنایی با پارادایم تابعی (Functional)' },

  // --- 2. Database Foundations (Data First) ---
  { id: 'db-rdbms', reason: 'مفهوم RDBMS' },
  { id: 'db-1', reason: 'SQL vs NoSQL' },
  { id: 'db-norm', reason: 'Normalization' },
  { id: 'db-4nf', reason: 'فرم نرمال چهارم (4NF)' },
  { id: 'db-er-diagram', reason: 'طراحی دیتابیس با ERD' },
  { id: 'db-new-sqlite', reason: 'SQLite (دیتابیس سبک)' },
  { id: 'db-new-postgres', reason: 'PostgreSQL (دیتابیس پیشرفته)' },
  { id: 'db-2', reason: 'Inner Join' },
  { id: 'db-3', reason: 'Left/Right Join' },
  { id: 'db-acid', reason: 'ACID Properties' },
  { id: 'db-index-deep', reason: 'B-Tree Indexes' },
  { id: 'db-new-clustered-idx', reason: 'انواع ایندکس (Clustered)' },
  { id: 'db-cursor', reason: 'کار با کرسرها' },
  { id: 'db-new-storedproc', reason: 'Stored Procedures' },
  { id: 'db-trigger', reason: 'تریگرها در دیتابیس' },
  { id: 'db-view', reason: 'View و Materialized View' },
  { id: 'db-cte', reason: 'کوئری‌های CTE' },
  { id: 'db-window-func', reason: 'توابع پنجره‌ای (Window Functions)' },
  { id: 'db-new-deadlock', reason: 'Deadlocks' },
  { id: 'db-new-sharding', reason: 'Sharding (مقیاس‌پذیری)' },
  { id: 'db-new-partition', reason: 'پارتیشن‌بندی دیتابیس' },
  { id: 'db-new-wal', reason: 'WAL (Log)' },

  // --- 3. PHP Foundations ---
  { id: 'basic-stack-heap', reason: 'مدیریت حافظه (Stack/Heap)' },
  { id: 'cs-scope', reason: 'مفهوم Scope (محلی و عمومی)' },
  { id: 'php-req-inc', reason: 'ایمپورت کردن فایل‌ها (Require vs Include)' },
  { id: 'basic-recursion', reason: 'Recursion (بازگشت)' },
  { id: 'basic-big-o', reason: 'Big O Notation (پیچیدگی)' },
  { id: 'oop-basic-4', reason: 'Anonymous Functions (Closure)' },
  { id: 'oop-basic-5', reason: 'Generators (yield)' },
  { id: 'oop-new-4', reason: 'Pass by Reference' },
  { id: 'php-variadic', reason: 'توابع با ورودی متغیر (...)' },
  { id: 'oop-new-2', reason: 'Match Expression' },
  { id: 'oop-new-5', reason: 'Type Hinting' },
  { id: 'php-union-types', reason: 'Union Types (PHP 8)' },
  { id: 'php-intersection-types', reason: 'Intersection Types' },
  { id: 'oop-new-6', reason: 'Strict Types' },

  // --- 4. OOP Core ---
  { id: 'oop-1', reason: 'مفهوم کلاس و شیء' },
  { id: 'oop-2', reason: 'Encapsulation & Access Modifiers' },
  { id: 'oop-basic-6', reason: 'Static Methods' },
  { id: 'php-final', reason: 'کلاس و متد Final' },
  { id: 'oop-0-3', reason: 'Abstract Classes' },
  { id: 'oop-0-2', reason: 'Interface vs Abstract Class' },
  { id: 'oop-4', reason: 'Polymorphism' },
  { id: 'php-covariance', reason: 'کوواریانس و کنتراواریانس' },
  { id: 'oop-0-4', reason: 'Traits' },
  { id: 'oop-basic-1', reason: 'Magic Methods' },
  { id: 'oop-new-1', reason: 'Nullsafe Operator' },
  { id: 'oop-new-3', reason: 'Late Static Binding' },
  { id: 'basic-new-immutable', reason: 'Immutable Objects' },
  { id: 'oop-basic-7', reason: 'Namespaces' },
  { id: 'oop-basic-2', reason: 'Composer' },
  { id: 'oop-basic-3', reason: 'PSR Standards' },
  { id: 'php-basic-attributes', reason: 'PHP Attributes' },
  { id: 'php-basic-weakref', reason: 'WeakReference' },
  { id: 'php-basic-fibers', reason: 'Fibers (Concurrency)' },

  // --- 5. Clean Code & SOLID ---
  { id: 'basic-dry', reason: 'DRY Principle' },
  { id: 'basic-kiss', reason: 'KISS Principle' },
  { id: 'basic-yagni', reason: 'YAGNI Principle' },
  { id: 'sol-1', reason: 'SRP (تک وظیفه‌ای)' },
  { id: 'sol-2', reason: 'OCP (باز/بسته)' },
  { id: 'sol-3', reason: 'LSP (جایگزینی لیسکوف)' },
  { id: 'sol-4', reason: 'ISP (تفکیک اینترفیس)' },
  { id: 'sol-5', reason: 'DIP (وارونگی وابستگی)' },
  { id: 'oop-0-1', reason: 'Dependency Injection' },
  { id: 'basic-cleancode', reason: 'Clean Code Naming' },
  { id: 'basic-hardcode', reason: 'No Hard Coding' },
  { id: 'basic-new-magicnum', reason: 'No Magic Numbers' },
  { id: 'basic-new-early', reason: 'Early Return' },
  { id: 'basic-spaghetti', reason: 'Avoid Spaghetti Code' },
  { id: 'basic-refactor', reason: 'Refactoring' },
  { id: 'basic-new-dto', reason: 'DTO Pattern' },
  { id: 'basic-new-fluent', reason: 'Fluent Interfaces' },
  { id: 'basic-deprecation', reason: 'Deprecation Handling' },
  { id: 'gen-new-techdebt', reason: 'Technical Debt' },

  // --- 6. Design Patterns ---
  { id: 'pat-1', reason: 'Singleton Pattern' },
  { id: 'pat-2', reason: 'Factory Pattern' },
  { id: 'pat-3', reason: 'Repository Pattern' },
  { id: 'pat-null-object', reason: 'Null Object Pattern' },
  { id: 'pat-new-strategy', reason: 'Strategy Pattern' },
  { id: 'pat-new-decorator', reason: 'Decorator Pattern' },
  { id: 'pat-new-adapter', reason: 'Adapter Pattern' },
  { id: 'pat-new-observer', reason: 'Observer Pattern' },
  { id: 'pat-chain', reason: 'Chain of Responsibility' },
  { id: 'pat-mediator', reason: 'Mediator Pattern' },
  { id: 'pat-specification', reason: 'Specification Pattern' },

  // --- 7. Laravel Core ---
  { id: 'lar-artisan', reason: 'Artisan Console' },
  { id: 'lar-stub-concept', reason: 'فایل‌های Stub (برای تولید کد)' },
  { id: 'lar-1', reason: 'Service Container' },
  { id: 'lar-contracts', reason: 'Laravel Contracts' },
  { id: 'lar-new-bind', reason: 'Bind vs Singleton' },
  { id: 'lar-2', reason: 'Service Providers' },
  { id: 'lar-facades', reason: 'Facades' },
  { id: 'gen-arch-mvc', reason: 'MVC Architecture' },
  { id: 'lar-new-1', reason: 'Route Model Binding' },
  { id: 'lar-3', reason: 'Middleware' },
  { id: 'lar-pipeline', reason: 'Laravel Pipeline' },
  { id: 'lar-new-7', reason: 'Form Requests' },
  { id: 'lar-new-8', reason: 'Blade Engine' },
  { id: 'lar-new-viewcomp', reason: 'View Composers' },
  { id: 'lar-new-stor', reason: 'Storage System' },
  { id: 'lar-macros', reason: 'Macros & Mixins' },

  // --- 8. Eloquent & Data ---
  { id: 'lar-4', reason: 'Eloquent ORM' },
  { id: 'db-orm-perf', reason: 'ORM vs Query Builder' },
  { id: 'db-rel-1', reason: 'One to One' },
  { id: 'db-rel-2', reason: 'One to Many' },
  { id: 'db-rel-3', reason: 'Many to Many' },
  { id: 'lar-new-pivot', reason: 'Pivot Tables' },
  { id: 'lar-new-morph', reason: 'Polymorphic Relations' },
  { id: 'lar-new-mass', reason: 'Mass Assignment' },
  { id: 'lar-new-2', reason: 'Accessors/Mutators' },
  { id: 'lar-custom-cast', reason: 'Custom Casts' },
  { id: 'lar-new-3', reason: 'Scopes' },
  { id: 'lar-new-fact', reason: 'Factories/Seeders' },
  { id: 'lar-new-10', reason: 'Soft Deletes' },
  { id: 'lar-new-5', reason: 'Collections' },
  { id: 'db-4', reason: 'Migrations' },
  { id: 'db-new-fk', reason: 'Foreign Keys' },

  // --- 9. Laravel Advanced & Performance ---
  { id: 'lar-new-lazy', reason: 'Eager Loading' },
  { id: 'db-new-n1', reason: 'N+1 Problem' },
  { id: 'gen-7', reason: 'Redis' },
  { id: 'adv-events', reason: 'Events & Listeners' },
  { id: 'lar-broadcast', reason: 'Broadcasting (Real-time)' },
  { id: 'lar-notifications', reason: 'Notification System' },
  { id: 'lar-mailable', reason: 'Mailables' },
  { id: 'adv-observers', reason: 'Model Observers' },
  { id: 'adv-1', reason: 'Queues & Jobs' },
  { id: 'lar-new-6', reason: 'Task Scheduling' },
  { id: 'pkg-5', reason: 'Horizon' },
  { id: 'gen-new-webhook', reason: 'Webhooks' },
  { id: 'pkg-3', reason: 'Debugbar' },
  { id: 'lar-new-octane', reason: 'Laravel Octane' },
  { id: 'gen-new-loadbalance', reason: 'Load Balancing' },

  // --- 10. API & Security ---
  { id: 'gen-new-1', reason: 'HTTP Methods' },
  { id: 'gen-new-2', reason: 'HTTP Status Codes' },
  { id: 'gen-new-3', reason: 'RESTful API' },
  { id: 'gen-api-graphql', reason: 'GraphQL' },
  { id: 'gen-grpc', reason: 'gRPC' },
  { id: 'lar-http-client', reason: 'Laravel HTTP Client' },
  { id: 'lar-new-9', reason: 'API Resources' },
  { id: 'lar-new-4', reason: 'Policies & Gates' },
  { id: 'pkg-2', reason: 'Sanctum' },
  { id: 'pkg-1', reason: 'Spatie Permission' },
  { id: 'adv-new-rate', reason: 'Rate Limiting' },
  { id: 'gen-6', reason: 'OWASP Top 10' },
  { id: 'gen-sec-tools', reason: 'Security Tools' },
  { id: 'gen-new-cors', reason: 'CORS' },
  { id: 'gen-new-sess', reason: 'Session vs Cookie' },
  { id: 'gen-ssl-handshake', reason: 'SSL/TLS Handshake' },
  { id: 'lar-tink', reason: 'Tinker' },

  // --- 11. Testing & QA ---
  { id: 'tst-unit', reason: 'Unit Testing' },
  { id: 'tst-integration', reason: 'Integration Testing' },
  { id: 'tst-smoke', reason: 'Smoke Testing' },
  { id: 'tst-snapshot', reason: 'Snapshot Testing' },
  { id: 'tst-mutation', reason: 'Mutation Testing' },
  { id: 'tst-parallel', reason: 'Parallel Testing' },
  { id: 'tst-e2e', reason: 'E2E Testing' },
  { id: 'gen-new-race', reason: 'Race Conditions' },
  { id: 'gen-new-idem', reason: 'Idempotency' },

  // --- 12. Modern JS & Frontend ---
  { id: 'js-var-let', reason: 'JS: Var vs Let vs Const' },
  { id: 'js-hoist', reason: 'JS: Hoisting' },
  { id: 'js-polyfill', reason: 'JS: Polyfill' },
  { id: 'js-transpiler', reason: 'JS: Transpiler (Babel)' },
  { id: 'js-null-undef', reason: 'JS: Null vs Undefined' },
  { id: 'js-arrow', reason: 'JS: Arrow Functions' },
  { id: 'gen-async', reason: 'Asynchronous Programming' },
  { id: 'js-debounce', reason: 'Debouncing (Optimization)' },
  { id: 'gen-ui-ux', reason: 'UI vs UX' },
  { id: 'gen-comp-orient', reason: 'Component-Oriented' },
  { id: 'gen-arch-mvvm', reason: 'MVVM' },

  // --- 13. General Architecture & DevOps ---
  { id: 'gen-1', reason: 'Git & Version Control' },
  { id: 'gen-new-semver', reason: 'Semantic Versioning' },
  { id: 'gen-2', reason: 'Docker' },
  { id: 'gen-docker-net', reason: 'Docker Networking' },
  { id: 'server-apache', reason: 'Apache Web Server' },
  { id: 'gen-reverse-proxy', reason: 'Reverse Proxy (Nginx)' },
  { id: 'gen-new-cicd', reason: 'CI/CD' },
  { id: 'dev-scaffolding', reason: 'Scaffolding (تولید ساختار)' },
  { id: 'dev-boilerplate', reason: 'Boilerplate Code' },
  { id: 'dev-bootstrapping', reason: 'Bootstrapping (راه‌اندازی)' },
  { id: 'gen-jira', reason: 'Jira/Agile' },
  { id: 'gen-agile-ideal', reason: 'Iterative Dev & IDEAL' },
  { id: 'gen-12factor', reason: '12-Factor App' },
  { id: 'gen-scale', reason: 'Scalability' },
  { id: 'gen-cross', reason: 'Cross Platform' },
  { id: 'gen-webservice', reason: 'Web Services' },
  { id: 'gen-microservices', reason: 'Microservices' },
  { id: 'gen-k8s-service', reason: 'Kubernetes Services' },
  { id: 'gen-arch-serverless', reason: 'Serverless' },
  { id: 'gen-arch-gateway', reason: 'API Gateway' },
  { id: 'gen-hexagonal', reason: 'Hexagonal Arch' },
  { id: 'gen-arch-ddd', reason: 'DDD' },
  { id: 'gen-arch-event', reason: 'Event-Driven' },
  { id: 'gen-proto-orient', reason: 'Protocol-Oriented' },
  { id: 'py-pythonic', reason: 'Python: Pythonic Code' },
  { id: 'py-pass', reason: 'Python: Pass Keyword' },
  { id: 'py-pickle', reason: 'Python: Pickling' },
  { id: 'py-path', reason: 'Python: PYTHONPATH' },
  { id: 'py-lambda', reason: 'Python: Lambda' },
  { id: 'sec-obfuscation', reason: 'Code Obfuscation' },
  { id: 'tech-kivy', reason: 'Python: Kivy' },
  { id: 'tech-ar', reason: 'Augmented Reality' },
  { id: 'gen-autonomous', reason: 'Autonomous Systems' },
  { id: 'cs-zbuffer', reason: 'Z-Buffering (Graphics)' }
];

const Roadmap: React.FC<RoadmapProps> = ({ onChapterClick, completedTerms, onToggleTerm, onResetProgress, terms, questions }) => {
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // AUTO-DETECT NEW TERMS:
  // This memo logic merges the hardcoded path with any new terms found in the 'terms' prop
  // that are NOT in the goldenPathIds list.
  const pathItems = useMemo(() => {
    // 1. Map existing curated items
    const curatedItems = goldenPathIds.map(step => {
      const term = terms.find(t => t.id === step.id);
      return term ? { ...term, reason: step.reason } : null;
    }).filter(Boolean) as (Term & { reason: string })[];

    // 2. Find any term in 'terms' prop that is NOT in 'goldenPathIds'
    const existingIds = new Set(goldenPathIds.map(g => g.id));
    const extraTerms = terms.filter(t => !existingIds.has(t.id));

    // 3. Convert extra terms to path items format
    const extraItems = extraTerms.map(t => ({
      ...t,
      reason: 'مبحث تکمیلی / جدید / سفارشی' // Default reason for auto-added terms
    }));

    // 4. Combine them
    return [...curatedItems, ...extraItems];
  }, [terms]);

  const getSectionIcon = (index: number) => {
    // Logic needs to adapt if array grows, but simple ranges work for now.
    // If index is very large (new items), give them a generic icon.
    if (index >= 201) return <PlusCircle size={16} className="text-emerald-500" />;

    if (index < 10) return <Terminal size={16} className="text-gray-600" />;
    if (index < 27) return <Database size={16} className="text-indigo-500" />;
    if (index < 42) return <Code size={16} className="text-blue-500" />;
    if (index < 60) return <Layers size={16} className="text-emerald-500" />;
    if (index < 85) return <Shield size={16} className="text-purple-500" />;
    if (index < 130) return <Zap size={16} className="text-red-500" />;
    if (index < 155) return <Globe size={16} className="text-yellow-500" />;
    return <Cloud size={16} className="text-sky-500" />;
  };

  const getSectionTitle = (index: number) => {
    if (index === 0) return "۱. مبانی علوم کامپیوتر";
    if (index === 9) return "۲. مبانی پایگاه داده و SQL";
    if (index === 27) return "۳. برنامه‌نویسی PHP مدرن";
    if (index === 42) return "۴. شی‌گرایی پیشرفته";
    if (index === 60) return "۵. کدنویسی تمیز و SOLID";
    if (index === 79) return "۶. الگوهای طراحی";
    if (index === 90) return "۷. هسته لاراول";
    if (index === 106) return "۸. الکونت و داده‌ها"; 
    if (index === 121) return "۹. لاراول پیشرفته"; 
    if (index === 136) return "۱۰. وب‌سرویس و امنیت"; 
    if (index === 153) return "۱۱. تست و تضمین کیفیت"; 
    if (index === 162) return "۱۲. جاوااسکریپت مدرن";
    if (index === 173) return "۱۳. معماری و DevOps";
    
    // Auto-Section for new items added beyond the original list
    if (index === 201) return "۱۴. مباحث تکمیلی و جدید (خودکار)";
    
    return null;
  };

  const toggleQuiz = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (activeQuizId === id) {
      setActiveQuizId(null);
    } else {
      setActiveQuizId(id);
    }
  };

  const progressPercentage = Math.round((completedTerms.length / pathItems.length) * 100);

  return (
    <div className="w-full py-8 print:hidden">
      {/* Custom Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setShowResetConfirm(false)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-700 relative scale-100 animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
              <div className="flex flex-col items-center text-center gap-4">
                  <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full">
                      <AlertTriangle size={32} />
                  </div>
                  <h3 className="text-xl font-black text-slate-800 dark:text-white font-[Vazirmatn]">ریست کردن پیشرفت</h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-6">
                      آیا مطمئن هستید؟ تمام تیک‌های سبز و پیشرفت شما حذف خواهد شد و این عملیات غیرقابل بازگشت است.
                  </p>
                  <div className="flex gap-3 w-full mt-2">
                      <button 
                          onClick={() => setShowResetConfirm(false)}
                          className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                          انصراف
                      </button>
                      <button 
                          onClick={() => {
                              onResetProgress();
                              setShowResetConfirm(false);
                          }}
                          className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold transition-colors shadow-lg shadow-red-500/30"
                      >
                          بله، ریست کن
                      </button>
                  </div>
              </div>
          </div>
        </div>
      )}

      <div className="flex flex-col items-center max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 bg-slate-900 text-white p-10 rounded-3xl shadow-2xl w-full relative overflow-hidden border-b-8 border-indigo-500">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowResetConfirm(true);
            }}
            className="absolute top-4 right-4 z-50 bg-white/10 hover:bg-white/20 hover:scale-110 active:scale-95 text-white p-2.5 rounded-xl transition-all shadow-lg cursor-pointer backdrop-blur-sm border border-white/10"
            title="ریست کردن پیشرفت"
          >
            <RotateCcw size={20} />
          </button>

          <div className="relative z-10 flex flex-col justify-between items-center w-full">
             <div className="w-full">
                <MapPin size={56} className="mx-auto mb-4 text-indigo-400 animate-bounce" />
                <h2 className="text-4xl font-black mb-2 font-[Vazirmatn]">نقشه راه جامع (Mastery Path)</h2>
                <p className="text-indigo-200 text-lg font-bold mb-6 tracking-wide">یادگیری اصطلاحات برنامه‌نویسی</p>
                <p className="text-indigo-100 max-w-2xl mx-auto text-base leading-8 font-light mb-6">
                  شامل <strong className="text-yellow-400 font-bold text-xl">{pathItems.length}</strong> ایستگاه یادگیری (مبانی، PHP، Laravel، JS و معماری)
                </p>

                {/* Progress Bar */}
                <div className="max-w-md mx-auto relative z-20">
                  <div className="flex justify-between text-xs font-bold text-indigo-200 mb-2">
                      <span>پیشرفت شما:</span>
                      <span>{progressPercentage}% ({completedTerms.length} از {pathItems.length})</span>
                  </div>
                  <div className="h-3 bg-slate-700 rounded-full overflow-hidden border border-slate-600">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-1000 ease-out"
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                  </div>
                </div>
             </div>
          </div>
        </div>

        <div className="w-full px-2 md:px-8">
          
          <div className="relative">
            <div className="absolute left-[29px] md:left-1/2 top-0 bottom-8 w-1 md:-translate-x-1/2 rounded-full bg-gradient-to-b from-slate-200 via-slate-200 to-transparent dark:from-slate-700 dark:via-slate-700 dark:to-transparent"></div>

            <div className="space-y-12 pb-2">
              {pathItems.map((item, index) => {
                const isEven = index % 2 === 0;
                const sectionTitle = getSectionTitle(index);
                const isCompleted = completedTerms.includes(item.id);
                // Dynamically filter questions
                const termQuestions = questions.filter(q => q.termId === item.id);
                const hasQuiz = termQuestions.length > 0;
                const isQuizOpen = activeQuizId === item.id;

                return (
                  <div key={item.id}>
                    
                    {sectionTitle && (
                      <div className="relative flex justify-center py-8 z-20">
                          <span className="bg-slate-800 dark:bg-slate-900 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg border-4 border-white dark:border-slate-800 flex items-center gap-2">
                            <Flag size={14} className="text-yellow-400"/> {sectionTitle}
                          </span>
                      </div>
                    )}

                    <div className="relative group min-h-[100px]">
                      
                      <div className={`
                        absolute left-[21px] md:left-1/2 top-6 w-5 h-5 rounded-full border-4 shadow-md z-20 transition-all duration-300
                        md:-translate-x-1/2 flex items-center justify-center
                        ${isCompleted 
                          ? 'bg-emerald-500 border-emerald-200 dark:border-emerald-900 scale-125' 
                          : 'bg-slate-400 dark:bg-slate-600 border-white dark:border-slate-800 group-hover:bg-indigo-600 group-hover:scale-125'}
                      `}>
                          {isCompleted && <div className="w-2 h-2 bg-white rounded-full"></div>}
                      </div>

                      <div className={`
                        flex flex-col md:flex-row w-full relative pl-16 md:pl-0
                        ${isEven ? 'md:flex-row-reverse' : ''}
                      `}>
                        
                        <div className="hidden md:block w-1/2"></div>

                        <div className={`
                          w-full md:w-1/2 relative
                          ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}
                        `}>
                          
                          <div className={`
                            hidden md:block absolute -top-8 w-full transition-all duration-300 opacity-0 group-hover:opacity-100 z-30 pointer-events-none
                            ${isEven ? 'pr-12' : 'pl-12'}
                          `}>
                              <div className={`
                                bg-slate-800 text-white text-xs py-2 px-3 rounded-lg shadow-xl border border-slate-700
                                inline-block relative top-4 group-hover:top-0 transition-all duration-500
                              `}>
                                <span className="text-indigo-300 font-bold ml-1">دلیل یادگیری:</span>
                                {item.reason}
                                
                                <div className={`
                                  absolute top-full w-0 h-0 border-4 border-transparent border-t-slate-800
                                  ${isEven ? 'right-4' : 'left-4'}
                                `}></div>
                              </div>
                          </div>

                          <div 
                            onClick={() => onChapterClick(item.id)}
                            className={`
                              relative bg-white dark:bg-slate-800 p-4 rounded-2xl border-2 shadow-sm hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-1
                              flex flex-col gap-1 z-10 overflow-hidden
                              ${isEven ? 'md:items-end' : 'md:items-start'}
                              ${isCompleted 
                                  ? 'border-emerald-400 shadow-emerald-100 dark:shadow-none dark:border-emerald-800' 
                                  : 'border-slate-100 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500'}
                            `}
                          >
                            <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleTerm(item.id);
                                }}
                                className={`
                                  absolute top-4 z-40 p-1 rounded-full transition-all duration-200
                                  ${isEven ? 'right-4' : 'left-4'}
                                  ${isCompleted 
                                      ? 'text-emerald-500 hover:text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30' 
                                      : 'text-slate-300 dark:text-slate-600 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30'}
                                `}
                                title={isCompleted ? "علامت‌گذاری به عنوان خوانده نشده" : "علامت‌گذاری به عنوان خوانده شده"}
                            >
                                {isCompleted ? <CheckCircle2 size={24} fill="currentColor" className="text-emerald-500 bg-white dark:bg-slate-800 rounded-full" /> : <Circle size={24} />}
                            </button>

                            <div className="md:hidden text-[10px] text-indigo-500 dark:text-indigo-300 font-bold bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded mb-2 w-fit">
                              {item.reason}
                            </div>

                            <div className={`flex items-center gap-2 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                                <span className={`
                                  text-[10px] font-black px-2 py-1 rounded-md min-w-[24px] text-center transition-colors
                                  ${isCompleted ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300'}
                                `}>
                                  {index + 1}
                                </span>
                                <h3 className={`text-base font-black font-[Vazirmatn] ${isCompleted ? 'text-emerald-800 dark:text-emerald-400 line-through decoration-2 decoration-emerald-300/50' : 'text-slate-800 dark:text-slate-100'}`}>
                                  {item.titleFa}
                                </h3>
                            </div>
                            
                            <div className={`flex items-center gap-2 text-xs mt-1 ${isEven ? 'md:flex-row-reverse' : ''} ${isCompleted ? 'text-emerald-600/70 dark:text-emerald-400/50' : 'text-slate-400 dark:text-slate-500'}`}>
                                {getSectionIcon(index)}
                                <span className="font-mono dir-ltr truncate max-w-[200px]">{item.titleEn}</span>
                            </div>

                            {/* Embedded Quiz Button */}
                            {hasQuiz && (
                              <div className={`w-full mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                                <button 
                                  onClick={(e) => toggleQuiz(e, item.id)}
                                  className={`
                                    flex items-center gap-2 text-xs font-bold py-1.5 px-3 rounded-lg transition-colors w-full justify-center
                                    ${isQuizOpen 
                                      ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' 
                                      : 'bg-slate-50 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-700/50 dark:text-slate-400 dark:hover:bg-indigo-900/30 dark:hover:text-indigo-300'}
                                  `}
                                >
                                  <BrainCircuit size={14} />
                                  {isQuizOpen ? 'بستن آزمونک' : `آزمونک (${termQuestions.length} سوال)`}
                                  {isQuizOpen ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
                                </button>

                                {isQuizOpen && (
                                  <div 
                                    className="mt-3 cursor-default"
                                    onClick={(e) => e.stopPropagation()} 
                                  >
                                    <QuizEngine 
                                      title="" 
                                      questions={termQuestions} 
                                      isEmbedded={true}
                                    />
                                  </div>
                                )}
                              </div>
                            )}

                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center mt-12 pb-12">
            <div className={`
               px-8 py-3 rounded-xl text-lg font-bold shadow-xl flex items-center gap-3 transition-all duration-500 relative z-10
               ${progressPercentage === 100 ? 'bg-emerald-600 text-white scale-110 shadow-emerald-500/50' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}
            `}>
              <Shield size={24} />
              {progressPercentage === 100 ? 'تبریک! شما استاد تمام شدید!' : 'تبریک! شما به سطح ارشد (Senior) رسیدید.'}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Roadmap;
