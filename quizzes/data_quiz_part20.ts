
import { Question, Chapter } from '../types';

export const questionsPart20: Question[] = [
  {
    id: 'q-p20-1', termId: 'dev-scaffolding', chapter: Chapter.GENERAL,
    questionText: 'مفهوم Scaffolding در توسعه نرم‌افزار چیست؟',
    options: ['نصب ویندوز', 'تولید خودکار ساختار اولیه کد و فایل‌ها برای شروع سریع پروژه', 'پاک کردن کد', 'طراحی گرافیکی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p20-2', termId: 'dev-scaffolding', chapter: Chapter.GENERAL,
    questionText: 'کدام ابزار لاراول نمونه‌ای از Scaffolding است؟',
    options: ['Breeze / Jetstream', 'Eloquent', 'Blade', 'Collection'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p20-3', termId: 'dev-boilerplate', chapter: Chapter.GENERAL,
    questionText: 'تفاوت Boilerplate و Scaffolding چیست؟',
    options: ['Scaffolding ابزاری است که کد تولید می‌کند، Boilerplate خودِ کدِ تکراری و کلیشه‌ای است', 'تفاوتی ندارند', 'Boilerplate ویروس است', 'Scaffolding قدیمی است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p20-4', termId: 'dev-bootstrapping', chapter: Chapter.GENERAL,
    questionText: 'فرآیند Bootstrapping در لاراول چه کاری انجام می‌دهد؟',
    options: ['طراحی قالب با CSS', 'بارگذاری اولیه سرویس‌ها، محیط و تنظیمات قبل از پردازش درخواست', 'نصب دیتابیس', 'دانلود پکیج'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p20-5', termId: 'js-polyfill', chapter: Chapter.GENERAL,
    questionText: 'چرا از Polyfill در جاوااسکریپت استفاده می‌کنیم؟',
    options: ['برای پر کردن سوراخ‌های امنیتی', 'برای اضافه کردن قابلیت‌های مدرن به مرورگرهای قدیمی که آن را پشتیبانی نمی‌کنند', 'برای زیبایی سایت', 'برای فشرده‌سازی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p20-6', termId: 'js-transpiler', chapter: Chapter.GENERAL,
    questionText: 'ابزار Babel در اکوسیستم JS یک ..... است.',
    options: ['Compiler', 'Transpiler (تبدیل کد مدرن به کد قدیمی‌تر)', 'Interpreter', 'Database'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p20-7', termId: 'js-debounce', chapter: Chapter.GENERAL,
    questionText: 'تکنیک Debouncing در کادر جستجو (Search Input) چه مزیتی دارد؟',
    options: ['ارسال درخواست به سرور با هر دکمه‌ای که فشرده می‌شود', 'جلوگیری از ارسال رگباری درخواست‌ها و ارسال فقط پس از توقف تایپ کاربر', 'افزایش سرعت تایپ', 'حذف هیستوری'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p20-8', termId: 'sec-obfuscation', chapter: Chapter.GENERAL,
    questionText: 'هدف از Obfuscation کد چیست؟',
    options: ['افزایش سرعت اجرا', 'ناخوانا کردن کد برای انسان جهت محافظت از مالکیت معنوی (بدون تغییر عملکرد)', 'رمزنگاری دوطرفه', 'کاهش حجم'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p20-9', termId: 'lar-stub-concept', chapter: Chapter.LARAVEL_CORE,
    questionText: 'فایل‌های .stub در لاراول برای چه کاری هستند؟',
    options: ['فایل‌های موقت', 'قالب‌هایی که دستورات make (مثل make:controller) برای تولید فایل از آن‌ها استفاده می‌کنند', 'فایل‌های خطا', 'دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  }
];
