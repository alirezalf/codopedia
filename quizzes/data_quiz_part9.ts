
import { Question, Chapter } from '../types';

export const questionsPart9: Question[] = [
  // ================= CHAPTER 7: GENERAL & JS & DEVOPS =================
  {
    id: 'q-p9-1', termId: 'js-eventloop', chapter: Chapter.GENERAL,
    questionText: 'Event Loop در جاوااسکریپت چه وظیفه‌ای دارد؟',
    options: ['حلقه تکرار for', 'مدیریت اجرای کدهای غیرهمگام (Async) و انتقال آن‌ها از صف Callback به Stack اجرا', 'مدیریت رویدادهای موس', 'کامپایل کد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-2', termId: 'js-promise', chapter: Chapter.GENERAL,
    questionText: 'تفاوت Promise.all و Promise.race چیست؟',
    options: ['all منتظر همه می‌ماند، race منتظر اولین نتیجه (چه خطا چه موفقیت) می‌ماند', 'race سریعتر است', 'all خطا را نادیده می‌گیرد', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p9-3', termId: 'js-async', chapter: Chapter.GENERAL,
    questionText: 'کلمات کلیدی async/await در JS چه کاری می‌کنند؟',
    options: ['کد را سریع می‌کنند', 'سینتکس Promise ها را شبیه به کد همگام (Synchronous) و خوانا می‌کنند', 'کد را در ترد جدا اجرا می‌کنند', 'برای حلقه هستند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-4', termId: 'gen-new-cors', chapter: Chapter.GENERAL,
    questionText: 'درخواست Preflight در CORS چیست؟',
    options: ['پرواز هواپیما', 'یک درخواست OPTIONS که مرورگر قبل از درخواست اصلی (مثل PUT/DELETE) می‌فرستد تا اجازه سرور را چک کند', 'درخواست سریع', 'درخواست بدون هدر'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-5', termId: 'gen-git-1', chapter: Chapter.GENERAL,
    questionText: 'دستور git cherry-pick چه می‌کند؟',
    options: ['یک کامیت خاص را از یک برنچ دیگر برداشته و روی برنچ فعلی اعمال می‌کند', 'میوه می‌چیند', 'برنچ را پاک می‌کند', 'تاریخچه را ریست می‌کند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p9-6', termId: 'gen-git-1', chapter: Chapter.GENERAL,
    questionText: 'تفاوت git reset و git revert چیست؟',
    options: ['reset تاریخچه را پاک می‌کند (خطرناک)، revert یک کامیت جدید می‌سازد که تغییرات قبلی را خنثی می‌کند (امن)', 'revert فایل را پاک می‌کند', 'reset برای سرور است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p9-7', termId: 'gen-docker-2', chapter: Chapter.GENERAL,
    questionText: 'در داکر، لایه‌ها (Layers) چه ویژگی دارند؟',
    options: ['هر دستور در Dockerfile یک لایه Read-only می‌سازد که کش می‌شود', 'لایه‌ها فایل متنی هستند', 'لایه‌ها پاک می‌شوند', 'مفهوم شبکه است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p9-8', termId: 'gen-docker-net', chapter: Chapter.GENERAL,
    questionText: 'برای ارتباط دو کانتینر در داکر کامپوز، از چه آدرسی استفاده می‌کنیم؟',
    options: ['IP لوکال هاست', 'نام سرویس (Service Name) تعریف شده در فایل yaml', 'آدرس گوگل', 'نمی‌توانند ارتباط بگیرند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-9', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'هدر HTTP با نام ETag برای چه منظوری است؟',
    options: ['کش کردن (Caching) و تشخیص تغییر محتوا', 'امنیت', 'لاگین', 'فشرده سازی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p9-10', termId: 'gen-6', chapter: Chapter.GENERAL,
    questionText: 'حمله SQL Injection کور (Blind SQLi) چیست؟',
    options: ['هکر نابیناست', 'سرور هیچ دیتایی را مستقیم برنمی‌گرداند، هکر با سوالات بله/خیر (True/False) و زمان پاسخ دیتابیس را استخراج می‌کند', 'تزریق ساده', 'پاک کردن دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-11', termId: 'gen-new-sess', chapter: Chapter.GENERAL,
    questionText: 'فلگ HttpOnly در کوکی چه امنیتی ایجاد می‌کند؟',
    options: ['کوکی فقط در HTTPS ارسال شود', 'جاوااسکریپت (document.cookie) نتواند به کوکی دسترسی پیدا کند (جلوگیری از سرقت کوکی با XSS)', 'کوکی رمزنگاری شود', 'کوکی فقط خواندنی شود'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-12', termId: 'gen-new-sess', chapter: Chapter.GENERAL,
    questionText: 'فلگ Secure در کوکی یعنی چه؟',
    options: ['کوکی رمز دارد', 'کوکی فقط و فقط از طریق کانال امن HTTPS ارسال شود', 'کوکی بزرگ است', 'کوکی قفل شده'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-13', termId: 'server-nginx', chapter: Chapter.GENERAL,
    questionText: 'تفاوت Nginx و Apache در معماری چیست؟',
    options: ['Apache مبتنی بر Process/Thread است (سنگین)، Nginx مبتنی بر Event-Driven و Async است (سبک و سریع برای کانکشن‌های زیاد)', 'Apache سریعتر است', 'Nginx فقط برای لینوکس است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p9-14', termId: 'server-reverse-proxy', chapter: Chapter.GENERAL,
    questionText: 'Reverse Proxy چیست؟',
    options: ['پروکسی برای هکرها', 'سروری که جلوی سرورهای اصلی می‌نشیند و درخواست‌های کلاینت را توزیع می‌کند (امنیت، لود بالانسینگ، کش)', 'فیلتر شکن', 'مودم'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-15', termId: 'gen-linux-cron', chapter: Chapter.GENERAL,
    questionText: 'فرمت * * * * * در Cron Job یعنی چه؟',
    options: ['اجرا هر روز', 'اجرا هر ساعت', 'اجرا هر دقیقه', 'اجرا هر ثانیه'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p9-16', termId: 'gen-linux-pipe', chapter: Chapter.GENERAL,
    questionText: 'علامت پایپ (|) در ترمینال لینوکس چه می‌کند؟',
    options: ['دو دستور را همزمان اجرا می‌کند', 'خروجی دستور اول را به عنوان ورودی به دستور دوم می‌دهد', 'ارور می‌دهد', 'فایل می‌سازد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-17', termId: 'gen-scale', chapter: Chapter.GENERAL,
    questionText: 'منظور از Vertical Scaling (Scale Up) چیست؟',
    options: ['اضافه کردن سرور جدید', 'افزایش منابع سرور فعلی (رم و CPU قوی‌تر)', 'بهینه‌سازی کد', 'استفاده از دیتابیس ابری'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-18', termId: 'gen-arch-cap', chapter: Chapter.GENERAL,
    questionText: 'قضیه CAP در سیستم‌های توزیع‌شده می‌گوید شما فقط می‌توانید ۲ تا از ۳ ویژگی را داشته باشید. آن ۳ ویژگی کدامند؟',
    options: ['Cost, Availability, Power', 'Consistency, Availability, Partition Tolerance', 'CPU, API, PHP', 'Cloud, App, Platform'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-19', termId: 'js-dom', chapter: Chapter.GENERAL,
    questionText: 'DOM چیست؟',
    options: ['Document Object Model (نمایش درختی ساختار HTML برای JS)', 'Database Of Movies', 'Disk Operating Mode', 'Download Manager'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p9-20', termId: 'js-spa', chapter: Chapter.GENERAL,
    questionText: 'SPA (Single Page Application) چگونه کار می‌کند؟',
    options: ['هر کلیک یک صفحه جدید لود می‌کند', 'صفحه یکبار لود می‌شود و محتوا با JS و API تغییر می‌کند (بدون رفرش)', 'فقط یک عکس دارد', 'سایت استاتیک است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-21', termId: 'gen-devops-iaac', chapter: Chapter.GENERAL,
    questionText: 'مفهوم IaC (Infrastructure as Code) چیست؟',
    options: ['نوشتن کد برنامه', 'مدیریت و ایجاد زیرساخت (سرور، شبکه) از طریق فایل‌های متنی و کد (مثل Terraform) به جای تنظیمات دستی', 'کد زدن در داکر', 'اینترنت کدها'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-22', termId: 'db-explain', chapter: Chapter.DATABASE,
    questionText: 'دستور EXPLAIN در SQL برای چیست؟',
    options: ['توضیح دادن کد', 'نمایش نحوه اجرای کوئری توسط دیتابیس (استفاده از ایندکس‌ها، تعداد ردیف‌های اسکن شده) برای بهینه‌سازی', 'اجرای کوئری', 'حذف کوئری'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-23', termId: 'gen-agile-sprint', chapter: Chapter.GENERAL,
    questionText: 'در متدولوژی اسکرام، Sprint چیست؟',
    options: ['دویدن سریع', 'یک بازه زمانی ثابت (معمولا ۲ هفته) برای تکمیل مجموعه‌ای از تسک‌ها', 'جلسه روزانه', 'مدیر پروژه'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-24', termId: 'gen-auth-oauth', chapter: Chapter.GENERAL,
    questionText: 'OAuth2 پروتکلی برای ..... است.',
    options: ['Authentication (احراز هویت)', 'Authorization (تفویض دسترسی)', 'Encryption', 'Database'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-25', termId: 'gen-net-dns', chapter: Chapter.GENERAL,
    questionText: 'وظیفه DNS چیست؟',
    options: ['دانلود فایل', 'تبدیل نام دامنه (google.com) به آدرس IP سرور', 'افزایش سرعت اینترنت', 'امنیت شبکه'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-26', termId: 'gen-net-cdn', chapter: Chapter.GENERAL,
    questionText: 'CDN (Content Delivery Network) چگونه سرعت را بالا می‌برد؟',
    options: ['با فشرده سازی', 'با کش کردن محتوای استاتیک (عکس، JS) در سرورهای نزدیک به موقعیت جغرافیایی کاربر', 'با ارتقای سرور', 'با حذف عکس‌ها'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-27', termId: 'gen-regex', chapter: Chapter.GENERAL,
    questionText: 'Regex (Regular Expression) برای چیست؟',
    options: ['محاسبات ریاضی', 'جستجو و تطبیق الگوهای متنی پیچیده (مثل فرمت ایمیل)', 'رنگ آمیزی متن', 'مرتب سازی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p9-28', termId: 'gen-ssr', chapter: Chapter.GENERAL,
    questionText: 'SSR (Server Side Rendering) در فریم‌ورک‌های JS مثل Next.js چه مزیتی دارد؟',
    options: ['سئو (SEO) بهتر و سرعت لود اولیه بالاتر', 'نوشتن کد کمتر', 'اجرا در مرورگر', 'عدم نیاز به سرور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p9-29', termId: 'gen-websocket', chapter: Chapter.GENERAL,
    questionText: 'تفاوت WebSocket با HTTP چیست؟',
    options: ['سوکت یک ارتباط دوطرفه و دائمی (Real-time) است، HTTP درخواست-پاسخ و قطع شدن است', 'سوکت کندتر است', 'HTTP برای چت است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p9-30', termId: 'js-typescript', chapter: Chapter.GENERAL,
    questionText: 'TypeScript چه چیزی به JavaScript اضافه می‌کند؟',
    options: ['سرعت اجرا', 'Static Typing (انواع داده ایستا) و ویژگی‌های OOP کلاسیک', 'کتابخانه‌های جدید', 'حذف CSS'],
    correctOptionIndex: 1, type: 'multiple-choice'
  }
];
