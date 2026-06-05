
import { Question, Chapter } from '../types';

export const questionsPart19: Question[] = [
  // --- PHP Modern (10 Questions) ---
  {
    id: 'q-p19-1', termId: 'php-union-types', chapter: Chapter.OOP,
    questionText: 'در PHP 8، چگونه می‌توان گفت یک ورودی یا int است یا float؟',
    options: ['int || float', 'int | float', 'int or float', 'mixed'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-2', termId: 'php-union-types', chapter: Chapter.OOP,
    questionText: 'Union Types چه مزیتی دارد؟',
    options: ['کاهش امنیت کد', 'افزایش انعطاف‌پذیری و Type Safety همزمان (حذف کامنت‌های phpdoc اضافی)', 'کندی اجرا', 'فقط برای رشته‌هاست'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-3', termId: 'php-intersection-types', chapter: Chapter.OOP,
    questionText: 'علامت & در تعریف نوع (مثل A&B) به چه معناست؟',
    options: ['Union Type (یا)', 'Intersection Type (و - شیء باید هم A باشد و هم B)', 'Reference', 'Pointer'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-4', termId: 'php-intersection-types', chapter: Chapter.OOP,
    questionText: 'Intersection Types معمولاً برای ترکیب چه چیزهایی استفاده می‌شود؟',
    options: ['ترکیب چند کلاس', 'ترکیب چند Interface', 'ترکیب int و string', 'ترکیب آرایه'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-5', termId: 'php-variadic', chapter: Chapter.OOP,
    questionText: 'عملگر سه نقطه (...) در تعریف تابع (function sum(...$nums)) چه می‌کند؟',
    options: ['ورودی‌ها را حذف می‌کند', 'تعداد نامحدودی آرگومان ورودی را جمع کرده و در یک آرایه قرار می‌دهد', 'خطا می‌دهد', 'تابع را متوقف می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-6', termId: 'php-variadic', chapter: Chapter.OOP,
    questionText: 'نام دیگر عملگر (...) چیست؟',
    options: ['Splat Operator (Spread/Rest)', 'Dot Operator', 'Union Operator', 'Null Operator'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-7', termId: 'php-covariance', chapter: Chapter.OOP,
    questionText: 'مفهوم Covariance در خروجی متد (Return Type) چیست؟',
    options: ['فرزند می‌تواند نوع بازگشتی دقیق‌تر (زیرمجموعه پدر) را برگرداند', 'فرزند باید دقیقاً همان نوع پدر را برگرداند', 'فرزند می‌تواند هر نوعی را برگرداند', 'خروجی حذف می‌شود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-8', termId: 'php-covariance', chapter: Chapter.OOP,
    questionText: 'مفهوم Contravariance در ورودی متد (Parameter Type) چیست؟',
    options: ['فرزند می‌تواند نوع ورودی کلی‌تر (والدِ نوعِ پدر) را بپذیرد', 'فرزند باید نوع ورودی خاص‌تر را بپذیرد', 'ورودی‌ها حذف می‌شوند', 'هیچکدام'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // --- Design Patterns (8 Questions) ---
  {
    id: 'q-p19-9', termId: 'pat-null-object', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Null Object برای حل چه مشکلی است؟',
    options: ['کندی دیتابیس', 'نیاز به چک کردن مداوم if ($obj !== null) در سراسر کد', 'کمبود حافظه', 'مشکل امنیت'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-10', termId: 'pat-null-object', chapter: Chapter.PATTERNS,
    questionText: 'یک شیء Null Object باید چه ویژگی داشته باشد؟',
    options: ['باید null باشد', 'باید اینترفیس کلاس اصلی را پیاده‌سازی کند اما متدها هیچ کاری نکنند (No-op)', 'باید خطا پرتاب کند', 'باید استاتیک باشد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-11', termId: 'pat-chain', chapter: Chapter.PATTERNS,
    questionText: 'میدلورهای لاراول (HTTP Middleware) مثال بارز کدام الگو هستند؟',
    options: ['Singleton', 'Chain of Responsibility', 'Factory', 'Observer'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-12', termId: 'pat-chain', chapter: Chapter.PATTERNS,
    questionText: 'در Chain of Responsibility، اگر یک حلقه نتواند درخواست را پردازش کند، چه می‌کند؟',
    options: ['خطا می‌دهد', 'درخواست را به حلقه بعدی در زنجیره پاس می‌دهد', 'برنامه را می‌بندد', 'دیتابیس را پاک می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-13', termId: 'pat-mediator', chapter: Chapter.PATTERNS,
    questionText: 'هدف الگوی Mediator چیست؟',
    options: ['افزایش وابستگی', 'متمرکز کردن ارتباطات پیچیده بین اشیاء در یک نقطه مرکزی (واسط) برای کاهش وابستگی مستقیم', 'حذف ارتباطات', 'افزایش سرعت'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-14', termId: 'pat-mediator', chapter: Chapter.PATTERNS,
    questionText: 'مثال دنیای واقعی Mediator چیست؟',
    options: ['برج مراقبت فرودگاه', 'چراغ راهنمایی', 'موتور ماشین', 'ساعت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-15', termId: 'pat-specification', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Specification برای چه کاری مناسب است؟',
    options: ['طراحی UI', 'کپسوله‌سازی قوانین تجاری (Business Rules) پیچیده در کلاس‌های جداگانه برای استفاده مجدد در کوئری یا ولیدیشن', 'اتصال به دیتابیس', 'ساخت ویو'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-16', termId: 'pat-specification', chapter: Chapter.PATTERNS,
    questionText: 'کلاس Specification معمولاً چه متدی دارد؟',
    options: ['isSatisfiedBy()', 'save()', 'delete()', 'render()'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // --- Laravel Core (8 Questions) ---
  {
    id: 'q-p19-17', termId: 'lar-contracts', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Laravel Contracts چه هستند؟',
    options: ['قراردادهای مالی', 'مجموعه‌ای از اینترفیس‌ها که سرویس‌های هسته لاراول را تعریف می‌کنند', 'کلاس‌های کنترلر', 'فایل‌های ویو'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-18', termId: 'lar-contracts', chapter: Chapter.LARAVEL_CORE,
    questionText: 'مزیت استفاده از Contract به جای کلاس Concrete چیست؟',
    options: ['کاهش وابستگی (Loose Coupling) و راحتی در تست و تعویض پیاده‌سازی', 'سرعت بیشتر', 'کد کمتر', 'امنیت کمتر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-19', termId: 'lar-pipeline', chapter: Chapter.LARAVEL_CORE,
    questionText: 'فاساد Pipeline در لاراول چه کاری انجام می‌دهد؟',
    options: ['ارسال ایمیل', 'عبور دادن یک آبجکت از مجموعه‌ای از پردازشگرها (Pipes) به ترتیب', 'مدیریت دیتابیس', 'کش کردن'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-20', termId: 'lar-pipeline', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد through() در پایپ‌لاین چه چیزی می‌گیرد؟',
    options: ['لیست آرایه‌ها', 'آرایه‌ای از کلاس‌ها یا توابع (Pipes) که باید اجرا شوند', 'نام دیتابیس', 'مسیر فایل'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-21', termId: 'lar-macros', chapter: Chapter.LARAVEL_CORE,
    questionText: 'قابلیت Macro در لاراول به شما اجازه می‌دهد...',
    options: ['به کلاس‌های موجود لاراول (مثل Response یا Str) متد جدید اضافه کنید بدون دستکاری سورس لاراول', 'لاراول را پاک کنید', 'سورس لاراول را تغییر دهید', 'پکیج بسازید'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-22', termId: 'lar-macros', chapter: Chapter.LARAVEL_CORE,
    questionText: 'کدام کلاس لاراول قابلیت Macroable دارد؟',
    options: ['Collection', 'Request', 'Str', 'همه موارد'],
    correctOptionIndex: 3, type: 'multiple-choice'
  },
  {
    id: 'q-p19-23', termId: 'lar-custom-cast', chapter: Chapter.LARAVEL_CORE,
    questionText: 'یک کلاس Custom Cast باید کدام اینترفیس را پیاده‌سازی کند؟',
    options: ['CastsAttributes', 'Model', 'View', 'Controller'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-24', termId: 'lar-custom-cast', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متدهای اصلی یک Cast کدامند؟',
    options: ['get و set', 'up و down', 'create و update', 'read و write'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // --- Laravel Advanced (8 Questions) ---
  {
    id: 'q-p19-25', termId: 'lar-broadcast', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'Broadcasting در لاراول برای چه منظوری است؟',
    options: ['ارسال ایمیل انبوه', 'ارسال رویدادهای سرور به کلاینت (WebSocket) به صورت Real-time', 'پخش ویدیو', 'ارسال پیامک'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-26', termId: 'lar-broadcast', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'کدام درایورها برای Broadcasting استفاده می‌شوند؟',
    options: ['Pusher, Reverb, Redis', 'MySQL, SQLite', 'File, Session', 'SMTP'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-27', termId: 'lar-notifications', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'سیستم Notification لاراول چه مزیتی دارد؟',
    options: ['ارسال همزمان پیام به چندین کانال (ایمیل، اسلک، دیتابیس) با یک رابط واحد', 'فقط ایمیل می‌فرستد', 'رایگان است', 'بدون کدنویسی است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-28', termId: 'lar-notifications', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'برای ذخیره نوتیفیکیشن در دیتابیس، جدول پیش‌فرض چه نام دارد؟',
    options: ['notifications', 'messages', 'alerts', 'logs'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-29', termId: 'lar-mailable', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'دستور ساخت یک کلاس Mailable چیست؟',
    options: ['php artisan make:mail', 'php artisan make:email', 'php artisan create:mail', 'php artisan new:mail'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-30', termId: 'lar-mailable', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'متد build() در کلاس Mail برای چیست؟',
    options: ['ساختن ایمیل (تعیین ویو، موضوع و ضمیمه‌ها)', 'ارسال ایمیل', 'حذف ایمیل', 'دریافت ایمیل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-31', termId: 'lar-http-client', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'فاساد Http در لاراول روی کدام کتابخانه بنا شده است؟',
    options: ['Guzzle', 'Curl', 'Socket', 'Stream'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-32', termId: 'lar-http-client', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'چگونه می‌توان درخواست‌های Http را در تست‌ها Fake کرد؟',
    options: ['Http::fake()', 'Http::mock()', 'Http::stop()', 'Http::test()'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // --- Testing (10 Questions) ---
  {
    id: 'q-p19-33', termId: 'tst-mutation', chapter: Chapter.TESTING,
    questionText: 'هدف از Mutation Testing چیست؟',
    options: ['تست کردن جهش ژنتیکی', 'سنجش کیفیت تست‌ها با ایجاد باگ عمدی در کد و بررسی اینکه آیا تست‌ها شکست می‌خورند یا خیر', 'تست دیتابیس', 'افزایش سرعت'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-34', termId: 'tst-mutation', chapter: Chapter.TESTING,
    questionText: 'اگر در Mutation Testing، یک Mutant زنده بماند (Survive)، یعنی چه؟',
    options: ['تست‌ها کافی نیستند و نتوانستند باگ ایجاد شده را شناسایی کنند', 'تست‌ها عالی هستند', 'کد امن است', 'باگ برطرف شده'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-35', termId: 'tst-snapshot', chapter: Chapter.TESTING,
    questionText: 'Snapshot Testing بیشتر برای چه نوع خروجی‌هایی مفید است؟',
    options: ['خروجی‌های بزرگ متنی مثل HTML یا JSON', 'اعداد ساده', 'آرایه‌های کوچک', 'Boolean'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-36', termId: 'tst-snapshot', chapter: Chapter.TESTING,
    questionText: 'اگر خروجی با اسنپ‌شات ذخیره شده تفاوت داشته باشد، تست چه می‌کند؟',
    options: ['Fail می‌شود', 'Pass می‌شود', 'اسنپ‌شات را آپدیت می‌کند', 'نادیده می‌گیرد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-37', termId: 'tst-smoke', chapter: Chapter.TESTING,
    questionText: 'Smoke Testing چه زمانی انجام می‌شود؟',
    options: ['قبل از اجرای تست‌های دقیق و عمیق، برای اطمینان از بالا بودن کلی سیستم', 'بعد از دیپلوی', 'فقط در لوکال', 'هنگام طراحی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-38', termId: 'tst-smoke', chapter: Chapter.TESTING,
    questionText: 'یک مثال ساده از Smoke Test چیست؟',
    options: ['بررسی اینکه آیا صفحه اصلی سایت با کد 200 لود می‌شود', 'بررسی تمام حالات پرداخت', 'تست امنیت', 'تست فشار'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-39', termId: 'tst-parallel', chapter: Chapter.TESTING,
    questionText: 'Parallel Testing چگونه سرعت را بالا می‌برد؟',
    options: ['با اجرای همزمان تست‌ها روی چندین هسته پردازنده (Processes)', 'با حذف تست‌ها', 'با نکردن دیتابیس', 'با کش کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-40', termId: 'tst-parallel', chapter: Chapter.TESTING,
    questionText: 'در تست موازی، هر پروسس از چه دیتابیسی استفاده می‌کند؟',
    options: ['دیتابیس مشترک', 'دیتابیس جداگانه مخصوص خود (برای جلوگیری از تداخل)', 'بدون دیتابیس', 'دیتابیس اصلی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // --- General & DevOps (12 Questions) ---
  {
    id: 'q-p19-41', termId: 'gen-grpc', chapter: Chapter.GENERAL,
    questionText: 'gRPC بر پایه کدام پروتکل کار می‌کند؟',
    options: ['HTTP/1.1', 'HTTP/2', 'FTP', 'SMTP'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-42', termId: 'gen-grpc', chapter: Chapter.GENERAL,
    questionText: 'فرمت داده‌ها در gRPC به صورت پیش‌فرض چیست؟',
    options: ['JSON', 'XML', 'Protocol Buffers (Protobuf) - باینری و فشرده', 'HTML'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p19-43', termId: 'gen-12factor', chapter: Chapter.GENERAL,
    questionText: 'طبق اصول 12-Factor App، تنظیمات (Config) باید کجا ذخیره شوند؟',
    options: ['در کد', 'در دیتابیس', 'در متغیرهای محیطی (Environment Variables)', 'در فایل متنی'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p19-44', termId: 'gen-12factor', chapter: Chapter.GENERAL,
    questionText: 'طبق 12-Factor، لاگ‌ها باید چگونه مدیریت شوند؟',
    options: ['به عنوان جریان رویداد (Event Stream) به stdout فرستاده شوند', 'در فایل ذخیره شوند', 'در دیتابیس ذخیره شوند', 'حذف شوند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-45', termId: 'gen-reverse-proxy', chapter: Chapter.GENERAL,
    questionText: 'Nginx معمولاً به عنوان ..... استفاده می‌شود.',
    options: ['Forward Proxy', 'Reverse Proxy', 'Database', 'Browser'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-46', termId: 'gen-reverse-proxy', chapter: Chapter.GENERAL,
    questionText: 'کدام گزینه از وظایف Reverse Proxy است؟',
    options: ['Load Balancing و SSL Termination', 'فیلتر شکن', 'ذخیره پسورد', 'اجرای کد PHP'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-47', termId: 'gen-ssl-handshake', chapter: Chapter.GENERAL,
    questionText: 'هدف از SSL Handshake چیست؟',
    options: ['توافق بر سر کلید رمزنگاری و تایید هویت سرور قبل از ارسال داده', 'ارسال داده', 'قطع ارتباط', 'افزایش سرعت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-48', termId: 'gen-ssl-handshake', chapter: Chapter.GENERAL,
    questionText: 'SSL از چه نوع رمزنگاری استفاده می‌کند؟',
    options: ['فقط متقارن', 'ترکیبی از نامتقارن (برای هندشیک) و متقارن (برای تبادل داده)', 'فقط هش', 'بدون رمزنگاری'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p19-49', termId: 'gen-k8s-service', chapter: Chapter.GENERAL,
    questionText: 'چرا در کوبرنتیز به Service نیاز داریم؟',
    options: ['چون Pod ها میرا هستند و IP آن‌ها تغییر می‌کند، سرویس یک IP ثابت ارائه می‌دهد', 'چون پادها کند هستند', 'برای زیبایی', 'برای دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-50', termId: 'gen-k8s-service', chapter: Chapter.GENERAL,
    questionText: 'نوع سرویس ClusterIP در کوبرنتیز یعنی چه؟',
    options: ['سرویس فقط از داخل کلاستر قابل دسترسی است (پیش‌فرض)', 'سرویس عمومی است', 'سرویس برای دیتابیس است', 'سرویس حذف شده'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-51', termId: 'gen-docker-net', chapter: Chapter.GENERAL,
    questionText: 'شبکه Bridge در داکر چه ویژگی دارد؟',
    options: ['کانتینرها در یک شبکه خصوصی ایزوله قرار می‌گیرند و با نام هم را می‌بینند', 'کانتینرها مستقیم به اینترنت وصلند', 'کانتینرها شبکه ندارند', 'مخصوص ویندوز است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-52', termId: 'gen-docker-net', chapter: Chapter.GENERAL,
    questionText: 'برای اینکه کانتینر از شبکه سیستم میزبان (Host) استفاده کند، کدام درایور شبکه لازم است؟',
    options: ['bridge', 'host', 'overlay', 'none'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // --- Database Advanced (16 Questions) ---
  {
    id: 'q-p19-53', termId: 'db-cte', chapter: Chapter.DATABASE,
    questionText: 'CTE با کدام کلمه کلیدی شروع می‌شود؟',
    options: ['WITH', 'SELECT', 'FROM', 'WHERE'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-54', termId: 'db-cte', chapter: Chapter.DATABASE,
    questionText: 'مهمترین کاربرد Recursive CTE چیست؟',
    options: ['پیمایش داده‌های سلسله‌مراتبی (درختی) مثل چارت سازمانی یا منوها', 'محاسبات ریاضی', 'مرتب‌سازی', 'فیلتر کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-55', termId: 'db-window-func', chapter: Chapter.DATABASE,
    questionText: 'تفاوت Window Function با Group By چیست؟',
    options: ['Group By سطرها را ادغام می‌کند (تعداد کم می‌شود)، Window Function روی سطرها محاسبه می‌کند بدون ادغام آن‌ها', 'تفاوتی ندارند', 'Window Function کندتر است', 'Group By برای متن است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-56', termId: 'db-window-func', chapter: Chapter.DATABASE,
    questionText: 'تابع ROW_NUMBER() چه کاری انجام می‌دهد؟',
    options: ['به هر ردیف یک شماره ترتیب اختصاص می‌دهد', 'تعداد کل را می‌شمارد', 'رندوم عدد می‌دهد', 'ردیف را حذف می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-57', termId: 'db-cursor', chapter: Chapter.DATABASE,
    questionText: 'چه زمانی از Cursor استفاده می‌کنیم؟',
    options: ['وقتی می‌خواهیم روی تک تک رکوردها پردازش پیچیده انجام دهیم و نمی‌توانیم همه را یکجا در رم لود کنیم', 'همیشه', 'برای سرعت بالا', 'برای کوئری ساده'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-58', termId: 'db-cursor', chapter: Chapter.DATABASE,
    questionText: 'معایب Cursor چیست؟',
    options: ['معمولاً کندتر از عملیات Set-based (دسته‌جمعی) SQL هستند', 'دیتابیس را پاک می‌کند', 'رم را پر می‌کند', 'امنیت ندارد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-59', termId: 'db-trigger', chapter: Chapter.DATABASE,
    questionText: 'Trigger ها چه زمانی اجرا می‌شوند؟',
    options: ['به صورت خودکار در پاسخ به رویدادهایی مثل INSERT, UPDATE, DELETE', 'با دستور دستی', 'هنگام لاگین', 'هر روز'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-60', termId: 'db-trigger', chapter: Chapter.DATABASE,
    questionText: 'کاربرد رایج Trigger چیست؟',
    options: ['لاگ‌برداری از تغییرات (Audit Logging) یا اعتبارسنجی پیچیده داده‌ها', 'طراحی سایت', 'ارسال ایمیل', 'بکاپ گیری'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-61', termId: 'db-4nf', chapter: Chapter.DATABASE,
    questionText: 'فرم نرمال چهارم (4NF) با چه مشکلی مقابله می‌کند؟',
    options: ['وابستگی‌های چندمقداری (Multivalued Dependencies) مستقل از هم', 'تکرار ستون', 'کلید اصلی', 'نوع داده'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-62', termId: 'db-4nf', chapter: Chapter.DATABASE,
    questionText: 'اگر یک استاد همزمان "چندین درس" و "چندین سرگرمی" داشته باشد و همه در یک جدول باشند، کدام فرم نقض شده؟',
    options: ['4NF', '1NF', '2NF', 'BCNF'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-63', termId: 'db-er-diagram', chapter: Chapter.DATABASE,
    questionText: 'در ERD، لوزی نشان‌دهنده چیست؟',
    options: ['رابطه (Relationship) بین موجودیت‌ها', 'موجودیت (Entity)', 'صفت (Attribute)', 'کلید'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-64', termId: 'db-er-diagram', chapter: Chapter.DATABASE,
    questionText: 'کاردینالیتی (Cardinality) در ERD یعنی چه؟',
    options: ['تعداد نمونه‌های مجاز در یک رابطه (مثل یک‌به‌یک، یک‌به‌چند)', 'رنگ نمودار', 'تعداد جداول', 'حجم دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-65', termId: 'db-orm-perf', chapter: Chapter.DATABASE,
    questionText: 'چرا Eloquent از Query Builder کندتر است؟',
    options: ['چون باید نتایج را به اشیاء مدل (Model Instances) تبدیل کند (Hydration Overhead)', 'چون کدش طولانی‌تر است', 'چون باگ دارد', 'کند نیست'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p19-66', termId: 'db-orm-perf', chapter: Chapter.DATABASE,
    questionText: 'برای وارد کردن ۱۰۰۰ رکورد در دیتابیس، کدام روش بهینه‌تر است؟',
    options: ['استفاده از insert() در Query Builder یا متد insert() الکونت (یک کوئری)', 'استفاده از حلقه foreach و save() روی مدل (۱۰۰۰ کوئری)', 'دستی وارد کردن', 'استفاده از فایل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
