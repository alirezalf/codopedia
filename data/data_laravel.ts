
import { Term, Chapter } from '../types';

export const laravelTerms: Term[] = [
  // ================= NEW: LARAVEL ECOSYSTEM =================
  {
    id: 'lar-pkg-scout',
    chapter: Chapter.PACKAGES,
    titleEn: 'Laravel Scout',
    titleFa: 'لاراول اسکاوت (Scout)',
    abbreviation: 'Scout',
    shortDefinition: 'اضافه کردن جستجوی تمام‌متن (Full-text Search) به مدل‌ها.',
    deepExplanation: `سینک کردن مدل‌ها با موتورهای جستجو مثل MeiliSearch یا Algolia. وقتی رکوردی ذخیره می‌شود، خودکار در ایندکس جستجو هم آپدیت می‌شود.`,
    codeExample: `use Searchable;
// User::search('Ali')->get();`,
    visualPrompt: 'سگ شکاری که دنبال هدف می‌گردد.'
  },
  {
    id: 'lar-pkg-sail',
    chapter: Chapter.PACKAGES,
    titleEn: 'Laravel Sail',
    titleFa: 'لاراول سیل (Sail)',
    abbreviation: 'Sail',
    shortDefinition: 'رابط خط فرمان سبک برای کار با محیط توسعه داکر در لاراول.',
    deepExplanation: `بدون نیاز به دانش عمیق داکر، یک محیط توسعه کامل (PHP, MySQL, Redis) را با یک دستور بالا می‌آورد.`,
    codeExample: `./vendor/bin/sail up`,
    visualPrompt: 'قایقی که همه وسایل سفر در آن آماده است و فقط باید بادبان را بکشید.'
  },
  {
    id: 'lar-pkg-pennant',
    chapter: Chapter.PACKAGES,
    titleEn: 'Laravel Pennant',
    titleFa: 'لاراول پینت (Pennant)',
    abbreviation: 'FeatureFlag',
    shortDefinition: 'پکیجی برای مدیریت Feature Flag ها.',
    deepExplanation: `به شما اجازه می‌دهد ویژگی‌های جدید را فقط برای کاربران خاصی فعال کنید (A/B Testing) بدون اینکه کد را تغییر دهید.`,
    codeExample: `Feature::active('beta-dashboard')`,
    visualPrompt: 'پرچمی که اگر بالا باشد عملیات انجام می‌شود، اگر پایین باشد نه.'
  },
  {
    id: 'lar-pkg-pint',
    chapter: Chapter.PACKAGES,
    titleEn: 'Laravel Pint',
    titleFa: 'لاراول پاینت (Pint)',
    abbreviation: 'Pint',
    shortDefinition: 'ابزار اصلاح استایل کد (Code Style Fixer) بر پایه PHP-CS-Fixer.',
    deepExplanation: `کد شما را تمیز، مرتب و استاندارد می‌کند بدون نیاز به کانفیگ پیچیده.`,
    codeExample: `./vendor/bin/pint`,
    visualPrompt: 'آرایشگری که موهای ژولیده کد را مرتب می‌کند.'
  },

  // ================= CHAPTER 4: CORE =================
  {
    id: 'lar-artisan',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Artisan Console',
    titleFa: 'کنسول آرتیسان',
    abbreviation: 'Artisan',
    shortDefinition: 'رابط خط فرمان (CLI) قدرتمند لاراول.',
    deepExplanation: `ابزاری برای تولید خودکار کد (Scaffolding)، اجرای مایگریشن‌ها و مدیریت سیستم. 
    دستورات مهم:
    php artisan make:model Product -m (ساخت مدل و مایگریشن)
    php artisan migrate (اجرای تغییرات دیتابیس)
    php artisan serve (اجرای سرور لوکال)`,
    codeExample: `php artisan list
php artisan make:controller UserController --resource`,
    visualPrompt: 'جعبه ابزار جادویی که با یک دستور کلمات، ساختمان می‌سازد.'
  },
  {
    id: 'lar-1',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Service Container',
    titleFa: 'سرویس کانتینر',
    abbreviation: 'Container',
    shortDefinition: 'مخزن هوشمند مدیریت وابستگی‌ها در لاراول.',
    deepExplanation: `سوال مصاحبه: کانتینر چطور کار می‌کند؟
    پاسخ: وقتی تایپ می‌کنید (Request $r)، لاراول با استفاده از Reflection API می‌فهمد شما چه کلاسی می‌خواهید، آن را از کانتینر پیدا می‌کند (Resolve) و به شما می‌دهد.`,
    codeExample: `// Binding:
app()->bind('Helper', function() { return new Helper(); });

// Resolving:
$helper = app('Helper');`,
    visualPrompt: 'جعبه ابزار هوشمند که هر ابزاری صدا بزنید دستتان می‌دهد'
  },
  {
    id: 'lar-new-bind',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Bind vs Singleton',
    titleFa: 'تفاوت Bind و Singleton',
    abbreviation: 'Binding',
    shortDefinition: 'نحوه ساخت سرویس در کانتینر.',
    deepExplanation: `Bind: هر بار که سرویس را بخواهید، یک نمونه جدید (new) می‌سازد.
    Singleton: فقط یک بار می‌سازد و دفعات بعد همان نمونه قبلی را می‌دهد.`,
    codeExample: `$this->app->bind(Service::class); // New instance every time
$this->app->singleton(DB::class); // Same instance always`,
    visualPrompt: 'Bind مثل خرید بطری آب نو، Singleton مثل پر کردن لیوان شخصی'
  },
  {
    id: 'lar-facades',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Facades',
    titleFa: 'نماها (فاساد)',
    abbreviation: 'Facade',
    shortDefinition: 'رابط استاتیک برای کلاس‌های موجود در سرویس کانتینر.',
    deepExplanation: `وقتی می‌نویسید Route::get()، در واقع متد get استاتیک نیست! فاساد با استفاده از متد جادویی __callStatic درخواست را به نمونه واقعی کلاس در کانتینر می‌فرستد.`,
    codeExample: `// Facade syntax:
Cache::get('key');

// Underlying logic:
app('cache')->get('key');`,
    visualPrompt: 'ماسک صورت که پشت آن چهره واقعی پنهان است'
  },
  {
    id: 'lar-tink',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Laravel Tinker',
    titleFa: 'لاراول تینکر',
    abbreviation: 'Tinker',
    shortDefinition: 'محیط خط فرمان (REPL) برای تعامل زنده با برنامه لاراول.',
    deepExplanation: `تینکر به شما اجازه می‌دهد بدون ساختن Route یا Controller، کدهای لاراول را تست کنید.
    کاربرد: تست کردن متدها، ساختن یوزر ادمین سریع، چک کردن دیتابیس.
    دستور اجرا: php artisan tinker`,
    codeExample: `// داخل محیط Tinker
>>> $user = new User();
>>> $user->name = 'Admin';
>>> $user->save();
// نتیجه: true`,
    visualPrompt: 'اتاق فرمان که می‌توانید مستقیماً به موتور دستور دهید'
  },
  {
    id: 'lar-2',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Service Provider',
    titleFa: 'سرویس پرووایدر',
    abbreviation: 'Provider',
    shortDefinition: 'محل اتصال کلاس‌ها به کانتینر.',
    deepExplanation: `سوال مصاحبه: تفاوت register و boot چیست؟
    register: فقط برای Bind کردن (ثبت نام) کلاس‌ها در کانتینر. نباید اینجا از سرویس‌های دیگر استفاده کنید.
    boot: وقتی همه سرویس‌ها ثبت شدند اجرا می‌شود. برای Event Listenerها و تنظیمات نهایی.`,
    codeExample: `public function register() {
    $this->app->bind(ServiceInterface::class, Service::class);
}`,
    visualPrompt: 'کارگرانی که قبل از باز شدن فروشگاه، قفسه‌ها را پر می‌کنند'
  },
  {
    id: 'lar-3',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Middleware Types',
    titleFa: 'انواع میان‌افزار و کاربرد',
    abbreviation: 'Middleware',
    shortDefinition: 'لایه امنیتی و پردازشی قبل از رسیدن درخواست به کنترلر.',
    deepExplanation: `Global: روی تمام درخواست‌ها اجرا می‌شود (مثل TrimStrings).
    Route: فقط روی روت‌های خاص (مثل auth, throttle).
    Group: روی گروهی از روت‌ها (مثل web, api).`,
    codeExample: `// در Kernel.php
protected $routeMiddleware = [
    'admin' => \App\Http\Middleware\CheckAdmin::class,
];
// استفاده در Route
Route::get('/panel', ...)->middleware('admin');`,
    visualPrompt: 'گیت‌های بازرسی فرودگاه (اول بازرسی عمومی، بعد بازرسی اختصاصی پرواز).'
  },
  {
    id: 'lar-4',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Eloquent ORM',
    titleFa: 'الکونت (ORM)',
    abbreviation: 'Eloquent',
    shortDefinition: 'رابط شی‌گرا برای کار با دیتابیس.',
    deepExplanation: `به جای SQL نوشتن، با کلاس‌ها کار می‌کنید. همچنین شامل روابط (Relationships) مثل hasMany و belongsTo است.`,
    codeExample: `// PHP (Eloquent):
$users = User::where('active', 1)->orderBy('name')->get();

// SQL equivalent:
// SELECT * FROM users WHERE active = 1 ORDER BY name`,
    visualPrompt: 'مترجم همزمان زبان PHP به SQL'
  },
  {
    id: 'lar-new-mass',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Mass Assignment',
    titleFa: 'انتساب انبوه ($fillable)',
    abbreviation: 'Fillable',
    shortDefinition: 'حفاظت امنیتی هنگام ذخیره آرایه در دیتابیس.',
    deepExplanation: `اگر User::create($request->all()) کنید، هکر می‌تواند فیلد is_admin را هم بفرستد. با $fillable مشخص می‌کنید فقط چه فیلدهایی مجازند پر شوند.`,
    codeExample: `protected $fillable = ['name', 'email']; 
// is_admin نادیده گرفته می‌شود`,
    visualPrompt: 'لیست مهمانان مجاز ورودی به مهمانی (Bouncer)'
  },
  {
    id: 'lar-new-1',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Route Model Binding',
    titleFa: 'اتصال مدل به روت',
    abbreviation: 'RMB',
    shortDefinition: 'تزریق خودکار مدل به کنترلر بر اساس پارامتر URL.',
    deepExplanation: `به جای اینکه بنویسید $user = User::find($id)، لاراول خودکار این کار را می‌کند اگر در کنترلر تایپ کنید (User $user).`,
    codeExample: `// Route: /users/{user}
public function show(User $user) {
    return $user; // خودکار آیدی را پیدا کرده
}`,
    visualPrompt: 'دربانی که اسم مهمان را می‌شنود و خودش او را پیدا کرده و تحویل می‌دهد'
  },
  {
    id: 'lar-new-2',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Accessors & Mutators',
    titleFa: 'اکسسور و میوتیتور',
    abbreviation: 'Get/Set',
    shortDefinition: 'تغییر داده هنگام دریافت (Accessor) یا ذخیره (Mutator).',
    deepExplanation: `Accessor: نام کاربر را در دیتابیس کوچک ذخیره کرده‌اید اما می‌خواهید همیشه بزرگ نمایش داده شود (getFirstNameAttribute).
    Mutator: کاربر پسورد را ساده وارد می‌کند اما شما هش شده ذخیره می‌کنید (setPasswordAttribute).`,
    codeExample: `// Accessor (get):
public function getNameAttribute($value) {
    return ucfirst($value);
}`,
    visualPrompt: 'فیلتر اینستاگرام که روی عکس (داده) اعمال می‌شود تا زیباتر نمایش داده شود'
  },
  {
    id: 'lar-new-3',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Eloquent Scopes',
    titleFa: 'اسکوپ‌های الکونت',
    abbreviation: 'Scope',
    shortDefinition: 'فیلترهای کوئری قابل استفاده مجدد.',
    deepExplanation: `اگر همیشه می‌نویسید where('active', 1)، آن را تبدیل به اسکوپ scopeActive کنید تا کد تمیز شود: User::active()->get().`,
    codeExample: `public function scopeActive($query) {
    return $query->where('status', 1);
}`,
    visualPrompt: 'شابلون نقاشی که همیشه یک طرح خاص (فیلتر) را می‌کشد'
  },
  {
    id: 'lar-new-4',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Policies & Gates',
    titleFa: 'پالیسی و گیت',
    abbreviation: 'AuthZ',
    shortDefinition: 'منطق بررسی دسترسی کاربر به منابع.',
    deepExplanation: `تفاوت با پرمیشن: پرمیشن می‌گوید "آیا می‌تواند مقاله ویرایش کند؟". پالیسی می‌گوید "آیا می‌تواند *این* مقاله خاص را که مال خودش نیست ویرایش کند؟".`,
    codeExample: `public function update(User $user, Post $post) {
    return $user->id === $post->user_id;
}`,
    visualPrompt: 'نگهبان موزه که چک می‌کند آیا بلیط دارید (Auth) و آیا اجازه دارید به تابلو دست بزنید (Policy)'
  },
  {
    id: 'lar-new-5',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Collections',
    titleFa: 'کالکشن‌ها',
    abbreviation: 'Collection',
    shortDefinition: 'آرایه‌های سوپرشارژ شده با متدهای قدرتمند.',
    deepExplanation: `به جای استفاده از توابع آرایه PHP (array_map)، از متدهای زنجیره‌ای لاراول استفاده کنید: map, filter, reduce, pluck.`,
    codeExample: `$users->filter(fn($u) => $u->age > 18)
      ->map(fn($u) => $u->name);`,
    visualPrompt: 'جعبه ابزار سوئیسی برای کار با لیست‌ها'
  },
  {
    id: 'lar-new-6',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Task Scheduling',
    titleFa: 'زمان‌بندی وظایف',
    abbreviation: 'Schedule',
    shortDefinition: 'جایگزین مدرن برای Cron Jobهای لینوکس.',
    deepExplanation: `به جای ویرایش فایل crontab سرور، زمان‌بندی را در کد (Console/Kernel.php) تعریف می‌کنید.`,
    codeExample: `$schedule->command('emails:send')->dailyAt('13:00');`,
    visualPrompt: 'ساعت زنگ‌دار که سر ساعت معین بیدارتان می‌کند'
  },
  {
    id: 'lar-new-7',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Form Requests',
    titleFa: 'فرم ریکوئست',
    abbreviation: 'Validation',
    shortDefinition: 'کلاس‌های مجزا برای اعتبارسنجی ورودی‌ها.',
    deepExplanation: `برای تمیز نگه داشتن کنترلر، قوانین Validation را به کلاس Request منتقل می‌کنیم.`,
    codeExample: `public function rules() {
    return ['email' => 'required|email|unique:users'];
}`,
    visualPrompt: 'بخش کنترل کیفیت کارخانه که محصولات معیوب را قبل از بسته‌بندی رد می‌کند'
  },
  {
    id: 'lar-new-8',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Blade Template',
    titleFa: 'موتور قالب‌ساز بلید',
    abbreviation: 'Blade',
    shortDefinition: 'موتور ویو لاراول برای ترکیب HTML و PHP.',
    deepExplanation: `ویژگی‌ها: ارث‌بری قالب‌ها (@extends)، حلقه‌های تمیز (@foreach)، شرط‌ها (@if) و کامپوننت‌ها. کد را به PHP خالص کامپایل می‌کند (بسیار سریع).`,
    codeExample: `{{-- Blade --}}
<h1>Hello {{ $name }}</h1>

{{-- Pure PHP --}}
<h1>Hello <?php echo htmlspecialchars($name); ?></h1>`,
    visualPrompt: 'قالب‌های شیرینی‌پزی که خمیر (داده) را شکل می‌دهند'
  },
  {
    id: 'lar-new-fact',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Factories & Seeders',
    titleFa: 'فکتوری و سیدر',
    abbreviation: 'Faker',
    shortDefinition: 'تولید داده‌های ساختگی (Fake) برای تست.',
    deepExplanation: `Seeder: پر کردن دیتابیس با داده‌های اولیه (مثل لیست استان‌ها).
    Factory: تولید ۱۰۰۰ کاربر رندوم برای تست سرعت.`,
    codeExample: `User::factory()->count(50)->create();`,
    visualPrompt: 'دستگاه کپی که هزاران کپی از یک نمونه می‌گیرد'
  },
  {
    id: 'lar-new-stor',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Storage & Filesystem',
    titleFa: 'استوریج (فایل سیستم)',
    abbreviation: 'Storage',
    shortDefinition: 'رابط انتزاعی برای کار با فایل‌ها (لوکال، FTP، S3).',
    deepExplanation: `با تغییر یک خط در کانفیگ، فایل‌ها به جای هارد سرور روی فضای ابری (S3) ذخیره می‌شوند، بدون تغییر کد آپلود.`,
    codeExample: `Storage::disk('s3')->put('avatar.jpg', $content);`,
    visualPrompt: 'پورت USB که هم به فلش می‌خورد هم به هارد اکسترنال'
  },
  {
    id: 'lar-new-9',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'API Resources',
    titleFa: 'API ریسورس',
    abbreviation: 'Resource',
    shortDefinition: 'لایه تبدیل مدل به JSON استاندارد.',
    deepExplanation: `وقتی می‌خواهید دیتای مدل را به فرانت (React/Vue) بفرستید، نباید مستقیم مدل را بفرستید (شاید پسورد لو برود). ریسورس مشخص می‌کند چه فیلدهایی ارسال شود.`,
    codeExample: `public function toArray($request) {
    return [
        'id' => $this->id,
        'fullname' => $this->first_name . ' ' . $this->last_name,
    ];
}`,
    visualPrompt: 'فیلتر تصفیه آب که ناخالصی‌ها را می‌گیرد و آب زلال (JSON تمیز) می‌دهد'
  },
  {
    id: 'lar-new-10',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Soft Deletes',
    titleFa: 'حذف نرم',
    abbreviation: 'SoftDelete',
    shortDefinition: 'پاک نکردن رکورد از دیتابیس و فقط علامت‌گذاری آن به عنوان حذف شده.',
    deepExplanation: `یک ستون deleted_at اضافه می‌شود. رکورد در کوئری‌های عادی نمی‌آید اما در دیتابیس هست و قابل بازیابی (Restore) است.`,
    codeExample: `use SoftDeletes;
// در هنگام کوئری، لاراول خودکار اضافه می‌کند:
// WHERE deleted_at IS NULL`,
    visualPrompt: 'سطل زباله ویندوز (Recycle Bin) که فایل حذف شده اما قابل برگشت است'
  },

  // ================= CHAPTER 5: ADVANCED =================
  {
    id: 'adv-1',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Queues & Jobs Example',
    titleFa: 'مثال کاربردی صف‌ها',
    abbreviation: 'Queue',
    shortDefinition: 'اجرای کد ارسال ایمیل در پس‌زمینه.',
    deepExplanation: `به جای اینکه کاربر ۵ ثانیه صبر کند تا ایمیل ارسال شود، جاب را به صف می‌فرستیم و کاربر بلافاصله پیام موفقیت می‌گیرد.`,
    codeExample: `// 1. ساخت جاب
php artisan make:job SendEmail
// 2. فراخوانی
SendEmail::dispatch($user);
// 3. اجرای ورکر
php artisan queue:work`,
    visualPrompt: 'صندوق پستی که نامه را می‌اندازید و می‌روید، پستچی بعداً آن را برمی‌دارد.'
  },
  {
    id: 'adv-events',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Events & Listeners',
    titleFa: 'رویداد و شنونده',
    abbreviation: 'Event',
    shortDefinition: 'الگوی Observer در لاراول برای جدا کردن منطق‌ها.',
    deepExplanation: `وقتی "سفارش ثبت شد" (Event)، باید ۳ کار انجام شود: ایمیل برود، انبار آپدیت شود، پیامک برود. به جای نوشتن همه در کنترلر، ۳ تا Listener می‌سازیم.`,
    codeExample: `// Event: OrderShipped
// Listener: SendEmailNotification
Event::listen(OrderShipped::class, SendEmailNotification::class);`,
    visualPrompt: 'تیراندازی شروع مسابقه (Event) که باعث می‌شود همه دونده‌ها (Listeners) شروع به دویدن کنند.'
  },
  {
    id: 'adv-observers',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Model Observers',
    titleFa: 'آبزرورهای مدل',
    abbreviation: 'Observer',
    shortDefinition: 'گوش دادن به اتفاقات چرخه حیات مدل (creating, updated, deleted).',
    deepExplanation: `اگر می‌خواهید هر وقت User ساخته شد، خودکار یک پروفایل هم برایش ساخته شود، بهترین جا متد created در UserObserver است.`,
    codeExample: `public function created(User $user) {
    Profile::create(['user_id' => $user->id]);
}`,
    visualPrompt: 'دوربین مداربسته که تمام حرکات را زیر نظر دارد و واکنش نشان می‌دهد.'
  },
  {
    id: 'adv-new-rate',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Rate Limiting',
    titleFa: 'محدودیت تعداد درخواست',
    abbreviation: 'Throttle',
    shortDefinition: 'جلوگیری از ارسال درخواست‌های زیاد توسط یک کاربر.',
    deepExplanation: `برای امنیت API حیاتی است. مثلا اجازه ندهید کاربر بیشتر از ۶۰ بار در دقیقه API را صدا بزند.`,
    codeExample: `RateLimiter::for('api', function (Request $request) {
    return Limit::perMinute(60)->by($request->user()->id);
});`,
    visualPrompt: 'گیت ورودی مترو که اجازه می‌دهد در هر ثانیه فقط یک نفر رد شود'
  },

  // ================= CHAPTER 8: PACKAGES =================
  {
    id: 'pkg-1',
    chapter: Chapter.PACKAGES,
    titleEn: 'Spatie Laravel Permission',
    titleFa: 'اسپاتی پرمیشن',
    abbreviation: 'Spatie',
    shortDefinition: 'استانداردترین پکیج برای مدیریت سطوح دسترسی (ACL).',
    deepExplanation: `این پکیج جداول roles, permissions و جداول واسط را برای شما می‌سازد.
    شما می‌توانید به یک User هم Role بدهید (مثلا "مدیر") و هم Permission مستقیم (مثلا "ویرایش خبر").`,
    codeExample: `// ایجاد نقش و دسترسی
$role = Role::create(['name' => 'writer']);
$permission = Permission::create(['name' => 'edit articles']);

// اتصال به هم
$role->givePermissionTo($permission);

// اختصاص به کاربر
$user->assignRole('writer');

// بررسی در کد
if ($user->can('edit articles')) { ... }`,
    visualPrompt: 'کارت‌های شناسایی مختلف که روی هر کدام نوشته شده به کدام اتاق‌ها دسترسی دارد'
  },
  {
    id: 'pkg-2',
    chapter: Chapter.PACKAGES,
    titleEn: 'Laravel Sanctum',
    titleFa: 'لاراول سنکتوم',
    abbreviation: 'Sanctum',
    shortDefinition: 'سیستم احراز هویت سبک برای API و SPA.',
    deepExplanation: `برای اپلیکیشن‌های موبایل یا فرانت‌اند (React/Vue).
    تفاوت با Passport: سنکتوم ساده‌تر است و از توکن‌های شبیه گیت‌هاب استفاده می‌کند، اما Passport پروتکل کامل OAuth2 است (پیچیده و سنگین).`,
    codeExample: `// ساخت توکن هنگام لاگین
$token = $user->createToken('my-phone')->plainTextToken;

// ارسال توکن توسط موبایل در هدر
// Authorization: Bearer <token>`,
    visualPrompt: 'بلیط مترو (Sanctum) که سبک و سریع است در برابر پاسپورت بیومتریک (Passport)'
  },
  {
    id: 'pkg-3',
    chapter: Chapter.PACKAGES,
    titleEn: 'Laravel Debugbar',
    titleFa: 'دیباگ‌بار',
    abbreviation: 'Debugbar',
    shortDefinition: 'نوار ابزار برای پروفایل کردن اپلیکیشن.',
    deepExplanation: `نشان می‌دهد: تعداد کوئری‌ها، زمان اجرا، ویوهای لود شده، و دیتای سشن.
    بسیار حیاتی برای حل مشکل N+1 (کوئری‌های تکراری).`,
    codeExample: `composer require barryvdh/laravel-debugbar --dev`,
    visualPrompt: 'داشبورد مهندسی خودرو که تمام پارامترهای موتور را زنده نشان می‌دهد'
  },
  {
    id: 'pkg-5',
    chapter: Chapter.PACKAGES,
    titleEn: 'Laravel Horizon',
    titleFa: 'هورایزن',
    abbreviation: 'Horizon',
    shortDefinition: 'مانیتورینگ صف‌های Redis.',
    deepExplanation: `یک داشبورد زیبا که سرعت پردازش صف‌ها، جاب‌های فیل شده و فشار روی سرور را نشان می‌دهد. فقط با درایور Redis کار می‌کند.`,
    codeExample: `php artisan horizon`,
    visualPrompt: 'اتاق کنترل ترافیک هوایی'
  },

  // ================= NEW ITEMS: Laravel Advanced =================
  {
    id: 'lar-new-lazy',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Lazy vs Eager Loading',
    titleFa: 'لیزی لودینگ در برابر ایگر لودینگ',
    abbreviation: 'N+1',
    shortDefinition: 'روش بارگذاری روابط دیتابیس برای جلوگیری از مشکل N+1.',
    deepExplanation: `لیزی (پیش‌فرض): برای هر کاربر یک کوئری جدا می‌زند (بد).
    ایگر (Eager): با متد with()، کل داده‌ها را با ۲ کوئری می‌آورد (عالی).`,
    codeExample: `// Bad (Lazy): 101 queries for 100 users
$users = User::all();
foreach($users as $u) { echo $u->profile->name; }

// Good (Eager): 2 queries
$users = User::with('profile')->get();`,
    visualPrompt: 'خرید همه مواد غذایی در یک بار رفتن به فروشگاه (Eager) در برابر ۱۰۰ بار رفت و برگشت برای هر قلم کالا (Lazy).'
  },
  {
    id: 'lar-new-pivot',
    chapter: Chapter.DATABASE,
    titleEn: 'Pivot Tables & withPivot',
    titleFa: 'جداول واسط و Pivot',
    abbreviation: 'Pivot',
    shortDefinition: 'کار با اطلاعات اضافی در جدول رابط چند-به-چند.',
    deepExplanation: `در رابطه ManyToMany، گاهی خود جدول واسط دیتا دارد (مثلا "تاریخ ثبت نام" دانشجو در درس). برای دسترسی به آن از withPivot استفاده می‌کنیم.`,
    codeExample: `return $this->belongsToMany(Course::class)
            ->withPivot('registered_at');
            
// Access: $user->pivot->registered_at`,
    visualPrompt: 'پل ارتباطی بین دو شهر که روی خود پل هم دکه عوارضی (دیتای اضافه) وجود دارد.'
  },
  {
    id: 'lar-new-morph',
    chapter: Chapter.DATABASE,
    titleEn: 'Polymorphic Relations',
    titleFa: 'روابط پلیمورفیک',
    abbreviation: 'Morph',
    shortDefinition: 'رابطه‌ای که یک مدل می‌تواند متعلق به چند مدل مختلف باشد.',
    deepExplanation: `مثلا مدل Comment هم برای Post است و هم برای Video. به جای دو جدول (post_comments, video_comments) از یک جدول comments با ستون‌های commentable_id و commentable_type استفاده می‌کنیم.`,
    codeExample: `// Comment Model
public function commentable() {
    return $this->morphTo();
}`,
    visualPrompt: 'شارژر چندکاره که هم به اندروید می‌خورد هم به آیفون.'
  },
  {
    id: 'lar-new-octane',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Laravel Octane',
    titleFa: 'لاراول اکتین',
    abbreviation: 'Octane',
    shortDefinition: 'افزایش سرعت انفجاری لاراول با Swoole یا RoadRunner.',
    deepExplanation: `لاراول را یک بار در رم بوت می‌کند و درخواست‌ها را بدون بوت شدن مجدد فریم‌ورک پاسخ می‌دهد.`,
    codeExample: `php artisan octane:start`,
    visualPrompt: 'ماشین مسابقه‌ای که موتورش روشن است و منتظر حرکت است (Octane) در برابر ماشینی که هر بار باید استارت بزند.'
  },
  {
    id: 'lar-new-viewcomp',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'View Composers',
    titleFa: 'ویو کامپوزر',
    abbreviation: 'Composer',
    shortDefinition: 'تزریق دیتا به ویوها قبل از رندر شدن.',
    deepExplanation: `اگر در تمام صفحات سایت نیاز به لیست "دسته‌بندی‌ها" دارید، به جای تکرار در تمام کنترلرها، در ViewComposer یک بار تعریف می‌کنید.`,
    codeExample: `View::composer('partials.nav', function ($view) {
    $view->with('menus', Menu::all());
});`,
    visualPrompt: 'پیش‌خدمتی که قبل از چیدن میز، همیشه نمکدان و دستمال (دیتای ثابت) را می‌گذارد.'
  }
];
