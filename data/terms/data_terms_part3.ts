
import { Term, Chapter } from '../../types';

export const termsPart3: Term[] = [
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
];
