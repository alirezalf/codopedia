import { Term, Chapter } from '../../types';

export const termsPart7: Term[] = [
  // --- Category 1: OOP Basics ---
  {
    id: 'qa-oop-class',
    chapter: Chapter.OOP,
    titleEn: 'Class (OOP)',
    titleFa: 'کلاس (Class)',
    shortDefinition: 'الگو یا قالبی برای ساختن آبجکت.',
    deepExplanation: 'کلاس مثل یک فرم خالی، نقشه یا الگو است که ساختار (ویژگی‌ها) و رفتار (متدها) را تعیین می‌کند. مثلا نقشه یک ماشین ماشین واقعی نیست، اما نحوه ساخت آن را مشخص می‌کند.'
  },
  {
    id: 'qa-oop-object',
    chapter: Chapter.OOP,
    titleEn: 'Object (OOP)',
    titleFa: 'شیء (Object)',
    shortDefinition: 'یک نمونه ساخته‌شده از کلاس.',
    deepExplanation: 'وقتی یک کلاس را نمونه‌سازی (Instantiate) می‌کنیم، یک شیء ساخته می‌شود. ماشین ساخته شده از روی یک نقشه مشخص.'
  },
  {
    id: 'qa-oop-inheritance',
    chapter: Chapter.OOP,
    titleEn: 'Inheritance',
    titleFa: 'وراثت (Inheritance)',
    shortDefinition: 'امکان ارث‌بری ویژگی‌های کلاس والد توسط کلاس فرزند.',
    deepExplanation: 'کلاس فرزند می‌تواند ویژگی‌های کلاس والد را بگیرد و مجددا استفاده کند. باعث جلوگیری از نوشتن کدهای تکراری می‌شود.'
  },
  {
    id: 'qa-oop-encapsulation',
    chapter: Chapter.OOP,
    titleEn: 'Encapsulation',
    titleFa: 'کپسوله‌سازی (Encapsulation)',
    shortDefinition: 'پنهان‌سازی داده‌ها در شیء و دسترسی از طریق متدهای مجاز.',
    deepExplanation: 'داده‌ها را درون کلاس پنهان می‌کنیم و متدهایی مثل Getter و Setter را برای اعمال قوانین یا محافظت از داده‌ها قرار می‌دهیم.'
  },
  {
    id: 'qa-oop-polymorphism',
    chapter: Chapter.OOP,
    titleEn: 'Polymorphism',
    titleFa: 'پلی‌مورفیسم (چندریختی)',
    shortDefinition: 'رفتار متفاوت یک متد با نام یکسان در کلاس‌های مختلف.',
    deepExplanation: 'یک تابع در کلاس‌های مختلف می‌تواند کار متفاوتی انجام دهد. مثلاً تابع startEngine در ماشین بنزینی و برقی کاملا متفاوت عمل می‌کند.'
  },
  {
    id: 'qa-oop-abstraction',
    chapter: Chapter.OOP,
    titleEn: 'Abstraction',
    titleFa: 'ابسترکشن (انتزاع)',
    shortDefinition: 'پنهان کردن جزئیات پیچیده و نمایش یک رابط کاربری ساده.',
    deepExplanation: 'همانطور که راننده نیازی نیست موتور را بشناسد تا با پدال گاز کار کند، یک کلاس هم رابط ساده ارائه می‌دهد و محاسبات پیچیده را پنهان می‌سازد.'
  },
  {
    id: 'qa-oop-interface',
    chapter: Chapter.OOP,
    titleEn: 'Interface',
    titleFa: 'اینترفیس (Interface)',
    shortDefinition: 'قراردادی که مشخص می‌کند کلاس حتماً چه متدهایی را پیاده‌سازی کند.',
    deepExplanation: 'هیچ بدنه و ویژگی ندارد، صرفاً قانون‌گذاری می‌کند. هر کلاسی که آن را implement کند مجبور به نوشتن بدنه متدهاست.'
  },
  {
    id: 'qa-oop-trait',
    chapter: Chapter.OOP,
    titleEn: 'Trait',
    titleFa: 'تِریت (Trait)',
    shortDefinition: 'مجموعه‌ای از متدها که به کلاس‌ها تزریق (Use) می‌شوند.',
    deepExplanation: 'چند کلاس مستقل بدون نیاز به وراثت مستقیم می‌توانند برای جلوگیری از تکرار کد، از Trait استفاده کنند.'
  },
  {
    id: 'qa-oop-static',
    chapter: Chapter.OOP,
    titleEn: 'Static Method',
    titleFa: 'متد استاتیک',
    shortDefinition: 'متدی که بدون ساخت شیء، مستقیماً از کلاس صدا زده می‌شود.',
    deepExplanation: 'درون این نوع متدها نمیتوان از this$ استفاده کرد چون به نمونه مشخصی تعلق ندارند (فقط self::).'
  },
  {
    id: 'qa-oop-visibility',
    chapter: Chapter.OOP,
    titleEn: 'Visibility',
    titleFa: 'سطح دسترسی (Visibility)',
    shortDefinition: 'تعیین سطح دسترسی با public، protected، private',
    deepExplanation: 'پابلیک (همه جا)، پروتکتد (در خود کلاس و فرزندان)، پرایوت (فقط داخل همان کلاس مجاز است).'
  },

  // --- Category 2: Laravel Design Patterns ---
  {
    id: 'qa-pat-container',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Service Container',
    titleFa: 'سرویس کانتینر (Service Container)',
    shortDefinition: 'ابزار مرکزی لاراول برای مدیریت وابستگی‌ها و ایجاد کلاس‌ها.',
    deepExplanation: 'وظیفه Dependency Injection و مدیریت چرخه حیات آبجکت‌ها را دارد.'
  },
  {
    id: 'qa-pat-provider',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Service Provider',
    titleFa: 'سرویس پرووایدر (Service Provider)',
    shortDefinition: 'محل معرفی و پیکربندی کلاس‌ها، سرویس‌ها و تنظیمات لاراول.',
    deepExplanation: 'مرکز راه‌اندازی (Bootstrapping) اپلیکیشن. قلب لاراول است.'
  },
  {
    id: 'qa-pat-di',
    chapter: Chapter.PATTERNS,
    titleEn: 'Dependency Injection (DI)',
    titleFa: 'تزریق وابستگی (DI)',
    shortDefinition: 'پاس دادن اشیاء مورد نیاز به کلاس به جای ساخت در داخل آن.',
    deepExplanation: 'باعث می‌شود کدها کمتر به هم گره بخورند (Loose Coupling) و تست آنها راحت‌تر شود.'
  },
  {
    id: 'qa-pat-repository',
    chapter: Chapter.PATTERNS,
    titleEn: 'Repository Pattern',
    titleFa: 'الگوی مخزن (Repository)',
    shortDefinition: 'لایه‌ای مجزا بین کنترلر و مدل برای مدیریت دیتابیس.',
    deepExplanation: 'کار با دیتابیس را از منطق برنامه جدا می‌کند تا مدل دیتابیس در آینده راحت‌تر تغییر کند.'
  },
  {
    id: 'qa-pat-singleton',
    chapter: Chapter.PATTERNS,
    titleEn: 'Singleton Pattern',
    titleFa: 'الگوی سینگلتون (Singleton)',
    shortDefinition: 'تضمین می‌کند که فقط یک نمونه از کلاس در کل برنامه ساخته شود.',
    deepExplanation: 'در لاراول توسط کانتینر مدیریت می‌شود و از ساخت نمونه‌های تکراری و اشغال حافظه پرهیز خواهد شد.'
  },
  {
    id: 'qa-pat-factory',
    chapter: Chapter.PATTERNS,
    titleEn: 'Factory Pattern',
    titleFa: 'الگوی فکتوری (Factory)',
    shortDefinition: 'کلاسی تخصصی برای ساخت اشیای دیگر.',
    deepExplanation: 'مثل User::factory() در لاراول که اشیاء را می‌سازد.'
  },
  {
    id: 'qa-pat-strategy',
    chapter: Chapter.PATTERNS,
    titleEn: 'Strategy Pattern',
    titleFa: 'الگوی استراتژی (Strategy)',
    shortDefinition: 'انتخاب الگوریتم مختلف در زمان اجرا بدون تغییر کد اصلی.',
    deepExplanation: 'مثل یک درگاه پرداخت که کاربر می‌تواند هنگام خرید بین بانک سامان و ملت انتخاب کند.'
  },
  {
    id: 'qa-pat-facade',
    chapter: Chapter.PATTERNS,
    titleEn: 'Facade Pattern',
    titleFa: 'الگوی فاساد (Facade)',
    shortDefinition: 'فراهم کردن یک رابط استاتیک ساده به کدهای پیچیده.',
    deepExplanation: 'مثل Cache::get() در لاراول که کارکرد پیچیده پشت‌پرده را خیلی راحت در دسترس می‌گذارد.'
  },
  {
    id: 'qa-pat-event-driven',
    chapter: Chapter.PATTERNS,
    titleEn: 'Event-Driven Pattern',
    titleFa: 'الگوی رویدادمحور',
    shortDefinition: 'اجرای کدها بر اساس وقوع رخداد (Event).',
    deepExplanation: 'کلاسی کاری می‌کند و یک رویداد منتشر می‌کند، دیگر کلاسها به آن گوش می‌دهند و واکنش می‌دهند.'
  },

  // --- Category 3: Laravel Core ---
  {
    id: 'qa-lar-eloquent',
    chapter: Chapter.DATABASE,
    titleEn: 'Eloquent ORM',
    titleFa: 'الوکئونت (Eloquent ORM)',
    shortDefinition: 'رابط نقشه‌برداری اشیاء (ORM) پیش‌فرض لاراول.',
    deepExplanation: 'مدیریت کوئری‌ها را بسیار آسان کرده و هر جدول دیتابیس را با یک مدل به هم ارتباط می‌دهد.'
  },
  {
    id: 'qa-lar-blade',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Blade Template Engine',
    titleFa: 'موتور قالب‌ساز Blade',
    shortDefinition: 'موتور قدرتمند لاراول برای نوشتن کدهای PHP درون فایل HTML.',
    deepExplanation: 'با دایرکتیوهایی مثل foreach و if کدنویسی را کوتاه، امن و ساده می‌کند.'
  },
  {
    id: 'qa-lar-artisan',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Artisan CLI',
    titleFa: 'خط فرمان Artisan',
    shortDefinition: 'ابزار خط فرمان لاراول برای ساخت فایل‌ها، جداول و دیباگ.',
    deepExplanation: 'با استفاده از دستورات php artisan فرمان‌هایی سریع را اجرا می‌کند.'
  },
  {
    id: 'qa-lar-formrequest',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Form Request',
    titleFa: 'ریکوئست (Form Request)',
    shortDefinition: 'کلاسی اختصاصی برای اعتبارسنجی (Validation) اطلاعات ورودی کاربر.',
    deepExplanation: 'اعتبارسنجی را از کنترلر جدا کرده و کدها را مینیمال و تمیزتر می‌کند.'
  },
  {
    id: 'qa-lar-apiresource',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'API Resource',
    titleFa: 'ریسورس (API Resource)',
    shortDefinition: 'لایه تبدیل مدل‌ها و کالکشن‌ها به خروجی ساخت‌یافته JSON.',
    deepExplanation: 'میتوانید فیلدهایی که در خروجی API نشان داده می‌شوند یا نام آنها را تغییر دهید.'
  },

  // --- Category 4: Events, Jobs & Queues ---
  {
    id: 'qa-queue-event',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Event & Listener',
    titleFa: 'رویداد و شنونده (Event & Listener)',
    shortDefinition: 'رویداد رخداد یک کار را اعلام می‌کند و Listener واکنش نشان می‌دهد.',
    deepExplanation: 'برای از بین بردن گره‌خوردگی کد. (مثال ثبت کاربر: تولید رویداد UserCreated -> ارسال ایمیل).'
  },
  {
    id: 'qa-queue-job',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Queue & Job',
    titleFa: 'صف و جاب (Queue & Job)',
    shortDefinition: 'کارهای سنگین را در پس‌زمینه و روی صف‌های مختلف اجرا می‌کند.',
    deepExplanation: 'جلوگیری از کند شدن برنامه برای کاربر هنگام ارسال ۱۰۰ ایمیل یا ساخت تصاویر بندانگشتی.'
  },
  {
    id: 'qa-queue-worker',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Queue Worker',
    titleFa: 'کارگر صف (Worker)',
    shortDefinition: 'یک پروسس دائم‌الاجرا که صف را بررسی و Job ها را اجرا می‌کند.',
    deepExplanation: 'با فرمان php artisan queue:work اجرا شده و بی‌وقفه صف را برای اجرای وظایف می‌بلعد.'
  },
  {
    id: 'qa-queue-notification',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Notification',
    titleFa: 'اعلان (Notification)',
    shortDefinition: 'سیستمی برای ارسال انواع پیام به کاربران (ایمیل، پیامک، دیتابیس، Slack).',
    deepExplanation: 'خروجی‌های متفاوتی را تنها با ساخت یک کلاس ساده فراهم می‌کند.'
  },

  // --- Category 5 & 6: Database & Testing ---
  {
    id: 'qa-db-eagerloading',
    chapter: Chapter.DATABASE,
    titleEn: 'Eager Loading vs N+1',
    titleFa: 'مشکل Eager Loading و N+1',
    shortDefinition: 'بارگیری زودهنگام روابط در دیتابیس برای جلوگیری از ارسال کوئری به ازای هر ردیف.',
    deepExplanation: 'بارگیری روابط مدل با متد with() در لاراول برای حل مشکل بزرگ N+1 و درخواست‌های اضافه استفاده می‌شود.'
  },
  {
    id: 'qa-db-softdelete',
    chapter: Chapter.DATABASE,
    titleEn: 'Soft Delete',
    titleFa: 'حذف نرم (Soft Delete)',
    shortDefinition: 'حذف نشدن رکورد از دیتابیس بلکه فقط پر کردن فیلد deleted_at.',
    deepExplanation: 'رکورد به شکل ظاهری مخفی می‌شود اما در دیتابیس وجود دارد و می‌توان آن را ریکاوری کرد.'
  },
  {
    id: 'qa-db-joins',
    chapter: Chapter.DATABASE,
    titleEn: 'SQL JOINs',
    titleFa: 'انواع JOIN در دیتابیس',
    shortDefinition: 'ادغام داده‌های جداول مختلف.',
    deepExplanation: `- INNER JOIN: فقط ستون‌های مشترک.
- LEFT JOIN: همه ستون‌های جدول چپ به علاوه دیتاهای یافت شده جدول راست (یا NULL).
- RIGHT JOIN: دقیقاً عکس LEFT JOIN.
- CROSS JOIN: ترکیب ضرب‌دکارت (همه با هم).`
  },
  {
    id: 'qa-test-phpunit',
    chapter: Chapter.TESTING,
    titleEn: 'PHPUnit & Pest',
    titleFa: 'تستینگ (PHPUnit & Pest)',
    shortDefinition: 'فریم‌ورک‌هایی برای نوشتن کدهای تستی برای اطمینان از سلامت پروژه.',
    deepExplanation: 'با تست واحد (Unit) منطق ساده متد را و با تست ویژگی (Feature) کلیت یک کار (مثلا ورود کاربر) را می‌سنجیم.'
  },

  // --- Architecture & Interview Questions ---
  {
    id: 'qa-arch-monolithic',
    chapter: Chapter.GENERAL,
    titleEn: 'Monolithic Architecture',
    titleFa: 'معماری مونولیتیک (یکپارچه)',
    shortDefinition: 'همه چیز (رابط کاربری، منطق، پرداخت) در یک پروژه واحد و یکتکه‌ است.',
    deepExplanation: 'ساده‌ترین نوع شروع یک برنامه اما در هنگام رشد پروژه کار تیمی و دیپلوی کد سخت‌تر خواهد شد.'
  },
  {
    id: 'qa-arch-microservices',
    chapter: Chapter.GENERAL,
    titleEn: 'Microservices Architecture',
    titleFa: 'میکروسرویس',
    shortDefinition: 'تقسیم پروژه بزرگ به سرویس‌های کوچکتر مستقل (مثلا سرویس کاربران، پیام‌رسان، پرداخت).',
    deepExplanation: 'هر سرویس میتواند زبان برنامه‌نویسی و دیتابیس خودش را داشته باشد و از طریق API یا صف‌ها با هم حرف بزنند.'
  },
  {
    id: 'qa-arch-rest-graphql',
    chapter: Chapter.GENERAL,
    titleEn: 'REST vs GraphQL',
    titleFa: 'تفاوت REST و GraphQL',
    shortDefinition: 'در REST اندپوینت‌های متعدد وجود دارد اما در GraphQL کلاینت خودش انتخاب می‌کند چه فیلدهایی بیاید.',
    deepExplanation: 'GraphQL مشکل over-fetching و under-fetching را حل می‌کند اما پیاده‌سازی و کَش‌سازی آن کمی پیچیده‌تر است.'
  },
  {
    id: 'qa-arch-stateful-stateless',
    chapter: Chapter.GENERAL,
    titleEn: 'Stateful vs Stateless',
    titleFa: 'وضعیت (Stateful vs Stateless)',
    shortDefinition: 'در حالت استیت‌لس سرور اطلاعات کلاینت را ذخیره نمی‌کند.',
    deepExplanation: 'استیت‌فول مثل ذخیره نشست در لاراولی است. اما استیت‌لس مثل JWT که اطلاعات کاربر درون توکن است و هیچ‌جا قفل نیست (مقیاس‌پذیری راحت).'
  },
  {
    id: 'qa-arch-cqrs',
    chapter: Chapter.GENERAL,
    titleEn: 'CQRS Architecture',
    titleFa: 'معماری CQRS',
    shortDefinition: 'جداسازی مدل خواندن از مدل نوشتن.',
    deepExplanation: 'برای جاهایی با لود دسترسی بسیار بالا. دستورات (Commands) اطلاعات را تغییر میدهند اما دیتابیس خواندن (Queries) ممکن است سریع‌تر باشد (مثل Elastic).'
  },
  {
    id: 'qa-arch-event-sourcing',
    chapter: Chapter.GENERAL,
    titleEn: 'Event Sourcing',
    titleFa: 'الگوی Event Sourcing',
    shortDefinition: 'به جای ذخیره موجودی، فقط رویدادها (تراکنش‌ها) ذخیره می‌شوند.',
    deepExplanation: 'برای فهمیدن وضعیت یک شیء مجدداً همه رویدادها را پلی می‌کنند. مناسب بانک‌ها، اما پیچیدگی زیادی دارد.'
  },
  {
    id: 'qa-git-rebase',
    chapter: Chapter.GENERAL,
    titleEn: 'Git Merge vs Rebase',
    titleFa: 'فرق Merge و Rebase در گیت',
    shortDefinition: 'در ادغام مرج، یک کامیت جدید ثبت می‌شود، در ری‌بیس پایه شاخه جابه‌جا می‌گردد.',
    deepExplanation: '- Merge: تاریخچه حفظ می‌شود اما شلوغ است.\n- Rebase: تاریخچه به صورت یک خط تمیز و متوالی ادامه می‌یابد اما تاریخ واقعی کامیت تغییر می‌کند. نباید در شاخه اشتراکی استفاده شود.'
  },
  {
    id: 'qa-network-http',
    chapter: Chapter.GENERAL,
    titleEn: 'HTTP vs HTTPS',
    titleFa: 'تفاوت HTTP و HTTPS',
    shortDefinition: 'در نسخه ایمن (S) اطلاعات از طریق SSL/TLS رمزنگاری می‌شود.',
    deepExplanation: 'جلوگیری کننده از حملات مرد میانی (MitM) و شنود شبکه. پورت ۸۰ برای HTTP و ۴۴۳ برای HTTPS استفاده می‌شود.'
  },
  {
    id: 'qa-network-websocket',
    chapter: Chapter.GENERAL,
    titleEn: 'WebSocket vs Socket',
    titleFa: 'وب‌سوکت در برابر سوکت',
    shortDefinition: 'مدلی از ارتباط پایدار و پیوسته و دوطرفه (Full-Duplex).',
    deepExplanation: 'برخلاف HTTP که باید ریکوئست بدهیم تا ریسپانس دریافت کنیم، در وب‌سوکت خود سرور هر زمان دیتایی داشته باشد پوش می‌کند (پوشر، ریل‌تایم).'
  },
  {
    id: 'qa-deployment-cicd',
    chapter: Chapter.GENERAL,
    titleEn: 'CI/CD Pipelines',
    titleFa: 'سی‌آی/سی‌دی (CI/CD)',
    shortDefinition: 'اتوماسیون تست (استمرار ادغام) و عرضه نسخه‌های جدید (استقرار).',
    deepExplanation: 'با یک کلیک پوش کردن پروژه، کارهای تستینگ، بررسی کد و سپس کپی شدن فایل‌هاها روی سرور اصلی کاملاً خودکار انجام می‌شود.'
  },
  {
    id: 'qa-deployment-docker',
    chapter: Chapter.GENERAL,
    titleEn: 'Docker vs Virtual Machine',
    titleFa: 'داکر، کانتینر در برابر ماشین مجازی',
    shortDefinition: 'داکر منابع را در سطح سیستم‌عامل ایزوله می‌کند، درحالی‌که VM سخت‌افزار را شبیه‌سازی می‌کند.',
    deepExplanation: 'داکر وزن بسیار کمتری داشته و سریع‌تر بوت می‌شود اما ماشین مجازی نیاز به سیستم‌عامل مستقل و اشغال گیگابایتی دارد.'
  },
  {
    id: 'qa-db-transactions',
    chapter: Chapter.DATABASE,
    titleEn: 'Database Transactions & ACID',
    titleFa: 'تراکنش‌ها و اصول ACID',
    shortDefinition: 'اتمیک بودن فرآیندها: همه با هم موفق شوند یا هیچ‌کدام.',
    deepExplanation: 'برای انتقال وجه، کاهش موجودی یک شخص نیازمند افزایش دقیقا متعادل برای دیگری است. ACID مخفف اتمیک، ثبات، ایزوله‌سازی و بقاء است.'
  },
  {
    id: 'qa-db-locks',
    chapter: Chapter.DATABASE,
    titleEn: 'Optimistic vs Pessimistic Lock',
    titleFa: 'قفل خوش‌بینانه و بدبینانه دیتابیس',
    shortDefinition: 'قفل‌ها برای جلوگیری از تداخل (رویت و تغییر همزان ردیف در DB) هستند.',
    deepExplanation: '- Pessimistic Lock: از لحظه اول ردیف را قفل می‌کند (کندی بالا).\n- Optimistic Lock: لحظه ذخیره بررسی می‌کند آیا وضعیت اولیه تغییر کرده یا خیر (بدون قفل دائم).'
  },
  {
    id: 'qa-sec-hashing',
    chapter: Chapter.GENERAL,
    titleEn: 'Encryption vs Hashing',
    titleFa: 'رمزنگاری و هش (Hashing)',
    shortDefinition: 'در رمزنگاری میتوان اطلاعات را رمزگشایی کرد ولی در هش مسیر برگشتی وجود ندارد.',
    deepExplanation: 'پسوردها از طریق هش ذخیره می‌شوند (توسط Bcrypt/Argon2). برای دیتابیس اعتبارسنجی فقط دو هش باید یکسان باشند.'
  },
  {
    id: 'qa-sec-massassign',
    chapter: Chapter.GENERAL,
    titleEn: 'Mass Assignment Security',
    titleFa: 'حفاظت امنیتی پر کردن جمعی (Mass Assignment)',
    shortDefinition: 'جلوگیری از تغییر فیلدهای حیاتی مانند "is_admin" یا "role" از طرف کاربر مخرب.',
    deepExplanation: 'با متغیر fillable (دسترسی مجاز) و guarded در لاراول جلو پرشدن متغیرهای خطرناک گرفته می‌شود.'
  },
  {
    id: 'qa-sec-ssl',
    chapter: Chapter.GENERAL,
    titleEn: 'How to generate SSL?',
    titleFa: 'پیکربندی گواهی‌نامه (SSL)',
    shortDefinition: 'ایجاد تونل امن رمزنگاری.',
    deepExplanation: 'از طریق Let\'s Encrypt (Certbot) و تنظیمات APP_URL در فایل .env و فعال‌سازی اجباری در لاراول از طریق URL::forceScheme.'
  }
];
