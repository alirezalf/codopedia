
import { Question, Chapter } from '../types';

export const questionsPart8: Question[] = [
  // ================= CHAPTER 4: LARAVEL INTERNALS =================
  {
    id: 'q-p8-1', termId: 'lar-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'مفهوم Contextual Binding در سرویس کانتینر چیست؟',
    options: ['بایند کردن همه چیز', 'تزریق پیاده‌سازی‌های مختلف از یک اینترفیس به کلاس‌های مختلف بر اساس نیاز (مثلا کنترلر A نسخه فایل، کنترلر B نسخه دیتابیس)', 'کانتکست دیتابیس', 'بایند کردن ویوها'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-2', termId: 'lar-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'تگ کردن (Tagging) سرویس‌ها در کانتینر چه کاربردی دارد؟',
    options: ['دسته‌بندی سرویس‌های مشابه برای تزریق همه آن‌ها به صورت آرایه (مثلا تزریق همه ReportGenerator ها)', 'برچسب زدن برای جستجو', 'رنگ‌بندی کد', 'حذف سرویس‌ها'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-3', termId: 'lar-middleware', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد terminate در Middleware چه زمانی اجرا می‌شود؟',
    options: ['قبل از کنترلر', 'بعد از اینکه پاسخ (Response) به مرورگر کاربر ارسال شد (برای کارهای سنگین مثل لاگ‌گیری)', 'هنگام خطا', 'هرگز'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-4', termId: 'lar-new-scope', chapter: Chapter.LARAVEL_CORE,
    questionText: 'چگونه می‌توان یک Global Scope را برای یک کوئری خاص غیرفعال کرد؟',
    options: ['withGlobalScope()', 'withoutGlobalScopes()', 'disableScope()', 'removeScope()'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-5', termId: 'lar-new-2', chapter: Chapter.LARAVEL_CORE,
    questionText: 'نوع بازگشتی جدید Attribute در لاراول 9+ برای تعریف Accessor/Mutator چیست؟',
    options: ['public function getXAttribute', 'protected function setXAttribute', 'public function x(): Attribute', 'public function attribute()'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p8-6', termId: 'lar-new-1', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اگر بخواهیم Route Model Binding از ستونی غیر از ID (مثلا slug) استفاده کند، چه باید کرد؟',
    options: ['تغییر دیتابیس', 'بازنویسی متد getRouteKeyName در مدل', 'تغییر فایل روت', 'استفاده از میدلور'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-7', termId: 'lar-new-mass', chapter: Chapter.LARAVEL_CORE,
    questionText: 'تفاوت $guarded و $fillable چیست؟',
    options: ['fillable لیست سیاه است، guarded لیست سفید', 'fillable فیلدهای مجاز (لیست سفید) را تعیین می‌کند، guarded فیلدهای غیرمجاز (لیست سیاه)', 'تفاوتی ندارند', 'guarded برای امنیت کمتر است'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-8', termId: 'lar-new-8', chapter: Chapter.LARAVEL_CORE,
    questionText: 'دایرکتیو @stack و @push در Blade برای چیست؟',
    options: ['ارسال داده به کنترلر', 'تزریق فایل‌های JS یا CSS به بخش‌های خاصی از لی‌اوت اصلی از درون ویوهای فرزند', 'استک کردن خطاها', 'پوش کردن نوتیفیکیشن'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-9', termId: 'lar-artisan', chapter: Chapter.LARAVEL_CORE,
    questionText: 'دستور php artisan optimize چه کاری انجام می‌دهد؟',
    options: ['دیتابیس را بهینه می‌کند', 'فایل‌های کانفیگ و روت‌ها را کش می‌کند و فایل‌های کلاس را یکپارچه می‌کند (برای پروداکشن)', 'عکس‌ها را فشرده می‌کند', 'کدها را پاک می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-10', termId: 'lar-new-10', chapter: Chapter.LARAVEL_CORE,
    questionText: 'چگونه می‌توان رکوردهای Soft Delete شده را هم در کوئری آورد؟',
    options: ['withDeleted()', 'withTrashed()', 'includeDeleted()', 'all()'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-11', termId: 'lar-new-10', chapter: Chapter.LARAVEL_CORE,
    questionText: 'اگر بخواهیم یک رکورد Soft Delete شده را کاملاً از دیتابیس پاک کنیم، از چه متدی استفاده می‌شود؟',
    options: ['delete()', 'destroy()', 'forceDelete()', 'remove()'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p8-12', termId: 'lar-new-cast', chapter: Chapter.LARAVEL_CORE,
    questionText: 'ویژگی Attribute Casting در مدل‌ها برای چیست؟',
    options: ['تبدیل خودکار داده‌ها هنگام دریافت/ذخیره (مثلا تبدیل JSON دیتابیس به آرایه PHP)', 'فیلم‌برداری', 'تغییر نام جدول', 'اعتبارسنجی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },

  // ================= CHAPTER 5: ADVANCED & ELOQUENT =================
  {
    id: 'q-p8-13', termId: 'adv-1', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'پارامتر retry_after در تنظیمات صف برای چیست؟',
    options: ['تعداد تلاش مجدد', 'مدت زمانی که باید صبر کند تا جابی که در حال پردازش است (و احتمالاً کرش کرده) دوباره به صف برگردد', 'زمان استراحت ورکر', 'زمان تاخیر اولیه'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-14', termId: 'adv-1', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'تفاوت متد dispatch() و dispatchSync() در جاب‌ها چیست؟',
    options: ['dispatchSync جاب را در همان لحظه (بدون صف) اجرا می‌کند، dispatch به صف می‌فرستد', 'تفاوتی ندارند', 'dispatchSync همگام‌سازی دیتابیس است', 'dispatch سریعتر است'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-15', termId: 'adv-events', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'قابلیت Event Discovery در لاراول چیست؟',
    options: ['پیدا کردن رویدادها در گوگل', 'شناسایی و ثبت خودکار Event و Listener ها بدون نیاز به تعریف دستی در EventServiceProvider', 'کشف خطای رویداد', 'دیباگ رویداد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-16', termId: 'lar-new-morph', chapter: Chapter.DATABASE,
    questionText: 'در رابطه پلیمورفیک، چرا استفاده از morphMap توصیه می‌شود؟',
    options: ['برای جلوگیری از ذخیره نام کامل کلاس (App\Models\Post) در دیتابیس و استفاده از نام کوتاه (post) جهت decoupling', 'برای سرعت بیشتر', 'برای امنیت کمتر', 'ضروری نیست'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-17', termId: 'lar-new-pivot', chapter: Chapter.DATABASE,
    questionText: 'متد sync() در روابط چند-به-چند چه می‌کند؟',
    options: ['دیتابیس را سینک می‌کند', 'روابط قبلی را حذف کرده و فقط آرایه جدید را جایگزین می‌کند', 'فقط اضافه می‌کند (بدون حذف)', 'فقط حذف می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-18', termId: 'lar-new-pivot', chapter: Chapter.DATABASE,
    questionText: 'اگر بخواهیم هنگام sync کردن، رکوردهای قبلی پاک نشوند، از چه متدی استفاده می‌کنیم؟',
    options: ['syncWithoutDetaching()', 'syncAll()', 'attach()', 'update()'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-19', termId: 'db-new-n1', chapter: Chapter.DATABASE,
    questionText: 'متد withCount() در Eloquent چه کاری انجام می‌دهد؟',
    options: ['تعداد رکوردها را می‌شمارد', 'بدون بارگذاری مدل‌های رابطه، فقط تعداد آن‌ها را به صورت یک ستون اضافه می‌کند (بهینه)', 'همه را لود می‌کند', 'کوئری N+1 می‌زند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-20', termId: 'lar-new-lazy', chapter: Chapter.LARAVEL_CORE,
    questionText: 'تفاوت LazyCollection و Collection معمولی چیست؟',
    options: ['LazyCollection از Generator استفاده می‌کند و برای پردازش داده‌های حجیم با مصرف رم پایین مناسب است', 'LazyCollection کند است', 'Collection معمولی بهتر است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-21', termId: 'lar-new-stor', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد Storage::url() چه زمانی کاربرد دارد؟',
    options: ['گرفتن آدرس فیزیکی فایل', 'گرفتن URL عمومی (Public) برای نمایش فایل در مرورگر', 'دانلود فایل', 'حذف فایل'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-22', termId: 'lar-new-stor', chapter: Chapter.LARAVEL_CORE,
    questionText: 'Visibility فایل‌ها در Storage (public/private) چه تاثیری دارد؟',
    options: ['تاثیری ندارد', 'روی درایور S3، سطح دسترسی فایل (ACL) را تعیین می‌کند', 'فایل را مخفی می‌کند', 'رمزنگاری می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-23', termId: 'pkg-2', chapter: Chapter.PACKAGES,
    questionText: 'در Sanctum، قابلیت Ability (Token Abilities) چه کاربردی دارد؟',
    options: ['تعیین دسترسی‌های محدود برای هر توکن (مثل check-status) شبیه Scopes در OAuth', 'افزایش سرعت', 'رمزنگاری توکن', 'تاریخ انقضا'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-24', termId: 'lar-new-fact', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد afterCreating در Factory برای چیست؟',
    options: ['اجرای کد پس از ساخت و ذخیره مدل (مثلا ساخت روابط وابسته)', 'قبل از ساخت', 'حذف مدل', 'دیباگ'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-25', termId: 'db-seeder', chapter: Chapter.DATABASE,
    questionText: 'چگونه می‌توان سیدرهای خاصی را اجرا کرد؟',
    options: ['php artisan db:seed --class=UserSeeder', 'php artisan seed:only', 'نمیشود', 'باید فایل را جابجا کرد'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-26', termId: 'adv-new-rate', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'اگر کاربر از حد Rate Limit بگذرد، چه کد وضعیتی دریافت می‌کند؟',
    options: ['404', '500', '429 (Too Many Requests)', '403'],
    correctOptionIndex: 2, type: 'multiple-choice'
  },
  {
    id: 'q-p8-27', termId: 'lar-tink', chapter: Chapter.LARAVEL_CORE,
    questionText: 'فایل مخفی که تاریخچه دستورات Tinker را نگه می‌دارد کدام است؟',
    options: ['.tinker_history', '.env', 'history.log', 'console.php'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-28', termId: 'lar-new-9', chapter: Chapter.LARAVEL_CORE,
    questionText: 'در API Resource، ویژگی wrap چه کاری می‌کند؟',
    options: ['داده‌ها را کادوپیچ می‌کند', 'تعیین می‌کند کلید اصلی دیتا در JSON چه باشد (پیش‌فرض data)', 'داده‌ها را رمز می‌کند', 'هدر اضافه می‌کند'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-29', termId: 'lar-new-9', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد whenLoaded در API Resource برای چیست؟',
    options: ['بارگذاری رابطه', 'اضافه کردن رابطه به خروجی فقط اگر قبلاً Eager Load شده باشد (جلوگیری از کوئری اضافه)', 'شرط معمولی', 'حذف رابطه'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-30', termId: 'lar-new-7', chapter: Chapter.LARAVEL_CORE,
    questionText: 'متد prepareForValidation در FormRequest چه کاربردی دارد؟',
    options: ['اصلاح یا تغییر داده‌های ورودی قبل از اجرای قوانین اعتبارسنجی (مثلا نرمال‌سازی موبایل)', 'بعد از اعتبارسنجی', 'ارسال ایمیل', 'لاگین کردن'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-31', termId: 'lar-new-4', chapter: Chapter.LARAVEL_CORE,
    questionText: 'تفاوت Gate و Policy چیست؟',
    options: ['Gate برای دسترسی‌های کلی و ساده است، Policy برای منطق‌های پیچیده حول یک مدل خاص', 'Gate برای دیتابیس است', 'Policy قدیمی است', 'تفاوتی ندارند'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-32', termId: 'lar-new-viewcomp', chapter: Chapter.LARAVEL_CORE,
    questionText: 'تفاوت View Composer و View Creator چیست؟',
    options: ['Composer قبل از رندر اجرا می‌شود، Creator بلافاصله بعد از ساخت شیء ویو (هنوز دیتا باند نشده)', 'Creator سریعتر است', 'تفاوتی ندارند', 'Composer حذف شده'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-33', termId: 'adv-new-macro', chapter: Chapter.LARAVEL_ADVANCED,
    questionText: 'قابلیت Macroable در لاراول به چه معناست؟',
    options: ['امکان اضافه کردن متد جدید به کلاس‌های لاراول (مثل Request یا Collection) در زمان اجرا', 'ضبط ماکرو', 'تست نویسی', 'قالب سازی'],
    correctOptionIndex: 0, type: 'multiple-choice'
  },
  {
    id: 'q-p8-34', termId: 'lar-stub', chapter: Chapter.LARAVEL_CORE,
    questionText: 'فایل‌های Stub در لاراول چه هستند؟',
    options: ['فایل‌های خطا', 'قالب‌های متنی که دستورات make: (مثل make:controller) برای تولید فایل از آن‌ها استفاده می‌کنند', 'فایل‌های کش', 'دیتابیس'],
    correctOptionIndex: 1, type: 'multiple-choice'
  },
  {
    id: 'q-p8-35', termId: 'lar-env', chapter: Chapter.LARAVEL_CORE,
    questionText: 'چرا نباید تابع env() را خارج از فایل‌های config صدا زد؟',
    options: ['چون کند است', 'چون اگر دستور config:cache اجرا شود، env() نال برمی‌گرداند (فقط کانفیگ‌ها لود می‌شوند)', 'چون امن نیست', 'مشکلی ندارد'],
    correctOptionIndex: 1, type: 'multiple-choice'
  }
];
