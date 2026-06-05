
import { Question, Chapter } from '../types';

export const questionsPart1: Question[] = [
  // --- Computer Science & OOP Basics ---
  {
    id: 'q-p1-1', termId: 'cs-high-low', chapter: Chapter.OOP,
    questionText: 'کدام گزینه ویژگی اصلی زبان‌های سطح پایین است؟',
    options: ['نزدیکی به زبان انسان', 'مدیریت حافظه خودکار', 'دسترسی مستقیم به سخت‌افزار', 'عدم نیاز به کامپایل'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p1-2', termId: 'cs-high-low', chapter: Chapter.OOP,
    questionText: 'زبان Assembly یک زبان ..... است.',
    options: ['سطح بالا', 'سطح پایین', 'مفسری', 'شی‌گرا'],
    correctOptionIndex: 1, type: 'fill-blank'
  },
  {
    id: 'q-p1-3', termId: 'cs-comp-inter', chapter: Chapter.OOP,
    questionText: 'تفاوت اصلی کامپایلر و مفسر چیست؟',
    options: ['مفسر کل کد را یکجا ترجمه می‌کند', 'کامپایلر کل کد را یکجا ترجمه می‌کند', 'مفسر سریع‌تر است', 'کامپایلر خط به خط اجرا می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-4', termId: 'cs-stack-heap', chapter: Chapter.OOP,
    questionText: 'متغیرهای محلی (Local Variables) معمولاً در کدام بخش حافظه ذخیره می‌شوند؟',
    options: ['Heap', 'Stack', 'Hard Disk', 'Cache'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-5', termId: 'cs-stack-heap', chapter: Chapter.OOP,
    questionText: 'اشیاء (Objects) در PHP در کدام حافظه قرار می‌گیرند؟',
    options: ['Stack', 'Heap', 'CPU Registers', 'Static Memory'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-6', termId: 'oop-1', chapter: Chapter.OOP,
    questionText: 'رابطه کلاس و شیء چیست؟',
    options: ['کلاس نمونه‌ای از شیء است', 'شیء قالبی برای کلاس است', 'کلاس قالب (Blueprint) است و شیء نمونه ساخته شده', 'تفاوتی ندارند'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p1-7', termId: 'oop-1', chapter: Chapter.OOP,
    questionText: 'برای ساختن یک شیء جدید از کلاس از کلیدواژه ..... استفاده می‌کنیم.',
    options: ['make', 'create', 'new', 'build'],
    correctOptionIndex: 2, type: 'fill-blank'
  },
  {
    id: 'q-p1-8', termId: 'oop-2', chapter: Chapter.OOP,
    questionText: 'سطح دسترسی Protected چه معنایی دارد؟',
    options: ['قابل دسترسی فقط در خود کلاس', 'قابل دسترسی در همه جا (Public)', 'قابل دسترسی در خود کلاس و کلاس‌های فرزند', 'قابل دسترسی فقط در پکیج'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p1-9', termId: 'oop-4', chapter: Chapter.OOP,
    questionText: 'چندریختی (Polymorphism) به چه معناست؟',
    options: ['داشتن چند کلاس با یک نام', 'توانایی اشیاء مختلف برای پاسخگویی به یک متد/پیام مشترک به روش‌های متفاوت', 'ارث‌بری از چند کلاس', 'تبدیل نوع داده'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-10', termId: 'oop-0-3', chapter: Chapter.OOP,
    questionText: 'آیا می‌توان از یک کلاس Abstract نمونه (Object) ساخت؟',
    options: ['بله، همیشه', 'خیر، هرگز', 'فقط اگر متد abstract نداشته باشد', 'بله با کلمه کلیدی static'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-11', termId: 'oop-0-2', chapter: Chapter.OOP,
    questionText: 'تفاوت اصلی Interface و Abstract Class در چیست؟',
    options: ['Interface می‌تواند متد با بدنه داشته باشد', 'کلاس Abstract می‌تواند متد دارای بدنه (کد اجرایی) داشته باشد', 'هیچ تفاوتی ندارند', 'Interface ارث‌بری ندارد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-12', termId: 'oop-0-4', chapter: Chapter.OOP,
    questionText: 'Trait ها در PHP برای حل چه مشکلی استفاده می‌شوند؟',
    options: ['کند بودن PHP', 'عدم پشتیبانی از ارث‌بری چندگانه (Multiple Inheritance)', 'مشکل حافظه', 'مدیریت خطا'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-13', termId: 'oop-basic-6', chapter: Chapter.OOP,
    questionText: 'برای دسترسی به متد Static درون خود کلاس از چه کلمه‌ای استفاده می‌شود؟',
    options: ['$this', 'self', 'parent', 'object'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-14', termId: 'oop-basic-1', chapter: Chapter.OOP,
    questionText: 'متد __construct چه زمانی اجرا می‌شود؟',
    options: ['هنگام حذف شیء', 'هنگام صدا زدن متد استاتیک', 'هنگام ساختن نمونه جدید (new) از کلاس', 'هنگام چاپ شیء'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p1-15', termId: 'oop-basic-1', chapter: Chapter.OOP,
    questionText: 'کدام متد جادویی برای تبدیل شیء به رشته (String) استفاده می‌شود؟',
    options: ['__toString', '__string', '__text', '__print'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p1-16', termId: 'oop-basic-7', chapter: Chapter.OOP,
    questionText: 'Namespace در PHP برای چه کاری است؟',
    options: ['مدیریت حافظه', 'جلوگیری از تداخل نام کلاس‌ها و توابع', 'افزایش سرعت', 'ارتباط با دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-17', termId: 'oop-new-1', chapter: Chapter.OOP,
    questionText: 'عملگر Nullsafe (?->) چه کاری انجام می‌دهد؟',
    options: ['مقدار را نال می‌کند', 'اگر سمت چپ نال باشد، خطا نمی‌دهد و نال برمی‌گرداند', 'نال را به صفر تبدیل می‌کند', 'هیچکدام'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-18', termId: 'oop-new-2', chapter: Chapter.OOP,
    questionText: 'عبارت Match در PHP 8 جایگزین مدرن برای کدام ساختار است؟',
    options: ['if/else', 'switch', 'for', 'while'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-19', termId: 'oop-new-3', chapter: Chapter.OOP,
    questionText: 'مفهوم Late Static Binding با کدام کلمه کلیدی مرتبط است؟',
    options: ['self::', 'parent::', 'static::', 'this->'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p1-20', termId: 'oop-new-5', chapter: Chapter.OOP,
    questionText: 'Type Hinting چیست؟',
    options: ['حذف نوع متغیرها', 'مشخص کردن نوع داده ورودی و خروجی توابع', 'کامنت‌گذاری', 'رمزنگاری'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-21', termId: 'basic-dry', chapter: Chapter.OOP,
    questionText: 'DRY مخفف چیست؟',
    options: ['Do Repeat Yourself', 'Don\'t Repeat Yourself', 'Data Reliability Yield', 'Do Run Yearly'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-22', termId: 'basic-kiss', chapter: Chapter.OOP,
    questionText: 'اصل KISS بر چه چیزی تاکید دارد؟',
    options: ['پیچیدگی کد', 'سادگی و پرهیز از پیچیدگی غیرضروری', 'استفاده از تمام قابلیت‌های زبان', 'نوشتن کد طولانی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-23', termId: 'basic-yagni', chapter: Chapter.OOP,
    questionText: 'اصل YAGNI می‌گوید:',
    options: ['همه چیز را پیش‌بینی کن', 'کد برای آینده بنویس', 'چیزی که الان نیاز نداری را نساز', 'هیچکدام'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p1-24', termId: 'basic-big-o', chapter: Chapter.OOP,
    questionText: 'کدام پیچیدگی زمانی (Time Complexity) سریع‌تر است؟',
    options: ['O(n)', 'O(n^2)', 'O(1)', 'O(log n)'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p1-25', termId: 'basic-recursion', chapter: Chapter.OOP,
    questionText: 'مهمترین بخش یک تابع بازگشتی (Recursive) چیست؟',
    options: ['حلقه for', 'شرط پایان (Base Case)', 'نام تابع', 'آرگومان‌ها'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-26', termId: 'php-req-inc', chapter: Chapter.OOP,
    questionText: 'تفاوت require و include در چیست؟',
    options: ['require سریعتر است', 'include در صورت نبود فایل برنامه را متوقف می‌کند', 'require در صورت نبود فایل برنامه را با خطای Fatal متوقف می‌کند', 'تفاوتی ندارند'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p1-27', termId: 'php-final', chapter: Chapter.OOP,
    questionText: 'اگر کلاسی final باشد، یعنی...',
    options: ['نمی‌توان از آن نمونه ساخت', 'نمی‌توان از آن ارث‌بری کرد (Extend)', 'فقط متدهای استاتیک دارد', 'هیچکدام'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-28', termId: 'basic-refactor', chapter: Chapter.OOP,
    questionText: 'منظور از Refactoring چیست؟',
    options: ['تغییر عملکرد برنامه', 'بهبود ساختار داخلی کد بدون تغییر رفتار بیرونی', 'اضافه کردن فیچر جدید', 'دیباگ کردن'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p1-29', termId: 'basic-spaghetti', chapter: Chapter.OOP,
    questionText: 'کد اسپاگتی (Spaghetti Code) به چه کدی گفته می‌شود؟',
    options: ['کد ایتالیایی', 'کد تمیز و مرتب', 'کد درهم، پیچیده و فاقد ساختار مشخص', 'کد کوتاه'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p1-30', termId: 'cs-decomp', chapter: Chapter.OOP,
    questionText: 'تجزیه (Decomposition) در مهندسی نرم‌افزار یعنی:',
    options: ['خراب کردن کد', 'پاک کردن دیتابیس', 'شکستن مسئله بزرگ به اجزای کوچکتر', 'ترکیب فایل‌ها'],
    correctOptionIndex: 2, type: 'multiple-choice'
  }
];
