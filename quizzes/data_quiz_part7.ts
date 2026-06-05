
import { Question, Chapter } from '../types';

export const questionsPart7: Question[] = [
  // ================= CHAPTER 1: PHP & OOP DEEP DIVE =================
  {
    id: 'q-p7-1', termId: 'oop-basic-5', chapter: Chapter.OOP,
    questionText: 'تفاوت اصلی یک تابع معمولی و یک Generator در PHP چیست؟',
    options: ['Generator تمام داده‌ها را در رم نگه می‌دارد', 'Generator نمی‌تواند مقدار برگرداند', 'Generator وضعیت (State) خود را حفظ می‌کند و با هر بار فراخوانی ادامه کد را اجرا می‌کند', 'Generator سریع‌تر از آرایه است'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p7-2', termId: 'oop-basic-1', chapter: Chapter.OOP,
    questionText: 'متد جادویی __invoke چه زمانی اجرا می‌شود؟',
    options: ['زمانی که اسکریپت تمام شود', 'زمانی که سعی کنیم از یک شیء مثل یک تابع استفاده کنیم (آن را صدا بزنیم)', 'زمانی که متد استاتیک صدا زده شود', 'زمانی که شیء کلون شود'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-3', termId: 'oop-basic-1', chapter: Chapter.OOP,
    questionText: 'کاربرد متد __clone در PHP چیست؟',
    options: ['جلوگیری از کپی شدن شیء', 'تغییر رفتار شیء تازه کپی شده (مثلا ریست کردن ID در کپی جدید)', 'حذف شیء اصلی', 'ساخت کلاس جدید'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-4', termId: 'oop-new-4', chapter: Chapter.OOP,
    questionText: 'در PHP، اشیاء (Objects) به صورت پیش‌فرض چگونه به توابع پاس داده می‌شوند؟',
    options: ['By Value (کپی می‌شوند)', 'By Reference (آدرس آن‌ها پاس داده می‌شود)', 'بسته به تنظیمات php.ini', 'تبدیل به آرایه می‌شوند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-5', termId: 'oop-new-6', chapter: Chapter.OOP,
    questionText: 'اگر declare(strict_types=1) فعال باشد و به تابعی که ورودی int می‌خواهد رشته "10" بدهیم، چه می‌شود؟',
    options: ['PHP خودکار آن را به عدد تبدیل می‌کند', 'خطای TypeError رخ می‌دهد', 'رشته را نادیده می‌گیرد', 'عدد 0 پاس داده می‌شود'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-6', termId: 'cs-scope', chapter: Chapter.OOP,
    questionText: 'کلمه کلیدی static درون یک تابع (نه کلاس) چه کاربردی دارد؟',
    options: ['متغیر را عمومی می‌کند', 'مقدار متغیر را بین چندین بار فراخوانی تابع حفظ می‌کند (از بین نمی‌رود)', 'تابع را استاتیک می‌کند', 'متغیر را ثابت (Constant) می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-7', termId: 'php-final', chapter: Chapter.OOP,
    questionText: 'آیا می‌توان یک پراپرتی (متغیر کلاس) را final تعریف کرد؟',
    options: ['خیر، فقط متد و کلاس', 'بله، از PHP 8.1 به بعد (با readonly اشتباه نشود)', 'بله همیشه', 'فقط اگر پابلیک باشد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p7-8', termId: 'oop-0-4', chapter: Chapter.OOP,
    questionText: 'اگر در یک کلاس هم از Trait استفاده کنیم و هم از کلاس پدر ارث‌بری کنیم، اولویت متد همنام با کدام است؟',
    options: ['کلاس پدر (Parent)', 'تریت (Trait)', 'خطا می‌دهد', 'هر کدام زودتر تعریف شده باشد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-9', termId: 'oop-basic-4', chapter: Chapter.OOP,
    questionText: 'تفاوت Closure و Callable در PHP چیست؟',
    options: ['Callable فقط نام تابع است، Closure خود شیء تابع ناشناس است', 'تفاوتی ندارند', 'Closure قدیمی‌تر است', 'Callable فقط برای کلاس است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p7-10', termId: 'basic-new-dto', chapter: Chapter.OOP,
    questionText: 'چرا باید DTO ها Immutable (تغییرناپذیر) باشند؟',
    options: ['برای سرعت بیشتر', 'برای اطمینان از اینکه داده‌ها در طول انتقال تغییر نمی‌کنند و قابل اعتمادند', 'چون PHP مجبور می‌کند', 'برای کاهش مصرف رم'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-11', termId: 'basic-reflection', chapter: Chapter.OOP,
    questionText: 'Reflection API در PHP چه امکانی می‌دهد؟',
    options: ['ساخت عکس', 'مهندسی معکوس کد در زمان اجرا (بررسی متدها، پراپرتی‌ها و کامنت‌های یک کلاس)', 'اتصال به دیتابیس', 'رمزنگاری'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-12', termId: 'oop-basic-7', chapter: Chapter.OOP,
    questionText: 'آیا می‌توان در یک فایل PHP چندین Namespace تعریف کرد؟',
    options: ['خیر', 'بله، اما توصیه نمی‌شود (باید از براکت {} استفاده کرد)', 'فقط در لاراول', 'فقط برای اینترفیس‌ها'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // ================= CHAPTER 2 & 3: SOLID & PATTERNS =================
  {
    id: 'q-p7-13', termId: 'sol-3', chapter: Chapter.SOLID,
    questionText: 'تزریق وابستگی در متد سازنده (Constructor Injection) بهترین روش برای کدام اصل SOLID است؟',
    options: ['SRP', 'OCP', 'DIP (وارونگی وابستگی)', 'LSP'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p7-14', termId: 'sol-2', chapter: Chapter.SOLID,
    questionText: 'استفاده از عبارت‌های switch/case متعدد معمولاً نشانه نقض کدام اصل است؟',
    options: ['SRP', 'OCP (چون برای هر مورد جدید باید کد تغییر کند)', 'LSP', 'ISP'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-15', termId: 'pat-new-decorator', chapter: Chapter.PATTERNS,
    questionText: 'تفاوت ارث‌بری (Inheritance) و دکوراتور (Decorator) چیست؟',
    options: ['ارث‌بری ایستا (Static) است، دکوراتور پویا (Dynamic) و در زمان اجرا قابلیت اضافه می‌شود', 'ارث‌بری بهتر است', 'دکوراتور پیچیده‌تر است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p7-16', termId: 'pat-new-adapter', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Adapter چه زمانی "الزامی" می‌شود؟',
    options: ['وقتی کلاس‌ها هم‌نام هستند', 'وقتی می‌خواهیم از یک کلاس قدیمی یا کتابخانه شخص ثالث در سیستم خودمان استفاده کنیم اما رابط آن سازگار نیست', 'وقتی دیتابیس قطع است', 'برای افزایش سرعت'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-17', termId: 'pat-new-strategy', chapter: Chapter.PATTERNS,
    questionText: 'در الگوی Strategy، "Context" چه وظیفه‌ای دارد؟',
    options: ['اجرای الگوریتم', 'نگهداری ارجاع به استراتژی انتخاب شده و استفاده از آن', 'انتخاب خودکار استراتژی', 'حذف استراتژی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-18', termId: 'pat-3', chapter: Chapter.PATTERNS,
    questionText: 'مزیت اصلی استفاده از Repository Pattern در تست‌نویسی چیست؟',
    options: ['سرعت بالاتر', 'قابلیت ماک کردن (Mocking) راحت لایه دیتابیس بدون نیاز به دیتابیس واقعی', 'کد کمتر', 'امنیت بیشتر'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-19', termId: 'pat-1', chapter: Chapter.PATTERNS,
    questionText: 'چرا الگوی Singleton گاهی "Anti-Pattern" نامیده می‌شود؟',
    options: ['چون تست‌نویسی را سخت می‌کند و وابستگی پنهان ایجاد می‌کند (مانند متغیر گلوبال)', 'چون کند است', 'چون قدیمی است', 'چون حافظه زیاد می‌گیرد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p7-20', termId: 'sol-4', chapter: Chapter.SOLID,
    questionText: 'اگر کلاسی مجبور باشد متدهایی را پیاده‌سازی کند که بدنه آن‌ها خالی است، کدام اصل نقض شده؟',
    options: ['SRP', 'OCP', 'LSP', 'ISP (تفکیک اینترفیس)'],
    correctOptionIndex: 3, type: 'multiple-choice'
  },

  // ================= GENERAL COMPUTER SCIENCE =================
  {
    id: 'q-p7-21', termId: 'cs-functional', chapter: Chapter.OOP,
    questionText: 'تابع Pure (خالص) در برنامه‌نویسی تابعی چه ویژگی دارد؟',
    options: ['همیشه خروجی یکسان برای ورودی یکسان دارد و هیچ Side Effect (تغییر بیرون) ندارد', 'سریع است', 'متغیر گلوبال تغییر می‌دهد', 'آسنکرون است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p7-22', termId: 'cs-zbuffer', chapter: Chapter.GENERAL,
    questionText: 'الگوریتم Z-Buffering مربوط به کدام حوزه است؟',
    options: ['دیتابیس', 'گرافیک کامپیوتری سه بعدی (مدیریت عمق)', 'شبکه', 'هوش مصنوعی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-23', termId: 'basic-recursion', chapter: Chapter.OOP,
    questionText: 'اگر شرط پایان (Base Case) در تابع بازگشتی فراموش شود، چه خطایی رخ می‌دهد؟',
    options: ['Syntax Error', 'Stack Overflow Error', 'Logic Error', 'Database Error'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-24', termId: 'cs-big-o', chapter: Chapter.OOP,
    questionText: 'پیچیدگی زمانی جستجو در یک آرایه نامرتب چقدر است؟',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p7-25', termId: 'cs-big-o', chapter: Chapter.OOP,
    questionText: 'پیچیدگی زمانی دسترسی به یک خانه آرایه با ایندکس مشخص چقدر است؟',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n!)'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p7-26', termId: 'basic-refactor', chapter: Chapter.OOP,
    questionText: 'تکنیک "Extract Method" در ریفکتورینگ برای چیست؟',
    options: ['حذف متد', 'استخراج بخشی از کد طولانی و تبدیل آن به یک متد جدید با نام توصیفی', 'کپی کردن متد', 'تغییر نام متد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-27', termId: 'cs-comp-inter', chapter: Chapter.OOP,
    questionText: 'JIT Compiler (Just-In-Time) چیست؟',
    options: ['کامپایلر معمولی', 'تکنیکی که کد را در زمان اجرا (Run-time) به کد ماشین تبدیل می‌کند تا سرعت اجرا بالا برود (مثل PHP 8)', 'مفسر کند', 'دیباگر'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-28', termId: 'basic-new-magicnum', chapter: Chapter.OOP,
    questionText: 'جایگزین صحیح برای کد if ($status == 2) چیست؟',
    options: ['if ($status == 3)', 'استفاده از کامنت', 'تعریف Constant یا Enum (مثلا if ($status == Status::PAID))', 'هیچ تغییری لازم نیست'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p7-29', termId: 'oop-basic-3', chapter: Chapter.OOP,
    questionText: 'استاندارد PSR-4 مربوط به چیست؟',
    options: ['استایل کدنویسی', 'Autoloading (بارگذاری خودکار کلاس‌ها بر اساس فایل و نیم‌اسپیس)', 'رابط‌های کش', 'لاگر'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-30', termId: 'basic-yagni', chapter: Chapter.OOP,
    questionText: 'پیاده‌سازی یک سیستم لاگ پیچیده "برای محکم کاری" در حالی که پروژه نیاز ندارد، نقض کدام اصل است؟',
    options: ['DRY', 'KISS', 'YAGNI', 'SOLID'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p7-31', termId: 'cs-errors', chapter: Chapter.OOP,
    questionText: 'تفاوت Exception و Error در PHP 7+ چیست؟',
    options: ['تفاوتی ندارند', 'Error ها مشکلات جدی موتور PHP هستند (مثل رم)، Exception ها خطاهای منطقی برنامه. هر دو Throwable هستند', 'Exception ها مهلک‌ترند', 'Error قابل Catch نیست'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-32', termId: 'oop-new-2', chapter: Chapter.OOP,
    questionText: 'آیا Match Expression در PHP از مقایسه سخت‌گیرانه (===) استفاده می‌کند؟',
    options: ['بله، همیشه', 'خیر، از == استفاده می‌کند', 'بستگی به تنظیمات دارد', 'فقط برای رشته‌ها'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p7-33', termId: 'basic-stack-heap', chapter: Chapter.OOP,
    questionText: 'Stack Overflow معمولاً در اثر چه چیزی رخ می‌دهد؟',
    options: ['پر شدن هارد', 'بازگشت (Recursion) بی‌نهایت و پر شدن حافظه Stack', 'قطع شدن اینترنت', 'خطای دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-34', termId: 'oop-basic-2', chapter: Chapter.OOP,
    questionText: 'پوشه vendor در پروژه‌های PHP چیست؟',
    options: ['محل فایل‌های آپلودی', 'محل قرارگیری پکیج‌های نصب شده توسط Composer', 'فایل‌های کانفیگ', 'کش سیستم'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p7-35', termId: 'php-trait-conflict', chapter: Chapter.OOP,
    questionText: 'کلمه کلیدی insteadof در Traits برای چیست؟',
    options: ['جایگزینی کلاس', 'حل تداخل نام متدها وقتی از دو Trait استفاده می‌کنیم', 'حذف تریت', 'ارث‌بری'],
    correctOptionIndex: 1, type: 'multiple-choice'
  }
];
