
import { Question, Chapter } from '../types';

export const generalQuestions: Question[] = [
  // ================= CHAPTER 6: TESTING (EXTENSIVE) =================
  {
    id: 'q-tst-1-1', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'تفاوت Unit Test و Feature Test چیست؟',
    options: ['هیچ تفاوتی ندارند', 'Unit Test کوچکترین واحد کد را ایزوله تست می‌کند، Feature Test قابلیت‌های کلی و ترکیب اجزا را', 'Unit Test برای دیتابیس است', 'Feature Test سریعتر است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-tst-1-2', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'مفهوم TDD (Test Driven Development) چیست؟',
    options: ['نوشتن تست بعد از کد', 'نوشتن تست قبل از نوشتن کد اصلی', 'عدم نوشتن تست', 'تست توسط کاربر نهایی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-tst-1-3', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'کدام متد PHPUnit بررسی می‌کند که دو مقدار برابر باشند؟',
    options: ['assertTrue', 'assertFalse', 'assertEquals', 'assertNull'],
    correctOptionIndex: 2, type: 'fill-blank'
  },
  {
    id: 'q-tst-1-4', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'تست‌ها در لاراول به طور پیش‌فرض در کدام پوشه قرار دارند؟',
    options: ['app/Tests', 'tests/', 'public/tests', 'storage/tests'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-tst-2-1', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'تریت RefreshDatabase در تست‌ها چه کار می‌کند؟',
    options: ['دیتابیس را کاملا پاک می‌کند', 'بعد از هر تست، تراکنش را رول‌بک می‌کند یا مایگریشن را مجدد اجرا می‌کند تا دیتابیس تمیز بماند', 'دیتاهای واقعی را حذف می‌کند', 'کش را پاک می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-tst-2-2', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'متد assertStatus(200) یعنی چه؟',
    options: ['درخواست با خطا مواجه شده', 'درخواست با موفقیت (OK) انجام شده', 'صفحه پیدا نشد', 'سرور خطای داخلی دارد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-tst-2-3', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'متد actingAs($user) در تست‌های لاراول برای چیست؟',
    options: ['شبیه‌سازی لاگین بودن کاربر', 'ثبت نام کاربر', 'حذف کاربر', 'ویرایش کاربر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-tst-2-4', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'برای بررسی اینکه آیا رکوردی در دیتابیس وجود دارد، از کدام متد استفاده می‌کنیم؟',
    options: ['assertDatabaseHas', 'assertDatabaseMissing', 'assertExists', 'assertInTable'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-tst-mock-1', termId: 'tst-mock-1', chapter: Chapter.TESTING,
    questionText: 'هدف از Mocking در تست چیست؟',
    options: ['افزایش سرعت دیتابیس', 'شبیه‌سازی رفتار سرویس‌های خارجی (مثل درگاه پرداخت) برای جلوگیری از وابستگی به آن‌ها', 'زیباسازی کد', 'حذف تست‌ها'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-tst-mock-2', termId: 'tst-mock-1', chapter: Chapter.TESTING,
    questionText: 'برای ماک کردن یک Facade در لاراول از چه متدی استفاده می‌شود؟',
    options: ['Facade::shouldReceive()', 'Facade::fake()', 'Facade::mock()', 'همه موارد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-tst-faker-1', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'کتابخانه Faker برای چه کاری استفاده می‌شود؟',
    options: ['تولید داده‌های تصادفی و ساختگی برای تست', 'هک کردن سایت', 'مدیریت فایل', 'ارسال ایمیل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-tst-dusk-1', termId: 'tst-e2e', chapter: Chapter.TESTING,
    questionText: 'Laravel Dusk ابزاری برای چه نوع تستی است؟',
    options: ['Unit Testing', 'Browser Testing (E2E) - تست مرورگر واقعی', 'API Testing', 'Load Testing'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-tst-http-1', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'متد Http::fake() چه کاربردی دارد؟',
    options: ['جلوگیری از ارسال درخواست واقعی به API های خارجی در هنگام تست', 'ارسال درخواست واقعی', 'قطع اینترنت', 'افزایش سرعت اینترنت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-tst-mail-1', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'برای اطمینان از اینکه ایمیل ارسال شده (بدون ارسال واقعی) از چه متدی استفاده می‌کنیم؟',
    options: ['Mail::fake()', 'Mail::send()', 'Mail::queue()', 'Mail::check()'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-tst-cov-1', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'Code Coverage چیست؟',
    options: ['حجم کد', 'درصدی از کد که توسط تست‌ها اجرا و بررسی شده است', 'تعداد فایل‌ها', 'زمان اجرای تست'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // ================= CHAPTER 9: DATABASE =================
  {
    id: 'q-db-acid-1', termId: 'db-acid', chapter: Chapter.DATABASE,
    questionText: 'حرف A در ACID مخفف Atomicity به چه معناست؟',
    options: ['تراکنش یا کامل انجام می‌شود یا اصلا انجام نمی‌شود (همه یا هیچ)', 'تراکنش سریع است', 'تراکنش اتمی است', 'داده‌ها پایدارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-db-acid-2', termId: 'db-acid', chapter: Chapter.DATABASE,
    questionText: 'دستور ROLLBACK در دیتابیس چه می‌کند؟',
    options: ['تراکنش را ذخیره می‌کند', 'تراکنش را لغو کرده و به حالت قبل برمی‌گرداند', 'دیتابیس را حذف می‌کند', 'بکاپ می‌گیرد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-db-norm-1', termId: 'db-norm', chapter: Chapter.DATABASE,
    questionText: 'هدف اصلی نرمال‌سازی (Normalization) چیست؟',
    options: ['افزایش تکرار داده‌ها', 'کاهش افزونگی (Redundancy) و وابستگی‌های ناسازگار', 'پیچیده کردن کوئری', 'کندی دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-db-idx-1', termId: 'db-index-deep', chapter: Chapter.DATABASE,
    questionText: 'استفاده از Index چه تاثیری دارد؟',
    options: ['سرعت خواندن (Select) را زیاد و سرعت نوشتن (Insert/Update) را کم می‌کند', 'سرعت نوشتن را زیاد می‌کند', 'سرعت خواندن را کم می‌کند', 'تاثیری ندارد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-db-idx-2', termId: 'db-index-deep', chapter: Chapter.DATABASE,
    questionText: 'کدام ستون‌ها کاندیدای خوبی برای ایندکس گذاری هستند؟',
    options: ['ستون‌هایی که در WHERE و ORDER BY زیاد استفاده می‌شوند', 'ستون‌های متنی طولانی', 'ستون‌هایی که اصلا استفاده نمی‌شوند', 'همه ستون‌ها'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-db-n1-1', termId: 'db-new-n1', chapter: Chapter.DATABASE,
    questionText: 'مشکل N+1 Query چیست؟',
    options: ['اجرای ۱ کوئری برای والد و N کوئری جداگانه برای فرزندان (بسیار کند)', 'اجرای N کوئری همزمان', 'مشکل ریاضی', 'مشکل شبکه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-db-n1-2', termId: 'db-new-n1', chapter: Chapter.DATABASE,
    questionText: 'راه حل مشکل N+1 در لاراول چیست؟',
    options: ['استفاده از Eager Loading (متد with)', 'استفاده از Lazy Loading', 'حذف روابط', 'استفاده از کش'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-db-rel-1', termId: 'db-rel-2', chapter: Chapter.DATABASE,
    questionText: 'در رابطه One-to-Many (یک به چند)، کلید خارجی (Foreign Key) در کدام جدول است؟',
    options: ['جدول والد (One)', 'جدول فرزند (Many)', 'جدول واسط', 'هر دو'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-db-rel-2', termId: 'lar-new-pivot', chapter: Chapter.DATABASE,
    questionText: 'رابطه Many-to-Many (چند به چند) نیاز به چه چیزی دارد؟',
    options: ['یک جدول واسط (Pivot Table)', 'فقط کلید خارجی', 'هیچ چیز', 'یک جدول جدید برای هر رکورد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-db-join-1', termId: 'db-2', chapter: Chapter.DATABASE,
    questionText: 'کدام نوع Join فقط ردیف‌های مشترک بین دو جدول را برمی‌گرداند؟',
    options: ['Left Join', 'Right Join', 'Inner Join', 'Full Join'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-db-mig-1', termId: 'db-4', chapter: Chapter.DATABASE,
    questionText: 'دستور php artisan migrate:rollback چه می‌کند؟',
    options: ['آخرین دسته مایگریشن‌ها را برمی‌گرداند (Undo)', 'کل دیتابیس را پاک می‌کند', 'مایگریشن جدید می‌سازد', 'ارور می‌دهد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-db-soft-1', termId: 'lar-new-10', chapter: Chapter.DATABASE,
    questionText: 'Soft Delete یعنی چه؟',
    options: ['حذف رکورد از دیتابیس به طور کامل', 'علامت‌گذاری رکورد به عنوان حذف شده (با مقداردهی deleted_at) بدون حذف فیزیکی', 'حذف نرم‌افزار', 'حذف کش'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-db-no-1', termId: 'db-1', chapter: Chapter.DATABASE,
    questionText: 'تفاوت اصلی SQL و NoSQL چیست؟',
    options: ['SQL ساختار یافته (جدولی) است، NoSQL منعطف (سندی/گراف) است', 'NoSQL قدیمی‌تر است', 'SQL برای بیگ‌دیتا بهتر است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-db-redis-1', termId: 'gen-7', chapter: Chapter.DATABASE,
    questionText: 'Redis چه نوع دیتابیسی است؟',
    options: ['RDBMS', 'In-Memory Key-Value Store', 'Document Store', 'Graph DB'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // ================= CHAPTER 7: GENERAL =================
  {
    id: 'q-gen-api-1', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'مخفف API چیست؟',
    options: ['Application Private Interface', 'Application Programming Interface', 'Automated Program Interaction', 'Apple Phone Inc'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-gen-http-1', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'کدام متد HTTP برای ایجاد یک منبع جدید استفاده می‌شود؟',
    options: ['GET', 'PUT', 'POST', 'DELETE'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-gen-http-2', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'کدام متد HTTP امن و Idempotent است (چند بار اجرا شدن نتیجه را تغییر نمی‌دهد)؟',
    options: ['POST', 'GET', 'PATCH', 'همه موارد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-gen-stat-1', termId: 'gen-new-2', chapter: Chapter.GENERAL,
    questionText: 'کد وضعیت 404 به چه معناست؟',
    options: ['Server Error', 'Unauthorized', 'Not Found', 'Bad Request'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-gen-stat-2', termId: 'gen-new-2', chapter: Chapter.GENERAL,
    questionText: 'کد وضعیت 500 به چه معناست؟',
    options: ['Internal Server Error', 'Success', 'Redirect', 'Not Found'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-gen-git-1', termId: 'gen-1', chapter: Chapter.GENERAL,
    questionText: 'دستور git commit چه کاری انجام می‌دهد؟',
    options: ['فایل‌ها را به استیج می‌برد', 'تغییرات را در تاریخچه لوکال ثبت می‌کند', 'تغییرات را به سرور می‌فرستد', 'شاخه جدید می‌سازد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-gen-git-2', termId: 'gen-1', chapter: Chapter.GENERAL,
    questionText: 'برای ارسال تغییرات به مخزن ریموت (مثل گیت‌هاب) از چه دستوری استفاده می‌شود؟',
    options: ['git pull', 'git fetch', 'git push', 'git commit'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-gen-mvc-1', termId: 'gen-arch-mvc', chapter: Chapter.GENERAL,
    questionText: 'در معماری MVC، حرف C مخفف چیست و چه کاری می‌کند؟',
    options: ['Class: ساختن شیء', 'Controller: مدیریت درخواست و ارتباط مدل و ویو', 'Code: نوشتن برنامه', 'Container: ذخیره سرویس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-gen-docker-1', termId: 'gen-2', chapter: Chapter.GENERAL,
    questionText: 'مزیت اصلی Docker چیست؟',
    options: ['رایگان بودن', 'ایزوله کردن محیط اجرا و حذف مشکل "روی سیستم من کار می‌کند"', 'زیبایی', 'سرعت اینترنت'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-gen-cors-1', termId: 'gen-new-cors', chapter: Chapter.GENERAL,
    questionText: 'خطای CORS زمانی رخ می‌دهد که...',
    options: ['سرور خاموش باشد', 'یک درخواست از یک دامین به دامین دیگر (Cross-Origin) توسط مرورگر مسدود شود', 'اینترنت قطع باشد', 'پسورد غلط باشد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-gen-json-1', termId: 'gen-new-3', chapter: Chapter.GENERAL,
    questionText: 'JSON مخفف چیست؟',
    options: ['Java Standard Object', 'JavaScript Object Notation', 'Just Some Object', 'Joint Server Option'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-gen-auth-1', termId: 'gen-new-sess', chapter: Chapter.GENERAL,
    questionText: 'تفاوت Session و Cookie چیست؟',
    options: ['سشن سمت سرور ذخیره می‌شود (امن‌تر)، کوکی سمت کاربر', 'کوکی امن‌تر است', 'تفاوتی ندارند', 'سشن فقط متنی است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
