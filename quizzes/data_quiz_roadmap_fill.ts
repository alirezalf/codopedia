
import { Question, Chapter } from '../types';

export const roadmapFillQuestions: Question[] = [
  // --- CS Basics ---
  {
    id: 'q-fill-1', termId: 'cs-block-text', chapter: Chapter.OOP,
    questionText: 'مزیت اصلی برنامه‌نویسی بلوکی (Block-Based) چیست؟',
    options: ['سرعت اجرای بالا', 'عدم امکان بروز خطای سینتکس (Syntax Error)', 'قابلیت نوشتن سیستم عامل', 'حجم کم فایل'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-2', termId: 'cs-block-text', chapter: Chapter.OOP,
    questionText: 'زبان‌هایی مثل ..... متنی هستند و زبان‌هایی مثل Scratch بلوکی.',
    options: ['PHP', 'Lego', 'Puzzle', 'Blockly'],
    correctOptionIndex: 0, type: 'fill-blank'
  },
  {
    id: 'q-fill-3', termId: 'cs-block-text', chapter: Chapter.OOP,
    questionText: 'کدام گزینه درباره برنامه‌نویسی متنی صحیح است؟',
    options: ['فقط با موس انجام می‌شود', 'نیاز به حفظ کردن دستورات و رعایت دقیق علائم نگارشی دارد', 'خطای تایپی ندارد', 'برای کودکان مناسب‌تر است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  
  {
    id: 'q-fill-4', termId: 'cs-pseudo', chapter: Chapter.OOP,
    questionText: 'هدف اصلی نوشتن Pseudocode (شبه‌کد) چیست؟',
    options: ['اجرا در کامپیوتر', 'تمرکز بر منطق الگوریتم بدون درگیر شدن با جزئیات زبان برنامه‌نویسی', 'تست سرعت', 'طراحی گرافیکی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-5', termId: 'cs-pseudo', chapter: Chapter.OOP,
    questionText: 'آیا شبه‌کد استاندارد دقیقی دارد که اگر رعایت نشود خطا بدهد؟',
    options: ['بله، مثل PHP است', 'خیر، برای فهم انسان است و استاندارد سخت‌گیرانه‌ای ندارد', 'فقط در دانشگاه استاندارد دارد', 'بستگی به کامپایلر دارد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-6', termId: 'cs-pseudo', chapter: Chapter.OOP,
    questionText: 'شبه‌کد مرحله‌ای بین ..... و ..... است.',
    options: ['فکر کردن - کدنویسی واقعی', 'تست - دیپلوی', 'طراحی - فتوشاپ', 'دیتابیس - سرور'],
    correctOptionIndex: 0, type: 'fill-blank'
  },

  {
    id: 'q-fill-7', termId: 'cs-statement', chapter: Chapter.OOP,
    questionText: 'تفاوت Statement و Expression چیست؟',
    options: ['تفاوتی ندارند', 'Expression مقداری را برمی‌گرداند (مثل 2+2)، Statement دستوری را اجرا می‌کند (مثل ;if)', 'Statement ریاضی است', 'Expression برای دیتابیس است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-8', termId: 'cs-statement', chapter: Chapter.OOP,
    questionText: 'در PHP، اکثر Statement ها با چه علامتی پایان می‌یابند؟',
    options: ['.', ':', '; (Semicolon)', '}'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-fill-9', termId: 'cs-statement', chapter: Chapter.OOP,
    questionText: 'کدام یک Expression است؟',
    options: ['$a = 5;', 'if ($a) {}', '5 + 10', 'return;'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },

  {
    id: 'q-fill-10', termId: 'code-bracket', chapter: Chapter.GENERAL,
    questionText: 'در زبان‌های C-Style (مثل PHP, JS, Java)، کاربرد اصلی {} چیست؟',
    options: ['انجام محاسبات ریاضی', 'مشخص کردن محدوده (Scope) و بلوک کد', 'ایجاد آرایه', 'کامنت گذاری'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-11', termId: 'code-bracket', chapter: Chapter.GENERAL,
    questionText: 'زبان پایتون به جای براکت {} از چه چیزی برای بلوک‌بندی استفاده می‌کند؟',
    options: ['پرانتز ()', 'نقطه ویرگول ;', 'فاصله‌گذاری (Indentation)', 'تگ HTML'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-fill-12', termId: 'code-bracket', chapter: Chapter.GENERAL,
    questionText: 'اگر در PHP براکت پایانی } یک if را فراموش کنید، چه می‌شود؟',
    options: ['برنامه اجرا می‌شود', 'خطای Parse Error / Syntax Error رخ می‌دهد', 'فقط آن if اجرا نمی‌شود', 'هشدار می‌دهد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // --- Database ---
  {
    id: 'q-fill-13', termId: 'db-new-sqlite', chapter: Chapter.DATABASE,
    questionText: 'مهمترین ویژگی SQLite چیست؟',
    options: ['نیاز به سرور قدرتمند دارد', 'مبتنی بر فایل (Serverless) است و نیاز به نصب سرویس جداگانه ندارد', 'از SQL پشتیبانی نمی‌کند', 'فقط برای وب است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-14', termId: 'db-new-sqlite', chapter: Chapter.DATABASE,
    questionText: 'SQLite برای کدام سناریو مناسب‌تر است؟',
    options: ['سایت‌هایی با میلیون‌ها کاربر همزمان', 'اپلیکیشن‌های موبایل یا پروژه‌های کوچک و تست', 'سیستم‌های بانکی بزرگ', 'بیگ دیتا'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-15', termId: 'db-new-sqlite', chapter: Chapter.DATABASE,
    questionText: 'کل دیتابیس SQLite در ..... ذخیره می‌شود.',
    options: ['یک فایل تکی', 'رم', 'چندین پوشه', 'فضای ابری'],
    correctOptionIndex: 0, type: 'fill-blank'
  },

  {
    id: 'q-fill-16', termId: 'db-new-postgres', chapter: Chapter.DATABASE,
    questionText: 'کدام ویژگی PostgreSQL آن را از MySQL متمایز می‌کند؟',
    options: ['ساده‌تر بودن', 'پشتیبانی پیشرفته از انواع داده پیچیده (مثل JSONB, GIS) و استانداردهای سخت‌گیرانه SQL', 'سرعت کمتر', 'پولی بودن'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-17', termId: 'db-new-postgres', chapter: Chapter.DATABASE,
    questionText: 'PostgreSQL یک دیتابیس ..... است.',
    options: ['Object-Relational (ORDBMS)', 'NoSQL', 'Flat File', 'Graph'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-18', termId: 'db-new-postgres', chapter: Chapter.DATABASE,
    questionText: 'برای کار با داده‌های جغرافیایی (نقشه) در Postgres از چه اکستنشنی استفاده می‌شود؟',
    options: ['Laragis', 'PostGIS', 'GeoSQL', 'MapDB'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  {
    id: 'q-fill-19', termId: 'db-3', chapter: Chapter.DATABASE,
    questionText: 'در Left Join، اگر رکوردی در جدول چپ باشد اما معادلی در جدول راست نداشته باشد، چه می‌شود؟',
    options: ['رکورد حذف می‌شود', 'نمایش داده می‌شود و ستون‌های جدول راست NULL می‌شوند', 'خطا می‌دهد', 'نمایش داده نمی‌شود'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-20', termId: 'db-3', chapter: Chapter.DATABASE,
    questionText: 'تفاوت Right Join با Left Join چیست؟',
    options: ['اولویت با جدول سمت راست است (همه رکوردهای راست می‌آیند)', 'اولویت با چپ است', 'راست سریعتر است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-21', termId: 'db-3', chapter: Chapter.DATABASE,
    questionText: 'اگر بخواهیم همه یوزرها را لیست کنیم حتی آنهایی که سفارش ندارند، از کدام Join استفاده کنیم؟ (Users Join Orders)',
    options: ['Inner Join', 'Right Join', 'Left Join', 'Cross Join'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },

  // --- JS & General ---
  {
    id: 'q-fill-22', termId: 'js-var-let', chapter: Chapter.GENERAL,
    questionText: 'تفاوت اسکوپ (Scope) بین var و let چیست؟',
    options: ['var اسکوپ تابعی دارد، let اسکوپ بلوکی (Block Scope)', 'var بلوکی است', 'let جهانی است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-23', termId: 'js-var-let', chapter: Chapter.GENERAL,
    questionText: 'آیا می‌توان متغیر تعریف شده با const را دوباره مقداردهی کرد؟',
    options: ['بله', 'خیر، خطا می‌دهد', 'فقط اگر عدد باشد', 'فقط داخل تابع'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-24', termId: 'js-var-let', chapter: Chapter.GENERAL,
    questionText: 'بهترین روش تعریف متغیر در JS مدرن چیست؟',
    options: ['استفاده از var', 'استفاده از const به صورت پیش‌فرض و let در صورت نیاز به تغییر', 'استفاده نکردن از کلمه کلیدی', 'استفاده از int'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  {
    id: 'q-fill-25', termId: 'js-null-undef', chapter: Chapter.GENERAL,
    questionText: 'در جاوااسکریپت، متغیری که تعریف شده اما مقداری نگرفته، چه مقداری دارد؟',
    options: ['null', 'undefined', 'false', '0'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-26', termId: 'js-null-undef', chapter: Chapter.GENERAL,
    questionText: 'مقدار null معمولاً نشان‌دهنده چیست؟',
    options: ['خطای سیستم', 'نبودن عمدی مقدار (توسط برنامه‌نویس ست شده)', 'تعریف نشدن متغیر', 'عدد صفر'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-27', termId: 'js-null-undef', chapter: Chapter.GENERAL,
    questionText: 'حاصل typeof null در جاوااسکریپت چیست؟ (یک باگ معروف)',
    options: ['null', 'undefined', 'object', 'number'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },

  {
    id: 'q-fill-28', termId: 'gen-async', chapter: Chapter.GENERAL,
    questionText: 'برنامه‌نویسی آسنکرون (Asynchronous) چه مشکلی را حل می‌کند؟',
    options: ['مشکل کمبود حافظه', 'مسدود شدن برنامه (Blocking) هنگام انجام کارهای زمان‌بر مثل درخواست شبکه', 'مشکل امنیتی', 'مشکل زیبایی کد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-29', termId: 'gen-async', chapter: Chapter.GENERAL,
    questionText: 'در مدل آسنکرون، وقتی درخواستی به سرور ارسال می‌شود، برنامه... ',
    options: ['متوقف می‌شود تا جواب بیاید', 'به اجرای خطوط بعدی ادامه می‌دهد و منتظر نمی‌ماند', 'کرش می‌کند', 'ریست می‌شود'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-30', termId: 'gen-async', chapter: Chapter.GENERAL,
    questionText: 'کدام گزینه ابزار مدیریت کارهای آسنکرون در JS است؟',
    options: ['Loops', 'Promise / Async-Await', 'Classes', 'Variables'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // --- Architecture ---
  {
    id: 'q-fill-31', termId: 'gen-comp-orient', chapter: Chapter.GENERAL,
    questionText: 'هدف اصلی Component-Based Development چیست؟',
    options: ['نوشتن کد یکپارچه', 'ساخت نرم‌افزار از قطعات کوچک، مستقل و قابل استفاده مجدد', 'حذف UI', 'استفاده از دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-32', termId: 'gen-comp-orient', chapter: Chapter.GENERAL,
    questionText: 'فریم‌ورک‌هایی مثل React و Vue بر اساس کدام معماری هستند؟',
    options: ['MVC', 'Component-Based', 'Microservices', 'Monolith'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-33', termId: 'gen-comp-orient', chapter: Chapter.GENERAL,
    questionText: 'ویژگی اصلی یک کامپوننت خوب چیست؟',
    options: ['وابستگی زیاد به بقیه', 'استقلال (Encapsulation) و قابلیت استفاده مجدد', 'حجم زیاد', 'نداشتن ورودی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  {
    id: 'q-fill-34', termId: 'gen-arch-mvvm', chapter: Chapter.GENERAL,
    questionText: 'MVVM مخفف چیست؟',
    options: ['Model View ViewModel', 'Model View ViewMode', 'Main Vertical View Model', 'Make View Very Much'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-35', termId: 'gen-arch-mvvm', chapter: Chapter.GENERAL,
    questionText: 'ویژگی اصلی MVVM که در فریم‌ورک‌هایی مثل Vue وجود دارد چیست؟',
    options: ['Two-way Data Binding (اتصال دوطرفه داده بین ویو و مدل)', 'سرعت پایین', 'عدم استفاده از HTML', 'پیچیدگی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-36', termId: 'gen-arch-mvvm', chapter: Chapter.GENERAL,
    questionText: 'در MVVM، نقش ViewModel چیست؟',
    options: ['دیتابیس', 'واسط بین View و Model که داده‌ها را برای نمایش آماده می‌کند', 'کاربر', 'سرور'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  {
    id: 'q-fill-37', termId: 'server-apache', chapter: Chapter.GENERAL,
    questionText: 'فایل پیکربندی معروف Apache که در پوشه‌های پروژه قرار می‌گیرد چیست؟',
    options: ['nginx.conf', '.htaccess', 'web.config', 'config.json'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-38', termId: 'server-apache', chapter: Chapter.GENERAL,
    questionText: 'آپاچی یک ..... است.',
    options: ['Web Server', 'Database', 'Browser', 'Language'],
    correctOptionIndex: 0, type: 'fill-blank'
  },
  {
    id: 'q-fill-39', termId: 'server-apache', chapter: Chapter.GENERAL,
    questionText: 'معماری پردازش درخواست در Apache (مدل Prefork/Worker) معمولاً مبتنی بر چیست؟',
    options: ['Event Loop', 'Process/Thread (به ازای هر درخواست)', 'Single Thread', 'No Thread'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  // --- DevOps & Tools ---
  {
    id: 'q-fill-40', termId: 'gen-jira', chapter: Chapter.GENERAL,
    questionText: 'نرم‌افزار Jira عمدتاً برای چه کاری استفاده می‌شود؟',
    options: ['چت کردن', 'مدیریت پروژه، پیگیری تسک‌ها و باگ‌ها (Issue Tracking)', 'نوشتن کد', 'تست گرفتن'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-41', termId: 'gen-jira', chapter: Chapter.GENERAL,
    questionText: 'در Jira، بورد "Kanban" بر چه چیزی تمرکز دارد؟',
    options: ['زمان‌بندی دقیق', 'جریان مداوم کار (To Do -> Doing -> Done) و تصویرسازی پروسه', 'اسپرینت‌های ثابت', 'گزارش مالی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-42', termId: 'gen-jira', chapter: Chapter.GENERAL,
    questionText: 'اصطلاح "Ticket" در جیرا به چه معناست؟',
    options: ['بلیط هواپیما', 'یک آیتم کاری (تسک، باگ، داستان کاربر) که باید انجام شود', 'مجوز ورود', 'فاکتور'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  {
    id: 'q-fill-43', termId: 'gen-agile-ideal', chapter: Chapter.GENERAL,
    questionText: 'مدل IDEAL در بهبود فرآیند نرم‌افزار با چه مرحله‌ای شروع می‌شود؟',
    options: ['Acting', 'Initiating (آغاز کردن و تشخیص نیاز به تغییر)', 'Learning', 'Diagnosing'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-44', termId: 'gen-agile-ideal', chapter: Chapter.GENERAL,
    questionText: 'مزیت توسعه "Iterative" (تکرار شونده) چیست؟',
    options: ['تحویل سریع‌تر نسخه‌های اولیه و دریافت بازخورد مداوم', 'کامل شدن پروژه در یک مرحله', 'هزینه کمتر', 'بدون باگ بودن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-45', termId: 'gen-agile-ideal', chapter: Chapter.GENERAL,
    questionText: 'در توسعه Iterative، محصول چگونه ساخته می‌شود؟',
    options: ['یکباره', 'لایه لایه و به تدریج (تکمیل در هر چرخه)', 'بدون برنامه', 'فقط کدنویسی'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  {
    id: 'q-fill-46', termId: 'gen-cross', chapter: Chapter.GENERAL,
    questionText: 'نرم‌افزار Cross-Platform یعنی چه؟',
    options: ['نرم‌افزاری که فقط روی ویندوز اجرا می‌شود', 'نرم‌افزاری که روی چندین سیستم عامل (ویندوز، مک، لینوکس، موبایل) قابل اجراست', 'نرم‌افزار خراب', 'نرم‌افزار تحت وب'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-47', termId: 'gen-cross', chapter: Chapter.GENERAL,
    questionText: 'کدام فریم‌ورک برای توسعه Cross-Platform موبایل معروف است؟',
    options: ['Laravel', 'Flutter / React Native', 'Django', 'Spring'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-48', termId: 'gen-cross', chapter: Chapter.GENERAL,
    questionText: 'شعار "Write Once, Run Anywhere" مربوط به کدام مفهوم است؟',
    options: ['Native Development', 'Cross-Platform Development', 'Assembly', 'Database'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  {
    id: 'q-fill-49', termId: 'gen-webservice', chapter: Chapter.GENERAL,
    questionText: 'وب‌سرویس راهی برای ..... است.',
    options: ['طراحی سایت', 'ارتباط بین دو نرم‌افزار/سیستم مختلف تحت شبکه', 'افزایش سرعت کامپیوتر', 'نصب ویندوز'],
    correctOptionIndex: 1, type: 'fill-blank'
  },
  {
    id: 'q-fill-50', termId: 'gen-webservice', chapter: Chapter.GENERAL,
    questionText: 'دو پروتکل اصلی وب‌سرویس‌ها کدامند؟',
    options: ['TCP و UDP', 'SOAP و REST', 'HTML و CSS', 'PHP و JS'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-51', termId: 'gen-webservice', chapter: Chapter.GENERAL,
    questionText: 'فرمت رایج انتقال داده در وب‌سرویس‌های مدرن چیست؟',
    options: ['JPEG', 'JSON', 'MP3', 'EXE'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  {
    id: 'q-fill-52', termId: 'gen-arch-gateway', chapter: Chapter.GENERAL,
    questionText: 'نقش API Gateway در معماری میکروسرویس چیست؟',
    options: ['دیتابیس مرکزی', 'نقطه ورود واحد برای کلاینت‌ها که درخواست‌ها را به سرویس‌های مختلف هدایت می‌کند', 'سرویس پرداخت', 'فایروال'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-53', termId: 'gen-arch-gateway', chapter: Chapter.GENERAL,
    questionText: 'API Gateway چه وظایفی را می‌تواند بر عهده بگیرد؟',
    options: ['احراز هویت، Rate Limiting و Routing', 'ذخیره داده‌ها', 'اجرای کد PHP', 'طراحی UI'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-54', termId: 'gen-arch-gateway', chapter: Chapter.GENERAL,
    questionText: 'بدون API Gateway، کلاینت باید چه کند؟',
    options: ['مستقیماً با ده‌ها سرویس مختلف ارتباط برقرار کند (پیچیدگی بالا)', 'از سایت استفاده نکند', 'فقط با یک سرویس کار کند', 'سرور بخرد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  {
    id: 'q-fill-55', termId: 'gen-hexagonal', chapter: Chapter.GENERAL,
    questionText: 'هدف معماری Hexagonal (Ports and Adapters) چیست؟',
    options: ['زیبایی کد', 'جداسازی هسته بیزینس لاجیک از ابزارهای بیرونی (دیتابیس، UI، فریم‌ورک)', 'شش ضلعی کردن دیتابیس', 'افزایش سرعت اینترنت'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-56', termId: 'gen-hexagonal', chapter: Chapter.GENERAL,
    questionText: 'در معماری Hexagonal، ارتباط هسته با دنیای بیرون از طریق ..... انجام می‌شود.',
    options: ['پورت‌ها (Ports) و آداپتورها (Adapters)', 'کابل شبکه', 'وای فای', 'فایل متنی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-57', termId: 'gen-hexagonal', chapter: Chapter.GENERAL,
    questionText: 'مهمترین مزیت معماری Hexagonal چیست؟',
    options: ['تست‌پذیری بالا و قابلیت تعویض تکنولوژی‌ها (مثلا تغییر دیتابیس) بدون تغییر هسته برنامه', 'کد کمتر', 'عدم نیاز به سرور', 'رایگان بودن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  {
    id: 'q-fill-58', termId: 'gen-proto-orient', chapter: Chapter.GENERAL,
    questionText: 'برنامه‌نویسی Protocol-Oriented (POP) بیشتر در کدام زبان محبوب است؟',
    options: ['Swift (iOS)', 'PHP', 'Python', 'Java'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-59', termId: 'gen-proto-orient', chapter: Chapter.GENERAL,
    questionText: 'در POP تمرکز بر روی چیست؟',
    options: ['کلاس‌ها', 'رفتارها و قابلیت‌ها (Protocols) به جای ارث‌بری از کلاس پایه', 'متغیرها', 'توابع'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-60', termId: 'gen-proto-orient', chapter: Chapter.GENERAL,
    questionText: 'تفاوت ارث‌بری کلاس و پروتکل چیست؟',
    options: ['کلاس فقط از یک پدر ارث می‌برد، اما می‌تواند چندین پروتکل را بپذیرد (انعطاف بالاتر)', 'کلاس بهتر است', 'پروتکل کندتر است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // --- Python & Tech ---
  {
    id: 'q-fill-61', termId: 'py-pythonic', chapter: Chapter.GENERAL,
    questionText: 'کد "Pythonic" به چه کدی گفته می‌شود؟',
    options: ['کدی که با زبان C نوشته شده', 'کدی که از ویژگی‌ها و اصطلاحات خاص زبان پایتون برای خوانایی و کارایی استفاده می‌کند', 'کد پیچیده', 'کد غلط'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-62', termId: 'py-pythonic', chapter: Chapter.GENERAL,
    questionText: 'کدام یک Pythonic تر است؟',
    options: ['استفاده از حلقه C-style برای پیمایش لیست', 'استفاده از for item in list', 'استفاده از while', 'استفاده از goto'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-63', termId: 'py-pythonic', chapter: Chapter.GENERAL,
    questionText: 'مفهوم "List Comprehension" در پایتون نمونه‌ای از ..... است.',
    options: ['کد Pythonic', 'کد کند', 'خطای سینتکس', 'کد جاوا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  {
    id: 'q-fill-64', termId: 'py-pass', chapter: Chapter.GENERAL,
    questionText: 'کلمه کلیدی pass در پایتون چه می‌کند؟',
    options: ['برنامه را می‌بندد', 'هیچ کاری نمی‌کند (فقط جاپرکن برای جلوگیری از خطای سینتکس در بلوک‌های خالی است)', 'تست را پاس می‌کند', 'پسورد را چک می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-65', termId: 'py-pass', chapter: Chapter.GENERAL,
    questionText: 'اگر بخواهیم بدنه‌ی یک تابع را فعلاً خالی بگذاریم تا بعداً بنویسیم، چه می‌نویسیم؟',
    options: ['def func(): pass', 'def func(): {}', 'def func(): void', 'def func(): null'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-66', termId: 'py-pass', chapter: Chapter.GENERAL,
    questionText: 'آیا pass تاثیری در سرعت اجرا دارد؟',
    options: ['بله سرعت را کم می‌کند', 'خیر، مفسر آن را نادیده می‌گیرد', 'بله برنامه را متوقف می‌کند', 'بله رم را پر می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  {
    id: 'q-fill-67', termId: 'py-pickle', chapter: Chapter.GENERAL,
    questionText: 'ماژول pickle در پایتون برای چه کاری است؟',
    options: ['ترشی انداختن', 'سریالایز کردن اشیاء (تبدیل شیء به بایت برای ذخیره در فایل) و بازیابی آن‌ها', 'فشرده سازی عکس', 'رمزنگاری'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-68', termId: 'py-pickle', chapter: Chapter.GENERAL,
    questionText: 'خطر امنیتی pickle چیست؟',
    options: ['هیچ خطری ندارد', 'آنپیکل کردن (Unpickling) داده‌های نامطمئن می‌تواند باعث اجرای کد مخرب شود', 'کند است', 'حجم زیادی دارد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-69', termId: 'py-pickle', chapter: Chapter.GENERAL,
    questionText: 'برای ذخیره مدل‌های هوش مصنوعی آموزش‌دیده معمولاً از چه فرمتی استفاده می‌شود؟',
    options: ['TXT', 'Pickle (.pkl)', 'MP4', 'JPG'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  {
    id: 'q-fill-70', termId: 'py-path', chapter: Chapter.GENERAL,
    questionText: 'متغیر محیطی PYTHONPATH چه چیزی را تعیین می‌کند؟',
    options: ['مسیر نصب پایتون', 'لیست پوشه‌هایی که پایتون در آن‌ها به دنبال ماژول‌ها می‌گردد', 'مسیر فایل‌های ویندوز', 'پسورد سیستم'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-71', termId: 'py-path', chapter: Chapter.GENERAL,
    questionText: 'اگر ماژولی را ایمپورت کنید و خطای ModuleNotFoundError بگیرید، احتمالاً مشکل از کجاست؟',
    options: ['PYTHONPATH شامل پوشه آن ماژول نیست', 'اینترنت قطع است', 'رم پر شده', 'CPU ضعیف است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-72', termId: 'py-path', chapter: Chapter.GENERAL,
    questionText: 'چگونه می‌توان در کد پایتون مسیری را به sys.path اضافه کرد؟',
    options: ['sys.path.append("/path")', 'sys.add("/path")', 'import path', 'path.new("/path")'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  {
    id: 'q-fill-73', termId: 'py-lambda', chapter: Chapter.GENERAL,
    questionText: 'Lambda در پایتون چیست؟',
    options: ['یک نوع متغیر', 'تابع کوچک و بی‌نام (Anonymous Function) که در یک خط تعریف می‌شود', 'کلاس بزرگ', 'ماژول شبکه'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-74', termId: 'py-lambda', chapter: Chapter.GENERAL,
    questionText: 'ساختار lambda x: x + 1 معادل چیست؟',
    options: ['def f(x): return x + 1', 'int x = 1', 'class x {}', 'print(x)'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-75', termId: 'py-lambda', chapter: Chapter.GENERAL,
    questionText: 'توابع لامبدا معمولاً کجا استفاده می‌شوند؟',
    options: ['به عنوان ورودی توابع دیگر مثل map و filter', 'برای نوشتن سیستم عامل', 'برای دیتابیس', 'برای گرافیک'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  {
    id: 'q-fill-76', termId: 'tech-kivy', chapter: Chapter.GENERAL,
    questionText: 'فریم‌ورک Kivy برای چه کاری است؟',
    options: ['طراحی سایت', 'ساخت اپلیکیشن‌های Cross-Platform (موبایل و دسکتاپ) با پایتون و رابط کاربری لمسی', 'هک کردن', 'تحلیل داده'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-77', termId: 'tech-kivy', chapter: Chapter.GENERAL,
    questionText: 'زبان اختصاصی Kivy برای طراحی رابط کاربری چیست؟',
    options: ['HTML', 'KV Language', 'CSS', 'XML'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-78', termId: 'tech-kivy', chapter: Chapter.GENERAL,
    questionText: 'آیا با Kivy می‌توان خروجی Android و iOS گرفت؟',
    options: ['بله', 'خیر فقط ویندوز', 'فقط لینوکس', 'فقط وب'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  {
    id: 'q-fill-79', termId: 'tech-ar', chapter: Chapter.GENERAL,
    questionText: 'تفاوت AR (واقعیت افزوده) و VR (واقعیت مجازی) چیست؟',
    options: ['AR لایه‌ای دیجیتال را روی دنیای واقعی می‌اندازد، VR کاربر را کاملاً در دنیای دیجیتال غرق می‌کند', 'تفاوتی ندارند', 'VR ارزان‌تر است', 'AR نیاز به کامپیوتر ندارد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-80', termId: 'tech-ar', chapter: Chapter.GENERAL,
    questionText: 'بازی Pokemon GO نمونه‌ای از کدام تکنولوژی است؟',
    options: ['VR', 'AR (Augmented Reality)', 'AI', 'Blockchain'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-81', termId: 'tech-ar', chapter: Chapter.GENERAL,
    questionText: 'برای تجربه AR معمولاً به چه چیزی نیاز است؟',
    options: ['دوربین موبایل یا عینک هوشمند', 'هدست VR کاملا بسته', 'ماوس و کیبورد', 'تلویزیون قدیمی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  {
    id: 'q-fill-82', termId: 'gen-autonomous', chapter: Chapter.GENERAL,
    questionText: 'سیستم Autonomous (خودمختار) چه ویژگی دارد؟',
    options: ['نیاز به کنترل مداوم انسان دارد', 'توانایی تصمیم‌گیری و انجام وظایف بدون دخالت مستقیم انسان را دارد', 'فقط دستورات ساده را اجرا می‌کند', 'هوشمند نیست'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-83', termId: 'gen-autonomous', chapter: Chapter.GENERAL,
    questionText: 'خودروهای خودران نمونه‌ای از سیستم‌های ..... هستند.',
    options: ['دستی', 'Autonomous', 'مکانیکی', 'آنالوگ'],
    correctOptionIndex: 1, type: 'fill-blank'
  },
  {
    id: 'q-fill-84', termId: 'gen-autonomous', chapter: Chapter.GENERAL,
    questionText: 'چالش اصلی سیستم‌های خودمختار چیست؟',
    options: ['سرعت', 'امنیت و تصمیم‌گیری اخلاقی در شرایط پیش‌بینی نشده', 'قیمت', 'رنگ'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },

  {
    id: 'q-fill-85', termId: 'gen-sec-tools', chapter: Chapter.GENERAL,
    questionText: 'نرم‌افزار Burp Suite ابزاری برای ..... است.',
    options: ['طراحی گرافیک', 'تست نفوذ وب و بررسی امنیت اپلیکیشن‌ها', 'نوشتن کد', 'مدیریت پروژه'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-86', termId: 'gen-sec-tools', chapter: Chapter.GENERAL,
    questionText: 'ابزار OWASP ZAP برای چه کاری استفاده می‌شود؟',
    options: ['اسکن خودکار آسیب‌پذیری‌های وب', 'چت کردن', 'ویرایش فیلم', 'پخش موزیک'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-87', termId: 'gen-sec-tools', chapter: Chapter.GENERAL,
    questionText: 'تست نفوذ (Pentest) باید توسط چه کسانی انجام شود؟',
    options: ['متخصصان امنیت مجاز (Ethical Hackers)', 'هکرهای کلاه سیاه', 'کاربران عادی', 'مدیران فروش'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  {
    id: 'q-fill-88', termId: 'gen-new-race', chapter: Chapter.GENERAL,
    questionText: 'Race Condition (شرایط مسابقه) چه زمانی رخ می‌دهد؟',
    options: ['وقتی دو پردازش همزمان سعی در تغییر یک داده مشترک دارند و ترتیب اجرا روی نتیجه اثر می‌گذارد', 'در مسابقه ماشین سواری', 'وقتی سرعت اینترنت کم است', 'وقتی هارد پر است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-89', termId: 'gen-new-race', chapter: Chapter.GENERAL,
    questionText: 'برای جلوگیری از Race Condition در دیتابیس معمولاً از چه مکانیزمی استفاده می‌شود؟',
    options: ['Locking (قفل کردن رکورد)', 'حذف کردن رکورد', 'کش کردن', 'ریست کردن سرور'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-90', termId: 'gen-new-race', chapter: Chapter.GENERAL,
    questionText: 'متد lockForUpdate() در لاراول برای مقابله با چه مشکلی است؟',
    options: ['Race Condition', 'N+1 Query', 'Syntax Error', 'Memory Leak'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // --- Supplementary Questions to reach 2+ minimum per item ---
  {
    id: 'q-fill-91', termId: 'cs-decomp', chapter: Chapter.OOP,
    questionText: 'در تجزیه (Decomposition)، اگر اجزا بیش از حد کوچک شوند چه مشکلی پیش می‌آید؟',
    options: ['کد سریع‌تر می‌شود', 'مدیریت ارتباط بین اجزای زیاد (Complexity of integration) سخت می‌شود', 'رم پر می‌شود', 'هیچ مشکلی ندارد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-92', termId: 'basic-new-fluent', chapter: Chapter.OOP,
    questionText: 'برای پیاده‌سازی Fluent Interface در PHP، متدها باید چه چیزی را برگردانند؟',
    options: ['true', '$this (شیء جاری)', 'void', 'null'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-93', termId: 'basic-new-fluent', chapter: Chapter.OOP,
    questionText: 'مزیت اصلی Fluent Interface چیست؟',
    options: ['خوانایی کد شبیه به زبان طبیعی می‌شود (مثل جمله‌سازی)', 'سرعت اجرا', 'امنیت', 'کاهش حجم فایل'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-94', termId: 'basic-hardcode', chapter: Chapter.OOP,
    questionText: 'چرا باید تنظیمات سرور (مثل پسورد دیتابیس) را Hard-code نکرد و در .env گذاشت؟',
    options: ['برای امنیت و قابلیت تغییر آسان در محیط‌های مختلف (لوکال/سرور)', 'چون PHP خطا می‌دهد', 'برای زیبایی', 'چون سریعتر است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-fill-95', termId: 'basic-cleancode', chapter: Chapter.OOP,
    questionText: 'در نام‌گذاری متغیرها، convention رایج در PHP چیست؟',
    options: ['kebab-case', 'camelCase (یا snake_case در برخی استانداردها)', 'PascalCase', 'UPPER_CASE'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-96', termId: 'db-rel-1', chapter: Chapter.DATABASE,
    questionText: 'در رابطه One to One، متد تعریف رابطه در مدل لاراول چیست؟',
    options: ['hasMany', 'hasOne', 'belongsToMany', 'hasOneThrough'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-97', termId: 'db-rel-2', chapter: Chapter.DATABASE,
    questionText: 'در رابطه One to Many، مدل فرزند (که کلید خارجی دارد) از چه متدی استفاده می‌کند؟',
    options: ['hasOne', 'belongsTo', 'hasMany', 'morphTo'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-fill-98', termId: 'db-rel-3', chapter: Chapter.DATABASE,
    questionText: 'برای تعریف رابطه چند به چند در مدل لاراول از چه متدی استفاده می‌شود؟',
    options: ['hasMany', 'belongsToMany', 'hasManyThrough', 'morphMany'],
    correctOptionIndex: 1, type: 'multiple-choice'
  }
];
