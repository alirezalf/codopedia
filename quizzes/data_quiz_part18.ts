
import { Question, Chapter } from '../types';

export const questionsPart18: Question[] = [
  // --- Architecture ---
  {
    id: 'q-p18-1', termId: 'gen-arch-cqrs', chapter: Chapter.GENERAL,
    questionText: 'هدف اصلی الگوی CQRS چیست؟',
    options: ['افزایش امنیت دیتابیس', 'جدا کردن مدل‌های نوشتن (Command) و خواندن (Query) برای بهینه‌سازی جداگانه', 'نوشتن کد کمتر', 'حذف دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-2', termId: 'gen-arch-cqrs', chapter: Chapter.GENERAL,
    questionText: 'در CQRS، بخش "Command" مسئول چیست؟',
    options: ['تغییر وضعیت سیستم (Create, Update, Delete) بدون بازگرداندن داده', 'خواندن داده', 'نمایش داده به کاربر', 'لاگ گرفتن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-3', termId: 'gen-arch-es', chapter: Chapter.GENERAL,
    questionText: 'در Event Sourcing، وضعیت فعلی سیستم چگونه بدست می‌آید؟',
    options: ['با خواندن آخرین رکورد دیتابیس', 'با بازپخش (Replay) تمام رویدادهای گذشته از ابتدا', 'توسط کاربر وارد می‌شود', 'تصادفی است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-4', termId: 'gen-arch-es', chapter: Chapter.GENERAL,
    questionText: 'مزیت اصلی Event Sourcing چیست؟',
    options: ['داشتن تاریخچه کامل تغییرات (Audit Log) و امکان بازگشت به هر لحظه از زمان', 'سرعت بالای نوشتن', 'سادگی پیاده‌سازی', 'حجم کم دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-5', termId: 'gen-pat-cb', chapter: Chapter.GENERAL,
    questionText: 'الگوی Circuit Breaker چه زمانی "باز" (Open) می‌شود؟',
    options: ['وقتی سرویس سالم است', 'وقتی تعداد خطاهای سرویس مقصد از حد آستانه بگذرد (برای جلوگیری از فشار بیشتر)', 'وقتی کاربر لاگین کند', 'همیشه باز است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-6', termId: 'gen-pat-cb', chapter: Chapter.GENERAL,
    questionText: 'وضعیت "Half-Open" در Circuit Breaker به چه معناست؟',
    options: ['مدار بسته است', 'سیستم به صورت آزمایشی چند درخواست را عبور می‌دهد تا ببیند سرویس مقصد تعمیر شده یا خیر', 'مدار سوخته است', 'نصف درخواست‌ها رد می‌شوند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // --- DevOps ---
  {
    id: 'q-p18-7', termId: 'gen-devops-bg', chapter: Chapter.GENERAL,
    questionText: 'در استقرار Blue-Green، نسخه جدید روی کدام محیط دیپلوی می‌شود؟',
    options: ['محیط Blue (فعلی)', 'محیط Green (غیرفعال) که پس از تست جایگزین Blue می‌شود', 'هر دو همزمان', 'هیچکدام'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-8', termId: 'gen-devops-bg', chapter: Chapter.GENERAL,
    questionText: 'مزیت اصلی Blue-Green Deployment چیست؟',
    options: ['Zero Downtime (بدون قطعی) و امکان بازگشت سریع (Rollback) در صورت بروز مشکل', 'هزینه کمتر سرور', 'نیاز به دیتابیس ندارد', 'سرعت اینترنت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-9', termId: 'gen-devops-canary', chapter: Chapter.GENERAL,
    questionText: 'استراتژی Canary Release چگونه ریسک را کاهش می‌دهد؟',
    options: ['با انتشار نسخه جدید فقط برای درصد کمی از کاربران و رصد خطاها قبل از انتشار عمومی', 'با استفاده از پرنده قناری', 'با تست نکردن کد', 'با خاموش کردن سرور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-10', termId: 'gen-devops-canary', chapter: Chapter.GENERAL,
    questionText: 'تفاوت Canary و Blue-Green چیست؟',
    options: ['در Canary ترافیک به تدریج منتقل می‌شود، در Blue-Green ناگهانی (سوییچ کامل)', 'تفاوتی ندارند', 'Canary برای دیتابیس است', 'Blue-Green خطرناک‌تر است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-11', termId: 'gen-devops-k8s-pod', chapter: Chapter.GENERAL,
    questionText: 'در Kubernetes، یک Pod می‌تواند شامل چند کانتینر باشد؟',
    options: ['فقط یکی', 'یک یا چند کانتینر که منابع (IP و Storage) مشترک دارند', 'بی‌نهایت', 'صفر'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-12', termId: 'gen-devops-k8s-pod', chapter: Chapter.GENERAL,
    questionText: 'آیا Pod ها در کوبرنتیز دائمی هستند؟',
    options: ['بله، همیشه می‌مانند', 'خیر، میرا (Ephemeral) هستند و ممکن است حذف یا جایگزین شوند', 'فقط مستر پاد دائمی است', 'بستگی به داکر دارد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // --- Frontend ---
  {
    id: 'q-p18-13', termId: 'gen-js-shadow-dom', chapter: Chapter.GENERAL,
    questionText: 'Shadow DOM چه مشکلی را در توسعه وب حل می‌کند؟',
    options: ['کندی جاوااسکریپت', 'تداخل CSS و استایل‌ها بین کامپوننت‌ها (Encapsulation)', 'مشکل سئو', 'حجم فایل'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-14', termId: 'gen-js-shadow-dom', chapter: Chapter.GENERAL,
    questionText: 'کدام تکنولوژی وب استاندارد از Shadow DOM استفاده می‌کند؟',
    options: ['Web Components', 'jQuery', 'Bootstrap', 'PHP'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-15', termId: 'gen-js-hydration', chapter: Chapter.GENERAL,
    questionText: 'فرآیند Hydration در فریم‌ورک‌های SSR (مثل Next.js) چیست؟',
    options: ['دانلود فایل HTML', 'اتصال Event Listener های جاوااسکریپت به HTML استاتیک تولید شده توسط سرور', 'آب خوردن برنامه‌نویس', 'پاک کردن کش'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-16', termId: 'gen-js-hydration', chapter: Chapter.GENERAL,
    questionText: 'اگر Hydration با خطا مواجه شود (Mismatch)، چه اتفاقی می‌افتد؟',
    options: ['صفحه سفید می‌شود یا React اخطار می‌دهد که HTML سرور با کلاینت فرق دارد', 'سرور خاموش می‌شود', 'هیچ اتفاقی نمی‌افتد', 'سئو بهتر می‌شود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-17', termId: 'gen-js-wasm', chapter: Chapter.GENERAL,
    questionText: 'WebAssembly (Wasm) به مرورگر اجازه می‌دهد که...',
    options: ['فقط جاوااسکریپت اجرا کند', 'کدهای کامپایل شده زبان‌هایی مثل C++ و Rust را با سرعت بالا اجرا کند', 'به دیتابیس وصل شود', 'فایل‌ها را حذف کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-18', termId: 'gen-js-wasm', chapter: Chapter.GENERAL,
    questionText: 'آیا WebAssembly جایگزین JavaScript است؟',
    options: ['بله کاملا', 'خیر، مکمل آن است برای کارهای سنگین محاسباتی', 'JS حذف خواهد شد', 'فقط در فایرفاکس است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-19', termId: 'gen-pwa-sw', chapter: Chapter.GENERAL,
    questionText: 'Service Worker در کجا اجرا می‌شود؟',
    options: ['در ترد اصلی (Main Thread) صفحه', 'در یک ترد پس‌زمینه جداگانه و مستقل از صفحه وب', 'در سرور', 'در دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-20', termId: 'gen-pwa-sw', chapter: Chapter.GENERAL,
    questionText: 'کدام قابلیت مهم توسط Service Worker فراهم می‌شود؟',
    options: ['دسترسی به فایل سیستم', 'Offline Mode (کارکرد بدون اینترنت) و کشینگ پیشرفته', 'تغییر رنگ مرورگر', 'هک کردن کاربر'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // --- Security ---
  {
    id: 'q-p18-21', termId: 'gen-sec-clickjacking', chapter: Chapter.GENERAL,
    questionText: 'حمله Clickjacking از چه المانی برای فریب کاربر استفاده می‌کند؟',
    options: ['تگ iframe شفاف', 'ایمیل اسپم', 'فایل ویروسی', 'فلش مموری'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-22', termId: 'gen-sec-clickjacking', chapter: Chapter.GENERAL,
    questionText: 'کدام هدر امنیتی جلوی Clickjacking را می‌گیرد؟',
    options: ['X-Frame-Options (یا CSP frame-ancestors)', 'X-XSS-Protection', 'Content-Type', 'Authorization'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-23', termId: 'gen-sec-rainbow', chapter: Chapter.GENERAL,
    questionText: 'راه مقابله با حمله Rainbow Table چیست؟',
    options: ['استفاده از پسورد طولانی', 'استفاده از Salt (رشته تصادفی) هنگام هش کردن پسورد', 'تغییر الگوریتم هش', 'ذخیره نکردن پسورد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-24', termId: 'gen-sec-rainbow', chapter: Chapter.GENERAL,
    questionText: 'جدول رنگین‌کمانی (Rainbow Table) حاوی چیست؟',
    options: ['لیست ایمیل‌ها', 'میلیاردها پسورد و هش از پیش محاسبه شده‌ی آن‌ها', 'تصاویر رنگی', 'کدهای رنگ CSS'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-25', termId: 'gen-sec-hmac', chapter: Chapter.GENERAL,
    questionText: 'تفاوت اصلی HMAC با Hash معمولی چیست؟',
    options: ['HMAC از یک کلید مخفی (Secret Key) استفاده می‌کند', 'HMAC کندتر است', 'Hash کلید دارد', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-26', termId: 'gen-sec-hmac', chapter: Chapter.GENERAL,
    questionText: 'کاربرد اصلی HMAC چیست؟',
    options: ['رمزنگاری فایل', 'تایید اصالت پیام (Message Integrity) و فرستنده', 'فشرده سازی', 'تولید عدد تصادفی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-27', termId: 'gen-sec-zerotrust', chapter: Chapter.GENERAL,
    questionText: 'شعار اصلی مدل امنیتی Zero Trust چیست؟',
    options: ['اعتماد کن اما راستی‌آزمایی کن', 'هرگز اعتماد نکن، همیشه راستی‌آزمایی کن (Verify Explicitly)', 'همه امن هستند', 'فقط بیرون ناامن است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-28', termId: 'gen-sec-zerotrust', chapter: Chapter.GENERAL,
    questionText: 'در Zero Trust، بودن در شبکه داخلی (LAN) به چه معناست؟',
    options: ['دسترسی کامل', 'هیچ امتیاز امنیتی خاصی نمی‌دهد (فرض بر این است که شبکه داخلی هم ممکن است آلوده باشد)', 'دسترسی ادمین', 'امنیت فیزیکی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-29', termId: 'gen-sec-honeypot', chapter: Chapter.GENERAL,
    questionText: 'هدف از قرار دادن Honeypot (تله عسل) چیست؟',
    options: ['جذب کاربران واقعی', 'فریب هکرها برای شناسایی و تحلیل رفتار آن‌ها', 'افزایش سرعت سایت', 'ذخیره عسل'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-30', termId: 'gen-sec-honeypot', chapter: Chapter.GENERAL,
    questionText: 'یک روش ساده Honeypot در فرم‌ها چیست؟',
    options: ['کپچا', 'یک فیلد مخفی (hidden) که اگر پر شود یعنی کاربر ربات است', 'رمزنگاری', 'فایروال'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // --- CS / General ---
  {
    id: 'q-p18-31', termId: 'gen-cs-mutex', chapter: Chapter.GENERAL,
    questionText: 'Mutex (میوتکس) برای حل چه مشکلی استفاده می‌شود؟',
    options: ['Race Condition (تداخل در دسترسی همزمان به منابع)', 'Memory Leak', 'Deadlock', 'Stack Overflow'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-32', termId: 'gen-cs-mutex', chapter: Chapter.GENERAL,
    questionText: 'اگر یک ترد (Thread) قفل Mutex را بگیرد و آزاد نکند، چه می‌شود؟',
    options: ['سرعت بالا می‌رود', 'بقیه تردها منتظر می‌مانند (احتمال Deadlock)', 'برنامه بسته می‌شود', 'هیچ اتفاقی نمی‌افتد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-33', termId: 'gen-cs-memoization', chapter: Chapter.GENERAL,
    questionText: 'تکنیک Memoization چه کاری انجام می‌دهد؟',
    options: ['نتایج محاسبات سنگین را کش می‌کند تا در فراخوانی‌های بعدی با ورودی یکسان، دوباره محاسبه نکند', 'حافظه را پاک می‌کند', 'کد را خلاصه می‌کند', 'تابع را حذف می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-34', termId: 'gen-cs-memoization', chapter: Chapter.GENERAL,
    questionText: 'Memoization نوعی تبادل (Trade-off) بین چه چیزهایی است؟',
    options: ['زمان و حافظه (مصرف حافظه بیشتر برای زمان اجرای کمتر)', 'پول و سرعت', 'کد و دیتابیس', 'امنیت و سرعت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-35', termId: 'gen-cs-hashtable', chapter: Chapter.GENERAL,
    questionText: 'پیچیدگی زمانی دسترسی به داده در Hash Table در حالت ایده‌آل چقدر است؟',
    options: ['O(n)', 'O(log n)', 'O(1) (زمان ثابت)', 'O(n^2)'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p18-36', termId: 'gen-cs-hashtable', chapter: Chapter.GENERAL,
    questionText: 'اگر دو کلید متفاوت هش یکسانی تولید کنند، چه اتفاقی می‌افتد؟',
    options: ['Hash Collision (برخورد هش)', 'خطای سیستم', 'حذف داده', 'جایگزینی داده'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-37', termId: 'gen-cs-space', chapter: Chapter.GENERAL,
    questionText: 'Space Complexity (پیچیدگی فضایی) به چه چیزی اشاره دارد؟',
    options: ['فضای دیسک سخت', 'میزان حافظه موقت (RAM) که الگوریتم برای اجرا نیاز دارد', 'فضای کدنویسی', 'فضای اینترنت'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-38', termId: 'gen-cs-space', chapter: Chapter.GENERAL,
    questionText: 'کدام الگوریتم مرتب‌سازی Space Complexity بدتری دارد (حافظه بیشتری می‌خواهد)؟',
    options: ['Bubble Sort', 'Merge Sort (چون آرایه کمکی می‌سازد)', 'Selection Sort', 'Insertion Sort'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-39', termId: 'gen-cs-deadcode', chapter: Chapter.GENERAL,
    questionText: 'چرا باید Dead Code (کد مرده) را حذف کرد؟',
    options: ['چون باعث سردرگمی برنامه‌نویس و افزایش حجم برنامه می‌شود', 'چون باعث ویروس می‌شود', 'چون کامپایلر خطا می‌دهد', 'چون اجرا می‌شود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-40', termId: 'gen-cs-deadcode', chapter: Chapter.GENERAL,
    questionText: 'فرآیند حذف کدهای استفاده نشده در باندلرها (مثل Webpack) چه نام دارد؟',
    options: ['Tree Shaking', 'Code Breaking', 'Dead Lifting', 'Root Removing'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // --- Laravel Ecosystem ---
  {
    id: 'q-p18-41', termId: 'lar-pkg-scout', chapter: Chapter.PACKAGES,
    questionText: 'Laravel Scout برای چه کاری استفاده می‌شود؟',
    options: ['جستجوی تمام‌متن (Full-Text Search) روی مدل‌ها', 'مانیتورینگ سرور', 'تست نویسی', 'ارسال ایمیل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-42', termId: 'lar-pkg-scout', chapter: Chapter.PACKAGES,
    questionText: 'اسکاوت از چه درایورهایی پشتیبانی می‌کند؟',
    options: ['فقط دیتابیس', 'Algolia, MeiliSearch, Database Collection', 'Redis', 'فایل متنی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-43', termId: 'lar-pkg-sail', chapter: Chapter.PACKAGES,
    questionText: 'Laravel Sail مبتنی بر چه تکنولوژی است؟',
    options: ['Docker', 'Vagrant', 'XAMPP', 'Kubernetes'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-44', termId: 'lar-pkg-sail', chapter: Chapter.PACKAGES,
    questionText: 'دستور sail up چه کاری انجام می‌دهد؟',
    options: ['سرویس‌های پروژه (PHP, MySQL, Redis) را در کانتینر بالا می‌آورد', 'کد را آپلود می‌کند', 'مایگریشن می‌سازد', 'پکیج نصب می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-45', termId: 'lar-pkg-pennant', chapter: Chapter.PACKAGES,
    questionText: 'کاربرد اصلی Laravel Pennant چیست؟',
    options: ['Feature Flags (مدیریت قابلیت‌های آزمایشی)', 'پرداخت آنلاین', 'مدیریت فایل', 'نقشه‌کشی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-46', termId: 'lar-pkg-pennant', chapter: Chapter.PACKAGES,
    questionText: 'چگونه می‌توان یک ویژگی را فقط برای یک کاربر خاص فعال کرد؟',
    options: ['با تعریف Feature::define که شرط خاصی را چک کند', 'نمی‌شود', 'باید کد را تغییر داد', 'با استفاده از میدلور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-47', termId: 'lar-pkg-pint', chapter: Chapter.PACKAGES,
    questionText: 'Laravel Pint چه ابزاری است؟',
    options: ['یک Code Style Fixer (مرتب‌کننده کد) برای PHP', 'دیباگر', 'تست رانر', 'قالب ساز'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-48', termId: 'lar-pkg-pint', chapter: Chapter.PACKAGES,
    questionText: 'Pint بر پایه کدام ابزار ساخته شده است؟',
    options: ['PHP-CS-Fixer', 'ESLint', 'Prettier', 'Rector'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // --- PHP Advanced ---
  {
    id: 'q-p18-49', termId: 'php-basic-fibers', chapter: Chapter.OOP,
    questionText: 'PHP Fibers چه امکانی را فراهم می‌کنند؟',
    options: ['مالتی‌تردینگ سنگین', 'Concurrency سبک (توقف و ادامه اجرای کد) برای برنامه‌نویسی آسنکرون', 'اتصال به دیتابیس', 'رمزنگاری'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-50', termId: 'php-basic-fibers', chapter: Chapter.OOP,
    questionText: 'کدام فریم‌ورک‌های PHP از Fiber برای Non-blocking I/O استفاده می‌کنند؟',
    options: ['Laravel (قدیمی)', 'Swoole, ReactPHP, AMPHP', 'CodeIgniter', 'Zend'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-51', termId: 'php-basic-attributes', chapter: Chapter.OOP,
    questionText: 'اتربیوت‌ها در PHP 8 با چه علامتی شروع می‌شوند؟',
    options: ['@', '#[]', '{}', '<>'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-52', termId: 'php-basic-attributes', chapter: Chapter.OOP,
    questionText: 'چگونه می‌توان اطلاعات یک Attribute را در زمان اجرا خواند؟',
    options: ['با استفاده از Reflection API', 'با regex', 'با json_decode', 'نمی‌توان خواند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-53', termId: 'php-basic-weakref', chapter: Chapter.OOP,
    questionText: 'اگر به یک شیء فقط از طریق WeakReference اشاره شده باشد، چه می‌شود؟',
    options: ['شیء توسط Garbage Collector حذف می‌شود', 'شیء در حافظه می‌ماند', 'شیء قفل می‌شود', 'شیء کپی می‌شود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-54', termId: 'php-basic-weakref', chapter: Chapter.OOP,
    questionText: 'مهمترین کاربرد WeakReference چیست؟',
    options: ['پیاده‌سازی سیستم‌های کشینگ (Caching) بدون نشت حافظه', 'افزایش سرعت دیتابیس', 'امنیت بیشتر', 'کاهش کد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // --- Database Advanced ---
  {
    id: 'q-p18-55', termId: 'db-new-partition', chapter: Chapter.DATABASE,
    questionText: 'پارتیشن‌بندی دیتابیس به چه معناست؟',
    options: ['نصب دیتابیس جدید', 'تقسیم یک جدول بزرگ به قطعات کوچکتر فیزیکی برای افزایش کارایی', 'حذف جدول', 'بکاپ گرفتن'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p18-56', termId: 'db-new-partition', chapter: Chapter.DATABASE,
    questionText: 'کدام نوع پارتیشن‌بندی بر اساس بازه زمانی (مثلا سال) انجام می‌شود؟',
    options: ['Range Partitioning', 'List Partitioning', 'Hash Partitioning', 'Key Partitioning'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-57', termId: 'db-new-wal', chapter: Chapter.DATABASE,
    questionText: 'WAL (Write-Ahead Logging) چگونه از داده‌ها محافظت می‌کند؟',
    options: ['با نوشتن تغییرات در لاگ قبل از اعمال در فایل اصلی دیتابیس', 'با کپی کردن دیتابیس', 'با رمزنگاری', 'با بستن دسترسی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-58', termId: 'db-new-wal', chapter: Chapter.DATABASE,
    questionText: 'اگر سرور دیتابیس کرش کند، WAL چه کاربردی دارد؟',
    options: ['برای بازیابی (Recovery) و اعمال تغییرات ناتمام', 'برای حذف دیتابیس', 'برای لاگین مجدد', 'کاربردی ندارد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-59', termId: 'db-new-clustered-idx', chapter: Chapter.DATABASE,
    questionText: 'تفاوت Clustered Index و Non-Clustered چیست؟',
    options: ['Clustered ترتیب فیزیکی داده‌ها را تغییر می‌دهد (فقط یکی داریم)، Non-Clustered یک لیست جداگانه است', 'تفاوتی ندارند', 'Non-Clustered سریعتر است', 'Clustered حجم بیشتری دارد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p18-60', termId: 'db-new-clustered-idx', chapter: Chapter.DATABASE,
    questionText: 'معمولاً کدام ستون جدول به صورت پیش‌فرض Clustered Index است؟',
    options: ['Primary Key', 'Foreign Key', 'ستون نام', 'ستون تاریخ'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
