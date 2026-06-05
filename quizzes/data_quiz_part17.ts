
import { Question, Chapter } from '../types';

export const questionsPart17: Question[] = [
  // ================= TERMINOLOGY: FRONTEND & DEVOPS =================
  {
    id: 'q-p17-1', termId: 'js-dom', chapter: Chapter.GENERAL,
    questionText: 'آیا می‌دانید اصطلاح "DOM Manipulation" یعنی چه؟',
    options: ['تغییر ساختار یا محتوای صفحه وب توسط جاوااسکریپت (دستکاری DOM)', 'طراحی سایت', 'هک کردن', 'لود کردن صفحه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-2', termId: 'js-spa', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Client-Side Rendering" (CSR) به چه معناست؟',
    options: ['رندر شدن محتوای صفحه در مرورگر کاربر (توسط JS)', 'رندر در سرور', 'رندر تصویر', 'بدون رندر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-3', termId: 'gen-ssr', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Server-Side Rendering" (SSR) یعنی چه؟',
    options: ['تولید HTML کامل در سرور و ارسال آن به مرورگر (بهتر برای SEO)', 'تولید در مرورگر', 'تولید فایل', 'تولید عکس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-4', termId: 'gen-new-cors', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Cross-Origin" یعنی چه؟',
    options: ['درخواستی که از یک دامین به دامین متفاوت ارسال شود', 'درخواست داخلی', 'درخواست امن', 'درخواست سریع'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-5', termId: 'gen-ui-ux', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Responsive Design" به فارسی چه می‌شود؟',
    options: ['طراحی واکنش‌گرا (سایت در موبایل و دسکتاپ خوب دیده شود)', 'طراحی زیبا', 'طراحی سریع', 'طراحی فلت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-6', termId: 'js-async', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Non-Blocking I/O" یعنی چه؟',
    options: ['عملیات ورودی/خروجی که برنامه را متوقف نمی‌کند (آسنکرون)', 'مسدود کردن پورت', 'ورودی نامعتبر', 'خروجی سریع'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-7', termId: 'js-promise', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Callback Hell" چیست؟',
    options: ['تودرتو شدن بیش از حد کالبک‌ها که خوانایی کد را از بین می‌برد', 'تابع جهنمی', 'خطای کالبک', 'کد سریع'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-8', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Latency" در شبکه یعنی چه؟',
    options: ['تاخیر (زمان رفت و برگشت اطلاعات)', 'پهنای باند', 'قطعی', 'سرعت دانلود'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-9', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Bandwidth" یعنی چه؟',
    options: ['پهنای باند (حجم داده قابل انتقال در واحد زمان)', 'تاخیر', 'وای فای', 'فرکانس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-10', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Throughput" چیست؟',
    options: ['نرخ واقعی انتقال داده موفق در شبکه', 'پهنای باند نظری', 'سرعت هارد', 'تعداد کاربر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-11', termId: 'gen-devops-iaac', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Provisioning" در DevOps یعنی چه؟',
    options: ['آماده‌سازی و راه‌اندازی زیرساخت (سرور، شبکه)', 'نصب نرم‌افزار', 'بکاپ گیری', 'مانیتورینگ'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-12', termId: 'gen-new-cicd', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Build Pipeline" چیست؟',
    options: ['مراحل متوالی خودکار برای تبدیل کد به محصول قابل اجرا (کامپایل، تست، پکیج)', 'لوله کشی', 'خط اینترنت', 'مسیر فایل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-13', termId: 'gen-docker-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Orchestration" (مثل Kubernetes) یعنی چه؟',
    options: ['مدیریت، هماهنگی و زمان‌بندی خودکار تعداد زیادی کانتینر', 'اجرای موسیقی', 'ساخت داکر', 'نصب لینوکس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-14', termId: 'server-nginx', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Load Balancer" به فارسی چه می‌شود؟',
    options: ['توزیع‌کننده بار (پخش کردن ترافیک بین چند سرور)', 'سرور تعادل', 'سنگین کننده', 'مدیریت فایل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-15', termId: 'gen-scale', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "High Availability" (HA) یعنی چه؟',
    options: ['دسترس‌پذیری بالا (سیستم همیشه آنلاین باشد و دان نشود)', 'سرعت بالا', 'امنیت بالا', 'قیمت بالا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-16', termId: 'gen-scale', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Failover" چیست؟',
    options: ['سوییچ خودکار به سرور یدکی در صورت خرابی سرور اصلی', 'شکست پروژه', 'پایان کار', 'ریست شدن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-17', termId: 'gen-net-cdn', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Edge Server" در CDN یعنی چه؟',
    options: ['سروری که در لبه شبکه و نزدیک‌ترین نقطه به کاربر قرار دارد', 'سرور مرکزی', 'سرور قدیمی', 'سرور خراب'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-18', termId: 'gen-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Production Environment" چیست؟',
    options: ['محیط واقعی که کاربران نهایی از آن استفاده می‌کنند (لایو)', 'محیط تست', 'محیط توسعه', 'محیط لوکال'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-19', termId: 'gen-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Staging Environment" چیست؟',
    options: ['محیط شبیه‌سازی شده دقیقاً مثل پروداکشن برای تست نهایی قبل از انتشار', 'محیط لوکال', 'محیط اصلی', 'محیط طراحی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-20', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Uptime" یعنی چه؟',
    options: ['مدت زمانی که سیستم روشن و در دسترس بوده است', 'زمان بالا آمدن', 'زمان دانلود', 'زمان آپدیت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-21', termId: 'gen-new-techdebt', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Deprecation Warning" چیست؟',
    options: ['هشداری که می‌گوید این ویژگی در آینده حذف می‌شود، جایگزین پیدا کنید', 'خطای سرور', 'هشدار امنیتی', 'هشدار سرعت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-22', termId: 'gen-api-rest', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Payload" در ریکوئست HTTP یعنی چه؟',
    options: ['بدنه درخواست (Body) که حاوی داده‌های ارسالی است', 'هدر درخواست', 'آدرس درخواست', 'نوع درخواست'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-23', termId: 'gen-agile', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Backlog" در اسکرام چیست؟',
    options: ['لیست کارهایی که باید در پروژه انجام شوند (انبار کارها)', 'کارهای انجام شده', 'باگ‌های سیستم', 'لاگ سرور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-24', termId: 'gen-agile', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Stakeholder" در پروژه یعنی چه؟',
    options: ['ذینفع (هر کسی که در پروژه منفعت یا اثر دارد، مثل مشتری، مدیر، تیم)', 'سهامدار', 'برنامه‌نویس', 'مدیر پروژه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-25', termId: 'gen-ui-ux', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Mockup" در طراحی چیست؟',
    options: ['طرح گرافیکی اولیه و غیرقابل تعامل از ظاهر برنامه', 'کد برنامه', 'محصول نهایی', 'تست برنامه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-26', termId: 'gen-ui-ux', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Accessibility" (a11y) در وب یعنی چه؟',
    options: ['قابلیت دسترسی (قابل استفاده بودن سایت برای افراد دارای معلولیت)', 'دسترسی ادمین', 'سرعت سایت', 'امنیت سایت'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-27', termId: 'gen-new-semver', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Changelog" چیست؟',
    options: ['لیست تغییرات اعمال شده در هر نسخه از نرم‌افزار', 'لیست باگ‌ها', 'لیست کاربران', 'لیست فایل‌ها'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-28', termId: 'gen-git-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Pull Request" (PR) یعنی چه؟',
    options: ['درخواست برای ادغام تغییرات شاخه شما با شاخه اصلی (همراه با بازبینی کد)', 'درخواست دانلود', 'درخواست پول', 'درخواست حذف'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-29', termId: 'gen-linux-perm', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Daemon" در لینوکس چیست؟',
    options: ['برنامه‌ای که در پس‌زمینه (Background) اجرا می‌شود و سرویس می‌دهد', 'ویروس', 'کاربر روت', 'فایل سیستمی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p17-30', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Canonical URL" برای چیست؟',
    options: ['مشخص کردن نسخه اصلی یک صفحه برای جلوگیری از مشکل محتوای تکراری در SEO', 'آدرس کوتاه', 'آدرس امن', 'آدرس عکس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
