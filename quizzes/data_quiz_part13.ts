
import { Question, Chapter } from '../types';

export const questionsPart13: Question[] = [
  // ================= TERMINOLOGY: LARAVEL & DB =================
  {
    id: 'q-p13-1', termId: 'lar-4', chapter: Chapter.LARAVEL_CORE,
    questionText: 'مخفف ORM چیست و به چه معناست؟',
    options: ['Object-Relational Mapping (تبدیل داده‌های رابطه‌ای دیتابیس به اشیاء برنامه‌نویسی)', 'Object Random Memory', 'Only Read Memory', 'Object Relational Model'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-2', termId: 'lar-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'آیا می‌دانید "Dependency Injection" (DI) چیست؟',
    options: ['تزریق وابستگی (پاس دادن اشیاء مورد نیاز به کلاس به جای ساختن آن‌ها درون کلاس)', 'تزریق دیتابیس', 'تزریق اسکریپت', 'وابستگی داخلی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-3', termId: 'lar-3', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اصطلاح "Middleware" در وب به چه معناست؟',
    options: ['میان‌افزار (لایه واسط بین درخواست ورودی و هسته برنامه)', 'نرم‌افزار میانی', 'سخت‌افزار', 'ویروس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-4', termId: 'lar-artisan', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اصطلاح "CLI" مخفف چیست؟',
    options: ['Command Line Interface (رابط خط فرمان)', 'Common Language Interface', 'Computer Line Input', 'Code Logic Integration'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-5', termId: 'lar-4', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اصطلاح "Migration" در دیتابیس به چه معناست؟',
    options: ['کوچ یا انتقال (مدیریت نسخه‌های ساختار دیتابیس)', 'پاک کردن دیتابیس', 'کپی کردن داده', 'جستجو'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-6', termId: 'lar-new-fact', chapter: Chapter.LARAVEL_CORE,
    questionText: 'آیا می‌دانید "Seeding" دیتابیس یعنی چه؟',
    options: ['دانه پاشیدن (پر کردن دیتابیس با داده‌های اولیه)', 'آبیاری دیتابیس', 'هرس کردن دیتابیس', 'پاک کردن دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-7', termId: 'lar-new-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اصطلاح "Routing" به فارسی چه می‌شود؟',
    options: ['مسیردهی (هدایت درخواست URL به کنترلر مربوطه)', 'ریشه یابی', 'چرخش', 'اجرا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-8', termId: 'lar-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اصطلاح "Singleton" به چه نوع سرویسی اشاره دارد؟',
    options: ['سرویسی که در طول اجرای برنامه فقط یک بار ساخته می‌شود (یک نمونه)', 'سرویس تکی', 'سرویس ساده', 'سرویس سریع'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-9', termId: 'lar-facades', chapter: Chapter.LARAVEL_CORE,
    questionText: 'کلمه "Facade" (تلفظ: فاساد) به چه معناست؟',
    options: ['نما (رابط ساده و ایستا برای دسترسی به کلاس‌های پیچیده)', 'فاسد', 'پنهان', 'واقعی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-10', termId: 'lar-new-7', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اصطلاح "Validation" یعنی چه؟',
    options: ['اعتبارسنجی (بررسی صحت داده‌های ورودی)', 'ارزش گذاری', 'تایید نهایی', 'ذخیره سازی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-11', termId: 'db-rdbms', chapter: Chapter.DATABASE,
    questionText: 'مخفف DBMS چیست؟',
    options: ['Database Management System', 'Data Base Main Server', 'Digital Base Making System', 'Dual Boot Main System'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-12', termId: 'db-new-n1', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Query" در دیتابیس یعنی چه؟',
    options: ['پرس‌وجو (دستور درخواست اطلاعات از دیتابیس)', 'صف', 'جدول', 'ستون'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-13', termId: 'db-rel-1', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Relation" در دیتابیس به چه معناست؟',
    options: ['رابطه (بین جداول)', 'فامیل', 'تکرار', 'نسبیت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-14', termId: 'db-new-fk', chapter: Chapter.DATABASE,
    questionText: 'آیا می‌دانید "Foreign Key" چیست؟',
    options: ['کلید خارجی (ستونی که به کلید اصلی جدول دیگر اشاره می‌کند)', 'کلید بیگانه', 'کلید قفل', 'کلید اصلی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-15', termId: 'db-index-deep', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Primary Key" یعنی چه؟',
    options: ['کلید اصلی (شناسه یکتا برای هر رکورد)', 'کلید اول', 'کلید مهم', 'کلید عمومی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-16', termId: 'db-acid', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Transaction" در دیتابیس به چه معناست؟',
    options: ['تراکنش (مجموعه‌ای از دستورات که باید همه با هم اجرا شوند یا هیچکدام)', 'انتقال وجه', 'ترجمه', 'تبدیل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-17', termId: 'db-acid', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Rollback" در تراکنش یعنی چه؟',
    options: ['بازگشت به عقب (لغو تغییرات)', 'چرخش', 'ادامه دادن', 'ذخیره کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-18', termId: 'db-acid', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Commit" در تراکنش یعنی چه؟',
    options: ['تثبیت نهایی تغییرات', 'کامنت گذاشتن', 'متعهد شدن', 'شروع کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-19', termId: 'db-norm', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Normalization" در دیتابیس به چه معناست؟',
    options: ['نرمال‌سازی (بهینه‌سازی ساختار جداول برای کاهش افزونگی)', 'عادی سازی رفتار', 'استاندارد کردن نام‌ها', 'پاکسازی ویروس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-20', termId: 'db-norm', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Redundancy" در داده‌ها یعنی چه؟',
    options: ['افزونگی (تکرار بیهوده اطلاعات)', 'کاهش داده', 'امنیت داده', 'دقت داده'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-21', termId: 'lar-new-lazy', chapter: Chapter.LARAVEL_CORE,
    questionText: 'آیا می‌دانید "Eager Loading" چیست؟',
    options: ['بارگذاری مشتاقانه (دریافت اطلاعات روابط همراه با کوئری اصلی برای پرفورمنس)', 'بارگذاری تنبل', 'بارگذاری سریع', 'بارگذاری خطا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-22', termId: 'lar-new-lazy', chapter: Chapter.LARAVEL_CORE,
    questionText: 'آیا می‌دانید "Lazy Loading" چیست؟',
    options: ['بارگذاری تنبل (دریافت اطلاعات روابط فقط در لحظه نیاز)', 'بارگذاری کند', 'بارگذاری ناقص', 'بارگذاری دستی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-23', termId: 'adv-1', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'اصطلاح "Queue" در لاراول یعنی چه؟',
    options: ['صف (برای اجرای کارهای زمان‌بر در پس‌زمینه)', 'خط', 'نوبت دهی', 'آرایه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-24', termId: 'adv-1', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'اصطلاح "Job" در سیستم صف به چه معناست؟',
    options: ['یک واحد کاری مشخص (وظیفه) که باید پردازش شود', 'شغل', 'استخدام', 'پروژه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-25', termId: 'lar-new-mass', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اصطلاح "Mass Assignment" یعنی چه؟',
    options: ['انتساب انبوه (پر کردن چندین فیلد مدل به صورت همزمان با آرایه)', 'تکلیف زیاد', 'ماموریت گروهی', 'ارسال گروهی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-26', termId: 'lar-new-cast', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اصطلاح "Casting" در مدل به چه معناست؟',
    options: ['تبدیل نوع داده (مثلا تبدیل جیسون دیتابیس به آرایه PHP)', 'فیلمبرداری', 'انتخاب بازیگر', 'قالب گیری'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-27', termId: 'lar-new-pivot', chapter: Chapter.DATABASE,
    questionText: 'اصطلاح "Pivot Table" چیست؟',
    options: ['جدول واسط (در رابطه چند به چند)', 'جدول اصلی', 'جدول چرخشی', 'جدول گزارش'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-28', termId: 'lar-new-scope', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اصطلاح "Scope" در کوئری یعنی چه؟',
    options: ['دامنه یا محدوده (فیلترهای قابل استفاده مجدد)', 'هدف', 'میکروسکوپ', 'دوربین'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-29', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'اصطلاح "Assertion" در تست‌نویسی به چه معناست؟',
    options: ['ادعا یا شرطی که باید برقرار باشد (اگر نباشد تست فیل می‌شود)', 'تضمین', 'اجرا', 'خطا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-30', termId: 'tst-mock', chapter: Chapter.TESTING,
    questionText: 'اصطلاح "Mocking" در تست یعنی چه؟',
    options: ['شبیه‌سازی رفتار یک کلاس یا سرویس (ماکت سازی)', 'مسخره کردن', 'کپی کردن', 'حذف کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-31', termId: 'lar-new-stor', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اصطلاح "Symbolic Link" (Symlink) در فایل سیستم یعنی چه؟',
    options: ['پیوند نمادین (میانبری از یک پوشه به پوشه دیگر)', 'لینک اینترنتی', 'لینک خراب', 'فایل مخفی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-32', termId: 'gen-new-sess', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Authentication" (AuthN) یعنی چه؟',
    options: ['احراز هویت (تشخیص اینکه کاربر کیست)', 'مجوز دسترسی', 'ثبت نام', 'خروج'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-33', termId: 'gen-new-sess', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Authorization" (AuthZ) یعنی چه؟',
    options: ['تفویض اختیار (بررسی اینکه کاربر اجازه انجام چه کاری را دارد)', 'احراز هویت', 'نویسنده', 'ورود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-34', termId: 'lar-blade-directive', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اصطلاح "Directive" در Blade چیست؟',
    options: ['دستورات خاصی که با @ شروع می‌شوند', 'متغیر', 'کامنت', 'تگ HTML'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p13-35', termId: 'adv-new-rate', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'اصطلاح "Rate Limiting" یعنی چه؟',
    options: ['محدودسازی نرخ درخواست (کنترل ترافیک)', 'نرخ ارز', 'امتیاز دهی', 'سرعت سنج'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
