
import { Question, Chapter } from '../types';

export const questionsPart2: Question[] = [
  // --- SOLID & Patterns & Laravel Core ---
  {
    id: 'q-p2-1', termId: 'sol-1', chapter: Chapter.SOLID,
    questionText: 'SRP (اصل تک وظیفه‌ای) بیان می‌کند که هر کلاس باید:',
    options: ['چندین وظیفه داشته باشد', 'فقط یک دلیل برای تغییر داشته باشد', 'به همه چیز دسترسی داشته باشد', 'بدون متد باشد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-2', termId: 'sol-2', chapter: Chapter.SOLID,
    questionText: 'طبق اصل OCP، نرم‌افزار باید برای ..... باز و برای ..... بسته باشد.',
    options: ['تغییر - توسعه', 'توسعه - تغییر', 'کاربر - ادمین', 'دیباگ - اجرا'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-3', termId: 'sol-3', chapter: Chapter.SOLID,
    questionText: 'اصل LSP (لیسکوف) مربوط به کدام مفهوم شی‌گرایی است؟',
    options: ['کپسوله‌سازی', 'ارث‌بری (Inheritance)', 'چندریختی', 'ترکیب'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-4', termId: 'sol-4', chapter: Chapter.SOLID,
    questionText: 'اصل ISP پیشنهاد می‌دهد که:',
    options: ['از یک اینترفیس بزرگ استفاده کنیم', 'اینترفیس‌های بزرگ را به اینترفیس‌های کوچک و تخصصی بشکنیم', 'اصلا از اینترفیس استفاده نکنیم', 'همه متدها را پیاده‌سازی کنیم'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-5', termId: 'sol-5', chapter: Chapter.SOLID,
    questionText: 'در اصل DIP، ماژول‌های سطح بالا باید به چه چیزی وابسته باشند؟',
    options: ['ماژول‌های سطح پایین', 'جزئیات پیاده‌سازی', 'انتزاعیات (Abstractions/Interfaces)', 'دیتابیس'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p2-6', termId: 'pat-1', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Singleton تضمین می‌کند که:',
    options: ['از یک کلاس بی‌نهایت شیء ساخته شود', 'از یک کلاس فقط و فقط یک نمونه (Instance) ساخته شود', 'کلاس ارث‌بری نشود', 'کلاس متد استاتیک نداشته باشد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-7', termId: 'pat-2', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Factory برای چه کاری استفاده می‌شود؟',
    options: ['مدیریت دیتابیس', 'ساخت اشیاء (Object Creation) بدون نمایش منطق ساخت به کلاینت', 'تست نویسی', 'مدیریت خطا'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-8', termId: 'pat-3', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Repository لایه‌ای بین ..... و ..... است.',
    options: ['ویو و کنترلر', 'کنترلر و مدل/دیتابیس', 'روت و میدلور', 'کاربر و سرور'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-9', termId: 'pat-new-strategy', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Strategy به ما اجازه می‌دهد:',
    options: ['الگوریتم‌های مختلف را در زمان اجرا (Runtime) تعویض کنیم', 'فقط یک الگوریتم داشته باشیم', 'کد را پیچیده کنیم', 'دیتابیس را حذف کنیم'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p2-10', termId: 'pat-new-observer', chapter: Chapter.PATTERNS,
    questionText: 'در لاراول، سیستم Events & Listeners از کدام الگوی طراحی استفاده می‌کند؟',
    options: ['Singleton', 'Observer', 'Factory', 'Adapter'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-11', termId: 'pat-2', chapter: Chapter.PATTERNS,
    questionText: 'Facade در لاراول چه نقشی دارد؟',
    options: ['ارائه رابط استاتیک (Static) برای کلاس‌های موجود در Service Container', 'حذف کلاس‌ها', 'مدیریت ویوها', 'جایگزین دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p2-12', termId: 'lar-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'وظیفه اصلی Service Container چیست؟',
    options: ['ذخیره فایل‌ها', 'مدیریت وابستگی‌ها (Dependency Injection)', 'اجرای کوئری', 'مسیردهی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-13', termId: 'lar-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'دستور app()->bind() چه کاری انجام می‌دهد؟',
    options: ['یک سرویس را در کانتینر ثبت می‌کند', 'یک سرویس را حذف می‌کند', 'اپلیکیشن را می‌بندد', 'دیتابیس را متصل می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p2-14', termId: 'lar-new-bind', chapter: Chapter.LARAVEL_CORE,
    questionText: 'تفاوت bind و singleton در کانتینر چیست؟',
    options: ['bind هر بار نمونه جدید می‌سازد، singleton یک نمونه ثابت برمی‌گرداند', 'singleton هر بار نمونه جدید می‌سازد', 'تفاوتی ندارند', 'bind برای دیتابیس است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p2-15', termId: 'lar-2', chapter: Chapter.LARAVEL_CORE,
    questionText: 'کدام متد در ServiceProvider برای ثبت (Binding) سرویس‌ها استفاده می‌شود؟',
    options: ['boot', 'register', 'construct', 'start'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-16', termId: 'lar-2', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد boot در ServiceProvider چه زمانی اجرا می‌شود؟',
    options: ['قبل از register', 'بعد از اینکه تمام سرویس‌ها register شدند', 'هنگام نصب پکیج', 'هیچوقت'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-17', termId: 'lar-3', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Middleware در لاراول چه کاری انجام می‌دهد؟',
    options: ['فیلتر کردن درخواست‌های HTTP قبل از رسیدن به کنترلر', 'ساخت دیتابیس', 'نمایش ویو', 'ارسال ایمیل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p2-18', termId: 'lar-artisan', chapter: Chapter.LARAVEL_CORE,
    questionText: 'دستور ساخت مدل به همراه مایگریشن چیست؟',
    options: ['php artisan make:model Post', 'php artisan make:model Post -m', 'php artisan create:model Post', 'php artisan db:model Post'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-19', termId: 'lar-4', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Eloquent در لاراول چیست؟',
    options: ['سیستم قالب ساز', 'ORM (Object Relational Mapper) برای کار با دیتابیس', 'سیستم روتینگ', 'موتور جستجو'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-20', termId: 'lar-new-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Route Model Binding چه کاری انجام می‌دهد؟',
    options: ['تزریق خودکار مدل به کنترلر بر اساس پارامتر روت (مثلا ID)', 'اتصال روت به ویو', 'حذف مدل', 'ساخت روت جدید'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p2-21', termId: 'lar-new-7', chapter: Chapter.LARAVEL_CORE,
    questionText: 'کلاس‌های FormRequest برای چه منظوری استفاده می‌شوند؟',
    options: ['نمایش فرم', 'جدا کردن منطق اعتبارسنجی (Validation) از کنترلر', 'ارسال فرم', 'ذخیره در دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-22', termId: 'lar-new-mass', chapter: Chapter.LARAVEL_CORE,
    questionText: 'پراپرتی $fillable در مدل برای محافظت در برابر کدام آسیب‌پذیری است؟',
    options: ['XSS', 'CSRF', 'Mass Assignment', 'SQL Injection'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p2-23', termId: 'lar-new-2', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متدی که هنگام "دریافت" مقدار از دیتابیس آن را تغییر می‌دهد چه نام دارد؟',
    options: ['Mutator', 'Accessor', 'Setter', 'Getter'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-24', termId: 'lar-new-3', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Scope در Eloquent برای چه کاری است؟',
    options: ['تعریف فیلترهای کوئری قابل استفاده مجدد', 'محدود کردن دسترسی کاربر', 'پاک کردن کش', 'ساخت جدول'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p2-25', termId: 'lar-new-8', chapter: Chapter.LARAVEL_CORE,
    questionText: 'موتور قالب‌ساز پیش‌فرض لاراول چیست؟',
    options: ['Twig', 'Blade', 'Smarty', 'Vue'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-26', termId: 'lar-new-fact', chapter: Chapter.LARAVEL_CORE,
    questionText: 'کاربرد Factory در لاراول چیست؟',
    options: ['ساخت کنترلر', 'تولید داده‌های ساختگی (Fake Data) برای تست و دیتابیس', 'اجرای مایگریشن', 'مدیریت صف'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-27', termId: 'lar-new-stor', chapter: Chapter.LARAVEL_CORE,
    questionText: 'فاساد Storage برای کار با چه چیزی است؟',
    options: ['دیتابیس', 'فایل‌سیستم (Local, S3, FTP)', 'سشن', 'کوکی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-28', termId: 'lar-new-9', chapter: Chapter.LARAVEL_CORE,
    questionText: 'API Resource برای چه کاری استفاده می‌شود؟',
    options: ['تبدیل مدل‌ها و کالکشن‌ها به فرمت JSON استاندارد', 'اتصال به API خارجی', 'احراز هویت', 'کش کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p2-29', termId: 'lar-new-10', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Soft Delete چگونه کار می‌کند؟',
    options: ['رکورد را کامل حذف می‌کند', 'رکورد را نگه می‌دارد و ستون deleted_at را مقداردهی می‌کند', 'رکورد را آرشیو می‌کند', 'رکورد را مخفی می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p2-30', termId: 'lar-new-lazy', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Eager Loading (با متد with) برای حل کدام مشکل پرفورمنس است؟',
    options: ['Memory Leak', 'N+1 Query Problem', 'Slow Index', 'Deadlock'],
    correctOptionIndex: 1, type: 'multiple-choice'
  }
];
