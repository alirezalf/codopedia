
import { Question, Chapter } from '../types';

export const questionsPart14: Question[] = [
  // ================= TERMINOLOGY: GENERAL / FRONT / DEVOPS =================
  {
    id: 'q-p14-1', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'مخفف HTTP چیست؟',
    options: ['HyperText Transfer Protocol', 'HyperText Transmission Process', 'High Transfer Text Protocol', 'Hybrid Text Technology Protocol'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-2', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'آیا می‌دانید "Status Code" در HTTP چیست؟',
    options: ['کد وضعیت (عددی که نتیجه درخواست را نشان می‌دهد مثل 200 یا 404)', 'رمز عبور', 'کد پستی', 'کد ملی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-3', termId: 'gen-new-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Endpoint" در API به چه معناست؟',
    options: ['نقطه پایانی (آدرس URL خاصی که سرویس را ارائه می‌دهد)', 'نقطه شروع', 'پایان برنامه', 'خطای سرور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-4', termId: 'gen-new-3', chapter: Chapter.GENERAL,
    questionText: 'مخفف REST در RESTful API چیست؟',
    options: ['Representational State Transfer', 'Remote Execution State Transfer', 'Random Event Service Technology', 'Real Easy Simple Text'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-5', termId: 'gen-new-3', chapter: Chapter.GENERAL,
    questionText: 'مخفف JSON چیست؟',
    options: ['JavaScript Object Notation', 'Java Source Object Network', 'Just Small Object Name', 'Joint System Online Network'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-6', termId: 'gen-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Version Control" به چه معناست؟',
    options: ['کنترل نسخه (سیستمی برای پیگیری تغییرات کد در طول زمان)', 'کنترل کیفیت', 'نسخه آزمایشی', 'کنترل سرور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-7', termId: 'gen-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Repository" (Repo) در گیت چیست؟',
    options: ['مخزن (محل ذخیره پروژه و تاریخچه تغییرات)', 'پوشه موقت', 'سطل زباله', 'سرور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-8', termId: 'gen-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Commit" در گیت یعنی چه؟',
    options: ['ثبت تغییرات (ذخیره یک اسنپ‌شات از وضعیت فعلی)', 'ارسال فایل', 'دانلود فایل', 'حذف فایل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-9', termId: 'gen-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Merge" در گیت یعنی چه؟',
    options: ['ادغام (ترکیب دو شاخه کد با هم)', 'جدا کردن', 'حذف کردن', 'تست کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-10', termId: 'gen-1', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Conflict" در گیت چه زمانی رخ می‌دهد؟',
    options: ['تداخل (وقتی دو نفر همزمان یک خط از یک فایل را تغییر داده باشند)', 'خطای سرور', 'قطع اینترنت', 'پاک شدن فایل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-11', termId: 'gen-2', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Container" در داکر چیست؟',
    options: ['کانتینر (محیط ایزوله اجرایی شامل برنامه و وابستگی‌هایش)', 'ظرف غذا', 'ماشین مجازی سنگین', 'هارد دیسک'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-12', termId: 'gen-2', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Image" در داکر چیست؟',
    options: ['تصویر (قالب یا الگوی غیرقابل تغییر برای ساخت کانتینر)', 'عکس پس‌زمینه', 'اسکرین‌شات', 'آیکون'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-13', termId: 'gen-new-cicd', chapter: Chapter.GENERAL,
    questionText: 'مخفف CI/CD چیست؟',
    options: ['Continuous Integration / Continuous Deployment', 'Code Integration / Code Delivery', 'Common Interface / Common Data', 'Central Intelligence / Central Data'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-14', termId: 'gen-new-cicd', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Deployment" یعنی چه؟',
    options: ['استقرار (فرآیند انتشار و راه‌اندازی نرم‌افزار روی سرور)', 'توسعه', 'تست', 'طراحی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-15', termId: 'gen-scale', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Scalability" یعنی چه؟',
    options: ['مقیاس‌پذیری (توانایی سیستم برای مدیریت افزایش بار کاری)', 'اندازه گیری', 'وزن کردن', 'سرعت بالا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-16', termId: 'gen-new-cors', chapter: Chapter.GENERAL,
    questionText: 'مخفف CORS چیست؟',
    options: ['Cross-Origin Resource Sharing', 'Computer Online Repair System', 'Code Origin Remote Server', 'Central Origin Resource Security'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-17', termId: 'js-dom', chapter: Chapter.GENERAL,
    questionText: 'مخفف DOM در مرورگر چیست؟',
    options: ['Document Object Model', 'Data Object Mode', 'Disk Operating Monitor', 'Direct Online Module'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-18', termId: 'js-spa', chapter: Chapter.GENERAL,
    questionText: 'مخفف SPA در وب چیست؟',
    options: ['Single Page Application', 'Simple Programming API', 'Server Process Access', 'Secure Protocol Auth'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-19', termId: 'gen-ssr', chapter: Chapter.GENERAL,
    questionText: 'مخفف SSR در فریم‌ورک‌ها چیست؟',
    options: ['Server-Side Rendering', 'Simple Screen Recorder', 'Super Speed Routing', 'System Security Rule'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-20', termId: 'gen-api-soap', chapter: Chapter.GENERAL,
    questionText: 'مخفف XML چیست؟',
    options: ['Extensible Markup Language', 'Extra Modern Link', 'Xenon Mark Level', 'Xylophone Music List'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-21', termId: 'gen-6', chapter: Chapter.GENERAL,
    questionText: 'مخفف SQL چیست؟',
    options: ['Structured Query Language', 'Simple Question List', 'Strong Query Logic', 'Server Queue Line'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-22', termId: 'gen-new-sess', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Cookie" در وب چیست؟',
    options: ['فایل متنی کوچک که مرورگر برای ذخیره اطلاعات کاربر نگه می‌دارد', 'شیرینی', 'ویروس', 'برنامه اجرایی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-23', termId: 'gen-new-techdebt', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Technical Debt" (بدهی فنی) یعنی چه؟',
    options: ['هزینه اضافی اصلاح کد در آینده به خاطر انتخاب راه‌حل سریع و بی‌کیفیت امروز', 'بدهی مالی شرکت', 'حقوق عقب افتاده', 'هزینه سرور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-24', termId: 'gen-agile', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Agile" در مدیریت پروژه یعنی چه؟',
    options: ['چابک (روش توسعه نرم‌افزار با تکرار سریع و انعطاف‌پذیر)', 'سریع', 'کند', 'سخت‌گیرانه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-25', termId: 'gen-agile-sprint', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Sprint" در اسکرام چیست؟',
    options: ['یک بازه زمانی مشخص (مثلا ۲ هفته) برای تکمیل لیستی از کارها', 'دویدن', 'جلسه', 'محصول نهایی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-26', termId: 'gen-ui-ux', chapter: Chapter.GENERAL,
    questionText: 'مخفف UI چیست؟',
    options: ['User Interface (رابط کاربری)', 'User Integration', 'Unique Identifier', 'Universal Index'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-27', termId: 'gen-ui-ux', chapter: Chapter.GENERAL,
    questionText: 'مخفف UX چیست؟',
    options: ['User Experience (تجربه کاربری)', 'User XML', 'Unified Exchange', 'Unknown X'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-28', termId: 'gen-new-semver', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Bug" در نرم‌افزار به چه معناست؟',
    options: ['اشکال یا خطای نرم‌افزاری', 'حشره', 'ویژگی مخفی', 'ویروس'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-29', termId: 'gen-new-semver', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Patch" در نسخه‌گذاری یعنی چه؟',
    options: ['وصله (اصلاح باگ‌های کوچک بدون تغییر ویژگی‌های اصلی)', 'نسخه جدید بزرگ', 'حذف برنامه', 'نصب اولیه'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p14-30', termId: 'gen-linux-perm', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Root" در لینوکس به چه کسی اشاره دارد؟',
    options: ['کاربر مدیر با دسترسی کامل سیستمی (Superuser)', 'ریشه درخت', 'پوشه خانگی', 'هکر'],
    correctOptionIndex: 0, type: 'multiple-choice'
  }
];
