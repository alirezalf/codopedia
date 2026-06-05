
import { Question, Chapter } from '../types';

export const questionsPart3: Question[] = [
  // --- Laravel Advanced & Packages ---
  {
    id: 'q-p3-1', termId: 'adv-1', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'مزیت اصلی استفاده از Queue (صف) چیست؟',
    options: ['افزایش امنیت', 'اجرای کارهای سنگین در پس‌زمینه (Background) و عدم مسدودسازی کاربر', 'ذخیره بهتر در دیتابیس', 'کاهش کد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-2', termId: 'adv-1', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'کدام درایور صف برای محیط لوکال مناسب است و کد را همگام (Sync) اجرا می‌کند؟',
    options: ['redis', 'database', 'sync', 'sqs'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p3-3', termId: 'adv-1', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'برای پردازش جاب‌های داخل صف، کدام دستور باید اجرا شود؟',
    options: ['php artisan queue:work', 'php artisan queue:table', 'php artisan migrate', 'php artisan serve'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-4', termId: 'adv-events', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'رابطه Event و Listener چیست؟',
    options: ['Event رخداد است، Listener کدی که به رخداد واکنش نشان می‌دهد', 'Listener رخداد است', 'هیچ تفاوتی ندارند', 'هر دو مدل هستند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-5', termId: 'adv-events', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'برای تعریف رویدادها و شنونده‌ها معمولاً از کدام Provider استفاده می‌شود؟',
    options: ['AppServiceProvider', 'EventServiceProvider', 'AuthServiceProvider', 'RouteServiceProvider'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-6', termId: 'adv-observers', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'Model Observer ها چه کاربردی دارند؟',
    options: ['گوش دادن به تغییرات چرخه حیات مدل (مانند creating, updated, deleted)', 'مشاهده کاربران آنلاین', 'نظارت بر ویوها', 'لاگ کردن خطاها'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-7', termId: 'adv-observers', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'متد creating در Observer چه زمانی فراخوانی می‌شود؟',
    options: ['بعد از ذخیره در دیتابیس', 'قبل از ذخیره رکورد جدید در دیتابیس', 'هنگام حذف', 'هنگام خواندن'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-8', termId: 'lar-new-6', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'Task Scheduling در لاراول جایگزین چه چیزی در سرور می‌شود؟',
    options: ['Nginx', 'دیتابیس', 'تعریف دستی Cron Job های متعدد', 'فایروال'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p3-9', termId: 'lar-new-6', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'زمان‌بندی‌ها در کدام فایل تعریف می‌شوند؟',
    options: ['routes/web.php', 'app/Console/Kernel.php (یا routes/console.php)', 'config/app.php', 'public/index.php'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-10', termId: 'adv-new-rate', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'Rate Limiting برای مقابله با چه حملاتی مفید است؟',
    options: ['SQL Injection', 'Brute Force و مصرف بیش از حد API', 'XSS', 'CSRF'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-11', termId: 'pkg-1', chapter: Chapter.PACKAGES,
    questionText: 'پکیج Spatie Permission عمدتاً برای چه کاری است؟',
    options: ['مدیریت فایل', 'مدیریت نقش‌ها و دسترسی‌ها (RBAC/ACL)', 'پرداخت', 'چت'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-12', termId: 'pkg-1', chapter: Chapter.PACKAGES,
    questionText: 'دستور $user->can(\'edit\') توسط کدام قابلیت لاراول یا پکیج فعال می‌شود؟',
    options: ['Gate (Authorization)', 'Router', 'Eloquent', 'Blade'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-13', termId: 'pkg-2', chapter: Chapter.PACKAGES,
    questionText: 'Laravel Sanctum برای چه نوع احراز هویت‌هایی طراحی شده است؟',
    options: ['فقط وب', 'SPA (Single Page Apps) و API Token سبک', 'OAuth2 کامل', 'LDAP'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-14', termId: 'pkg-2', chapter: Chapter.PACKAGES,
    questionText: 'Laravel Socialite برای چه کاری استفاده می‌شود؟',
    options: ['لاگین با شبکه‌های اجتماعی (گوگل، گیت‌هاب و ...)', 'اشتراک‌گذاری پست', 'چت آنلاین', 'ساخت پروفایل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-15', termId: 'pkg-3', chapter: Chapter.PACKAGES,
    questionText: 'Laravel Debugbar برای چه کاری مفید است؟',
    options: ['زیبایی سایت', 'پروفایل کردن اپلیکیشن (مشاهده کوئری‌ها، زمان اجرا، رم)', 'هک کردن', 'ویرایش کد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-16', termId: 'pkg-5', chapter: Chapter.PACKAGES,
    questionText: 'Laravel Horizon داشبوردی برای مانیتورینگ کدام سیستم است؟',
    options: ['MySQL', 'Redis Queue', 'Nginx', 'Log files'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-17', termId: 'lar-new-octane', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'Laravel Octane با استفاده از Swoole/RoadRunner چه می‌کند؟',
    options: ['کد را فشرده می‌کند', 'اپلیکیشن را در رم نگه می‌دارد تا سرعت بوت‌استرپ حذف شود (High Performance)', 'دیتابیس را حذف می‌کند', 'امنیت را کم می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-18', termId: 'gen-new-webhook', chapter: Chapter.GENERAL,
    questionText: 'Webhook چیست؟',
    options: ['نوعی قلاب ماهیگیری', 'مکانیزم اطلاع‌رسانی سرور به سرور (مثلا بانک به فروشگاه)', 'هک سایت', 'پروتکل ایمیل'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-19', termId: 'gen-new-cicd', chapter: Chapter.GENERAL,
    questionText: 'CI/CD به چه معناست؟',
    options: ['Continuous Integration / Continuous Deployment', 'Code Integration / Code Design', 'Common Interface / Common Data', 'هیچکدام'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-20', termId: 'gen-microservices', chapter: Chapter.GENERAL,
    questionText: 'در معماری میکروسرویس، سیستم چگونه طراحی می‌شود؟',
    options: ['یک تکه بزرگ (Monolith)', 'مجموعه‌ای از سرویس‌های کوچک و مستقل', 'فقط دیتابیس', 'بدون سرور'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-21', termId: 'lar-new-pivot', chapter: Chapter.DATABASE,
    questionText: 'جدول Pivot در کدام رابطه استفاده می‌شود؟',
    options: ['One to One', 'One to Many', 'Many to Many', 'Polymorphic'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p3-22', termId: 'lar-new-morph', chapter: Chapter.DATABASE,
    questionText: 'رابطه Polymorphic به چه معناست؟',
    options: ['یک مدل می‌تواند متعلق به چند نوع مدل مختلف باشد (مثلا Comment برای Post و Video)', 'چندریختی در کد', 'رابطه یک به یک', 'هیچکدام'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-23', termId: 'lar-new-viewcomp', chapter: Chapter.LARAVEL_CORE,
    questionText: 'View Composer چه زمانی اجرا می‌شود؟',
    options: ['هنگام رندر شدن یک View خاص', 'هنگام ذخیره در دیتابیس', 'هنگام روتینگ', 'هنگام لاگین'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-24', termId: 'gen-new-cors', chapter: Chapter.GENERAL,
    questionText: 'CORS مخفف چیست و چه کار می‌کند؟',
    options: ['Cross-Origin Resource Sharing (کنترل دسترسی منابع بین دامنه‌های مختلف)', 'Core Operation Resource System', 'Computer Online Repair System', 'هیچکدام'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-25', termId: 'gen-new-semver', chapter: Chapter.GENERAL,
    questionText: 'در نسخه 1.2.3، عدد 2 نشان‌دهنده چیست (Semantic Versioning)؟',
    options: ['Major', 'Minor (تغییرات بدون شکستن سازگاری)', 'Patch', 'Build'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-26', termId: 'gen-arch-mvc', chapter: Chapter.GENERAL,
    questionText: 'MVC مخفف چیست؟',
    options: ['Model View Controller', 'Most Valuable Code', 'Model View Component', 'Main View Class'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-27', termId: 'gen-new-sess', chapter: Chapter.GENERAL,
    questionText: 'تفاوت اصلی Session و Cookie در چیست؟',
    options: ['Session سمت سرور ذخیره می‌شود، Cookie سمت کلاینت', 'Cookie امن‌تر است', 'Session حجم کمتری دارد', 'هیچ تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-28', termId: 'lar-tink', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Laravel Tinker چیست؟',
    options: ['محیط REPL برای تعامل زنده با کدهای لاراول در ترمینال', 'ابزار دیباگ گرافیکی', 'ادیتور کد', 'سیستم تست'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p3-29', termId: 'gen-api-graphql', chapter: Chapter.GENERAL,
    questionText: 'GraphQL چیست؟',
    options: ['یک دیتابیس', 'زبان کوئری برای API که کلاینت دقیقاً دیتای مورد نیاز را درخواست می‌کند', 'یک فریم‌ورک JS', 'نوعی گرافیک'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p3-30', termId: 'gen-arch-serverless', chapter: Chapter.GENERAL,
    questionText: 'Serverless به چه معناست؟',
    options: ['بدون سرور فیزیکی (اجرای کد روی کانتینرهای مدیریت شده ابری)', 'کامپیوتر بدون کیس', 'شبکه بدون اینترنت', 'سرور آفلاین'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
