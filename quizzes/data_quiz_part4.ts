
import { Question, Chapter } from '../types';

export const questionsPart4: Question[] = [
  // --- CHAPTER 6: TESTING (FILLING THE GAP) ---
  {
    id: 'q-p4-1', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'کدام دستور برای اجرای تست‌ها در لاراول استفاده می‌شود؟',
    options: ['php artisan test', 'php artisan run:tests', 'phpunit start', 'npm test'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-2', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'تفاوت assertEquals و assertSame در چیست؟',
    options: ['assertSame نوع داده را هم چک می‌کند (===)', 'assertEquals نوع داده را چک می‌کند', 'تفاوتی ندارند', 'assertSame برای آرایه است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-3', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'متد assertDatabaseHas چه چیزی را بررسی می‌کند؟',
    options: ['وجود جدول در دیتابیس', 'وجود یک رکورد خاص در جدول دیتابیس', 'اتصال دیتابیس', 'خالی بودن دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-4', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'برای تست کردن یک روت که نیاز به لاگین دارد، از کدام متد استفاده می‌کنیم؟',
    options: ['withAuth()', 'actingAs($user)', 'loginUser()', 'asAdmin()'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-5', termId: 'tst-mock-1', chapter: Chapter.TESTING,
    questionText: 'متد shouldReceive(\'send\')->once() در Mockery به چه معناست؟',
    options: ['متد send باید دقیقاً یک بار صدا زده شود', 'متد send نباید صدا زده شود', 'متد send یک بار خطا می‌دهد', 'متد send یک بار ایمیل می‌زند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-6', termId: 'tst-http-1', chapter: Chapter.TESTING,
    questionText: 'متد assertSeeText در تست‌های HTTP چه می‌کند؟',
    options: ['بررسی می‌کند متن خاصی در پاسخ HTML وجود داشته باشد', 'بررسی می‌کند متن در دیتابیس باشد', 'بررسی می‌کند متن در لاگ باشد', 'بررسی می‌کند متن در ویو نباشد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-7', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'TDD مخفف چیست؟',
    options: ['Test Driven Development', 'Technical Design Doc', 'Test Debug Deploy', 'Time Driven Data'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-8', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'چرا از RefreshDatabase در تست‌ها استفاده می‌کنیم؟',
    options: ['برای سرعت بیشتر', 'برای اطمینان از اینکه هر تست با دیتابیس تمیز و خالی شروع می‌شود', 'برای حذف مایگریشن‌ها', 'برای اتصال به دیتابیس اصلی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-9', termId: 'tst-mock-1', chapter: Chapter.TESTING,
    questionText: 'تفاوت Mock و Spy چیست؟',
    options: ['Spy کد واقعی را اجرا می‌کند اما تعاملات را ضبط می‌کند، Mock رفتار را شبیه‌سازی می‌کند', 'Mock واقعی است', 'Spy جاسوسی می‌کند', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-10', termId: 'tst-e2e', chapter: Chapter.TESTING,
    questionText: 'Laravel Dusk برای چه کاری است؟',
    options: ['تست API', 'تست مرورگر (Browser Testing) واقعی با شبیه‌سازی کاربر', 'تست دیتابیس', 'تست یونیت'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-11', termId: 'tst-unit', chapter: Chapter.TESTING,
    questionText: 'کدام فایل برای تنظیمات محیط تست استفاده می‌شود؟',
    options: ['.env.test', '.env.example', 'phpunit.xml', 'config/test.php'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p4-12', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'متد assertRedirect(\'/home\') چه چیزی را چک می‌کند؟',
    options: ['کاربر به صفحه home هدایت شده باشد', 'صفحه home وجود داشته باشد', 'صفحه home حذف شده باشد', 'کاربر در صفحه home باشد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-13', termId: 'tst-integration', chapter: Chapter.TESTING,
    questionText: 'چگونه می‌توان زمان را در تست‌ها متوقف یا دستکاری کرد؟',
    options: ['sleep()', 'this->travelTo() / freezeTime()', 'wait()', 'stopTime()'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-14', termId: 'tst-http-1', chapter: Chapter.TESTING,
    questionText: 'Http::fake() برای چیست؟',
    options: ['جلوگیری از ارسال درخواست واقعی به API های اکسترنال', 'ساخت سرور فیک', 'فیک کردن یوزر', 'هک کردن سایت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-15', termId: 'tst-cov-1', chapter: Chapter.TESTING,
    questionText: 'Code Coverage نشان می‌دهد:',
    options: ['چند درصد کد توسط تست‌ها اجرا شده است', 'کیفیت کد چقدر است', 'سرعت کد چقدر است', 'تعداد خطوط کد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // --- CHAPTER 9: DATABASE (DEEP DIVE) ---
  {
    id: 'q-p4-16', termId: 'db-acid', chapter: Chapter.DATABASE,
    questionText: 'تراکنش (Transaction) در دیتابیس تضمین می‌کند که:',
    options: ['چند دستور SQL یا همگی اجرا شوند یا هیچکدام', 'سرعت کوئری بالا برود', 'دیتابیس حذف نشود', 'بکاپ گرفته شود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-17', termId: 'db-index-deep', chapter: Chapter.DATABASE,
    questionText: 'ایندکس ترکیبی (Composite Index) چیست؟',
    options: ['ایندکس روی چند ستون همزمان', 'ایندکس روی یک ستون', 'ایندکس خراب', 'ایندکس اولیه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-18', termId: 'db-new-fk', chapter: Chapter.DATABASE,
    questionText: 'گزینه onDelete(\'cascade\') در کلید خارجی چه می‌کند؟',
    options: ['اگر والد حذف شد، فرزندان هم خودکار حذف شوند', 'اجازه حذف والد را نمی‌دهد', 'والد را نال می‌کند', 'فرزندان را به والد دیگر می‌دهد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-19', termId: 'db-new-n1', chapter: Chapter.DATABASE,
    questionText: 'مشکل N+1 معمولاً با چه ابزاری در لاراول شناسایی می‌شود؟',
    options: ['Laravel Debugbar', 'Postman', 'Git', 'Composer'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-20', termId: 'db-mig-1', chapter: Chapter.DATABASE,
    questionText: 'دستور php artisan migrate:refresh چه می‌کند؟',
    options: ['تمام جداول را حذف و دوباره مایگریشن‌ها را اجرا می‌کند', 'فقط مایگریشن جدید را اجرا می‌کند', 'دیتابیس را تعمیر می‌کند', 'بکاپ می‌گیرد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-21', termId: 'db-1', chapter: Chapter.DATABASE,
    questionText: 'در دیتابیس‌های NoSQL، داده‌ها معمولاً به چه فرمتی ذخیره می‌شوند؟',
    options: ['Table', 'JSON / Document', 'CSV', 'Array'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-22', termId: 'db-new-deadlock', chapter: Chapter.DATABASE,
    questionText: 'Deadlock در دیتابیس چه زمانی رخ می‌دهد؟',
    options: ['وقتی دو تراکنش منتظر آزادسازی منبع توسط یکدیگر می‌مانند', 'وقتی دیتابیس پر شود', 'وقتی سرور خاموش شود', 'وقتی اینترنت قطع شود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-23', termId: 'db-new-sharding', chapter: Chapter.DATABASE,
    questionText: 'Sharding به معنای ..... دیتابیس است.',
    options: ['بکاپ گرفتن', 'تکه تکه کردن افقی دیتابیس روی چند سرور', 'فشرده کردن', 'رمزنگاری'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-24', termId: 'db-new-storedproc', chapter: Chapter.DATABASE,
    questionText: 'Stored Procedure چیست؟',
    options: ['کد SQL کامپایل شده که در دیتابیس ذخیره می‌شود', 'کد PHP', 'فایل متنی', 'جدول موقت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // --- CHAPTER 7: GENERAL & TOOLS (FILLING GAPS) ---
  {
    id: 'q-p4-25', termId: 'gen-git-1', chapter: Chapter.GENERAL,
    questionText: 'برای حل تداخل تغییرات در گیت (Conflict) باید چه کرد؟',
    options: ['فایل را پاک کرد', 'تغییرات را دستی بررسی و ادغام کرد (Merge)', 'گیت را حذف کرد', 'کامپیوتر را ریست کرد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-26', termId: 'gen-6', chapter: Chapter.GENERAL,
    questionText: 'حمله CSRF چیست؟',
    options: ['تزیق کد SQL', 'جعل درخواست بین سایتی (وادار کردن کاربر به انجام کاری ناخواسته)', 'سرقت پسورد', 'حمله به سرور'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-27', termId: 'gen-6', chapter: Chapter.GENERAL,
    questionText: 'حمله XSS شامل چه کاری است؟',
    options: ['تزریق اسکریپت مخرب جاوااسکریپت در صفحات وب', 'تزریق SQL', 'تزریق فایل', 'حدس زدن پسورد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-28', termId: 'gen-docker-1', chapter: Chapter.GENERAL,
    questionText: 'فایل Dockerfile برای چه کاری است؟',
    options: ['دستورات ساخت Image داکر', 'تنظیمات شبکه', 'کد برنامه', 'دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-29', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'کدام متد HTTP امن (Safe) محسوب می‌شود (تغییری در سرور ایجاد نمی‌کند)؟',
    options: ['POST', 'DELETE', 'GET', 'PUT'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p4-30', termId: 'gen-new-2', chapter: Chapter.GENERAL,
    questionText: 'کد وضعیت 403 به چه معناست؟',
    options: ['Not Found', 'Forbidden (دسترسی ممنوع)', 'Unauthorized (لاگین نیست)', 'Server Error'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-31', termId: 'gen-new-3', chapter: Chapter.GENERAL,
    questionText: 'ویژگی Stateless در REST API یعنی چه؟',
    options: ['سرور وضعیت کلاینت را ذخیره نمی‌کند (هر درخواست مستقل است)', 'سرور دیتابیس ندارد', 'API کند است', 'امنیت ندارد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p4-32', termId: 'js-hoist', chapter: Chapter.GENERAL,
    questionText: 'Hoisting در جاوااسکریپت یعنی:',
    options: ['بالا بردن پرچم', 'انتقال تعاریف متغیرها و توابع به بالای اسکوپ قبل از اجرا', 'حذف متغیرها', 'اجرای کد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-33', termId: 'js-arrow', chapter: Chapter.GENERAL,
    questionText: 'در Arrow Function مقدار this به چه چیزی اشاره دارد؟',
    options: ['همیشه window', 'کانتکست پدر (Lexical Scoping)', 'خود تابع', 'undefined'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p4-34', termId: 'gen-new-techdebt', chapter: Chapter.GENERAL,
    questionText: 'بدهی فنی (Technical Debt) چیست؟',
    options: ['وام مالی شرکت', 'هزینه اضافی در آینده بخاطر انتخاب راه حل سریع و کثیف امروز', 'باگ نرم‌افزاری', 'حقوق برنامه‌نویس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  }
];
