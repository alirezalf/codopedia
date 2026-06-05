
import { Question, Chapter } from '../types';

export const questionsPart16: Question[] = [
  // ================= TERMINOLOGY: PHP & CLEAN CODE =================
  {
    id: 'q-p16-1', termId: 'basic-spaghetti', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Spaghetti Code" به چه کدی گفته می‌شود؟',
    options: ['کد درهم و پیچیده که جریان منطقی مشخصی ندارد', 'کد خوشمزه', 'کد کوتاه', 'کد ماژولار'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-2', termId: 'basic-dry', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Code Duplication" یعنی چه؟',
    options: ['تکرار کد (کپی پیست کردن منطق یکسان در چند جا)', 'کدنویسی دوتایی', 'کد بهینه', 'کد حذف شده'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-3', termId: 'basic-cleancode', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Readability" در کد یعنی چه؟',
    options: ['خوانایی (چقدر راحت دیگران می‌توانند کد را بفهمند)', 'سرعت اجرا', 'حجم فایل', 'امنیت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-4', termId: 'basic-refactor', chapter: Chapter.OOP,
    questionText: 'آیا می‌دانید "Legacy Code" چیست؟',
    options: ['کد قدیمی که معمولاً تست ندارد و نگهداری آن سخت است', 'کد جدید', 'کد قانونی', 'کد سریع'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-5', termId: 'basic-new-magicnum', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Magic String" چیست؟',
    options: ['رشته متنی خاص که مستقیماً در کد استفاده شده بدون اینکه در متغیر یا ثابت تعریف شود', 'رشته جادویی', 'رشته رمزنگاری', 'رشته خالی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-6', termId: 'basic-new-early', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Early Return" (یا Guard Clause) یعنی چه؟',
    options: ['بازگشت سریع از تابع در صورت عدم برقرار بودن شرایط (برای جلوگیری از if های تو در تو)', 'بازگشت به عقب', 'شروع سریع', 'حذف تابع'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-7', termId: 'basic-new-dto', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Type Safety" یعنی چه؟',
    options: ['ایمنی نوع داده (تضمین اینکه متغیرها نوع داده صحیح داشته باشند)', 'ایمنی سرور', 'امنیت کد', 'نوع متغیر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-8', termId: 'basic-stack-heap', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Memory Leak" به فارسی چه می‌شود؟',
    options: ['نشت حافظه (اشغال ماندن رم توسط اشیائی که دیگر استفاده نمی‌شوند)', 'کمبود حافظه', 'حافظه پرسرعت', 'خطای حافظه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-9', termId: 'oop-basic-2', chapter: Chapter.OOP,
    questionText: 'آیا می‌دانید "Dependency Management" چیست؟',
    options: ['مدیریت وابستگی‌ها (استفاده از ابزارهایی مثل Composer برای نصب کتابخانه‌ها)', 'مدیریت دیتابیس', 'مدیریت فایل', 'مدیریت سرور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-10', termId: 'oop-basic-7', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Autoloading" در PHP یعنی چه؟',
    options: ['بارگذاری خودکار کلاس‌ها در لحظه نیاز (بدون require دستی)', 'لود کردن سایت', 'رفرش خودکار', 'نصب خودکار'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-11', termId: 'oop-1', chapter: Chapter.OOP,
    questionText: 'اصطلاح "State" در شی‌گرایی به چه معناست؟',
    options: ['وضعیت (داده‌های ذخیره شده در پراپرتی‌های یک شیء)', 'ایالت', 'کشور', 'ثابت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-12', termId: 'oop-1', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Behavior" در شی‌گرایی اشاره به چه دارد؟',
    options: ['رفتار (متدها و کارهایی که شیء می‌تواند انجام دهد)', 'اخلاق', 'رنگ', 'سرعت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-13', termId: 'oop-0-1', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Tightly Coupled" یعنی چه؟',
    options: ['اجزای سیستم به شدت به هم وابسته‌اند (تغییر یکی باعث خرابی دیگری می‌شود)', 'اجزا مستقل‌اند', 'کد تمیز است', 'کد کوتاه است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-14', termId: 'oop-0-1', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Decoupling" یعنی چه؟',
    options: ['کاهش وابستگی بین اجزا (جدا کردن آن‌ها برای مستقل شدن)', 'اتصال اجزا', 'حذف اجزا', 'ترکیب اجزا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-15', termId: 'cs-comp-inter', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Runtime" به چه زمانی اشاره دارد؟',
    options: ['زمان اجرا (وقتی برنامه در حال کار کردن است)', 'زمان کامپایل', 'زمان نوشتن کد', 'زمان طراحی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-16', termId: 'cs-comp-inter', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Compile Time" به چه زمانی اشاره دارد؟',
    options: ['زمان ترجمه کد به زبان ماشین (قبل از اجرا)', 'زمان اجرا', 'زمان نصب', 'زمان دانلود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-17', termId: 'basic-new-immutable', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Side Effect" در توابع یعنی چه؟',
    options: ['تغییراتی که تابع در دنیای بیرون از خود ایجاد می‌کند (مثل تغییر متغیر گلوبال یا چاپ در خروجی)', 'اثر جانبی دارو', 'خطای تابع', 'خروجی تابع'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-18', termId: 'cs-functional', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Pure Function" چیست؟',
    options: ['تابعی که خروجی‌اش فقط به ورودی وابسته است و Side Effect ندارد', 'تابع خالی', 'تابع اصلی', 'تابع استاتیک'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-19', termId: 'cs-big-o', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Bottleneck" در پرفورمنس یعنی چه؟',
    options: ['گلوگاه (بخشی از سیستم که کندترین سرعت را دارد و کل سیستم را معطل می‌کند)', 'بطری آب', 'سرعت بالا', 'پهنای باند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-20', termId: 'cs-big-o', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Optimization" یعنی چه؟',
    options: ['بهینه‌سازی (بهبود کارایی و مصرف منابع)', 'طراحی', 'تست', 'دیباگ'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-21', termId: 'basic-new-fluent', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Method Chaining" یعنی چه؟',
    options: ['زنجیر کردن متدها (صدا زدن پشت سر هم متدها روی یک شیء)', 'حذف متد', 'کپی متد', 'تغییر نام متد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-22', termId: 'oop-basic-4', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Higher-Order Function" چیست؟',
    options: ['تابعی که یک تابع دیگر را به عنوان ورودی می‌گیرد یا خروجی می‌دهد', 'تابع بزرگ', 'تابع کلاس', 'تابع اصلی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-23', termId: 'oop-basic-5', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Lazy Evaluation" یعنی چه؟',
    options: ['محاسبه مقدار فقط در زمانی که واقعاً به آن نیاز است (نه زودتر)', 'تنبلی سیستم', 'محاسبه غلط', 'محاسبه سریع'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-24', termId: 'oop-new-6', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Strict Typing" به فارسی چه می‌شود؟',
    options: ['نوع‌دهی سخت‌گیرانه', 'تایپ سریع', 'تایپ استاندارد', 'بدون تایپ'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-25', termId: 'oop-new-6', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Dynamic Typing" (مثل PHP) یعنی چه؟',
    options: ['نوع متغیرها در زمان اجرا تعیین می‌شود و قابل تغییر است', 'نوع متغیر ثابت است', 'نوع متغیر مهم نیست', 'بدون متغیر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-26', termId: 'oop-new-6', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Static Typing" (مثل Java) یعنی چه؟',
    options: ['نوع متغیرها باید در زمان نوشتن کد مشخص شود و ثابت است', 'نوع متغیر تغییر می‌کند', 'نوع متغیر داینامیک است', 'متغیر استاتیک'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-27', termId: 'oop-0-4', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Horizontal Reuse" اشاره به چه قابلیتی دارد؟',
    options: ['استفاده مجدد کد بین کلاس‌های نامرتبط (مثل استفاده از Trait)', 'ارث‌بری', 'اینترفیس', 'کپی پیست'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-28', termId: 'oop-0-3', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Concrete Class" چیست؟',
    options: ['کلاس واقعی و کامل که می‌توان از آن نمونه ساخت (برعکس Abstract)', 'کلاس سیمانی', 'کلاس سخت', 'کلاس پایه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-29', termId: 'pat-1', chapter: Chapter.PATTERNS,
    questionText: 'اصطلاح "Global State" چرا بد است؟',
    options: ['چون وضعیت برنامه در همه جا قابل تغییر است و ردیابی باگ سخت می‌شود', 'چون حافظه می‌گیرد', 'چون سرعت کم می‌شود', 'چون ساده است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-30', termId: 'sol-5', chapter: Chapter.SOLID,
    questionText: 'اصطلاح "Inversion of Control" (IoC) یعنی چه؟',
    options: ['واگذاری کنترل جریان برنامه (مثل ساخت اشیاء) به فریم‌ورک یا کانتینر', 'کنترل معکوس', 'کنترل کاربر', 'بدون کنترل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-31', termId: 'basic-new-dto', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Payload" در انتقال داده چیست؟',
    options: ['بار مفید (داده اصلی که قرار است منتقل شود، جدا از هدرها)', 'پول پرداخت شده', 'سربار', 'خطا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-32', termId: 'basic-spaghetti', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Maintenance" در نرم‌افزار یعنی چه؟',
    options: ['نگهداری و تعمیر (اصلاح باگ‌ها و بهبود کد پس از انتشار)', 'ساخت اولیه', 'طراحی', 'فروش'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-33', termId: 'basic-refactor', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Code Smell" به چه معناست؟',
    options: ['نشانه‌ای در کد که احتمالا حاکی از یک مشکل طراحی عمیق‌تر است (بوی بد کد)', 'بوی سوختگی', 'کد خراب', 'ارور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-34', termId: 'oop-new-4', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Reference Counting" در PHP برای چیست؟',
    options: ['سیستم مدیریت حافظه که می‌شمارد چند متغیر به یک شیء اشاره دارند (Garbage Collection)', 'شمردن خطوط', 'رفرنس دادن', 'شمردن فایل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p16-35', termId: 'oop-basic-2', chapter: Chapter.OOP,
    questionText: 'اصطلاح "Vendor Lock-in" یعنی چه؟',
    options: ['وابستگی شدید به یک سرویس‌دهنده یا ابزار خاص که مهاجرت را سخت می‌کند', 'قفل کردن فروشنده', 'خرید لایسنس', 'امنیت بالا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
