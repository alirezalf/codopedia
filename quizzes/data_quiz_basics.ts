
import { Question, Chapter } from '../types';

export const basicQuestions: Question[] = [
  // ================= CHAPTER 1: OOP Basics =================
  {
    id: 'q-cs-1-1', termId: 'cs-high-low', chapter: Chapter.OOP,
    questionText: 'کدام گزینه ویژگی اصلی زبان‌های سطح پایین است؟',
    options: ['نزدیکی به زبان انسان', 'مدیریت حافظه خودکار', 'دسترسی مستقیم به سخت‌افزار', 'عدم نیاز به کامپایل'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-cs-1-2', termId: 'cs-high-low', chapter: Chapter.OOP,
    questionText: 'زبان Assembly یک زبان ..... است.',
    options: ['سطح بالا', 'سطح پایین', 'مفسری', 'شی‌گرا'],
    correctOptionIndex: 1, type: 'fill-blank'
  },
  {
    id: 'q-cs-1-3', termId: 'cs-high-low', chapter: Chapter.OOP,
    questionText: 'کدام زبان سطح بالا محسوب می‌شود؟',
    options: ['Machine Code', 'Assembly', 'Binary', 'PHP'],
    correctOptionIndex: 3, type: 'multiple-choice'
  },
  {
    id: 'q-cs-2-1', termId: 'cs-comp-inter', chapter: Chapter.OOP,
    questionText: 'تفاوت اصلی کامپایلر و مفسر چیست؟',
    options: ['مفسر کل کد را یکجا ترجمه می‌کند.', 'کامپایلر کل کد را یکجا ترجمه می‌کند.', 'مفسر سریع‌تر اجرا می‌شود.', 'کامپایلر خط به خط اجرا می‌کند.'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-cs-2-2', termId: 'cs-comp-inter', chapter: Chapter.OOP,
    questionText: 'کدام زبان معمولاً مفسری (Interpreted) است؟',
    options: ['C++', 'Go', 'Python', 'C'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-cs-3-1', termId: 'cs-stack-heap', chapter: Chapter.OOP,
    questionText: 'متغیرهای محلی (Local) در کجا ذخیره می‌شوند؟',
    options: ['Heap', 'Stack', 'Hard Disk', 'Database'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-cs-3-2', termId: 'cs-stack-heap', chapter: Chapter.OOP,
    questionText: 'دسترسی به کدام حافظه سریع‌تر است؟',
    options: ['Heap', 'Stack', 'SSD', 'HDD'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-cs-3-3', termId: 'cs-stack-heap', chapter: Chapter.OOP,
    questionText: 'اشیاء (Objects) بزرگ معمولاً در ..... ذخیره می‌شوند.',
    options: ['Stack', 'Heap', 'CPU Register', 'Cache'],
    correctOptionIndex: 1, type: 'fill-blank'
  },
  {
    id: 'q-oop-1-1', termId: 'oop-1', chapter: Chapter.OOP,
    questionText: 'رابطه کلاس و شیء چیست؟',
    options: ['کلاس نمونه‌ای از شیء است', 'شیء قالبی برای کلاس است', 'کلاس قالب است و شیء نمونه ساخته شده', 'تفاوتی ندارند'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-oop-1-2', termId: 'oop-1', chapter: Chapter.OOP,
    questionText: 'برای ساختن یک شیء جدید از کلاس از کلیدواژه ..... استفاده می‌کنیم.',
    options: ['make', 'create', 'new', 'build'],
    correctOptionIndex: 2, type: 'fill-blank'
  },
  {
    id: 'q-oop-2-1', termId: 'oop-2', chapter: Chapter.OOP,
    questionText: 'کدام سطح دسترسی "فقط درون خود کلاس" را مجاز می‌کند؟',
    options: ['public', 'protected', 'private', 'static'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-oop-4-1', termId: 'oop-4', chapter: Chapter.OOP,
    questionText: 'چندریختی (Polymorphism) به چه معناست؟',
    options: ['چند کلاس با یک نام', 'یک متد با رفتارهای متفاوت در کلاس‌های فرزند', 'ارث‌بری چندگانه', 'هیچکدام'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-oop-abs-1', termId: 'oop-0-3', chapter: Chapter.OOP,
    questionText: 'تفاوت اصلی Abstract Class و Interface چیست؟',
    options: ['اینترفیس می‌تواند متد با بدنه داشته باشد', 'کلاس انتزاعی می‌تواند متد با بدنه (کد اجرایی) داشته باشد', 'هیچ تفاوتی ندارند', 'کلاس انتزاعی نمی‌تواند ارث‌بری شود'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-oop-trait-1', termId: 'oop-0-4', chapter: Chapter.OOP,
    questionText: 'Trait ها در PHP برای حل چه مشکلی ایجاد شدند؟',
    options: ['کند بودن PHP', 'عدم پشتیبانی از ارث‌بری چندگانه (Multiple Inheritance)', 'مشکل حافظه', 'مدیریت خطا'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // ================= CHAPTER 2: SOLID =================
  {
    id: 'q-sol-1-1', termId: 'sol-1', chapter: Chapter.SOLID,
    questionText: 'SRP مخفف چیست؟',
    options: ['Simple Route Path', 'Single Responsibility Principle', 'Safe Return Policy', 'Static Role Provider'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-sol-1-2', termId: 'sol-1', chapter: Chapter.SOLID,
    questionText: 'اگر یک کلاس هم لاگین کند و هم گزارش چاپ کند، کدام اصل نقض شده است؟',
    options: ['OCP', 'LSP', 'SRP', 'DIP'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-sol-2-1', termId: 'sol-2', chapter: Chapter.SOLID,
    questionText: 'اصل Open/Closed (OCP) بیان می‌کند:',
    options: ['کد باید برای تغییر باز و برای توسعه بسته باشد', 'کد باید برای توسعه باز و برای تغییر بسته باشد', 'کد باید همیشه باز باشد', 'کد باید همیشه بسته باشد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-sol-3-1', termId: 'sol-3', chapter: Chapter.SOLID,
    questionText: 'اصل Liskov Substitution (LSP) چه چیزی را تضمین می‌کند؟',
    options: ['فرزندان بتوانند جایگزین پدر شوند بدون خرابی برنامه', 'کدها کوتاه باشند', 'متغیرها نوع داده داشته باشند', 'اینترفیس‌ها جدا شوند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-sol-4-1', termId: 'sol-4', chapter: Chapter.SOLID,
    questionText: 'اصل Interface Segregation (ISP) مخالف چه چیزی است؟',
    options: ['اینترفیس‌های کوچک و تخصصی', 'اینترفیس‌های بزرگ و همه‌کاره (God Interfaces)', 'ارث‌بری', 'استفاده از کلاس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-sol-5-1', termId: 'sol-5', chapter: Chapter.SOLID,
    questionText: 'طبق DIP، ماژول‌های سطح بالا باید به ..... وابسته باشند.',
    options: ['جزئیات', 'ماژول‌های سطح پایین', 'انتزاعیات (Abstractions)', 'دیتابیس'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-sol-5-2', termId: 'sol-5', chapter: Chapter.SOLID,
    questionText: 'تزریق وابستگی (Dependency Injection) راهکاری برای اجرای کدام اصل SOLID است؟',
    options: ['SRP', 'OCP', 'LSP', 'DIP'],
    correctOptionIndex: 3, type: 'multiple-choice'
  },

  // ================= CHAPTER 3: PATTERNS =================
  {
    id: 'q-pat-1-1', termId: 'pat-1', chapter: Chapter.PATTERNS,
    questionText: 'ویژگی اصلی الگوی Singleton چیست؟',
    options: ['ساخت چندین نمونه از کلاس', 'ارث‌بری چندگانه', 'تضمین ساخت تنها یک نمونه از کلاس', 'حذف کلاس‌های اضافی'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-pat-1-2', termId: 'pat-1', chapter: Chapter.PATTERNS,
    questionText: 'در Singleton، متد سازنده (Constructor) باید چه سطح دسترسی داشته باشد؟',
    options: ['Public', 'Private', 'Protected', 'Static'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-pat-2-1', termId: 'pat-2', chapter: Chapter.PATTERNS,
    questionText: 'هدف الگوی Factory چیست؟',
    options: ['ساخت اشیاء بدون درگیر کردن کلاینت با منطق ساخت', 'حذف کلاس‌ها', 'اتصال به دیتابیس', 'مدیریت خطا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-pat-3-1', termId: 'pat-3', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Repository چه لایه‌ای را ایزوله می‌کند؟',
    options: ['لایه دسترسی به داده (Data Access)', 'لایه نمایش', 'لایه روتینگ', 'لایه میدلور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-pat-st-1', termId: 'pat-new-strategy', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Strategy امکان تعویض ..... را در زمان اجرا می‌دهد.',
    options: ['دیتابیس', 'الگوریتم یا رفتار', 'نام متغیر', 'سرور'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-pat-dec-1', termId: 'pat-new-decorator', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Decorator چه کاربردی دارد؟',
    options: ['کاهش سایز کد', 'افزودن قابلیت جدید به شیء بدون تغییر کلاس اصلی', 'حذف متدهای اضافی', 'ارث‌بری استاتیک'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-pat-adp-1', termId: 'pat-new-adapter', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Adapter مانند یک ..... عمل می‌کند.',
    options: ['پل', 'مبدل رابط', 'فیلتر', 'کارخانه'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-pat-obs-1', termId: 'pat-new-observer', chapter: Chapter.PATTERNS,
    questionText: 'در الگوی Observer، وقتی Subject تغییر می‌کند، چه اتفاقی می‌افتد؟',
    options: ['هیچ اتفاقی نمی‌افتد', 'فقط یک Observer خبردار می‌شود', 'همه Observer های ثبت‌شده متد update شان صدا زده می‌شود', 'برنامه کرش می‌کند'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-pat-fac-1', termId: 'pat-2', chapter: Chapter.PATTERNS,
    questionText: 'الگوی Facade (نما) چه چیزی ارائه می‌دهد؟',
    options: ['یک رابط ساده شده برای یک سیستم پیچیده', 'یک کپی از کلاس', 'دسترسی مستقیم به دیتابیس', 'امنیت بیشتر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
