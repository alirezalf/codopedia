
import { Question, Chapter } from '../types';

export const questionsPart11: Question[] = [
  // ================= PACKAGES, SECURITY, DEVOPS (50 Questions) =================
  {
    id: 'q-p11-1', termId: 'pkg-2', chapter: Chapter.PACKAGES,
    questionText: 'در Laravel Sanctum، تفاوت بین توکن‌های API و احراز هویت SPA چیست؟',
    options: ['توکن‌های API رشته‌های طولانی هستند، SPA از کوکی و سشن استفاده می‌کند (HttpOnly)', 'تفاوتی ندارند', 'SPA ناامن است', 'API کوکی ست می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-2', termId: 'pkg-2', chapter: Chapter.PACKAGES,
    questionText: 'چگونه می‌توان تمام توکن‌های یک کاربر را در Sanctum ابطال کرد؟',
    options: ['$user->tokens()->delete()', '$user->deleteTokens()', 'Sanctum::revoke($user)', 'نمیشود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-3', termId: 'pkg-1', chapter: Chapter.PACKAGES,
    questionText: 'در پکیج Spatie، بهترین روش کش کردن پرمیشن‌ها چیست؟',
    options: ['خود پکیج خودکار کش می‌کند، با تغییر پرمیشن باید کش را پاک کرد (cache:forget)', 'نیازی به کش نیست', 'دستی در ردیس', 'کش مرورگر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-4', termId: 'pkg-1', chapter: Chapter.PACKAGES,
    questionText: 'تفاوت Direct Permission و Permission via Role چیست؟',
    options: ['Direct مستقیم به یوزر داده می‌شود، دومی از طریق نقش به ارث می‌رسد', 'Direct بهتر است', 'Role امنیت ندارد', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-5', termId: 'pkg-3', chapter: Chapter.PACKAGES,
    questionText: 'در Laravel Debugbar، تب "Queries" چه چیزی را نشان می‌دهد؟',
    options: ['لیست تمام کوئری‌های SQL اجرا شده در صفحه جاری به همراه زمان اجرا', 'لیست کاربران', 'خطاهای PHP', 'روت‌ها'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-6', termId: 'pkg-3', chapter: Chapter.PACKAGES,
    questionText: 'چگونه Debugbar را در محیط پروداکشن غیرفعال کنیم؟',
    options: ['APP_DEBUG=false در فایل .env', 'حذف پکیج', 'کامنت کردن کد', 'نمی‌شود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-7', termId: 'pkg-5', chapter: Chapter.PACKAGES,
    questionText: 'Laravel Horizon به چه اکستنشنی از PHP نیاز دارد؟',
    options: ['pcntl و redis', 'gd', 'curl', 'xml'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-8', termId: 'pkg-5', chapter: Chapter.PACKAGES,
    questionText: 'مفهوم "Balance" در تنظیمات Horizon چیست؟',
    options: ['استراتژی توزیع ورکرها بین صف‌ها (Simple, Auto, False)', 'موجودی حساب', 'تعداد سرور', 'بالانس کردن رم'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-9', termId: 'gen-6', chapter: Chapter.GENERAL,
    questionText: 'حمله Brute Force چیست؟',
    options: ['تست کردن تمام حالات ممکن پسورد برای پیدا کردن رمز عبور', 'تزریق SQL', 'ارسال ایمیل اسپم', 'قطع کردن سرور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-10', termId: 'gen-6', chapter: Chapter.GENERAL,
    questionText: 'چرا باید از توکن CSRF در فرم‌ها استفاده کنیم؟',
    options: ['برای اطمینان از اینکه درخواست واقعاً از سایت خودمان ارسال شده نه سایت هکر', 'برای رمزنگاری دیتا', 'برای سرعت بیشتر', 'برای زیبایی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-11', termId: 'gen-xss-type', chapter: Chapter.GENERAL,
    questionText: 'تفاوت {!! $var !!} و {{ $var }} در بلید چیست؟',
    options: ['اولی کد را Escaping نمی‌کند (خطر XSS)، دومی ایمن است و تگ‌های HTML را به متن تبدیل می‌کند', 'اولی سریعتر است', 'دومی خطرناک است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-12', termId: 'gen-sql-injection', chapter: Chapter.DATABASE,
    questionText: 'چرا استفاده از DB::raw() می‌تواند خطرناک باشد؟',
    options: ['چون مستقیماً رشته ورودی را در کوئری قرار می‌دهد و اگر ورودی کاربر باشد، باعث SQL Injection می‌شود', 'چون کند است', 'چون قدیمی است', 'مشکلی ندارد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-13', termId: 'gen-git-1', chapter: Chapter.GENERAL,
    questionText: 'دستور git rebase -i HEAD~3 چه می‌کند؟',
    options: ['بازنویسی تعاملی (Interactive) تاریخچه ۳ کامیت آخر (ادغام، تغییر پیام، حذف)', 'حذف ۳ فایل', 'ساخت ۳ برنچ', 'دانلود ۳ کامیت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-14', termId: 'gen-git-1', chapter: Chapter.GENERAL,
    questionText: 'فایل .gitignore چه وظیفه‌ای دارد؟',
    options: ['لیست فایل‌هایی که نباید در گیت ردیابی و کامیت شوند (مثل vendor, node_modules)', 'لیست باگ‌ها', 'تنظیمات سرور', 'پسوردها'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-15', termId: 'gen-docker-1', chapter: Chapter.GENERAL,
    questionText: 'تفاوت COPY و ADD در Dockerfile چیست؟',
    options: ['ADD قابلیت دانلود URL و باز کردن فایل فشرده (tar) را دارد، COPY فقط فایل لوکال کپی می‌کند', 'COPY سریعتر است', 'ADD حذف شده', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-16', termId: 'gen-docker-compose', chapter: Chapter.GENERAL,
    questionText: 'دستور docker-compose down -v چه می‌کند؟',
    options: ['کانتینرها را متوقف و حذف می‌کند و Volume ها را هم پاک می‌کند (حذف دیتای دیتابیس)', 'فقط استاپ می‌کند', 'فقط والیوم را پاک می‌کند', 'ایمیج می‌سازد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-17', termId: 'lar-artisan', chapter: Chapter.LARAVEL_CORE,
    questionText: 'دستور php artisan key:generate چه کاری انجام می‌دهد؟',
    options: ['یک کلید رمزنگاری جدید در فایل .env تولید می‌کند (APP_KEY) که برای رمزنگاری سشن و کوکی‌ها حیاتی است', 'پسورد دیتابیس می‌سازد', 'کلید API می‌سازد', 'لایسنس می‌سازد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-18', termId: 'lar-artisan', chapter: Chapter.LARAVEL_CORE,
    questionText: 'دستور php artisan storage:link برای چیست؟',
    options: ['ایجاد یک Symlink از public/storage به storage/app/public تا فایل‌ها از طریق مرورگر قابل دسترسی باشند', 'حذف فایل‌ها', 'لینک کردن دیتابیس', 'فشرده سازی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-19', termId: 'lar-middleware', chapter: Chapter.LARAVEL_CORE,
    questionText: 'میدلور TrimStrings چه کاری می‌کند؟',
    options: ['فاصله‌های خالی (Whitespace) اول و آخر رشته‌های ورودی ریکوئست را حذف می‌کند', 'رشته‌ها را کوتاه می‌کند', 'رشته‌ها را هش می‌کند', 'هیچ کاری نمی‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-20', termId: 'lar-middleware', chapter: Chapter.LARAVEL_CORE,
    questionText: 'میدلور VerifyCsrfToken چه وظیفه‌ای دارد؟',
    options: ['بررسی توکن CSRF در درخواست‌های POST/PUT/DELETE', 'بررسی پسورد', 'بررسی ایمیل', 'لاگ کردن درخواست'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-21', termId: 'lar-blade-directive', chapter: Chapter.LARAVEL_CORE,
    questionText: 'دایرکتیو @error(\'field\') در بلید برای چیست؟',
    options: ['نمایش پیام خطای Validation مربوط به یک فیلد خاص', 'ایجاد خطا', 'نمایش ارور سرور', 'لاگ کردن خطا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-22', termId: 'lar-blade-directive', chapter: Chapter.LARAVEL_CORE,
    questionText: 'تفاوت @include و @component چیست؟',
    options: ['Component قابلیت‌های پیشرفته‌تری مثل Slot و متغیرهای ایزوله دارد، Include ساده‌تر است', 'Include سریعتر است', 'Component حذف شده', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-23', termId: 'adv-events', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'تفاوت ShouldQueue در Listener چیست؟',
    options: ['اگر این اینترفیس را implement کند، لیسنر در صف (Background) اجرا می‌شود نه در لحظه', 'اجباری است', 'لیسنر را حذف می‌کند', 'لیسنر را استاتیک می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-24', termId: 'adv-new-macro', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'کجا بهترین مکان برای تعریف Macro هاست؟',
    options: ['متد boot در AppServiceProvider', 'در کنترلر', 'در روت', 'در ویو'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-25', termId: 'lar-new-cast', chapter: Chapter.LARAVEL_CORE,
    questionText: 'کستینگ encrypted در مدل چه می‌کند؟',
    options: ['مقدار را هنگام ذخیره رمزنگاری و هنگام دریافت رمزگشایی می‌کند', 'هش می‌کند (غیرقابل بازگشت)', 'فشرده می‌کند', 'JSON می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-26', termId: 'lar-new-cast', chapter: Chapter.LARAVEL_CORE,
    questionText: 'کستینگ AsEnumCollection در لاراول ۹+ چیست؟',
    options: ['تبدیل آرایه JSON در دیتابیس به کالکشنی از Enum ها', 'تبدیل به استرینگ', 'تبدیل به عدد', 'تبدیل به تاریخ'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-27', termId: 'gen-linux-perm', chapter: Chapter.GENERAL,
    questionText: 'پوشه‌های storage و bootstrap/cache باید چه دسترسی داشته باشند؟',
    options: ['قابل نوشتن (Writable) توسط وب‌سرور (معمولا 775 یا owner: www-data)', 'فقط خواندنی', 'دسترسی روت', 'مخفی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-28', termId: 'server-nginx', chapter: Chapter.GENERAL,
    questionText: 'فایل php-fpm چیست؟',
    options: ['FastCGI Process Manager: سرویسی که درخواست‌های PHP را از Nginx می‌گیرد و اجرا می‌کند', 'دیتابیس', 'فایروال', 'کش'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-29', termId: 'gen-ssh', chapter: Chapter.GENERAL,
    questionText: 'فایل authorized_keys در SSH برای چیست؟',
    options: ['ذخیره کلید عمومی (Public Key) کلاینت‌هایی که اجازه اتصال بدون پسورد دارند', 'ذخیره پسوردها', 'لیست سیاه', 'تنظیمات شبکه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-30', termId: 'gen-net-cdn', chapter: Chapter.GENERAL,
    questionText: 'Cloudflare یک ..... است.',
    options: ['CDN و WAF (Web Application Firewall) و DNS Manager', 'هاستینگ', 'سیستم عامل', 'زبان برنامه نویسی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-31', termId: 'gen-redis', chapter: Chapter.GENERAL,
    questionText: 'دستور FLUSHALL در Redis چه می‌کند؟',
    options: ['تمام کلیدها در تمام دیتابیس‌ها را پاک می‌کند', 'فقط دیتابیس جاری را پاک می‌کند', 'کش را ذخیره می‌کند', 'ارور می‌دهد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-32', termId: 'gen-redis', chapter: Chapter.GENERAL,
    questionText: 'TTL (Time To Live) در Redis چیست؟',
    options: ['زمان انقضای کلید (به ثانیه) که بعد از آن کلید خودکار حذف می‌شود', 'حجم کلید', 'نوع کلید', 'تعداد درخواست'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-33', termId: 'gen-api-rest', chapter: Chapter.GENERAL,
    questionText: 'در REST API، برای صفحه‌بندی (Pagination) معمولاً از چه پارامترهایی استفاده می‌شود؟',
    options: ['page و limit (یا per_page)', 'start و end', 'next و prev', 'all'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-34', termId: 'gen-api-soap', chapter: Chapter.GENERAL,
    questionText: 'فرمت تبادل داده در SOAP چیست؟',
    options: ['XML', 'JSON', 'YAML', 'HTML'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-35', termId: 'gen-arch-micro', chapter: Chapter.GENERAL,
    questionText: 'مهمترین چالش در معماری میکروسرویس چیست؟',
    options: ['مدیریت تراکنش‌های توزیع شده (Distributed Transactions) و ثبات داده‌ها', 'نوشتن کد', 'نصب داکر', 'انتخاب زبان'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-36', termId: 'js-spa', chapter: Chapter.GENERAL,
    questionText: 'Virtual DOM در React چیست؟',
    options: ['یک کپی سبک از DOM واقعی در حافظه که تغییرات ابتدا روی آن اعمال و سپس با DOM واقعی مقایسه (Diff) می‌شود', 'یک ویروس', 'یک مرورگر مجازی', 'دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-37', termId: 'js-spa', chapter: Chapter.GENERAL,
    questionText: 'تفاوت Props و State در React چیست؟',
    options: ['Props ورودی‌های کامپوننت (Read-only) هستند، State وضعیت داخلی و قابل تغییر کامپوننت است', 'Props قابل تغییر است', 'State سراسری است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-38', termId: 'gen-agile', chapter: Chapter.GENERAL,
    questionText: 'Daily Standup چیست؟',
    options: ['جلسه کوتاه روزانه (۱۵ دقیقه) برای هماهنگی تیم و بررسی پیشرفت', 'جلسه سالانه', 'کدنویسی ایستاده', 'استراحت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-39', termId: 'gen-agile', chapter: Chapter.GENERAL,
    questionText: 'MVP (Minimum Viable Product) یعنی:',
    options: ['حداقل محصول قابل ارائه که نیاز اصلی مشتری را رفع کند (برای بازخورد سریع)', 'بهترین محصول', 'گرانترین محصول', 'کاملترین محصول'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-40', termId: 'gen-design', chapter: Chapter.GENERAL,
    questionText: 'تفاوت Wireframe و Prototype چیست؟',
    options: ['Wireframe طرح اولیه و ساختاری (سیاه و سفید) است، Prototype مدل تعاملی و نزدیک به محصول نهایی', 'Wireframe رنگی است', 'Prototype کاغذی است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-41', termId: 'db-transaction', chapter: Chapter.DATABASE,
    questionText: 'سطح ایزولاسیون Read Committed چه تضمینی می‌دهد؟',
    options: ['فقط داده‌هایی که کامیت شده‌اند خوانده شوند (جلوگیری از Dirty Read)', 'هیچ تضمینی نمی‌دهد', 'بالاترین سطح است', 'تراکنش را قفل می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-42', termId: 'db-index', chapter: Chapter.DATABASE,
    questionText: 'دستور EXPLAIN SELECT ... چه اطلاعاتی می‌دهد؟',
    options: ['نحوه اجرای کوئری توسط دیتابیس و ایندکس‌های استفاده شده', 'نتیجه کوئری', 'خطای کوئری', 'زمان اجرا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-43', termId: 'lar-col-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد map() روی کالکشن چه می‌کند؟',
    options: ['روی تک تک اعضا تابع را اجرا کرده و آرایه جدیدی با نتایج برمی‌گرداند', 'فیلتر می‌کند', 'جمع می‌زند', 'مرتب می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-44', termId: 'lar-col-2', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد contains() در کالکشن چه می‌کند؟',
    options: ['بررسی می‌کند که آیا مقدار یا کلید خاصی وجود دارد یا خیر', 'حذف می‌کند', 'اضافه می‌کند', 'تعداد را می‌دهد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-45', termId: 'php-spl', chapter: Chapter.OOP,
    questionText: 'SPL در PHP مخفف چیست؟',
    options: ['Standard PHP Library (مجموعه‌ای از اینترفیس‌ها و کلاس‌های استاندارد مثل Iterator)', 'Simple PHP Logic', 'Static PHP List', 'Server Page Log'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-46', termId: 'gen-regex', chapter: Chapter.GENERAL,
    questionText: 'علامت ^ و $ در Regex به چه معناست؟',
    options: ['^ شروع رشته، $ پایان رشته', '^ پایان، $ شروع', '^ توان، $ دلار', '^ یا، $ و'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-47', termId: 'gen-cli', chapter: Chapter.GENERAL,
    questionText: 'دستور cd .. در ترمینال چه می‌کند؟',
    options: ['یک پوشه به عقب (بالا) برمی‌گردد', 'به پوشه ریشه می‌رود', 'پوشه می‌سازد', 'پوشه را پاک می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-48', termId: 'gen-cli', chapter: Chapter.GENERAL,
    questionText: 'دستور rm -rf یعنی چه؟',
    options: ['حذف بازگشتی (Recursive) و اجباری (Force) فایل‌ها و پوشه‌ها', 'ساخت فایل', 'تغییر نام', 'کپی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-49', termId: 'lar-route', chapter: Chapter.LARAVEL_CORE,
    questionText: 'دستور php artisan route:list چه می‌کند؟',
    options: ['لیست تمام روت‌های تعریف شده به همراه متد و میدلورهایشان را نشان می‌دهد', 'روت جدید می‌سازد', 'روت‌ها را پاک می‌کند', 'روت‌ها را کش می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p11-50', termId: 'lar-cache', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد Cache::remember(\'key\', 60, callback) چه می‌کند؟',
    options: ['اگر کلید در کش باشد برمی‌گرداند، اگر نباشد کالبک را اجرا کرده، نتیجه را ۶۰ ثانیه ذخیره و برمی‌گرداند', 'فقط ذخیره می‌کند', 'فقط می‌خواند', 'کش را پاک می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
