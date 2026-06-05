
import { Question, Chapter } from '../types';

export const questionsPart6: Question[] = [
  // ================= CHAPTER 1: OOP & PHP BASICS (10 Questions) =================
  {
    id: 'q-p6-1', termId: 'oop-basic-2', chapter: Chapter.OOP,
    questionText: 'فایل composer.lock چه وظیفه‌ای دارد؟',
    options: ['لیست تمام پکیج‌های پیشنهادی را دارد', 'نسخه دقیق پکیج‌های نصب شده را قفل می‌کند تا همه اعضای تیم دقیقاً یک نسخه را داشته باشند', 'فایل‌های خراب را تعمیر می‌کند', 'پسوردها را قفل می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-2', termId: 'oop-new-6', chapter: Chapter.OOP,
    questionText: 'تفاوت == و === در PHP چیست؟',
    options: ['تفاوتی ندارند', '== مقدار را چک می‌کند (Type Juggling)، اما === هم مقدار و هم نوع داده را چک می‌کند', '=== کندتر است', '== برای آرایه‌هاست'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-3', termId: 'cs-errors', chapter: Chapter.OOP,
    questionText: 'کدام نوع خطا باعث توقف بلافاصله اجرای اسکریپت (Fatal Error) می‌شود؟',
    options: ['E_NOTICE (مثل استفاده از متغیر تعریف نشده)', 'E_WARNING (مثل اینکلود فایل ناموجود)', 'E_DEPRECATED', 'Syntax Error یا فراخوانی تابع ناموجود'],
    correctOptionIndex: 3, type: 'multiple-choice'
  },
  {
    id: 'q-p6-4', termId: 'basic-new-magicnum', chapter: Chapter.OOP,
    questionText: 'چرا استفاده از Magic Numbers (اعداد جادویی) در کد بد است؟',
    options: ['چون سرعت را کم می‌کند', 'چون خوانایی کد را کم می‌کند و دلیل آن عدد مشخص نیست (باید از Constant استفاده کرد)', 'چون کامپایلر خطا می‌دهد', 'چون عدد را نمی‌توان تغییر داد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-5', termId: 'oop-1', chapter: Chapter.OOP,
    questionText: 'در PHP، کلمه کلیدی $this به چه چیزی اشاره دارد؟',
    options: ['به کلاس والد', 'به کلاس جاری (استاتیک)', 'به نمونه (Instance) فعلی ساخته شده از کلاس', 'به متغیر گلوبال'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p6-6', termId: 'oop-basic-1', chapter: Chapter.OOP,
    questionText: 'متد __destruct چه زمانی اجرا می‌شود؟',
    options: ['هنگام ساخت شیء', 'هنگامی که هیچ ارجاعی به شیء باقی نماند یا اسکریپت تمام شود', 'هنگام سریالایز کردن', 'هنگام کلون کردن'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-7', termId: 'php-basic-enum', chapter: Chapter.OOP,
    questionText: 'ویژگی Enum (اضافه شده در PHP 8.1) برای چیست؟',
    options: ['تعریف مجموعه‌ای از مقادیر ثابت و محدود (مثل وضعیت‌های سفارش: Pending, Paid)', 'شمارش اعداد', 'حلقه زدن', 'مدیریت خطا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-8', termId: 'basic-new-immutable', chapter: Chapter.OOP,
    questionText: 'اگر یک پراپرتی readonly باشد، یعنی...',
    options: ['فقط می‌توان آن را خواند', 'فقط یک بار می‌توان مقداردهی کرد و دیگر تغییر نمی‌کند', 'خصوصی است', 'استاتیک است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-9', termId: 'oop-basic-4', chapter: Chapter.OOP,
    questionText: 'سینتکس fn($x) => $x + 1 مربوط به چیست؟',
    options: ['Arrow Function (تابع کوتاه)', 'Generator', 'Match', 'Switch'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-10', termId: 'oop-new-1', chapter: Chapter.OOP,
    questionText: 'عملگر Null Coalescing (??) چه کاری می‌کند؟',
    options: ['اگر مقدار سمت چپ null باشد، مقدار سمت راست را برمی‌گرداند', 'مقایسه می‌کند', 'جمع می‌کند', 'نال می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // ================= CHAPTER 9: DATABASE (15 Questions) =================
  {
    id: 'q-p6-11', termId: 'db-index-deep', chapter: Chapter.DATABASE,
    questionText: 'تفاوت Primary Key و Unique Index چیست؟',
    options: ['هیچ تفاوتی ندارند', 'هر جدول فقط یک Primary Key دارد (و نمی‌تواند Null باشد)، اما می‌تواند چندین Unique Index داشته باشد (که Null می‌پذیرند)', 'Primary Key کندتر است', 'Unique Index اجباری است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-12', termId: 'db-2', chapter: Chapter.DATABASE,
    questionText: 'دستور TRUNCATE با DELETE چه تفاوتی دارد؟',
    options: ['Truncate شرط می‌پذیرد', 'Truncate کل جدول را سریع‌تر خالی می‌کند و لاگ نمی‌گیرد (غیرقابل برگشت)، Delete سطر به سطر پاک می‌کند', 'Delete سریعتر است', 'تفاوتی ندارند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-13', termId: 'db-new-n1', chapter: Chapter.DATABASE,
    questionText: 'دستور GROUP BY در SQL برای چه کاری است؟',
    options: ['مرتب‌سازی نتایج', 'دسته‌بندی نتایج بر اساس یک ستون (معمولا همراه با توابع تجمعی مثل COUNT یا SUM)', 'فیلتر کردن نتایج', 'حذف تکراری‌ها'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-14', termId: 'db-new-n1', chapter: Chapter.DATABASE,
    questionText: 'تفاوت WHERE و HAVING چیست؟',
    options: ['WHERE قبل از گروه‌بندی فیلتر می‌کند، HAVING بعد از گروه‌بندی (روی نتایج Aggregate)', 'HAVING سریعتر است', 'WHERE برای اعداد است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-15', termId: 'db-rel-3', chapter: Chapter.DATABASE,
    questionText: 'رابطه Has Many Through چه زمانی استفاده می‌شود؟',
    options: ['دسترسی به رابطه دوردست از طریق یک رابطه واسط (مثلا دسترسی به "پست‌های" یک "کشور" از طریق "کاربران")', 'رابطه یک به یک', 'رابطه چند به چند', 'بدون رابطه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-16', termId: 'db-view', chapter: Chapter.DATABASE,
    questionText: 'یک Database View چیست؟',
    options: ['یک جدول واقعی', 'یک کوئری ذخیره شده که مانند یک جدول مجازی رفتار می‌کند (دیتای فیزیکی ندارد)', 'بکاپ دیتابیس', 'ایندکس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-17', termId: 'db-mig-1', chapter: Chapter.DATABASE,
    questionText: 'در مایگریشن لاراول، متد down() چه وظیفه‌ای دارد؟',
    options: ['ساخت جدول', 'برگرداندن تغییراتی که متد up() انجام داده (Reverse/Rollback)', 'حذف دیتابیس', 'اجرای سیدر'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-18', termId: 'db-acid', chapter: Chapter.DATABASE,
    questionText: 'سطح ایزولاسیون Dirty Read یعنی چه؟',
    options: ['خواندن داده‌هایی که هنوز توسط یک تراکنش دیگر Commit نشده‌اند (ناامن)', 'خواندن داده‌های تمیز', 'خواندن با سرعت بالا', 'خواندن فایل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-19', termId: 'db-sql-injection', chapter: Chapter.DATABASE,
    questionText: 'بهترین راه مقابله با SQL Injection چیست؟',
    options: ['استفاده از Prepared Statements (PDO) و Eloquent Binding', 'پاک کردن ورودی‌ها', 'رمزنگاری دیتابیس', 'بستن پورت‌ها'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-20', termId: 'db-new-json', chapter: Chapter.DATABASE,
    questionText: 'در MySQL نوع داده JSON چه مزیتی دارد؟',
    options: ['ذخیره داده‌های بدون ساختار در یک ستون و قابلیت کوئری زدن روی کلیدهای آن', 'حجم کمتر', 'سرعت کمتر', 'فقط متن ذخیره می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-21', termId: 'db-union', chapter: Chapter.DATABASE,
    questionText: 'تفاوت UNION و UNION ALL چیست؟',
    options: ['UNION تکراری‌ها را حذف می‌کند (کندتر)، UNION ALL همه را می‌آورد (سریع‌تر)', 'UNION ALL تکراری را حذف می‌کند', 'تفاوتی ندارند', 'UNION برای اعداد است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-22', termId: 'db-new-fk', chapter: Chapter.DATABASE,
    questionText: 'اگر کلید خارجی را بدون onUpdate cascade تعریف کنیم، هنگام تغییر ID والد چه می‌شود؟',
    options: ['دیتابیس اجازه تغییر نمی‌دهد (خطای Constraint)', 'فرزندان آپدیت می‌شوند', 'فرزندان حذف می‌شوند', 'هیچ اتفاقی نمی‌افتد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-23', termId: 'db-seeder', chapter: Chapter.DATABASE,
    questionText: 'تفاوت Factory و Seeder چیست؟',
    options: ['Factory ساختار دیتا را تعریف می‌کند، Seeder آن را اجرا و دیتابیس را پر می‌کند', 'Seeder ساختار است', 'Factory فقط برای یوزر است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-24', termId: 'db-rdbms', chapter: Chapter.DATABASE,
    questionText: 'مفهوم Schema در دیتابیس چیست؟',
    options: ['ساختار کلی، جداول، فیلدها و روابط دیتابیس', 'داده‌های داخل جدول', 'کاربر ادمین', 'نرم‌افزار دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-25', termId: 'db-idx-fulltext', chapter: Chapter.DATABASE,
    questionText: 'Full-Text Index برای چه کاری مناسب است؟',
    options: ['جستجوی کلمات و عبارات در متن‌های طولانی (مانند موتور جستجو)', 'جستجوی عدد', 'جستجوی تاریخ', 'مرتب‌سازی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // ================= CHAPTER 7: GENERAL & TOOLS (15 Questions) =================
  {
    id: 'q-p6-26', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'کد وضعیت 301 (Moved Permanently) چه تاثیری روی SEO دارد؟',
    options: ['ارزش و اعتبار صفحه قدیم را به آدرس جدید منتقل می‌کند', 'صفحه را حذف می‌کند', 'تاثیر منفی دارد', 'باعث خطای سرور می‌شود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-27', termId: 'gen-git-1', chapter: Chapter.GENERAL,
    questionText: 'دستور git stash چه می‌کند؟',
    options: ['تغییرات را کامیت می‌کند', 'تغییرات فعلی را موقتاً در حافظه ذخیره می‌کند تا دایرکتوری تمیز شود (بدون کامیت)', 'برنچ را حذف می‌کند', 'تغییرات را به سرور می‌فرستد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-28', termId: 'gen-git-branch', chapter: Chapter.GENERAL,
    questionText: 'برای ساخت و رفتن به برنچ جدید در یک دستور، چه باید نوشت؟',
    options: ['git branch new', 'git checkout -b new-branch', 'git push new', 'git commit new'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-29', termId: 'gen-hash-enc', chapter: Chapter.GENERAL,
    questionText: 'تفاوت Hashing و Encryption چیست؟',
    options: ['Hashing یک‌طرفه است (غیرقابل بازگشت، مثل پسورد)، Encryption دوطرفه است (با کلید رمزگشایی می‌شود)', 'Encryption یک‌طرفه است', 'تفاوتی ندارند', 'Hashing امنیت ندارد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-30', termId: 'gen-auth-jwt', chapter: Chapter.GENERAL,
    questionText: 'بخش Signature در JWT برای چیست؟',
    options: ['ذخیره اطلاعات کاربر', 'تضمین اینکه توکن در مسیر تغییر نکرده است (Verify)', 'رمزنگاری پسورد', 'زیبایی توکن'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-31', termId: 'gen-docker-2', chapter: Chapter.GENERAL,
    questionText: 'در Docker Compose، فلگ -d (up -d) چه می‌کند؟',
    options: ['کانتینرها را حذف می‌کند', 'کانتینرها را در پس‌زمینه (Detached) اجرا می‌کند', 'کانتینرها را دانلود می‌کند', 'دیباگ می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-32', termId: 'gen-linux-grep', chapter: Chapter.GENERAL,
    questionText: 'دستور grep در لینوکس برای چیست؟',
    options: ['کپی فایل', 'جستجوی متن یا الگو درون فایل‌ها', 'حذف فایل', 'تغییر دسترسی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-33', termId: 'gen-xss-type', chapter: Chapter.GENERAL,
    questionText: 'حمله Stored XSS چه تفاوتی با Reflected XSS دارد؟',
    options: ['Stored یعنی کد مخرب در دیتابیس سرور ذخیره شده و به همه بازدیدکنندگان نمایش داده می‌شود (خطرناک‌تر)', 'Reflected ذخیره می‌شود', 'Stored فقط روی سیستم هکر است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-34', termId: 'gen-pattern-front', chapter: Chapter.GENERAL,
    questionText: 'الگوی Front Controller (که در index.php لاراول هست) یعنی چه؟',
    options: ['همه درخواست‌ها ابتدا به یک فایل واحد هدایت می‌شوند', 'هر صفحه فایل جداگانه دارد', 'کنترلر در فرانت‌اند است', 'مدیریت دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-35', termId: 'gen-new-semver', chapter: Chapter.GENERAL,
    questionText: 'طبق SemVer، تغییر در عدد اول (Major) یعنی چه؟',
    options: ['تغییرات جزئی', 'اضافه شدن فیچر جدید بدون خرابی', 'تغییرات ناسازگار (Breaking Changes) که کد قبلی را خراب می‌کند', 'رفع باگ'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p6-36', termId: 'gen-ssh', chapter: Chapter.GENERAL,
    questionText: 'پروتکل SSH برای چیست؟',
    options: ['انتقال فایل گرافیکی', 'اتصال امن و رمزنگاری شده به خط فرمان سرور از راه دور', 'نمایش وب‌سایت', 'ارسال ایمیل'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-37', termId: 'gen-api-throttle', chapter: Chapter.GENERAL,
    questionText: 'مفهوم Throttling در API چیست؟',
    options: ['افزایش سرعت API', 'کاهش عمدی سرعت یا تعداد درخواست‌ها برای جلوگیری از فشار روی سرور', 'قطع کردن API', 'کش کردن'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-38', termId: 'gen-docker-vol', chapter: Chapter.GENERAL,
    questionText: 'Docker Volume برای چه کاری استفاده می‌شود؟',
    options: ['کم کردن حجم ایمیج', 'ذخیره دائمی داده‌ها (Persist Data) خارج از کانتینر تا با حذف کانتینر دیتا پاک نشود', 'شبکه کردن', 'افزایش رم'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p6-39', termId: 'gen-solid-d', chapter: Chapter.GENERAL,
    questionText: 'تزریق وابستگی (DI) پیاده‌سازی کدام مفهوم کلی‌تر است؟',
    options: ['Inversion of Control (IoC)', 'Inheritance', 'Polymorphism', 'Encapsulation'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p6-40', termId: 'gen-header-sec', chapter: Chapter.GENERAL,
    questionText: 'هدر امنیتی Content-Security-Policy (CSP) چه می‌کند؟',
    options: ['جلوگیری از بارگذاری منابع (اسکریپت، استایل) از منابع غیرمجاز برای مقابله با XSS', 'رمزنگاری محتوا', 'فشرده‌سازی محتوا', 'احراز هویت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
