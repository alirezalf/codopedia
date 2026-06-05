
import { Question, Chapter } from '../types';

export const questionsPart12: Question[] = [
  // ================= TERMINOLOGY: OOP & BASICS =================
  {
    id: 'q-p12-1', termId: 'oop-1', chapter: Chapter.OOP,
    questionText: 'آیا می‌دانید اصطلاح "Instantiate" در برنامه‌نویسی شی‌گرا به چه معناست؟',
    options: ['نمونه‌سازی (ساخت یک شیء از کلاس)', 'ارث‌بری', 'حذف کردن کلاس', 'نصب کردن نرم‌افزار'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-2', termId: 'oop-4', chapter: Chapter.OOP,
    questionText: 'معادل انگلیسی اصطلاح "چندریختی" چیست؟',
    options: ['Polyglot', 'Polymorphism', 'Polynomial', 'Polygon'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p12-3', termId: 'oop-2', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Encapsulation" به فارسی معمولاً چه ترجمه می‌شود؟',
    options: ['کپسوله‌سازی (پنهان‌سازی اطلاعات)', 'ارث‌بری', 'چندریختی', 'انتزاع'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-4', termId: 'oop-0-3', chapter: Chapter.OOP,
    questionText: 'آیا می‌دانید "Abstract" در مفهوم Abstract Class یعنی چه؟',
    options: ['انتزاعی (مفهومی کلی که وجود فیزیکی مستقل ندارد)', 'واقعی', 'استاتیک', 'نهایی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-5', termId: 'oop-0-1', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Coupling" در مهندسی نرم‌افزار به چه معناست؟',
    options: ['میزان وابستگی بین دو کلاس یا ماژول (هرچه کمتر باشد بهتر است)', 'جفت‌گیری', 'کپی کردن کد', 'کامپایل کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-6', termId: 'oop-0-1', chapter: Chapter.OOP,
    questionText: 'متضاد Coupling چیست که معیاری برای کیفیت کد است (به معنای انسجام داخلی)؟',
    options: ['Cohesion', 'Connection', 'Collection', 'Construct'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-7', termId: 'basic-new-immutable', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Mutable" و "Immutable" به چه ویژگی اشاره دارند؟',
    options: ['تغییرپذیر بودن یا نبودن وضعیت یک شیء پس از ساخته شدن', 'قابل حذف بودن', 'قابل ارث‌بری بودن', 'عمومی یا خصوصی بودن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-8', termId: 'cs-high-low', chapter: Chapter.OOP,
    questionText: 'آیا می‌دانید "Syntax" در زبان برنامه‌نویسی یعنی چه؟',
    options: ['دستور زبان و قواعد نگارشی کد', 'معنی کد', 'سرعت کد', 'حجم کد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-9', termId: 'cs-high-low', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Semantic" در کدنویسی به چه چیزی اشاره دارد؟',
    options: ['معنا و مفهوم کد (نه فقط شکل ظاهری آن)', 'قواعد نگارشی', 'تعداد خطوط', 'رنگ کد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-10', termId: 'basic-refactor', chapter: Chapter.OOP,
    questionText: 'معادل فارسی "Refactoring" چیست؟',
    options: ['بازآرایی (بهبود ساختار کد بدون تغییر عملکرد)', 'دوباره‌نویسی', 'تست‌گیری', 'دیباگ کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-11', termId: 'cs-errors', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Debugging" به چه معناست؟',
    options: ['اشکال‌زدایی (پیدا کردن و رفع خطاهای برنامه)', 'نصب برنامه', 'اجرای برنامه', 'طراحی برنامه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-12', termId: 'basic-recursion', chapter: Chapter.OOP,
    questionText: 'آیا می‌دانید "Infinite Loop" چیست؟',
    options: ['حلقه بی‌نهایت (تکرار بی‌پایان کد که باعث هنگی می‌شود)', 'حلقه محدود', 'شرط پایان', 'تابع بازگشتی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-13', termId: 'basic-new-magicnum', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Hard-coding" به چه معناست؟',
    options: ['نوشتن مقادیر ثابت مستقیماً داخل کد (به جای استفاده از متغیر یا کانفیگ)', 'کدنویسی سخت', 'کدنویسی پیچیده', 'رمزنگاری سخت‌افزاری'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-14', termId: 'basic-deprecated', chapter: Chapter.OOP,
    questionText: 'وقتی می‌گویند یک متد "Deprecated" شده است، یعنی چه؟',
    options: ['منسوخ شده و نباید استفاده شود (احتمالاً در نسخه‌های آینده حذف می‌شود)', 'جدید است', 'بهینه شده است', 'خصوصی است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-15', termId: 'cs-scope', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Variable Scope" به فارسی چه می‌شود؟',
    options: ['حیطه دسترسی متغیر', 'نوع متغیر', 'مقدار متغیر', 'نام متغیر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-16', termId: 'oop-basic-4', chapter: Chapter.OOP,
    questionText: 'آیا می‌دانید "Callback Function" چیست؟',
    options: ['تابعی که به عنوان ورودی به تابع دیگر داده می‌شود تا بعداً اجرا شود', 'تابع برگشتی', 'تابع اصلی', 'تابع حذف شده'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-17', termId: 'oop-basic-7', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Alias" در استفاده از Namespace ها (use X as Y) یعنی چه؟',
    options: ['نام مستعار', 'نام اصلی', 'حذف نام', 'خطای نام'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-18', termId: 'basic-dry', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Boilerplate Code" به چه کدهایی گفته می‌شود؟',
    options: ['کدهای تکراری و کلیشه‌ای که باید در جاهای زیادی نوشته شوند (مثل ساختار اولیه کلاس‌ها)', 'کدهای داغ', 'کدهای امنیتی', 'کدهای خطا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-19', termId: 'oop-1', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Property" در یک کلاس معادل چیست؟',
    options: ['ویژگی یا متغیر تعریف شده در کلاس', 'متد کلاس', 'سازنده کلاس', 'نام کلاس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-20', termId: 'oop-1', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Method" در یک کلاس معادل چیست؟',
    options: ['تابع تعریف شده در کلاس (رفتار)', 'متغیر', 'ثابت', 'نام فایل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-21', termId: 'php-req-inc', chapter: Chapter.OOP,
    questionText: 'آیا می‌دانید "Fatal Error" یعنی چه؟',
    options: ['خطای مهلک که باعث توقف کامل اجرای برنامه می‌شود', 'خطای جزئی', 'هشدار', 'پیام موفقیت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-22', termId: 'cs-big-o', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Complexity" در الگوریتم به چه معناست؟',
    options: ['پیچیدگی (میزان مصرف زمان یا حافظه نسبت به ورودی)', 'سختی کدنویسی', 'تعداد خطوط', 'تعداد متغیرها'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-23', termId: 'oop-0-1', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Dependency" یعنی چه؟',
    options: ['وابستگی (نیاز یک کلاس به کلاس دیگر برای کار کردن)', 'استقلال', 'آزادی', 'وراثت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-24', termId: 'cs-comp-inter', chapter: Chapter.OOP,
    questionText: 'آیا می‌دانید "Source Code" چیست؟',
    options: ['کد منبع (متنی که برنامه‌نویس می‌نویسد)', 'کد ماشین', 'فایل اجرایی', 'نتیجه برنامه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-25', termId: 'cs-comp-inter', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Executable" به چه فایلی گفته می‌شود؟',
    options: ['فایل اجرایی (قابل اجرا توسط سیستم عامل)', 'فایل متنی', 'فایل عکس', 'فایل صوتی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-26', termId: 'basic-new-dto', chapter: Chapter.OOP,
    questionText: 'مخفف DTO چیست؟',
    options: ['Data Transfer Object', 'Database Transaction Object', 'Data Type Option', 'Double Time Output'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-27', termId: 'oop-basic-3', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Convention over Configuration" یعنی چه؟',
    options: ['قرارداد بر تنظیمات مقدم است (پیش‌فرض‌های هوشمند به جای تنظیمات دستی زیاد)', 'تنظیمات مهمتر است', 'کانفیگ دستی', 'هیچکدام'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-28', termId: 'oop-0-1', chapter: Chapter.OOP,
    questionText: 'آیا می‌دانید "Loose Coupling" چیست؟',
    options: ['وابستگی سست (طراحی خوب که تغییر در یک ماژول کمترین اثر را روی بقیه بگذارد)', 'وابستگی شدید', 'اتصال قطع شده', 'کد خراب'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-29', termId: 'cs-errors', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Exception" در برنامه‌نویسی به چه معناست؟',
    options: ['استثنا (رخداد غیرمنتظره یا خطا که جریان عادی برنامه را قطع می‌کند)', 'پذیرش', 'قانون', 'متغیر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-30', termId: 'cs-errors', chapter: Chapter.OOP,
    questionText: 'بلوک try-catch برای مدیریت چه چیزی است؟',
    options: ['Exceptions (استثناها)', 'Syntax Errors', 'Variables', 'Loops'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-31', termId: 'oop-basic-6', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Instance Member" در مقابل "Static Member" یعنی چه؟',
    options: ['عضوی که متعلق به هر نمونه (شیء) است، در مقابل عضوی که متعلق به خود کلاس است', 'عضو خصوصی', 'عضو عمومی', 'عضو حذف شده'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-32', termId: 'oop-basic-1', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Constructor" چیست؟',
    options: ['متد سازنده (که هنگام ایجاد شیء اجرا می‌شود)', 'متد تخریب‌گر', 'متد کپی', 'متد تبدیل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-33', termId: 'oop-basic-1', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Destructor" چیست؟',
    options: ['متد مخرب (که هنگام نابودی شیء اجرا می‌شود)', 'متد سازنده', 'متد ساختار', 'متد ویرایش'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-34', termId: 'oop-2', chapter: Chapter.OOP,
    questionText: 'آیا می‌دانید "Visibility" در کلاس اشاره به چه دارد؟',
    options: ['سطح دسترسی (Public, Private, Protected)', 'قابلیت دیدن کد', 'رنگ کلاس', 'حجم کلاس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p12-35', termId: 'oop-0-2', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Implement" کردن یک اینترفیس به فارسی چه می‌شود؟',
    options: ['پیاده‌سازی', 'ارث‌بری', 'اجرا کردن', 'ایمپورت کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
