
import { Question, Chapter } from '../types';

export const questionsPart10: Question[] = [
  // ================= PATTERNS & SOLID (50 Questions) =================
  {
    id: 'q-p10-1', termId: 'pat-1', chapter: Chapter.PATTERNS,
    questionText: 'در الگوی Singleton، چرا متد __clone() باید private باشد؟',
    options: ['برای جلوگیری از کپی کردن (Clone) شیء و ساخت نمونه دوم', 'برای افزایش سرعت', 'چون در PHP 8 اجباری است', 'برای امنیت دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-2', termId: 'pat-1', chapter: Chapter.PATTERNS,
    questionText: 'تفاوت Static Class و Singleton چیست؟',
    options: ['کلاس استاتیک نمی‌تواند اینترفیس را پیاده‌سازی (Implement) کند یا به عنوان آرگومان پاس داده شود، اما سینگلتون یک شیء واقعی است', 'سینگلتون حافظه بیشتری می‌گیرد', 'استاتیک سریعتر است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-3', termId: 'pat-2', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Simple Factory چه کاری انجام می‌دهد؟',
    options: ['یک کلاس ساده که بر اساس ورودی (مثلا یک رشته)، نمونه‌ای از کلاس‌های مختلف را می‌سازد و برمی‌گرداند', 'پیچیده‌ترین الگوی ساخت', 'فقط برای دیتابیس است', 'کلاس‌ها را حذف می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-4', termId: 'pat-2', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Abstract Factory چه تفاوتی با Factory Method دارد؟',
    options: ['Abstract Factory خانواده‌ای از اشیاء مرتبط (مثلا دکمه و چک‌باکس برای ویندوز) را می‌سازد', 'فقط یک شیء می‌سازد', 'قدیمی‌تر است', 'سریع‌تر است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-5', termId: 'pat-new-strategy', chapter: Chapter.PATTERNS,
    questionText: 'کدام الگو به ما اجازه می‌دهد "رفتار" یک کلاس را در زمان اجرا (Runtime) تغییر دهیم؟',
    options: ['Strategy', 'Singleton', 'Factory', 'Adapter'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-6', termId: 'pat-new-strategy', chapter: Chapter.PATTERNS,
    questionText: 'در مثال پرداخت آنلاین، کلاس‌های MellatDriver و ZarinpalDriver نقش ..... را در الگوی استراتژی دارند.',
    options: ['Concrete Strategies', 'Context', 'Client', 'Interface'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-7', termId: 'pat-new-decorator', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Decorator جایگزین منعطف‌تری برای کدام مفهوم شی‌گرایی است؟',
    options: ['ارث‌بری (Inheritance)', 'اینترفیس', 'کپسوله‌سازی', 'پلی‌مورفیسم'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-8', termId: 'pat-new-decorator', chapter: Chapter.PATTERNS,
    questionText: 'در استریم‌های PHP (مثل Guzzle)، استفاده از Middleware ها شبیه کدام الگو است؟',
    options: ['Decorator (چون لایه لایه روی هم سوار می‌شوند)', 'Singleton', 'Factory', 'State'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-9', termId: 'pat-new-adapter', chapter: Chapter.PATTERNS,
    questionText: 'کدام الگو باعث می‌شود کلاس‌هایی با رابط‌های ناسازگار بتوانند با هم کار کنند؟',
    options: ['Adapter', 'Bridge', 'Proxy', 'Facade'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-10', termId: 'pat-new-adapter', chapter: Chapter.PATTERNS,
    questionText: 'تفاوت Adapter و Decorator چیست؟',
    options: ['Adapter رابط را تغییر می‌دهد تا سازگار شود، Decorator رفتار را تقویت می‌کند بدون تغییر رابط', 'Adapter رفتار را تغییر می‌دهد', 'Decorator رابط را عوض می‌کند', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-11', termId: 'pat-new-observer', chapter: Chapter.PATTERNS,
    questionText: 'رابط SplSubject در PHP برای پیاده‌سازی کدام الگو استفاده می‌شود؟',
    options: ['Observer', 'Iterator', 'Generator', 'Closure'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-12', termId: 'pat-new-observer', chapter: Chapter.PATTERNS,
    questionText: 'در الگوی Observer، شیء مشاهده‌گر (Observer) باید متدی به نام ..... داشته باشد.',
    options: ['update', 'notify', 'attach', 'detach'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-13', termId: 'pat-3', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Facade معمولاً چه چیزی را پنهان می‌کند؟',
    options: ['پیچیدگی سیستم‌های زیرین و وابستگی‌های زیاد', 'دیتابیس', 'پسوردها', 'خطاها'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-14', termId: 'pat-3', chapter: Chapter.PATTERNS,
    questionText: 'تفاوت Facade و Adapter چیست؟',
    options: ['Facade رابط ساده‌تری برای یک سیستم پیچیده می‌سازد، Adapter رابط موجود را به رابط دیگری تبدیل می‌کند', 'Adapter ساده می‌کند', 'Facade تبدیل می‌کند', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-15', termId: 'sol-1', chapter: Chapter.SOLID,
    questionText: 'اگر یک کلاس User هم متد saveToDb داشته باشد و هم sendEmail، کدام اصل نقض شده؟',
    options: ['SRP', 'LSP', 'ISP', 'DIP'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-16', termId: 'sol-2', chapter: Chapter.SOLID,
    questionText: 'بهترین راه برای رعایت OCP هنگام افزودن فرمت خروجی جدید (PDF, Excel) چیست؟',
    options: ['ساخت اینترفیس ReportFormatter و کلاس‌های جداگانه برای هر فرمت', 'نوشتن switch case بزرگ', 'تغییر کلاس اصلی', 'استفاده از if else'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-17', termId: 'sol-3', chapter: Chapter.SOLID,
    questionText: 'تزریق آرگومان با نوع داده خاص (Type Hint) در ورودی متد، به رعایت کدام اصل کمک می‌کند؟',
    options: ['LSP (چون تضمین می‌کند فرزندان ورودی معتبر می‌گیرند)', 'SRP', 'ISP', 'OCP'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-18', termId: 'sol-4', chapter: Chapter.SOLID,
    questionText: 'الگوی Adapter می‌تواند برای حل نقض کدام اصل SOLID در کدهای قدیمی (Legacy) استفاده شود؟',
    options: ['ISP (با تبدیل اینترفیس بزرگ به کوچک)', 'SRP', 'LSP', 'OCP'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-19', termId: 'sol-5', chapter: Chapter.SOLID,
    questionText: 'استفاده از Service Container لاراول پیاده‌سازی مستقیم کدام اصل است؟',
    options: ['DIP (Dependency Inversion)', 'SRP', 'LSP', 'ISP'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-20', termId: 'oop-0-1', chapter: Chapter.OOP,
    questionText: 'تفاوت Association و Composition در روابط اشیاء چیست؟',
    options: ['در Composition اگر والد نابود شود، فرزند هم نابود می‌شود (وابستگی مرگبار)، در Association مستقل هستند', 'Composition ضعیف‌تر است', 'Association قوی‌تر است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-21', termId: 'oop-0-1', chapter: Chapter.OOP,
    questionText: 'رابطه Aggregation (تجمع) چه نوع رابطه‌ای است؟',
    options: ['رابطه "دارد" (Has-a) ولی ضعیف (فرزند بدون والد هم زنده می‌ماند، مثل دانشجو و دانشگاه)', 'رابطه "هست" (Is-a)', 'رابطه ارث‌بری', 'رابطه Composition'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-22', termId: 'pat-new-proxy', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Proxy (پروکسی) برای چه کاری استفاده می‌شود؟',
    options: ['کنترل دسترسی به یک شیء (مثلا لود تنبل تصویر یا بررسی پرمیشن)', 'ساخت شیء', 'حذف شیء', 'تغییر رابط'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-23', termId: 'pat-new-chain', chapter: Chapter.PATTERNS,
    questionText: 'میدلورهای لاراول نمونه‌ای از کدام الگوی طراحی هستند؟',
    options: ['Chain of Responsibility', 'Command', 'Interpreter', 'Memento'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-24', termId: 'pat-new-builder', chapter: Chapter.PATTERNS,
    questionText: 'کوئری بیلدر لاراول (DB::table()->where()->get()) نمونه کدام الگو است؟',
    options: ['Builder', 'Factory', 'Prototype', 'Singleton'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-25', termId: 'pat-new-iterator', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Iterator امکان چه کاری را می‌دهد؟',
    options: ['پیمایش عناصر یک مجموعه بدون افشای ساختار داخلی آن (لیست، درخت، گراف)', 'ساخت آرایه', 'مرتب‌سازی', 'جستجو'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-26', termId: 'pat-new-template', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Template Method در کجای لاراول دیده می‌شود؟',
    options: ['در ساختار کلاس‌های پایه مثل کنترلرها یا مایگریشن‌ها که متدهای خاصی را باید پر کنید', 'در روتینگ', 'در ویو', 'در دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-27', termId: 'pat-new-command', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Command درخواست را به چه چیزی تبدیل می‌کند؟',
    options: ['به یک شیء مستقل که شامل تمام اطلاعات درخواست است (مثل جاب‌ها در لاراول)', 'به یک رشته', 'به دیتابیس', 'به کنترلر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-28', termId: 'pat-new-state', chapter: Chapter.PATTERNS,
    questionText: 'الگوی State به یک شیء اجازه می‌دهد که:',
    options: ['رفتارش را بر اساس وضعیت داخلی‌اش تغییر دهد (انگار کلاسش عوض شده)', 'وضعیتش را ذخیره کند', 'استاتیک شود', 'کپی شود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-29', termId: 'pat-new-memento', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Memento برای چه کاری است؟',
    options: ['ذخیره و بازیابی وضعیت قبلی یک شیء (Undo/Redo)', 'ساخت شیء', 'ارسال پیام', 'مدیریت حافظه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-30', termId: 'pat-new-flyweight', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Flyweight برای چه منظوری است؟',
    options: ['کاهش مصرف رم با به اشتراک‌گذاری قسمت‌های مشترک اشیاء مشابه (مثلا حروف در ادیتور متن)', 'افزایش سرعت پردازنده', 'مدیریت شبکه', 'ساخت دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-31', termId: 'pat-new-bridge', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Bridge چه کاری می‌کند؟',
    options: ['جدا کردن انتزاع (Abstraction) از پیاده‌سازی (Implementation) تا هر دو مستقل تغییر کنند', 'اتصال دو کلاس', 'ارث‌بری چندگانه', 'ساخت پل شبکه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-32', termId: 'pat-new-composite', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Composite برای نمایش چه ساختارهایی مناسب است؟',
    options: ['ساختارهای درختی (مثل فایل و فولدر) که می‌خواهیم با برگ و شاخه یکسان رفتار کنیم', 'لیست ساده', 'جدول دیتابیس', 'گراف حلقوی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-33', termId: 'pat-new-mediator', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Mediator چه می‌کند؟',
    options: ['ارتباطات پیچیده بین اشیاء را در یک شیء واسط متمرکز می‌کند (مثل برج مراقبت فرودگاه)', 'ارتباط را قطع می‌کند', 'اشیاء را ادغام می‌کند', 'دیباگ می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-34', termId: 'pat-new-prototype', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Prototype چگونه اشیاء جدید می‌سازد؟',
    options: ['با کپی کردن (Cloning) یک نمونه موجود', 'با new کردن', 'با فکتوری', 'با دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-35', termId: 'pat-new-visitor', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Visitor چه امکانی می‌دهد؟',
    options: ['اضافه کردن عملیات جدید به ساختار اشیاء بدون تغییر کلاس‌های آن‌ها', 'بازدید از سایت', 'لاگین کاربر', 'تغییر دیتابیس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-36', termId: 'basic-yagni', chapter: Chapter.OOP,
    questionText: 'YAGNI مخفف چیست؟',
    options: ['You Aren\'t Gonna Need It', 'You Are Good Nice Intelligent', 'Yield And Go Next Iteration', 'Yellow And Green Not Indigo'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-37', termId: 'basic-dry', chapter: Chapter.OOP,
    questionText: 'اصل WET (نقطه مقابل DRY) یعنی چه؟',
    options: ['Write Everything Twice', 'We Enjoy Typing', 'Web Engine Test', 'Work Every Time'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-38', termId: 'basic-kiss', chapter: Chapter.OOP,
    questionText: 'اصل KISS مخفف چیست؟',
    options: ['Keep It Simple, Stupid', 'Keep It Super Safe', 'Key Information System Security', 'Keep It Short Sweet'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-39', termId: 'oop-basic-6', chapter: Chapter.OOP,
    questionText: 'آیا متد استاتیک به $this دسترسی دارد؟',
    options: ['خیر، هرگز', 'بله، همیشه', 'فقط در PHP 8', 'فقط اگر public باشد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-40', termId: 'oop-new-3', chapter: Chapter.OOP,
    questionText: 'تفاوت self و static در ارث‌بری چیست؟',
    options: ['self به کلاسی که کد در آن نوشته شده اشاره می‌کند، static به کلاسی که در زمان اجرا صدا زده شده (فرزند)', 'self پویاست', 'static ثابت است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-41', termId: 'php-req-inc', chapter: Chapter.OOP,
    questionText: 'require_once چه تضمینی می‌دهد؟',
    options: ['فایل فقط یک بار لود شود حتی اگر چند بار require شود (جلوگیری از خطای تعریف مجدد)', 'فایل سریعتر لود شود', 'فایل کش شود', 'فایل حذف شود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-42', termId: 'cs-errors', chapter: Chapter.OOP,
    questionText: 'Parse Error چه نوع خطایی است؟',
    options: ['خطای سینتکس (Syntax Error) قبل از اجرای کد', 'خطای منطقی', 'خطای دیتابیس', 'خطای شبکه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-43', termId: 'basic-big-o', chapter: Chapter.OOP,
    questionText: 'بدترین پیچیدگی زمانی برای مرتب‌سازی (Sorting) معمولی چیست؟',
    options: ['O(n log n)', 'O(n^2)', 'O(n)', 'O(1)'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p10-44', termId: 'cs-stack-heap', chapter: Chapter.OOP,
    questionText: 'کدام حافظه به صورت LIFO (Last In First Out) مدیریت می‌شود؟',
    options: ['Stack', 'Heap', 'Disk', 'Cache'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-45', termId: 'oop-0-2', chapter: Chapter.OOP,
    questionText: 'چند اینترفیس را می‌توان در یک کلاس پیاده‌سازی (Implements) کرد؟',
    options: ['بی‌نهایت', 'فقط یکی', 'دو تا', 'بستگی به رم دارد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-46', termId: 'oop-basic-4', chapter: Chapter.OOP,
    questionText: 'تابعно (Closure) چه دسترسی به متغیرهای بیرونی دارد؟',
    options: ['فقط با کلمه کلیدی use', 'دسترسی مستقیم دارد', 'هیچ دسترسی ندارد', 'با global'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-47', termId: 'oop-basic-7', chapter: Chapter.OOP,
    questionText: 'کاراکتر جداکننده Namespace در PHP چیست؟',
    options: ['Backslash (\\)', 'Slash (/)', 'Dot (.)', 'Colon (:)'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-48', termId: 'oop-new-5', chapter: Chapter.OOP,
    questionText: 'علامت سوال قبل از نوع داده (مثلا ?string) یعنی چه؟',
    options: ['Nullable (می‌تواند string یا null باشد)', 'Optional', 'String فقط', 'Error'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-49', termId: 'oop-new-6', chapter: Chapter.OOP,
    questionText: 'Strict Types روی چه چیزی تاثیر می‌گذارد؟',
    options: ['فقط فایل‌هایی که این دستور را دارند', 'کل پروژه', 'فقط توابع داخلی', 'فایل‌های HTML'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p10-50', termId: 'php-final', chapter: Chapter.OOP,
    questionText: 'آیا کلاس Abstract می‌تواند Final باشد؟',
    options: ['خیر، تضاد منطقی دارند (یکی باید ارث‌بری شود، دیگری ارث‌بری را منع می‌کند)', 'بله', 'فقط در PHP 8', 'اگر متد نداشته باشد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
