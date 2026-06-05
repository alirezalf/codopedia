
import { Question, Chapter } from '../types';

export const laravelQuestions: Question[] = [
  // ================= CHAPTER 4: LARAVEL CORE =================
  {
    id: 'q-lar-1-1', termId: 'lar-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Service Container در لاراول مسئول چیست؟',
    options: ['مدیریت دیتابیس', 'مدیریت وابستگی‌ها (DI) و تزریق آن‌ها', 'مسیردهی (Routing)', 'قالب‌سازی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-lar-1-2', termId: 'lar-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'کدام دستور برای بایند کردن یک کلاس در کانتینر استفاده می‌شود؟',
    options: ['app()->make()', 'app()->bind()', 'app()->call()', 'app()->get()'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-lar-1-3', termId: 'lar-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'تفاوت bind و singleton چیست؟',
    options: ['bind یک نمونه ثابت می‌دهد، singleton هر بار نمونه جدید', 'singleton یک نمونه ثابت می‌دهد، bind هر بار نمونه جدید', 'تفاوتی ندارند', 'bind برای دیتابیس است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-lar-fac-1', termId: 'lar-facades', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Facade ها در لاراول چه هستند؟',
    options: ['مدل‌های دیتابیس', 'رابط استاتیک (Static Interface) برای کلاس‌های موجود در سرویس کانتینر', 'کنترلرها', 'ویوها'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-lar-fac-2', termId: 'lar-facades', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد جادویی که Facade ها از آن استفاده می‌کنند چیست؟',
    options: ['__invoke', '__call', '__callStatic', '__get'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-lar-mid-1', termId: 'lar-3', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Middleware چه زمانی اجرا می‌شود؟',
    options: ['بعد از کنترلر', 'قبل از رسیدن درخواست به کنترلر (و گاهی بعد از پاسخ)', 'در دیتابیس', 'هنگام ذخیره فایل'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-lar-mid-2', termId: 'lar-3', chapter: Chapter.LARAVEL_CORE,
    questionText: 'کدام میدلور برای محدود کردن تعداد درخواست‌ها استفاده می‌شود؟',
    options: ['auth', 'verified', 'throttle', 'cors'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-lar-art-1', termId: 'lar-artisan', chapter: Chapter.LARAVEL_CORE,
    questionText: 'برای ساخت یک کنترلر جدید از چه دستوری استفاده می‌کنیم؟',
    options: ['php artisan new:controller', 'php artisan make:controller', 'php artisan create:controller', 'php artisan build:controller'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-lar-prov-1', termId: 'lar-2', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد register در ServiceProvider برای چه کاری است؟',
    options: ['اجرای کد پس از بوت شدن', 'فقط برای Bind کردن سرویس‌ها در کانتینر', 'تعریف روت‌ها', 'اعتبارسنجی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-lar-prov-2', termId: 'lar-2', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد boot در ServiceProvider چه زمانی اجرا می‌شود؟',
    options: ['قبل از register', 'بعد از اینکه تمام سرویس‌ها register شدند', 'هنگام نصب لاراول', 'هرگز'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-lar-req-1', termId: 'lar-new-7', chapter: Chapter.LARAVEL_CORE,
    questionText: 'کلاس‌های FormRequest برای چه منظوری استفاده می‌شوند؟',
    options: ['ارسال ایمیل', 'جدا کردن منطق اعتبارسنجی (Validation) از کنترلر', 'اتصال به دیتابیس', 'ساخت فرم HTML'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-lar-elo-1', termId: 'lar-4', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Eloquent چیست؟',
    options: ['یک دیتابیس', 'یک ORM (Object Relational Mapper) برای لاراول', 'یک زبان برنامه‌نویسی', 'یک سرور'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-lar-mass-1', termId: 'lar-new-mass', chapter: Chapter.LARAVEL_CORE,
    questionText: 'ویژگی $fillable در مدل برای جلوگیری از چه حمله‌ای است؟',
    options: ['XSS', 'SQL Injection', 'Mass Assignment Vulnerability', 'CSRF'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },

  // ================= CHAPTER 5: LARAVEL ADVANCED =================
  {
    id: 'q-adv-q-1', termId: 'adv-1', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'مهمترین مزیت استفاده از Queue (صف) چیست؟',
    options: ['کاهش حجم دیتابیس', 'اجرای کارهای زمان‌بر در پس‌زمینه و افزایش سرعت پاسخ به کاربر', 'افزایش امنیت', 'زیبایی کد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-adv-q-2', termId: 'adv-1', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'دستور اجرای Worker برای پردازش صف چیست؟',
    options: ['php artisan queue:work', 'php artisan queue:start', 'php artisan run:jobs', 'php artisan worker:start'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-adv-q-3', termId: 'adv-1', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'کدام درایور صف برای محیط لوکال و تست مناسب است و کد را همگام اجرا می‌کند؟',
    options: ['redis', 'database', 'sync', 'sqs'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-adv-ev-1', termId: 'adv-events', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'رابطه Event و Listener چیست؟',
    options: ['Event اتفاقی است که رخ داده، Listener کدی است که به آن واکنش نشان می‌دهد', 'Listener اتفاق است، Event واکنش', 'هر دو یکی هستند', 'Event دیتابیس است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-adv-ev-2', termId: 'adv-events', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'برای تولید خودکار فایل‌های Event و Listener از چه دستوری استفاده می‌شود؟',
    options: ['php artisan make:auth', 'php artisan event:generate', 'php artisan event:cache', 'php artisan optimize'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-adv-obs-1', termId: 'adv-observers', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'Observer ها روی کدام بخش لاراول نظارت دارند؟',
    options: ['Route', 'Controller', 'Eloquent Models', 'Views'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-adv-obs-2', termId: 'adv-observers', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'متد created در Observer چه زمانی اجرا می‌شود؟',
    options: ['قبل از ذخیره در دیتابیس', 'بعد از ذخیره موفق در دیتابیس', 'هنگام حذف', 'هنگام آپدیت'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-adv-sch-1', termId: 'lar-new-6', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'زمان‌بندی وظایف (Task Scheduling) در کدام فایل تعریف می‌شود؟',
    options: ['routes/web.php', 'app/Console/Kernel.php', 'config/app.php', 'public/index.php'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-adv-sch-2', termId: 'lar-new-6', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'برای اینکه Scheduler لاراول کار کند، باید چه چیزی در سرور تنظیم شود؟',
    options: ['Nginx Config', 'Supervisor', 'Cron Entry (هر دقیقه)', 'Firewall'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-adv-rate-1', termId: 'adv-new-rate', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'Rate Limiting برای جلوگیری از چه چیزی مفید است؟',
    options: ['Brute Force Attack و مصرف بیش از حد API', 'SQL Injection', 'XSS', 'CSRF'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // ================= CHAPTER 8: PACKAGES =================
  {
    id: 'q-pkg-spa-1', termId: 'pkg-1', chapter: Chapter.PACKAGES,
    questionText: 'پکیج Spatie Permission برای مدیریت ..... استفاده می‌شود.',
    options: ['فایل‌ها', 'نقش‌ها و دسترسی‌ها (Roles & Permissions)', 'ایمیل‌ها', 'صف‌ها'],
    correctOptionIndex: 1, type: 'fill-blank'
  },
  {
    id: 'q-pkg-spa-2', termId: 'pkg-1', chapter: Chapter.PACKAGES,
    questionText: 'دستور $user->can("edit post") توسط کدام پکیج یا قابلیت مدیریت می‌شود؟',
    options: ['Laravel Passport', 'Laravel Gate / Spatie Permission', 'Laravel Horizon', 'Laravel Echo'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-pkg-san-1', termId: 'pkg-2', chapter: Chapter.PACKAGES,
    questionText: 'Laravel Sanctum برای چه نوع احراز هویتی مناسب است؟',
    options: ['OAuth2 سنگین', 'SPA (Single Page App) و API Token سبک', 'LDAP', 'SSO سازمانی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-pkg-deb-1', termId: 'pkg-3', chapter: Chapter.PACKAGES,
    questionText: 'Laravel Debugbar چه اطلاعاتی نمایش می‌دهد؟',
    options: ['فقط خطاها', 'کوئری‌های اجرا شده، زمان اجرا، استفاده از رم و ویوها', 'کد منبع', 'اطلاعات کاربران'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-pkg-hor-1', termId: 'pkg-5', chapter: Chapter.PACKAGES,
    questionText: 'Laravel Horizon برای مانیتورینگ کدام درایور صف طراحی شده است؟',
    options: ['Database', 'Redis', 'SQS', 'Beanstalkd'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-pkg-soc-1', termId: 'pkg-2', chapter: Chapter.PACKAGES,
    questionText: 'برای لاگین با گوگل یا گیت‌هاب از کدام پکیج استفاده می‌کنیم؟',
    options: ['Sanctum', 'Passport', 'Socialite', 'Fortify'],
    correctOptionIndex: 2, type: 'multiple-choice'
  }
];
