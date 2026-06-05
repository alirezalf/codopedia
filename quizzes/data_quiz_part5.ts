
import { Question, Chapter } from '../types';

export const questionsPart5: Question[] = [
  // ================= CHAPTER 6: TESTING (DEEP DIVE & NEW) =================
  {
    id: 'q-p5-1', termId: 'tst-pest', chapter: Chapter.TESTING,
    questionText: 'سینتکس تابع expect() مربوط به کدام فریم‌ورک تست است؟',
    options: ['PHPUnit استاندارد', 'Laravel Dusk', 'Pest PHP', 'Mockery'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p5-2', termId: 'tst-faking', chapter: Chapter.TESTING,
    questionText: 'اگر بخواهیم فایل آپلود شده را در تست شبیه‌سازی کنیم، از چه دستوری استفاده می‌شود؟',
    options: ['Storage::fake() و UploadedFile::fake()', 'File::mock()', 'Disk::fake()', 'FakeFile::create()'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-3', termId: 'tst-assert', chapter: Chapter.TESTING,
    questionText: 'کدام Assertion بررسی می‌کند که یک View خاص نمایش داده شده است؟',
    options: ['assertSee', 'assertViewIs', 'assertRouteIs', 'assertStatus'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-4', termId: 'tst-assert', chapter: Chapter.TESTING,
    questionText: 'برای چک کردن اینکه یک سشن دارای خطای Validation است، از چه متدی استفاده می‌شود؟',
    options: ['assertSessionHasErrors', 'assertError', 'assertInvalid', 'assertFail'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-5', termId: 'tst-feature', chapter: Chapter.TESTING,
    questionText: 'در Feature Test، متد $this->withoutExceptionHandling() چه کاری انجام می‌دهد؟',
    options: ['تست را سریعتر می‌کند', 'به جای رندر کردن صفحه ارور لاراول، متن اصلی Exception را در خروجی تست نشان می‌دهد (برای دیباگ)', 'ارورها را نادیده می‌گیرد', 'امنیت را غیرفعال می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-6', termId: 'tst-mock', chapter: Chapter.TESTING,
    questionText: 'Partial Mocking به چه معناست؟',
    options: ['ماک کردن فقط برخی از متدهای یک کلاس واقعی و اجرای واقعی بقیه متدها', 'ماک کردن نصف دیتابیس', 'تست ناقص', 'خطای ماک'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-7', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'در PHPUnit، متد setUp() چه زمانی اجرا می‌شود؟',
    options: ['فقط یک بار قبل از کل کلاس تست', 'قبل از اجرای هر یک از متدهای تست (test method)', 'بعد از هر تست', 'هنگام خطا'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-8', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'متد tearDown() معمولاً برای چه کاری استفاده می‌شود؟',
    options: ['شروع دیتابیس', 'پاکسازی منابع (مثل بستن فایل یا سوکت) بعد از اتمام هر تست', 'نوشتن گزارش', 'اجرای تست بعدی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-9', termId: 'tst-faking', chapter: Chapter.TESTING,
    questionText: 'Bus::fake() برای تست کردن کدام بخش لاراول است؟',
    options: ['رویدادها', 'Jobs و Dispatching', 'ایمیل‌ها', 'نوتیفیکیشن‌ها'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-10', termId: 'tst-dusk', chapter: Chapter.TESTING,
    questionText: 'فایل‌های تست Dusk در کدام پوشه قرار دارند؟',
    options: ['tests/Feature', 'tests/Unit', 'tests/Browser', 'tests/Dusk'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p5-11', termId: 'tst-assert', chapter: Chapter.TESTING,
    questionText: 'تفاوت assertJson و assertJsonFragment چیست؟',
    options: ['assertJsonFragment فقط وجود تکه داده را چک می‌کند (تطابق جزئی)، assertJson تطابق دقیق ساختار را چک می‌کند', 'تفاوتی ندارند', 'assertJson برای آرایه است', 'assertJsonFragment کندتر است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-12', termId: 'tst-tdd', chapter: Chapter.TESTING,
    questionText: 'مرحله "سبز" (Green) در چرخه TDD یعنی چه؟',
    options: ['تست فیل شود', 'نوشتن کد تمیز و نهایی', 'نوشتن سریع‌ترین کد ممکن (حتی کثیف) فقط برای اینکه تست پاس شود', 'حذف تست'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p5-13', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'Annotation @test بالای تابع چه کاری انجام می‌دهد؟',
    options: ['تابع را به عنوان تست شناسایی می‌کند حتی اگر پیشوند test نداشته باشد', 'تابع را غیرفعال می‌کند', 'کامنت است', 'خطا می‌دهد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-14', termId: 'tst-faking', chapter: Chapter.TESTING,
    questionText: 'متد freezeTime() در تست‌ها چه کاربردی دارد؟',
    options: ['سرور را فریز می‌کند', 'زمان (now) را روی یک لحظه خاص ثابت نگه می‌دارد تا تست‌های وابسته به زمان دقیق باشند', 'تست را متوقف می‌کند', 'یخچال را چک می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-15', termId: 'tst-refresh-db', chapter: Chapter.TESTING,
    questionText: 'جایگزین سریع‌تر برای RefreshDatabase که فقط مایگریشن‌ها را یکبار اجرا می‌کند چیست؟',
    options: ['DatabaseMigrations', 'DatabaseTransactions (یا LazilyRefreshDatabase)', 'ResetDatabase', 'DropTables'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // ================= GENERAL & ARCHITECTURE & DB (EXTRA) =================
  {
    id: 'q-p5-16', termId: 'gen-arch-ddd', chapter: Chapter.GENERAL,
    questionText: 'مفهوم Bounded Context در DDD چیست؟',
    options: ['مرزهای منطقی که در آن یک مدل دامنه معنای خاص خود را دارد', 'محدودیت حافظه', 'مرز کشورها', 'فایروال شبکه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-17', termId: 'gen-new-cicd', chapter: Chapter.GENERAL,
    questionText: 'در CI/CD، منظور از Pipeline چیست؟',
    options: ['لوله کشی ساختمان', 'زنجیره‌ای از مراحل خودکار (Build -> Test -> Deploy) که کد طی می‌کند', 'خط ارتباطی شبکه', 'نوعی دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-18', termId: 'db-index-deep', chapter: Chapter.DATABASE,
    questionText: 'چرا نباید روی ستونی با مقادیر تکراری زیاد (Low Cardinality مثل جنسیت) ایندکس گذاشت؟',
    options: ['چون دیتابیس خراب می‌شود', 'چون ایندکس بی‌فایده است و دیتابیس ترجیح می‌دهد Full Scan کند', 'چون فضا اشغال نمی‌کند', 'چون سرعت بالا می‌رود'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-19', termId: 'lar-new-octane', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'در Laravel Octane، چرا باید مراقب Memory Leak باشیم؟',
    options: ['چون اپلیکیشن فقط یک بار بوت می‌شود و متغیرهای استاتیک ریست نمی‌شوند', 'چون اکتین از رم استفاده نمی‌کند', 'چون PHP ضعیف است', 'چون سرعت بالاست'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-20', termId: 'gen-new-cors', chapter: Chapter.GENERAL,
    questionText: 'هدر Access-Control-Allow-Origin توسط چه کسی ارسال می‌شود؟',
    options: ['مرورگر (Browser)', 'سرور (در پاسخ)', 'کاربر', 'هکر'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-21', termId: 'basic-new-dto', chapter: Chapter.OOP,
    questionText: 'مزیت استفاده از DTO (Data Transfer Object) نسبت به آرایه چیست؟',
    options: ['سرعت بیشتر', 'تایپ‌هینتینگ (Type Safety) و ساختار مشخص داده‌ها', 'حجم کمتر', 'هیچ مزیتی ندارد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-22', termId: 'gen-arch-event', chapter: Chapter.GENERAL,
    questionText: 'سیستم Event Sourcing بجای ذخیره "وضعیت فعلی"، چه چیزی را ذخیره می‌کند؟',
    options: ['فقط آخرین وضعیت', 'تاریخچه تمام رویدادهایی (Events) که منجر به وضعیت فعلی شده‌اند', 'هیچ چیز', 'فایل‌های لاگ'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-23', termId: 'lar-new-fact', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد state() در فکتوری لاراول برای چیست؟',
    options: ['تغییر وضعیت دیتابیس', 'تعریف وضعیت‌های خاص برای مدل (مثلا state("admin") برای ساخت کاربر ادمین)', 'حذف مدل', 'چک کردن کشور'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-24', termId: 'db-new-n1', chapter: Chapter.DATABASE,
    questionText: 'متد load() در الکونت چه تفاوتی با with() دارد؟',
    options: ['with هنگام ساخت کوئری اصلی است (Eager)، load بعد از گرفتن مدل‌ها اجرا می‌شود (Lazy Eager)', 'تفاوتی ندارند', 'load کندتر است', 'with برای آپدیت است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-25', termId: 'gen-auth-jwt', chapter: Chapter.GENERAL,
    questionText: 'بخش Payload در توکن JWT شامل چیست؟',
    options: ['امضای دیجیتال', 'اطلاعات کاربر (Claims) مثل ID و نقش', 'الگوریتم رمزنگاری', 'پسورد کاربر'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-26', termId: 'gen-new-idem', chapter: Chapter.GENERAL,
    questionText: 'چرا متد DELETE باید Idempotent باشد؟',
    options: ['تا اگر شبکه قطع شد و درخواست دوبار ارسال شد، خطا رخ ندهد (حذف کردن چیزی که قبلا حذف شده نباید ارور بدهد)', 'تا سریع باشد', 'تا امن باشد', 'الزامی نیست'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-27', termId: 'lar-new-scope', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Global Scope در لاراول چه تاثیری دارد؟',
    options: ['روی تمام کوئری‌های آن مدل به صورت خودکار اعمال می‌شود (مثلا همیشه active=1)', 'فقط روی یک کوئری خاص', 'روی کنترلر اعمال می‌شود', 'دیتابیس را پاک می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-28', termId: 'php-basic-generators', chapter: Chapter.OOP,
    questionText: 'توابع Generator در PHP با چه کلمه کلیدی مقدار برمی‌گردانند؟',
    options: ['return', 'echo', 'yield', 'output'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p5-29', termId: 'lar-collections', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد pluck() در کالکشن‌ها چه می‌کند؟',
    options: ['یک داده تصادفی برمی‌دارد', 'فقط مقادیر یک کلید خاص (مثلا فقط ستون name) را از تمام آیتم‌ها استخراج می‌کند', 'کالکشن را خالی می‌کند', 'کالکشن را فیلتر می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-30', termId: 'gen-docker-compose', chapter: Chapter.GENERAL,
    questionText: 'فایل docker-compose.yml برای چیست؟',
    options: ['تعریف و اجرای همزمان چند کانتینر (مثلا PHP + MySQL + Redis) با یک دستور', 'نصب داکر', 'تنظیمات شبکه ویندوز', 'بیلد کردن ایمیج تکی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-31', termId: 'lar-middleware', chapter: Chapter.LARAVEL_CORE,
    questionText: 'در میدلور، دستور $next($request) چه می‌کند؟',
    options: ['درخواست را ریجکت می‌کند', 'درخواست را به مرحله بعد (میدلور بعدی یا کنترلر) پاس می‌دهد', 'پاسخ را برمی‌گرداند', 'برنامه را می‌بندد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-32', termId: 'db-transaction', chapter: Chapter.DATABASE,
    questionText: 'سطح ایزولاسیون Serializable در تراکنش دیتابیس یعنی چه؟',
    options: ['پایین‌ترین سطح امنیت', 'بالاترین سطح سخت‌گیری (تراکنش‌ها کاملاً سریالی اجرا می‌شوند، انگار همزمان نیستند)', 'عدم استفاده از تراکنش', 'فقط برای خواندن'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-33', termId: 'gen-solid-l', chapter: Chapter.SOLID,
    questionText: 'اگر کلاسی متدی را ارث ببرد ولی آن را خالی رها کند یا اکسپشن پرتاب کند، کدام اصل SOLID نقض شده؟',
    options: ['SRP', 'OCP', 'LSP (چون رفتار پدر را خراب کرده)', 'DIP'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p5-34', termId: 'lar-service-provider', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Deffered Service Provider چیست؟',
    options: ['پروایدر خراب', 'پروایدری که فقط در صورت نیاز (Lazy Load) لود می‌شود تا سرعت بوت بالا برود', 'پروایدر حذف شده', 'پروایدر امنیتی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-35', termId: 'js-promise', chapter: Chapter.GENERAL,
    questionText: 'سه وضعیت یک Promise در جاوااسکریپت کدامند؟',
    options: ['Start, Stop, Pause', 'Pending, Fulfilled (Resolved), Rejected', 'True, False, Null', 'On, Off, Standby'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-36', termId: 'gen-git-rebase', chapter: Chapter.GENERAL,
    questionText: 'تفاوت Merge و Rebase در گیت چیست؟',
    options: ['Merge تاریخچه را حفظ می‌کند (شاخه شاخه)، Rebase تاریخچه را خطی و تمیز می‌کند (انگار شاخه‌ای نبود)', 'Rebase فایل‌ها را پاک می‌کند', 'Merge فقط برای مستر است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-37', termId: 'lar-sanctum', chapter: Chapter.PACKAGES,
    questionText: 'قابلیت SPA Authentication در Sanctum از چه مکانیزمی استفاده می‌کند؟',
    options: ['Token', 'Cookie-based Session (stateful)', 'OAuth2', 'Basic Auth'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-38', termId: 'php-trait-conflict', chapter: Chapter.OOP,
    questionText: 'اگر دو Trait متدی با نام یکسان داشته باشند، چه باید کرد؟',
    options: ['ارور می‌دهد و راه حلی ندارد', 'باید از کلمه کلیدی insteadof و as برای حل تداخل استفاده کرد', 'یکی را حذف کنید', 'PHP خودکار یکی را انتخاب می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p5-39', termId: 'lar-blade-directive', chapter: Chapter.LARAVEL_CORE,
    questionText: 'دایرکتیو @csrf در بلید چه کدی تولید می‌کند؟',
    options: ['یک تگ input مخفی حاوی توکن CSRF', 'یک فایل جاوااسکریپت', 'یک کوکی', 'یک متد کنترلر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p5-40', termId: 'gen-linux-perm', chapter: Chapter.GENERAL,
    questionText: 'دستور chmod 777 چه خطری دارد؟',
    options: ['دیسک را فرمت می‌کند', 'دسترسی خواندن، نوشتن و اجرا را به "همه" می‌دهد (حفره امنیتی)', 'پسورد را حذف می‌کند', 'سرور را ریست می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  }
];
