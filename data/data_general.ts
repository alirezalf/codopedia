
import { Term, Chapter } from '../types';

export const generalTerms: Term[] = [
  // ================= NEW: JAVASCRIPT FUNDAMENTALS =================
  {
    id: 'js-var-let',
    chapter: Chapter.GENERAL,
    titleEn: 'Var vs Let vs Const',
    titleFa: 'تفاوت var, let, const',
    abbreviation: 'JS Var',
    shortDefinition: 'نحوه تعریف متغیرها در JS مدرن.',
    deepExplanation: `var: اسکوپ تابعی دارد (قدیمی).
    let: اسکوپ بلوکی دارد (داخل {} محدود است) و قابل تغییر است.
    const: اسکوپ بلوکی دارد و غیرقابل تغییر (Constant) است.`,
    codeExample: `if(true) {
  var a = 1; // بیرون if هم هست
  let b = 2; // فقط داخل if هست
}`,
    visualPrompt: 'var مثل بلندگو (همه می‌شنوند)، let مثل نجوا در اتاق (فقط افراد اتاق می‌شنوند).'
  },
  {
    id: 'js-hoist',
    chapter: Chapter.GENERAL,
    titleEn: 'Hoisting',
    titleFa: 'هویستینگ (بالابری)',
    abbreviation: 'Hoist',
    shortDefinition: 'رفتار JS در انتقال تعریف متغیرها (var) و توابع به بالای کد.',
    deepExplanation: `در JS می‌توانید تابع را قبل از تعریف کردن صدا بزنید. چون مفسر قبل از اجرا، تعاریف را به بالا می‌برد. این اتفاق برای let/const نمی‌افتد.`,
    codeExample: `sayHi(); // کار می‌کند
function sayHi() { ... }`,
    visualPrompt: 'آوردن لیست مهمانان به جلوی درب قبل از شروع مهمانی.'
  },
  {
    id: 'js-null-undef',
    chapter: Chapter.GENERAL,
    titleEn: 'Undefined vs Null',
    titleFa: 'تفاوت Undefined و Null',
    abbreviation: 'Null',
    shortDefinition: 'دو نوع "پوچی" در جاوااسکریپت.',
    deepExplanation: `undefined: متغیر تعریف شده اما مقداری نگرفته (هنوز پر نشده).
    null: برنامه‌نویس عمداً مقدار آن را "پوچ" یا "خالی" گذاشته است.`,
    codeExample: `let a; // undefined
let b = null; // empty value`,
    visualPrompt: 'Undefined: جعبه‌ای که هنوز باز نشده. Null: جعبه‌ای که باز شده و خالی است.'
  },
  {
    id: 'js-arrow',
    chapter: Chapter.GENERAL,
    titleEn: 'Arrow Functions',
    titleFa: 'توابع فلشی (Arrow Function)',
    abbreviation: '=>',
    shortDefinition: 'سینتکس کوتاه برای نوشتن توابع در JS.',
    deepExplanation: `علاوه بر کوتاهی، تفاوت اصلی در کلمه کلیدی this است. در Arrow Function، کلمه this به کانتکست والد اشاره می‌کند (که در React بسیار مفید است).`,
    codeExample: `// Old
function(a) { return a + 1; }
// New
a => a + 1`,
    visualPrompt: 'نوشتن "ت" به جای "تومان" (مختصر و مفید).'
  },
  {
    id: 'gen-async',
    chapter: Chapter.GENERAL,
    titleEn: 'Asynchronous Programming',
    titleFa: 'برنامه‌نویسی آسنکرون',
    abbreviation: 'Async',
    shortDefinition: 'انجام کارها به صورت غیرهمگام و بدون مسدود کردن برنامه.',
    deepExplanation: `در PHP کدها خط به خط صبر می‌کنند (Sync). در JS (و نود جی‌اس) وقتی درخواستی به سرور می‌زنید، برنامه متوقف نمی‌شود و خط بعدی اجرا می‌شود. وقتی جواب آمد، Callback اجرا می‌شود.`,
    codeExample: `console.log(1);
setTimeout(() => console.log(2), 1000);
console.log(3);
// Output: 1, 3, 2`,
    visualPrompt: 'سفارش غذا در رستوران: گارسون سفارش شما را می‌گیرد و می‌رود سراغ میز بعدی (منتظر پخت غذا نمی‌ماند).'
  },

  // ================= NEW ADDITIONS (30 PACK) - ARCHITECTURE & DEVOPS & FRONT =================
  {
    id: 'gen-arch-cqrs',
    chapter: Chapter.GENERAL,
    titleEn: 'CQRS',
    titleFa: 'تفکیک مسئولیت دستور و پرس‌وجو (CQRS)',
    abbreviation: 'CQRS',
    shortDefinition: 'جدا کردن مدل خواندن (Query) از مدل نوشتن (Command) در سیستم.',
    deepExplanation: `به جای یک مدل User که هم برای ثبت‌نام و هم برای نمایش پروفایل استفاده شود، دو مدل جداگانه می‌سازیم. این کار اجازه می‌دهد دیتابیس نوشتن و خواندن را جدا و بهینه کنیم.`,
    codeExample: `class CreateUserCommand { ... }
class GetUserProfileQuery { ... }`,
    visualPrompt: 'داشتن دو در جداگانه برای رستوران: یکی فقط برای ورود مواد اولیه (نوشتن)، یکی فقط برای خروج غذا (خواندن).'
  },
  {
    id: 'gen-arch-es',
    chapter: Chapter.GENERAL,
    titleEn: 'Event Sourcing',
    titleFa: 'منبع‌سازی رویداد (Event Sourcing)',
    abbreviation: 'ES',
    shortDefinition: 'ذخیره "تغییرات" به جای "وضعیت فعلی".',
    deepExplanation: `به جای اینکه در دیتابیس موجودی حساب را ۱۰۰۰ ذخیره کنیم، تمام تراکنش‌ها (+۵۰۰، -۲۰۰، +۷۰۰) را ذخیره می‌کنیم. وضعیت فعلی با جمع زدن رویدادها بدست می‌آید.`,
    codeExample: `Events: [Deposited(100), Withdrawn(20)]
CurrentState = 80`,
    visualPrompt: 'صورت‌حساب بانکی که تمام تراکنش‌ها را دارد در برابر فقط دیدن مانده حساب.'
  },
  {
    id: 'gen-pat-cb',
    chapter: Chapter.GENERAL,
    titleEn: 'Circuit Breaker Pattern',
    titleFa: 'الگوی مدارشکن',
    abbreviation: 'Breaker',
    shortDefinition: 'جلوگیری از ارسال درخواست به سرویسی که خراب است.',
    deepExplanation: `اگر سرویس پرداخت ۵ بار خطا داد، مدار "باز" می‌شود و درخواست‌های بعدی بلافاصله رد می‌شوند (Fail Fast) تا سیستم ریکاور شود، به جای اینکه منتظر تایم‌اوت بمانند.`,
    codeExample: `if (failures > 5) throw new OpenCircuitException();`,
    visualPrompt: 'فیوز برق که وقتی فشار زیاد می‌شود می‌پرد تا سیم‌کشی آتش نگیرد.'
  },
  {
    id: 'gen-devops-bg',
    chapter: Chapter.GENERAL,
    titleEn: 'Blue-Green Deployment',
    titleFa: 'استقرار آبی-سبز',
    abbreviation: 'Blue/Green',
    shortDefinition: 'روشی برای آپدیت بدون قطعی (Zero Downtime).',
    deepExplanation: `دو محیط یکسان (آبی و سبز) داریم. آبی لایو است. نسخه جدید را روی سبز می‌ریزیم. وقتی تست شد، ترافیک را از آبی به سبز سوییچ می‌کنیم.`,
    visualPrompt: 'دو پل موازی روی رودخانه؛ وقتی یکی در حال تعمیر است، ماشین‌ها از دیگری می‌روند.'
  },
  {
    id: 'gen-devops-canary',
    chapter: Chapter.GENERAL,
    titleEn: 'Canary Release',
    titleFa: 'انتشار قناری',
    abbreviation: 'Canary',
    shortDefinition: 'انتشار نسخه جدید فقط برای درصد کمی از کاربران.',
    deepExplanation: `ابتدا آپدیت را به ۵٪ کاربران نشان می‌دهیم. اگر باگی نبود، به تدریج برای همه فعال می‌کنیم. نام آن از پرنده قناری در معدن زغال‌سنگ گرفته شده است.`,
    visualPrompt: 'تست کردن غذای پادشاه توسط پیش‌مرگ قبل از سرو عمومی.'
  },
  {
    id: 'gen-devops-k8s-pod',
    chapter: Chapter.GENERAL,
    titleEn: 'Kubernetes Pod',
    titleFa: 'پاد در کوبرنتیز',
    abbreviation: 'Pod',
    shortDefinition: 'کوچکترین واحد قابل استقرار در کوبرنتیز.',
    deepExplanation: `یک پاد می‌تواند شامل یک یا چند کانتینر (مثلا داکر) باشد که منابع و شبکه مشترک دارند.`,
    visualPrompt: 'یک غلاف نخود که دانه‌ها (کانتینرها) را در کنار هم نگه می‌دارد.'
  },
  {
    id: 'gen-js-shadow-dom',
    chapter: Chapter.GENERAL,
    titleEn: 'Shadow DOM',
    titleFa: 'دام سایه (Shadow DOM)',
    abbreviation: 'ShadowDOM',
    shortDefinition: 'ایزوله کردن HTML و CSS یک کامپوننت از بقیه صفحه.',
    deepExplanation: `باعث می‌شود استایل‌های یک دکمه خاص روی بقیه سایت اثر نگذارد و برعکس. اساس کار Web Components است.`,
    codeExample: `element.attachShadow({mode: 'open'});`,
    visualPrompt: 'یک خانه در شهر که دیوارهای عایق صدا دارد؛ سروصدای بیرون به داخل نمی‌آید.'
  },
  {
    id: 'gen-js-hydration',
    chapter: Chapter.GENERAL,
    titleEn: 'Hydration',
    titleFa: 'هیدراتاسیون (در SSR)',
    abbreviation: 'Hydrate',
    shortDefinition: 'زنده کردن HTML استاتیک سرور با جاوااسکریپت در مرورگر.',
    deepExplanation: `در Next.js ابتدا HTML خام می‌آید (سریع دیده می‌شود)، سپس React روی آن می‌نشیند (Hydrate) و دکمه‌ها کار می‌کنند.`,
    visualPrompt: 'آب ریختن روی اسفنج خشک تا نرم و قابل استفاده شود.'
  },
  {
    id: 'gen-js-wasm',
    chapter: Chapter.GENERAL,
    titleEn: 'WebAssembly',
    titleFa: 'وب‌اسمبلی',
    abbreviation: 'Wasm',
    shortDefinition: 'اجرای کدهای زبان‌های سطح پایین (C++, Rust) در مرورگر با سرعت نزدیک به Native.',
    deepExplanation: `برای کارهای سنگین مثل ویرایش ویدیو یا بازی‌های سه بعدی در وب استفاده می‌شود. جایگزین JS نیست، مکمل آن است.`,
    visualPrompt: 'موتور جت که روی ماشین نصب می‌شود برای سرعت فوق‌العاده.'
  },
  {
    id: 'gen-pwa-sw',
    chapter: Chapter.GENERAL,
    titleEn: 'Service Worker',
    titleFa: 'سرویس ورکر',
    abbreviation: 'SW',
    shortDefinition: 'اسکریپتی که در پس‌زمینه مرورگر اجرا می‌شود (جدا از صفحه وب).',
    deepExplanation: `هسته اصلی PWA. امکاناتی مثل کار در حالت آفلاین (Offline Mode)، کش پیشرفته و Push Notification را فراهم می‌کند.`,
    visualPrompt: 'منشی تلفنی که حتی وقتی شما در دفتر نیستید (سایت بسته است)، پیام‌ها را می‌گیرد.'
  },
  {
    id: 'gen-sec-clickjacking',
    chapter: Chapter.GENERAL,
    titleEn: 'Clickjacking',
    titleFa: 'دزدیدن کلیک (Clickjacking)',
    abbreviation: 'UI Redress',
    shortDefinition: 'مخفی کردن یک دکمه خطرناک زیر یک دکمه بی‌خطر با iframe شفاف.',
    deepExplanation: `کاربر فکر می‌کند دارد دکمه "پلی" را می‌زند، اما در واقع روی دکمه "فالو" یا "انتقال وجه" که نامرئی روی آن قرار دارد کلیک می‌کند. مقابله با هدر X-Frame-Options.`,
    visualPrompt: 'امضا کردن یک کاغذ سفید که زیرش کاربن و سند انتقال خانه قرار دارد.'
  },
  {
    id: 'gen-sec-rainbow',
    chapter: Chapter.GENERAL,
    titleEn: 'Rainbow Table Attack',
    titleFa: 'حمله جدول رنگین‌کمانی',
    abbreviation: 'Rainbow',
    shortDefinition: 'استفاده از دیتابیسی از هش‌های پیش‌محاسبه شده برای پیدا کردن پسورد.',
    deepExplanation: `هکر هش پسورد را دارد. به جای اینکه هر بار هش را حساب کند، در جدول بزرگی که قبلا میلیاردها پسورد و هش آنها را ذخیره کرده جستجو می‌کند. راه حل: Salting.`,
    visualPrompt: 'دفترچه تلفن معکوس: داشتن شماره تلفن و پیدا کردن اسم شخص از روی آن.'
  },
  {
    id: 'gen-sec-hmac',
    chapter: Chapter.GENERAL,
    titleEn: 'HMAC',
    titleFa: 'کد احراز اصالت پیام بر پایه هش',
    abbreviation: 'HMAC',
    shortDefinition: 'ترکیب تابع هش و یک کلید مخفی برای اطمینان از دستکاری نشدن پیام.',
    deepExplanation: `برخلاف هش معمولی، HMAC نیاز به کلید دارد. اگر هکر پیام را تغییر دهد، چون کلید را ندارد نمی‌تواند هش جدید معتبر بسازد.`,
    codeExample: `hash_hmac('sha256', 'message', 'secret_key')`,
    visualPrompt: 'مهر و موم کردن نامه با انگشتر مخصوص پادشاه.'
  },
  {
    id: 'gen-sec-zerotrust',
    chapter: Chapter.GENERAL,
    titleEn: 'Zero Trust Security',
    titleFa: 'امنیت اعتماد صفر',
    abbreviation: 'ZeroTrust',
    shortDefinition: 'هیچکس (حتی داخل شبکه داخلی) قابل اعتماد نیست مگر اینکه احراز هویت شود.',
    deepExplanation: `در مدل قدیمی، دیوارهای قلعه (فایروال) امن بود و داخل قلعه آزاد. در Zero Trust، جلوی هر اتاق نگهبان است.`,
    visualPrompt: 'ایست بازرسی نه فقط در مرز شهر، بلکه در ورودی هر خیابان.'
  },
  {
    id: 'gen-sec-honeypot',
    chapter: Chapter.GENERAL,
    titleEn: 'Honeypot',
    titleFa: 'تله عسل (Honeypot)',
    abbreviation: 'Honeypot',
    shortDefinition: 'سیستمی تقلبی برای فریب هکرها و شناسایی روش‌های حمله آنها.',
    deepExplanation: `یک سرور یا فیلد فرم مخفی که هیچ کاربر واقعی از آن استفاده نمی‌کند. اگر کسی با آن تعامل کرد، قطعاً هکر یا ربات است.`,
    codeExample: `<input type="text" name="honeypot" style="display:none">`,
    visualPrompt: 'کوزه عسل برای به دام انداختن خرس.'
  },
  {
    id: 'gen-cs-mutex',
    chapter: Chapter.GENERAL,
    titleEn: 'Mutex (Mutual Exclusion)',
    titleFa: 'میوتکس (انحصار متقابل)',
    abbreviation: 'Mutex',
    shortDefinition: 'قفل کردن یک منبع تا فقط یک ترد (Thread) در آن واحد بتواند از آن استفاده کند.',
    deepExplanation: `جلوگیری از Race Condition. مثل کلید دستشویی که فقط دست یک نفر است.`,
    visualPrompt: 'توالت هواپیما: وقتی یکی داخل است، چراغ برای بقیه قرمز می‌شود.'
  },
  {
    id: 'gen-cs-memoization',
    chapter: Chapter.GENERAL,
    titleEn: 'Memoization',
    titleFa: 'مموایزیشن (حافظه‌سپاری)',
    abbreviation: 'Memo',
    shortDefinition: 'ذخیره کردن نتیجه توابع سنگین بر اساس ورودی، برای جلوگیری از محاسبه مجدد.',
    deepExplanation: `اگر تابع fib(5) را صدا زدیم و ۵ ثانیه طول کشید، نتیجه را در آرایه نگه می‌داریم. دفعه بعد fib(5) در ۰ ثانیه برمی‌گردد.`,
    codeExample: `cache[args] = func(args)`,
    visualPrompt: 'نوشتن جواب جدول ضرب روی کاغذ تا مجبور نباشید هر بار در ذهن حساب کنید.'
  },
  {
    id: 'gen-cs-hashtable',
    chapter: Chapter.GENERAL,
    titleEn: 'Hash Table',
    titleFa: 'جدول درهم‌سازی (Hash Table)',
    abbreviation: 'HashMap',
    shortDefinition: 'ساختمان داده‌ای که داده‌ها را با کلید-مقدار ذخیره می‌کند و سرعت دسترسی فوق‌العاده (O(1)) دارد.',
    deepExplanation: `آرایه‌های انجمنی PHP (Associative Arrays) در واقع Hash Table هستند. کلید هش می‌شود و به آدرس حافظه تبدیل می‌شود.`,
    visualPrompt: 'کمد باشگاه که هر کس شماره کلیدش را بداند، مستقیم سراغ کمد خودش می‌رود (بدون گشتن).'
  },
  {
    id: 'gen-cs-space',
    chapter: Chapter.GENERAL,
    titleEn: 'Space Complexity',
    titleFa: 'پیچیدگی فضایی',
    abbreviation: 'Space',
    shortDefinition: 'میزان حافظه (RAM) اضافی که الگوریتم برای اجرا نیاز دارد.',
    deepExplanation: `گاهی الگوریتم سریع است (Time Complexity خوب) اما رم زیادی می‌خورد (Space Complexity بد). باید تعادل ایجاد کرد.`,
    visualPrompt: 'آشپزی که سریع غذا می‌پزد اما تمام ظرف‌های آشپزخانه را کثیف می‌کند.'
  },
  {
    id: 'gen-cs-deadcode',
    chapter: Chapter.GENERAL,
    titleEn: 'Dead Code',
    titleFa: 'کد مرده',
    abbreviation: 'DeadCode',
    shortDefinition: 'بخش‌هایی از کد که هرگز اجرا نمی‌شوند (مثلا بعد از return).',
    deepExplanation: `این کدها فقط حجم برنامه را زیاد می‌کنند و باعث سردرگمی می‌شوند. ابزارهایی مثل Tree Shaking آن‌ها را حذف می‌کنند.`,
    codeExample: `return true;
echo "این خط هرگز اجرا نمی‌شود"; // Dead Code`,
    visualPrompt: 'اتاقی در خانه که درش تیغه شده و هیچ راه ورودی ندارد.'
  },

  // ================= NEW: PYTHON & GENERAL LANGUAGES =================
  {
    id: 'py-pythonic',
    chapter: Chapter.GENERAL,
    titleEn: 'Pythonic Code',
    titleFa: 'کد پایتونیک',
    abbreviation: 'Pythonic',
    shortDefinition: 'نوشتن کد به سبکی که در جامعه پایتون استاندارد و طبیعی است.',
    deepExplanation: `استفاده از قابلیت‌های خاص پایتون (مثل List Comprehension) به جای نوشتن کد به سبک C یا Java.`,
    codeExample: `// Non-Pythonic:
for i in range(len(list)): print(list[i])
// Pythonic:
for item in list: print(item)`,
    visualPrompt: 'صحبت کردن با لهجه بومی یک زبان به جای ترجمه کلمه به کلمه.'
  },
  {
    id: 'py-pass',
    chapter: Chapter.GENERAL,
    titleEn: 'Pass Keyword',
    titleFa: 'کلمه کلیدی pass',
    abbreviation: 'pass',
    shortDefinition: 'دستوری که هیچ کاری نمی‌کند (Placeholder).',
    deepExplanation: `در پایتون نمی‌توانید بدنه تابع یا کلاس را خالی بگذارید (ارور سینتکس). از pass استفاده می‌کنیم تا بعداً کد را بنویسیم.`,
    codeExample: `def future_function():
    pass # To be implemented`,
    visualPrompt: 'رزرو کردن صندلی سینما برای کسی که هنوز نیامده.'
  },
  {
    id: 'py-pickle',
    chapter: Chapter.GENERAL,
    titleEn: 'Pickling/Unpickling',
    titleFa: 'پیکلینگ (Pickling)',
    abbreviation: 'Pickle',
    shortDefinition: 'فرآیند سریالایز کردن اشیاء در پایتون (تبدیل آبجکت به بایت).',
    deepExplanation: `برای ذخیره کردن یک شیء پیچیده (مثل مدل هوش مصنوعی آموزش دیده) در فایل و بازیابی (Unpickling) آن در آینده.`,
    codeExample: `import pickle
pickle.dump(obj, file) # Save
obj = pickle.load(file) # Load`,
    visualPrompt: 'کنسرو کردن مواد غذایی (Pickling) برای مصرف در آینده (Unpickling).'
  },
  {
    id: 'py-path',
    chapter: Chapter.GENERAL,
    titleEn: 'PYTHONPATH',
    titleFa: 'متغیر محیطی PYTHONPATH',
    abbreviation: 'ENV',
    shortDefinition: 'آدرسی که پایتون در آن به دنبال ماژول‌ها می‌گردد.',
    deepExplanation: `اگر ماژول شما ایمپورت نمی‌شود، احتمالا پوشه آن در PYTHONPATH نیست.`,
    visualPrompt: 'آدرس‌هایی که پستچی بلد است به آن‌ها نامه برساند.'
  },
  {
    id: 'py-lambda',
    chapter: Chapter.GENERAL,
    titleEn: 'Lambda Function',
    titleFa: 'تابع لامبدا (پایتون)',
    abbreviation: 'lambda',
    shortDefinition: 'توابع کوچک و یک خطی بدون نام.',
    deepExplanation: `معادل Arrow Function در جاوااسکریپت. برای کارهای کوچک و سریع (مثل مرتب‌سازی یا فیلتر کردن) استفاده می‌شود.`,
    codeExample: `sum = lambda a, b: a + b
print(sum(5, 3)) # 8`,
    visualPrompt: 'یادداشت چسبان کوچک به جای یک نامه رسمی.'
  },
  {
    id: 'tech-kivy',
    chapter: Chapter.GENERAL,
    titleEn: 'Kivy Framework',
    titleFa: 'فریم‌ورک کیوی (Kivy)',
    abbreviation: 'Kivy',
    shortDefinition: 'کتابخانه پایتون برای ساخت اپلیکیشن‌های چندلمسی (Multi-touch).',
    deepExplanation: `برای ساخت رابط کاربری (UI) که روی ویندوز، لینوکس، مک، اندروید و iOS اجرا شود (Cross Platform).`,
    visualPrompt: 'یک آچار فرانسه که به همه نوع پیچی می‌خورد.'
  },

  // ================= NEW: GENERAL TECH & ARCHITECTURE =================
  {
    id: 'gen-ui-ux',
    chapter: Chapter.GENERAL,
    titleEn: 'UI vs UX',
    titleFa: 'رابط کاربری (UI) و تجربه کاربری (UX)',
    abbreviation: 'UI/UX',
    shortDefinition: 'ظاهر برنامه (UI) در برابر حس و راحتی کار با برنامه (UX).',
    deepExplanation: `UI: رنگ دکمه، فونت، چیدمان (زیبایی).
    UX: آیا کاربر راحت مسیرش را پیدا می‌کند؟ آیا فرآیند خرید منطقی است؟ (کارایی).`,
    visualPrompt: 'UI: زین زیبای اسب. UX: اینکه سوار شدن روی اسب چقدر راحت است.'
  },
  {
    id: 'gen-scale',
    chapter: Chapter.GENERAL,
    titleEn: 'Scalability',
    titleFa: 'مقیاس‌پذیری (Scalability)',
    abbreviation: 'Scale',
    shortDefinition: 'توانایی سیستم برای مدیریت رشد تعداد کاربران.',
    deepExplanation: `Vertical Scaling: ارتقای سخت‌افزار سرور (RAM بیشتر).
    Horizontal Scaling: اضافه کردن سرورهای بیشتر (Load Balancing).`,
    visualPrompt: 'بزرگ کردن بدنه اتوبوس (Vertical) vs اضافه کردن تعداد اتوبوس‌ها (Horizontal).'
  },
  {
    id: 'gen-cross',
    chapter: Chapter.GENERAL,
    titleEn: 'Cross Platform',
    titleFa: 'کراس پلتفرم',
    abbreviation: 'X-Plat',
    shortDefinition: 'نرم‌افزاری که روی سیستم‌عامل‌های مختلف (ویندوز، مک، موبایل) اجرا می‌شود.',
    deepExplanation: `ابزارهایی مثل Flutter, React Native یا Kivy اجازه می‌دهند یک بار کد بنویسید و همه‌جا اجرا کنید.`,
    visualPrompt: 'کلید شاه‌کلید که همه درها را باز می‌کند.'
  },
  {
    id: 'gen-webservice',
    chapter: Chapter.GENERAL,
    titleEn: 'Web Service',
    titleFa: 'وب‌سرویس',
    abbreviation: 'WS',
    shortDefinition: 'سیستمی برای ارتباط دو نرم‌افزار تحت شبکه (معمولا با XML یا JSON).',
    deepExplanation: `شامل پروتکل‌های SOAP (قدیمی، سنگین) و REST (مدرن، سبک). راه ارتباطی سایت شما با درگاه بانک.`,
    visualPrompt: 'مترجم دیپلماتیک که پیام پادشاه یک کشور را به پادشاه کشور دیگر می‌رساند.'
  },
  {
    id: 'gen-comp-orient',
    chapter: Chapter.GENERAL,
    titleEn: 'Component-Oriented Programming',
    titleFa: 'برنامه‌نویسی قطعه‌محور',
    abbreviation: 'COP',
    shortDefinition: 'ساخت نرم‌افزار با ترکیب قطعات مستقل و قابل استفاده مجدد (Component).',
    deepExplanation: `در React یا Vue بسیار رایج است. دکمه، هدر، اسلایدر هر کدام یک کامپوننت هستند که می‌توان در جاهای مختلف استفاده کرد.`,
    visualPrompt: 'قطعات پیش‌ساخته خانه که در کارخانه تولید و در محل نصب می‌شوند.'
  },
  {
    id: 'gen-proto-orient',
    chapter: Chapter.GENERAL,
    titleEn: 'Protocol Oriented Programming',
    titleFa: 'برنامه‌نویسی پروتکل‌محور',
    abbreviation: 'POP',
    shortDefinition: 'پارادایمی (معمولا در Swift) که روی رفتارها (Protocol/Interface) تمرکز دارد تا کلاس‌ها.',
    deepExplanation: `شبیه استفاده از Interface در OOP است اما قدرتمندتر. به جای ارث‌بری از کلاس پدر، قابلیت‌ها را از طریق پروتکل‌ها ترکیب می‌کنیم.`,
    visualPrompt: 'به جای اینکه بگوییم "این پرنده است"، می‌گوییم "این چیزی است که می‌تواند پرواز کند".'
  },
  {
    id: 'gen-autonomous',
    chapter: Chapter.GENERAL,
    titleEn: 'Autonomous',
    titleFa: 'خودمختار (Autonomous)',
    abbreviation: 'Auto',
    shortDefinition: 'سیستمی که بدون دخالت انسان تصمیم می‌گیرد و عمل می‌کند.',
    deepExplanation: `مثل ماشین‌های خودران یا ایجنت‌های نرم‌افزاری که خودشان خطا را تشخیص داده و ریست می‌شوند.`,
    visualPrompt: 'روبات جاروبرقی که خودش خانه را تمیز می‌کند و به شارژر برمی‌گردد.'
  },
  {
    id: 'tech-ar',
    chapter: Chapter.GENERAL,
    titleEn: 'Augmented Reality',
    titleFa: 'واقعیت افزوده (AR)',
    abbreviation: 'AR',
    shortDefinition: 'اضافه کردن عناصر دیجیتال به دنیای واقعی (از طریق دوربین).',
    deepExplanation: `مثل فیلترهای اینستاگرام یا بازی Pokemon Go. تفاوت با VR (واقعیت مجازی) این است که در VR کل دنیا دیجیتالی است، اما در AR لایه‌ای روی واقعیت می‌آید.`,
    visualPrompt: 'عینک هوشمند که قیمت اجناس را بالای سرشان نشان می‌دهد.'
  },
  {
    id: 'cs-zbuffer',
    chapter: Chapter.GENERAL,
    titleEn: 'Z-Buffering',
    titleFa: 'زد بافر (Z-Buffering)',
    abbreviation: 'Z-Buf',
    shortDefinition: 'تکنیکی در گرافیک سه بعدی برای تشخیص اینکه کدام جسم جلوتر است.',
    deepExplanation: `مدیریت عمق تصویر (محور Z). اگر جسم A جلوی جسم B باشد، زد بافر باعث می‌شود جسم B دیده نشود (رندر نشود).`,
    visualPrompt: 'نقاشی پرسپکتیو: کوهی که جلوی خورشید است، باعث می‌شود بخشی از خورشید دیده نشود.'
  },
  {
    id: 'server-apache',
    chapter: Chapter.GENERAL,
    titleEn: 'Apache Web Server',
    titleFa: 'آپاچی',
    abbreviation: 'Apache',
    shortDefinition: 'یکی از قدیمی‌ترین و محبوب‌ترین نرم‌افزارهای وب‌سرور.',
    deepExplanation: `درخواست HTTP را از مرورگر می‌گیرد و به PHP تحویل می‌دهد. از فایل .htaccess برای تنظیمات استفاده می‌کند. رقیب اصلی آن Nginx است.`,
    visualPrompt: 'گارسون اصلی رستوران اینترنت.'
  },
  {
    id: 'code-bracket',
    chapter: Chapter.GENERAL,
    titleEn: 'Brackets & Scope Blocks',
    titleFa: 'براکت (Bracket) و بلوک‌ها',
    abbreviation: '{}',
    shortDefinition: 'علامت‌های [] و {} که ساختار و محدوده کد را تعیین می‌کنند.',
    deepExplanation: `در اکثر زبان‌ها (C, PHP, JS, Java) از {} برای مشخص کردن شروع و پایان یک بلوک کد (مثلا بدنه تابع یا حلقه) استفاده می‌شود. در پایتون از فاصله (Indentation) استفاده می‌شود.`,
    visualPrompt: 'دیوارهای اتاق که محدوده اتاق را مشخص می‌کنند.'
  },
  {
    id: 'gen-agile-ideal',
    chapter: Chapter.GENERAL,
    titleEn: 'Iterative & IDEAL',
    titleFa: 'توسعه تکرار شونده و IDEAL',
    abbreviation: 'Iterative',
    shortDefinition: 'مدل توسعه نرم‌افزار که در چرخه‌های تکرار شونده محصول را کامل می‌کند.',
    deepExplanation: `به جای اینکه ۲ سال صبر کنید تا کل نرم‌افزار ساخته شود، هر ۲ هفته یک نسخه قابل استفاده می‌دهید (Agile/Scrum). مدل IDEAL شامل مراحل: Initiating, Diagnosing, Establishing, Acting, Learning است.`,
    visualPrompt: 'نقاشی که اول طرح کلی را می‌کشد، بعد رنگ می‌زند، بعد سایه‌زنی می‌کند (لایه لایه کامل می‌شود).'
  },

  // ================= EXISTING GENERAL ITEMS (Preserved) =================
  {
    id: 'gen-2',
    chapter: Chapter.GENERAL,
    titleEn: 'Docker Commands',
    titleFa: 'داکر و دستورات کاربردی',
    abbreviation: 'Docker',
    shortDefinition: 'پلتفرم کانتینرسازی برای اجرای برنامه در محیط ایزوله.',
    deepExplanation: `تفاوت Image و Container: ایمیج مثل کلاس (قالب) است و کانتینر مثل شیء (نمونه اجرا شده).`,
    codeExample: `docker run -p 80:80 nginx`,
    visualPrompt: 'کانتینرهای کشتی باری.'
  },
  {
    id: 'gen-microservices',
    chapter: Chapter.GENERAL,
    titleEn: 'Microservices Architecture',
    titleFa: 'معماری میکروسرویس',
    abbreviation: 'Micro',
    shortDefinition: 'شکستن برنامه بزرگ به سرویس‌های کوچک و مستقل.',
    deepExplanation: `هر سرویس دیتابیس خودش را دارد.`,
    codeExample: `Http::get('http://inventory/check');`,
    visualPrompt: 'ناوگان کشتی‌های کوچک.'
  },
  {
    id: 'gen-hexagonal',
    chapter: Chapter.GENERAL,
    titleEn: 'Hexagonal Architecture',
    titleFa: 'معماری هگزagonal',
    abbreviation: 'Hex',
    shortDefinition: 'جداسازی هسته منطق برنامه از ابزارهای خارجی.',
    deepExplanation: `پورت و آداپتور.`,
    codeExample: `Domain / App / Infra`,
    visualPrompt: 'هسته‌ای محافظت شده.'
  },
  {
    id: 'gen-jira',
    chapter: Chapter.GENERAL,
    titleEn: 'Jira & Agile/Scrum',
    titleFa: 'جیرا و اسکرام',
    abbreviation: 'Jira',
    shortDefinition: 'مدیریت پروژه چابک.',
    deepExplanation: `اسپرینت، بک‌لاگ، برد.`,
    codeExample: `Ticket: TODO -> DONE`,
    visualPrompt: 'تخته وایت‌برد تسک‌ها.'
  },
  {
    id: 'gen-sec-tools',
    chapter: Chapter.GENERAL,
    titleEn: 'Security Tools',
    titleFa: 'ابزارهای تست امنیت',
    abbreviation: 'SecTools',
    shortDefinition: 'Burp Suite, OWASP ZAP.',
    deepExplanation: `پیدا کردن حفره‌ها.`,
    codeExample: `sqlmap -u target.com`,
    visualPrompt: 'دستگاه اشعه ایکس.'
  },
  {
    id: 'gen-1',
    chapter: Chapter.GENERAL,
    titleEn: 'Git',
    titleFa: 'گیت (کنترل نسخه)',
    abbreviation: 'Git',
    shortDefinition: 'سیستم ثبت تاریخچه تغییرات.',
    deepExplanation: `Merge, Rebase, Conflict.`,
    codeExample: `git commit -m "Fix"`,
    visualPrompt: 'درخت زمان.'
  },
  {
    id: 'gen-new-cicd',
    chapter: Chapter.GENERAL,
    titleEn: 'CI/CD',
    titleFa: 'انتشار پیوسته',
    abbreviation: 'DevOps',
    shortDefinition: 'اتوماسیون تست و دیپلوی.',
    deepExplanation: `CI: تست خودکار. CD: آپلود خودکار.`,
    codeExample: `pipeline: build -> test -> deploy`,
    visualPrompt: 'خط تولید کارخانه.'
  },
  {
    id: 'gen-new-cors',
    chapter: Chapter.GENERAL,
    titleEn: 'CORS',
    titleFa: 'CORS',
    abbreviation: 'CORS',
    shortDefinition: 'محدودیت دسترسی مرورگر به API دیگر.',
    deepExplanation: `Access-Control-Allow-Origin.`,
    codeExample: `Header: Access-Control-Allow-Origin: *`,
    visualPrompt: 'ویزای ورود.'
  },
  {
    id: 'gen-6',
    chapter: Chapter.GENERAL,
    titleEn: 'OWASP Top 10',
    titleFa: 'OWASP Top 10',
    abbreviation: 'Sec',
    shortDefinition: '۱۰ خطر امنیتی اصلی وب.',
    deepExplanation: `SQLi, XSS, CSRF.`,
    codeExample: `' OR 1=1 --`,
    visualPrompt: 'لیست سیاه پلیس.'
  },
  {
    id: 'gen-7',
    chapter: Chapter.GENERAL,
    titleEn: 'Redis',
    titleFa: 'ردیس',
    abbreviation: 'Redis',
    shortDefinition: 'دیتابیس In-Memory سریع.',
    deepExplanation: `کشینگ و صف.`,
    codeExample: `SET key value`,
    visualPrompt: 'حافظه موقت مغز.'
  },
  {
    id: 'gen-new-1',
    chapter: Chapter.GENERAL,
    titleEn: 'HTTP Methods',
    titleFa: 'متدهای HTTP',
    abbreviation: 'HTTP',
    shortDefinition: 'GET, POST, PUT, DELETE.',
    deepExplanation: `افعال وب.`,
    codeExample: `GET /users`,
    visualPrompt: 'افعال زبان.'
  },
  {
    id: 'gen-new-idem',
    chapter: Chapter.GENERAL,
    titleEn: 'Idempotency',
    titleFa: 'تکرارپذیری',
    abbreviation: 'Safe',
    shortDefinition: 'نتیجه یکسان با تکرار درخواست.',
    deepExplanation: `GET امن است، POST نیست.`,
    codeExample: `Delete x 10 = Delete x 1`,
    visualPrompt: 'دکمه آسانسور.'
  },
  {
    id: 'gen-new-2',
    chapter: Chapter.GENERAL,
    titleEn: 'HTTP Status Codes',
    titleFa: 'کدهای وضعیت HTTP',
    abbreviation: 'Status',
    shortDefinition: '200, 404, 500.',
    deepExplanation: `نتیجه درخواست.`,
    codeExample: `404 Not Found`,
    visualPrompt: 'چراغ راهنمایی.'
  },
  {
    id: 'gen-new-3',
    chapter: Chapter.GENERAL,
    titleEn: 'RESTful API',
    titleFa: 'رست API',
    abbreviation: 'REST',
    shortDefinition: 'معماری استاندارد API.',
    deepExplanation: `Stateless, Resource-based.`,
    codeExample: `GET /users/1`,
    visualPrompt: 'زبان مشترک.'
  },
  {
    id: 'gen-new-sess',
    chapter: Chapter.GENERAL,
    titleEn: 'Session vs Cookie',
    titleFa: 'تفاوت سشن و کوکی',
    abbreviation: 'Auth',
    shortDefinition: 'ذخیره سمت سرور (Session) vs کلاینت (Cookie).',
    deepExplanation: `کوکی ناامن، سشن امن.`,
    codeExample: `session('user_id')`,
    visualPrompt: 'کارت پرسنلی vs پرونده بایگانی.'
  },
  {
    id: 'gen-new-techdebt',
    chapter: Chapter.GENERAL,
    titleEn: 'Technical Debt',
    titleFa: 'بدهی فنی',
    abbreviation: 'Debt',
    shortDefinition: 'هزینه اصلاح کد کثیف در آینده.',
    deepExplanation: `سرعت الان = کندی فردا.`,
    codeExample: `TODO: Refactor`,
    visualPrompt: 'وام بانکی.'
  },
  {
    id: 'gen-new-semver',
    chapter: Chapter.GENERAL,
    titleEn: 'Semantic Versioning',
    titleFa: 'نسخه‌گذاری معنایی',
    abbreviation: 'SemVer',
    shortDefinition: 'Major.Minor.Patch',
    deepExplanation: `استاندارد ورژن.`,
    codeExample: `v1.0.2`,
    visualPrompt: 'کیلومترشمار.'
  },
  {
    id: 'gen-new-webhook',
    chapter: Chapter.GENERAL,
    titleEn: 'Webhook',
    titleFa: 'وب‌هوک',
    abbreviation: 'Hook',
    shortDefinition: 'اطلاع‌رسانی معکوس سرور به سرور.',
    deepExplanation: `بانک به سایت ما خبر می‌دهد.`,
    codeExample: `POST /callback`,
    visualPrompt: 'زنگ در.'
  },
  {
    id: 'gen-new-race',
    chapter: Chapter.GENERAL,
    titleEn: 'Race Condition',
    titleFa: 'شرایط مسابقه',
    abbreviation: 'Race',
    shortDefinition: 'تداخل پردازش‌های همزمان.',
    deepExplanation: `نیاز به Lock دارد.`,
    codeExample: `lockForUpdate()`,
    visualPrompt: 'عبور از در باریک.'
  },
  {
    id: 'gen-new-loadbalance',
    chapter: Chapter.GENERAL,
    titleEn: 'Load Balancing',
    titleFa: 'توزیع بار',
    abbreviation: 'LB',
    shortDefinition: 'پخش کردن ترافیک بین سرورها.',
    deepExplanation: `Nginx, HAProxy.`,
    codeExample: `upstream backend...`,
    visualPrompt: 'پلیس راهنمایی.'
  },
  {
    id: 'gen-arch-mvc',
    chapter: Chapter.GENERAL,
    titleEn: 'MVC Architecture',
    titleFa: 'معماری MVC',
    abbreviation: 'MVC',
    shortDefinition: 'Model-View-Controller.',
    deepExplanation: `جداسازی لاجیک، دیتا و ویو.`,
    codeExample: `Controller -> Model -> View`,
    visualPrompt: 'رستوران.'
  },
  {
    id: 'gen-arch-ddd',
    chapter: Chapter.GENERAL,
    titleEn: 'Domain-Driven Design',
    titleFa: 'طراحی دامنه محور (DDD)',
    abbreviation: 'DDD',
    shortDefinition: 'تمرکز بر منطق بیزینس.',
    deepExplanation: `Bounded Context.`,
    codeExample: `Ubiquitous Language`,
    visualPrompt: 'نقشه کشورها.'
  },
  {
    id: 'gen-arch-mvvm',
    chapter: Chapter.GENERAL,
    titleEn: 'MVVM Architecture',
    titleFa: 'معماری MVVM',
    abbreviation: 'MVVM',
    shortDefinition: 'Model-View-ViewModel (Vue/React).',
    deepExplanation: `Data Binding.`,
    codeExample: `v-model`,
    visualPrompt: 'کنترل تلویزیون.'
  },
  {
    id: 'gen-arch-event',
    chapter: Chapter.GENERAL,
    titleEn: 'Event-Driven Architecture',
    titleFa: 'معماری رویداد محور',
    abbreviation: 'EDA',
    shortDefinition: 'ارتباط اجزا با تولید/مصرف رویداد.',
    deepExplanation: `Kafka, RabbitMQ.`,
    codeExample: `emit('order_created')`,
    visualPrompt: 'سیستم عصبی.'
  },
  {
    id: 'gen-arch-serverless',
    chapter: Chapter.GENERAL,
    titleEn: 'Serverless',
    titleFa: 'بدون سرور',
    abbreviation: 'FaaS',
    shortDefinition: 'اجرای تابع بدون مدیریت سرور (AWS Lambda).',
    deepExplanation: `Pay per execution.`,
    codeExample: `handler(event)`,
    visualPrompt: 'تاکسی اینترنتی.'
  },
  {
    id: 'gen-arch-gateway',
    chapter: Chapter.GENERAL,
    titleEn: 'API Gateway',
    titleFa: 'دروازه API',
    abbreviation: 'Gateway',
    shortDefinition: 'دروازه ورود به میکروسرویس‌ها.',
    deepExplanation: `Routing, Auth, Throttling.`,
    codeExample: `Gateway -> Service A`,
    visualPrompt: 'پذیرش هتل.'
  },
  {
    id: 'gen-api-graphql',
    chapter: Chapter.GENERAL,
    titleEn: 'GraphQL',
    titleFa: 'گراف‌کیوال',
    abbreviation: 'GQL',
    shortDefinition: 'کوئری دقیق دیتا از API.',
    deepExplanation: `جلوگیری از Over-fetching.`,
    codeExample: `query { user { name } }`,
    visualPrompt: 'سلف سرویس.'
  }
];
