
import { Question, Chapter } from '../types';

export const questionsPart15: Question[] = [
  // ================= TERMINOLOGY: DB & SECURITY =================
  {
    id: 'q-p15-1', termId: 'db-index-deep', chapter: Chapter.DATABASE,
    questionText: 'آیا می‌دانید اصطلاح انگلیسی "Index Cardinality" به چه معناست؟',
    options: ['تعداد مقادیر منحصر به فرد در یک ستون (هرچه بیشتر باشد ایندکس بهتر کار می‌کند)', 'تعداد رکوردها', 'تعداد جدول‌ها', 'حجم ایندکس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-2', termId: 'db-acid', chapter: Chapter.DATABASE,
    questionText: 'معادل فارسی اصطلاح "Concurrency Control" چیست؟',
    options: ['کنترل همروندی (مدیریت دسترسی همزمان چند کاربر به داده‌ها)', 'کنترل خطا', 'کنترل سرعت', 'کنترل دسترسی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-3', termId: 'db-new-sharding', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Vertical Partitioning" در دیتابیس یعنی چه؟',
    options: ['تقسیم ستون‌های یک جدول به چند جدول (ستون‌های پرکاربرد جدا شوند)', 'تقسیم سطرها', 'تقسیم سرورها', 'حذف جدول'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-4', termId: 'db-new-sharding', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Horizontal Partitioning" (Sharding) یعنی چه؟',
    options: ['تقسیم ردیف‌های (Row) جدول بین چند سرور یا جدول', 'تقسیم ستون‌ها', 'فشرده سازی', 'رمزنگاری'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-5', termId: 'db-norm', chapter: Chapter.DATABASE,
    questionText: 'آیا می‌دانید "Denormalization" چیست؟',
    options: ['افزودن عمدی افزونگی (Redundancy) به دیتابیس برای افزایش سرعت خواندن', 'حذف جدول', 'پاک کردن دیتا', 'نرمال سازی مجدد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-6', termId: 'db-acid', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Dirty Read" در تراکنش‌ها به چه معناست؟',
    options: ['خواندن داده‌ای که توسط تراکنش دیگری تغییر کرده اما هنوز Commit نشده', 'خواندن داده کثیف', 'خواندن فایل خراب', 'خطای دیسک'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-7', termId: 'db-acid', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Phantom Read" در دیتابیس یعنی چه؟',
    options: ['وقتی در یک تراکنش، یک کوئری مشابه دو بار اجرا شود و بار دوم رکوردهای جدیدی ببیند که قبلا نبودند', 'خواندن روح', 'خطای نامرئی', 'پاک شدن دیتا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-8', termId: 'db-new-storedproc', chapter: Chapter.DATABASE,
    questionText: 'آیا می‌دانید "Trigger" در دیتابیس چیست؟',
    options: ['کدی که به صورت خودکار در پاسخ به رویداد خاصی (مثل INSERT یا UPDATE) اجرا می‌شود', 'دکمه شلیک', 'حذف خودکار', 'ایندکس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-9', termId: 'db-new-json', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Schemaless" در دیتابیس به چه معناست؟',
    options: ['بدون ساختار ثابت (مثل NoSQL که نیازی به تعریف ستون از قبل ندارد)', 'بدون جدول', 'بدون امنیت', 'بدون کلید'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-10', termId: 'db-rdbms', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "ACID Compliance" یعنی چه؟',
    options: ['پایبندی دیتابیس به اصول چهارگانه ACID برای تضمین سلامت تراکنش‌ها', 'تست اسیدی', 'سرعت بالا', 'رایگان بودن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-11', termId: 'gen-6', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Sanitization" در امنیت ورودی‌ها به چه معناست؟',
    options: ['پاکسازی ورودی‌ها از کاراکترهای خطرناک', 'حذف ورودی', 'رمزنگاری', 'ذخیره سازی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-12', termId: 'gen-hash-enc', chapter: Chapter.GENERAL,
    questionText: 'تفاوت "Encryption" و "Hashing" در چیست؟',
    options: ['Encryption دوطرفه است (قابل برگشت با کلید)، Hashing یک‌طرفه است (غیرقابل برگشت)', 'Hashing دوطرفه است', 'تفاوتی ندارند', 'هر دو یک طرفه هستند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-13', termId: 'gen-hash-enc', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Salt" در پسورد هشینگ یعنی چه؟',
    options: ['رشته تصادفی که به پسورد اضافه می‌شود تا هش‌های یکسان برای پسوردهای یکسان تولید نشود', 'نمک', 'رمز دوم', 'کلید عمومی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-14', termId: 'gen-new-sess', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Session Hijacking" به چه حمله‌ای گفته می‌شود؟',
    options: ['دزدیدن Session ID کاربر برای جا زدن خود به جای او', 'قطع کردن سشن', 'پاک کردن کوکی', 'سرقت پسورد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-15', termId: 'gen-new-cors', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Same-Origin Policy" (SOP) چیست؟',
    options: ['قانون امنیتی مرورگر که اجازه دسترسی به منابع دامین دیگر را نمی‌دهد مگر با CORS', 'قانون کپی رایت', 'قانون سرور', 'قانون دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-16', termId: 'gen-6', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Man-in-the-Middle" (MITM) به چه حمله‌ای اشاره دارد؟',
    options: ['شنود و دستکاری ارتباط بین دو طرف توسط شخص سوم', 'حمله مستقیم به سرور', 'ویروس', 'قطع اینترنت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-17', termId: 'gen-header-sec', chapter: Chapter.GENERAL,
    questionText: 'آیا می‌دانید CSP مخفف چیست؟',
    options: ['Content Security Policy (هدر امنیتی برای کنترل منابع قابل بارگذاری)', 'Core System Protocol', 'Central Server Protection', 'Code Source Provider'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-18', termId: 'gen-6', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Penetration Testing" (Pen Test) یعنی چه؟',
    options: ['تست نفوذ (حمله کنترل شده به سیستم برای کشف آسیب‌پذیری‌ها)', 'تست سرعت', 'تست واحد', 'تست دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-19', termId: 'gen-6', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Zero-Day Vulnerability" چیست؟',
    options: ['آسیب‌پذیری که تازه کشف شده و هنوز پچ (اصلاحیه) برای آن نیامده است', 'آسیب‌پذیری قدیمی', 'ویروس ساده', 'باگ معمولی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-20', termId: 'gen-auth-2fa', chapter: Chapter.GENERAL,
    questionText: 'مخفف 2FA چیست؟',
    options: ['Two-Factor Authentication (احراز هویت دو مرحله‌ای)', 'Two-Fast Action', 'Two-File Access', 'To Find All'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-21', termId: 'gen-new-sess', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Token-Based Authentication" یعنی چه؟',
    options: ['احراز هویت با توکن (رشته رمزنگاری شده) به جای سشن', 'احراز هویت با ایمیل', 'احراز هویت بیومتریک', 'بدون احراز هویت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-22', termId: 'gen-auth-jwt', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Stateless Authentication" به چه معناست؟',
    options: ['سرور هیچ وضعیتی از کاربر (سشن) ذخیره نمی‌کند و فقط توکن را چک می‌کند', 'سرور وضعیت را نگه می‌دارد', 'بدون امنیت', 'فقط لوکال'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-23', termId: 'db-view', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Materialized View" چیست؟',
    options: ['View ای که نتیجه کوئری را فیزیکی ذخیره می‌کند تا سرعت خواندن بالا برود (نیاز به آپدیت دارد)', 'View مجازی', 'جدول موقت', 'ایندکس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-24', termId: 'db-explain', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Full Table Scan" یعنی چه؟',
    options: ['خواندن تمام ردیف‌های جدول برای پیدا کردن نتیجه (بسیار کند و بد)', 'خواندن سریع', 'استفاده از ایندکس', 'حذف جدول'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-25', termId: 'db-rel-1', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Cascade Delete" در دیتابیس یعنی چه؟',
    options: ['حذف آبشاری (با حذف رکورد پدر، رکوردهای فرزند وابسته هم خودکار حذف شوند)', 'حذف دستی', 'جلوگیری از حذف', 'حذف ستون'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-26', termId: 'db-new-n1', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Aggregation" در دیتابیس چیست؟',
    options: ['تجمیع داده‌ها (مثل جمع زدن، میانگین گرفتن، شمردن)', 'پراکندگی داده', 'مرتب سازی', 'فیلتر کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-27', termId: 'db-transaction', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Isolation Level" در تراکنش چیست؟',
    options: ['سطح جداسازی تراکنش‌ها از هم (برای مدیریت همروندی)', 'سطح دسترسی کاربر', 'سطح امنیت شبکه', 'سطح سرعت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-28', termId: 'db-new-sharding', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Replica" در دیتابیس یعنی چه؟',
    options: ['کپی دقیق دیتابیس روی سرور دیگر (معمولا برای خواندن Read-Only)', 'دیتابیس اصلی', 'بکاپ قدیمی', 'جدول موقت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-29', termId: 'db-new-fk', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Referential Integrity" یعنی چه؟',
    options: ['تضمین صحت روابط بین جداول (مثلا کلید خارجی به رکورد ناموجود اشاره نکند)', 'سرعت رفرنس', 'حذف رابطه', 'امنیت عمومی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-30', termId: 'db-new-json', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Document-Oriented Database" به چه دیتابیس‌هایی گفته می‌شود؟',
    options: ['دیتابیس‌هایی که داده را به صورت سند (JSON/XML) ذخیره می‌کنند مثل MongoDB', 'دیتابیس رابطه‌ای', 'فایل متنی', 'اکسل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-31', termId: 'gen-new-sess', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "SSO" مخفف چیست؟',
    options: ['Single Sign-On (یک بار لاگین برای دسترسی به چندین سیستم)', 'Simple Sign On', 'Secure Site Option', 'Super Safe Online'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-32', termId: 'gen-auth-oauth', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Access Token" در OAuth چیست؟',
    options: ['کلیدی که اجازه دسترسی موقت به منابع حفاظت شده را می‌دهد', 'پسورد کاربر', 'نام کاربری', 'کد ملی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-33', termId: 'gen-auth-oauth', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Refresh Token" چیست؟',
    options: ['توکنی بلندمدت برای دریافت Access Token جدید بدون نیاز به لاگین مجدد کاربر', 'توکن کوتاه مدت', 'توکن سوخته', 'توکن اول'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-34', termId: 'gen-6', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Rate Limiting" به فارسی چه می‌شود؟',
    options: ['محدودسازی نرخ درخواست', 'فیلتر کردن درخواست', 'مسدود کردن کاربر', 'افزایش سرعت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p15-35', termId: 'gen-new-cors', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Origin" در وب شامل چه بخش‌هایی است؟',
    options: ['پروتکل + دامین + پورت (مثلا https://google.com:443)', 'فقط دامین', 'فقط IP', 'URL کامل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
