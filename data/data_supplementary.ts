
import { Term, Chapter } from '../types';

export const supplementaryTerms: Term[] = [
  // --- PHP Modern Features ---
  {
    id: 'php-union-types',
    chapter: Chapter.OOP,
    titleEn: 'Union Types',
    titleFa: 'انواع داده ترکیبی (Union Types)',
    abbreviation: 'Union',
    shortDefinition: 'پذیرش چند نوع داده مختلف برای یک متغیر یا ورودی.',
    deepExplanation: `در PHP 8.0 معرفی شد. به جای اینکه ورودی فقط int باشد، می‌توانید بگویید int|float.`,
    codeExample: `function setPrice(int|float $price) { ... }`,
    visualPrompt: 'پریزی که هم دوشاخه معمولی می‌خورد و هم دوشاخه صنعتی.'
  },
  {
    id: 'php-intersection-types',
    chapter: Chapter.OOP,
    titleEn: 'Intersection Types',
    titleFa: 'انواع داده اشتراکی',
    abbreviation: 'Intersection',
    shortDefinition: 'الزام به اینکه یک شیء همزمان چندین اینترفیس را پیاده‌سازی کرده باشد.',
    deepExplanation: `در PHP 8.1 معرفی شد. ورودی باید هم A باشد "و" هم B.`,
    codeExample: `function count(Countable&Traversable $obj) { ... }`,
    visualPrompt: 'کارمندی که هم باید "رانندگی" بلد باشد و هم "زبان انگلیسی".'
  },
  {
    id: 'php-variadic',
    chapter: Chapter.OOP,
    titleEn: 'Variadic Functions',
    titleFa: 'توابع با ورودی متغیر',
    abbreviation: '...$args',
    shortDefinition: 'تابعی که تعداد نامحدودی ورودی می‌پذیرد.',
    deepExplanation: `با استفاده از اپراتور splat (...) تمام ورودی‌ها به یک آرایه تبدیل می‌شوند.`,
    codeExample: `function sum(...$numbers) {
    return array_sum($numbers);
}`,
    visualPrompt: 'کیسه جادویی که هر چقدر توپ داخلش بیندازید جا می‌شود.'
  },
  {
    id: 'php-covariance',
    chapter: Chapter.OOP,
    titleEn: 'Covariance & Contravariance',
    titleFa: 'کوواریانس و کنتراواریانس',
    abbreviation: 'Variance',
    shortDefinition: 'قوانین تغییر نوع ورودی و خروجی در هنگام ارث‌بری متدها.',
    deepExplanation: `Covariance: فرزند می‌تواند نوع خروجی را خاص‌تر (فرزندِ نوعِ پدر) برگرداند.
    Contravariance: فرزند می‌تواند نوع ورودی را کلی‌تر (پدرِ نوعِ پدر) بگیرد.`,
    codeExample: `// Covariance (Return Type):
class DogShelter extends Shelter {
    function adopt(): Dog { ... } // Dog extends Animal
}`,
    visualPrompt: 'فرزند می‌تواند قولی دقیق‌تر از پدر بدهد (خروجی)، اما باید بتواند با شرایط کلی‌تر کنار بیاید (ورودی).'
  },

  // --- Design Patterns ---
  {
    id: 'pat-null-object',
    chapter: Chapter.PATTERNS,
    titleEn: 'Null Object Pattern',
    titleFa: 'الگوی شیء پوچ',
    abbreviation: 'NullObj',
    shortDefinition: 'بازگرداندن یک شیء خنثی به جای null برای جلوگیری از خطای NullPointer.',
    deepExplanation: `به جای if ($logger !== null) $logger->log()، یک شیء NullLogger می‌سازیم که متد log دارد اما کاری نمی‌کند.`,
    codeExample: `class NullLogger implements Logger {
    function log($msg) { /* Do nothing */ }
}`,
    visualPrompt: 'نگهبانی که سر پست است اما تفنگش مشقی است (ارور نمی‌دهد اما شلیک هم نمی‌کند).'
  },
  {
    id: 'pat-chain',
    chapter: Chapter.PATTERNS,
    titleEn: 'Chain of Responsibility',
    titleFa: 'الگوی زنجیره مسئولیت',
    abbreviation: 'Chain',
    shortDefinition: 'پاس دادن درخواست در زنجیره‌ای از پردازشگرها.',
    deepExplanation: `درخواست وارد حلقه اول زنجیر می‌شود، اگر هندل شد تمام می‌شود، وگرنه به حلقه بعدی می‌رود. میدلورهای لاراول دقیقا همین الگو هستند.`,
    codeExample: `$handler1->setNext($handler2);
$handler1->handle($request);`,
    visualPrompt: 'نامه‌ای که در اداره از این میز به آن میز می‌رود تا بالاخره یک نفر امضایش کند.'
  },
  {
    id: 'pat-mediator',
    chapter: Chapter.PATTERNS,
    titleEn: 'Mediator Pattern',
    titleFa: 'الگوی میانجی (Mediator)',
    abbreviation: 'Mediator',
    shortDefinition: 'کاهش وابستگی‌های درهم‌تنیده با متمرکز کردن ارتباطات در یک شیء واسط.',
    deepExplanation: `به جای اینکه هواپیماها مستقیم با هم حرف بزنند (خطرناک)، همه با برج مراقبت (Mediator) حرف می‌زنند.`,
    visualPrompt: 'برج مراقبت فرودگاه.'
  },
  {
    id: 'pat-specification',
    chapter: Chapter.PATTERNS,
    titleEn: 'Specification Pattern',
    titleFa: 'الگوی مشخصات (Specification)',
    abbreviation: 'Spec',
    shortDefinition: 'کپسوله‌سازی قوانین بیزینس در کلاس‌های جداگانه برای استفاده مجدد.',
    deepExplanation: `به جای نوشتن شرط if ($user->age > 18 && $user->active) در کنترلر، یک کلاس UserIsEligible می‌سازیم.`,
    codeExample: `class UserIsEligible {
    public function isSatisfiedBy(User $user) ...
}`,
    visualPrompt: 'دستگاه‌های تست استاندارد که کالا را داخلش می‌گذارند و چراغ سبز یا قرمز می‌دهد.'
  },

  // --- Laravel Core ---
  {
    id: 'lar-contracts',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Laravel Contracts',
    titleFa: 'قراردادهای لاراول (Contracts)',
    abbreviation: 'Contracts',
    shortDefinition: 'مجموعه‌ای از اینترفیس‌های هسته لاراول.',
    deepExplanation: `کانترکت‌ها رفتار فریم‌ورک را تعریف می‌کنند. مثلا Illuminate\Contracts\Queue\ShouldQueue یک قرارداد است. استفاده از کانترکت وابستگی (Coupling) را کم می‌کند.`,
    visualPrompt: 'قرارداد کاری که وظایف کارمند را مشخص می‌کند بدون اینکه بگوید کارمند کیست.'
  },
  {
    id: 'lar-pipeline',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Laravel Pipeline',
    titleFa: 'پایپ‌لاین لاراول',
    abbreviation: 'Pipeline',
    shortDefinition: 'ابزاری برای عبور دادن یک داده از مراحل مختلف (شبیه میدلور اما برای هر کاری).',
    deepExplanation: `می‌توانید برای فرآیند "ثبت سفارش" یک پایپ‌لاین بسازید: چک کردن موجودی -> کسر پول -> صدور فاکتور.`,
    codeExample: `Pipeline::send($order)
    ->through([CheckStock::class, ChargeUser::class])
    ->thenReturn();`,
    visualPrompt: 'خط مونتاژ کارخانه که محصول روی تسمه نقاله حرکت می‌کند و در هر ایستگاه قطعه‌ای به آن اضافه می‌شود.'
  },
  {
    id: 'lar-macros',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Macros & Mixins',
    titleFa: 'ماکروها در لاراول',
    abbreviation: 'Macro',
    shortDefinition: 'قابلیت اضافه کردن متد جدید به کلاس‌های هسته لاراول (مثل Collection یا Response) در زمان اجرا.',
    deepExplanation: `بدون دستکاری کد لاراول، می‌توانید متد Response::success() را خودتان بسازید.`,
    codeExample: `Response::macro('caps', function ($str) {
    return Response::make(strtoupper($str));
});`,
    visualPrompt: 'اضافه کردن یک ابزار جدید به چاقوی سوئیسی که کارخانه آن را نساخته بود.'
  },
  {
    id: 'lar-custom-cast',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Custom Casts',
    titleFa: 'کست‌های سفارشی',
    abbreviation: 'Casts',
    shortDefinition: 'تعریف منطق اختصاصی برای تبدیل داده هنگام ذخیره و بازیابی از دیتابیس.',
    deepExplanation: `مثلا برای رمزنگاری فیلد "شماره ملی" در دیتابیس و رمزگشایی خودکار آن در مدل، یک کلاس Cast می‌سازیم.`,
    visualPrompt: 'مترجم اختصاصی که فقط زبان زرگری را ترجمه می‌کند.'
  },
  {
    id: 'lar-stub-concept',
    chapter: Chapter.LARAVEL_CORE,
    titleEn: 'Stub Files',
    titleFa: 'فایل‌های استاب (Stub)',
    abbreviation: 'Stub',
    shortDefinition: 'قالب‌های متنی آماده که هنگام تولید کد (Scaffolding) استفاده می‌شوند.',
    deepExplanation: `وقتی php artisan make:controller می‌زنید، لاراول فایل Controller.stub را می‌خواند و جای متغیرهای {{ class }} و {{ namespace }} را پر می‌کند.`,
    visualPrompt: 'فرم‌های خالی اداری که فقط جاهای خالی را پر می‌کنید.'
  },

  // --- Laravel Advanced ---
  {
    id: 'lar-broadcast',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Broadcasting',
    titleFa: 'پخش زنده (Broadcasting)',
    abbreviation: 'Broadcast',
    shortDefinition: 'ارسال رویدادهای سمت سرور به کلاینت (WebSocket) به صورت Real-time.',
    deepExplanation: `با استفاده از Laravel Echo و Pusher/Reverb، وقتی سفارشی ثبت می‌شود، بدون رفرش صفحه برای ادمین نوتیفیکیشن می‌رود.`,
    visualPrompt: 'رادیو که پیام را همزمان برای هزاران شنونده پخش می‌کند.'
  },
  {
    id: 'lar-notifications',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Notification System',
    titleFa: 'سیستم اعلانات',
    abbreviation: 'Notify',
    shortDefinition: 'سیستم یکپارچه برای ارسال پیام از طریق کانال‌های مختلف (ایمیل، پیامک، دیتابیس، اسلک).',
    deepExplanation: `با یک دستور $user->notify(new InvoicePaid($invoice))، همزمان ایمیل و پیامک می‌رود.`,
    visualPrompt: 'اداره پست مرکزی که بسته به آدرس، نامه را با هواپیما، قطار یا پیک می‌فرستد.'
  },
  {
    id: 'lar-mailable',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'Mailables',
    titleFa: 'کلاس‌های Mailable',
    abbreviation: 'Mail',
    shortDefinition: 'کلاس‌های شی‌گرا برای ساخت و ارسال ایمیل در لاراول.',
    deepExplanation: `به جای تابع mail() ساده، یک کلاس می‌سازید که ویو، فایل ضمیمه و صف‌بندی ایمیل را مدیریت می‌کند.`,
    visualPrompt: 'پاکت نامه رسمی و شیک که سربرگ و مهر دارد.'
  },
  {
    id: 'lar-http-client',
    chapter: Chapter.LARAVEL_ADVANCED,
    titleEn: 'HTTP Client (Guzzle Wrapper)',
    titleFa: 'کلاینت HTTP لاراول',
    abbreviation: 'Http',
    shortDefinition: 'رابط ساده و تمیز برای ارسال درخواست به API های دیگر.',
    deepExplanation: `به جای استفاده مستقیم از cURL یا Guzzle، از فاساد Http::get() استفاده می‌کنیم که امکاناتی مثل Retry و Stubbing (برای تست) دارد.`,
    codeExample: `Http::retry(3, 100)->post(...)`,
    visualPrompt: 'پیک موتوری هوشمند که اگر گیرنده نبود، ۳ بار دیگر تلاش می‌کند.'
  },

  // --- Testing ---
  {
    id: 'tst-mutation',
    chapter: Chapter.TESTING,
    titleEn: 'Mutation Testing',
    titleFa: 'تست جهش (Mutation Testing)',
    abbreviation: 'Mutation',
    shortDefinition: 'تست کردن خودِ تست‌ها! با تغییر عمدی در کد اصلی (ایجاد باگ) برای دیدن اینکه آیا تست‌ها فیل می‌شوند یا خیر.',
    deepExplanation: `اگر کد را خراب کنیم (مثلا + را - کنیم) و تست‌ها همچنان پاس شوند، یعنی کیفیت تست‌ها پایین است. ابزار معروف: Infection PHP.`,
    visualPrompt: 'خرابکار نفوذی که عمداً سیم‌ها را قطع می‌کند تا ببیند سیستم هشدار کار می‌کند یا نه.'
  },
  {
    id: 'tst-snapshot',
    chapter: Chapter.TESTING,
    titleEn: 'Snapshot Testing',
    titleFa: 'تست اسنپ‌شات',
    abbreviation: 'Snapshot',
    shortDefinition: 'ذخیره خروجی (HTML/JSON) و مقایسه آن در تست‌های بعدی.',
    deepExplanation: `به جای assertSee("Title")، کل خروجی را با یک فایل مرجع مقایسه می‌کند تا کوچکترین تغییر ناخواسته مشخص شود.`,
    visualPrompt: 'گرفتن عکس از اتاق مرتب و مقایسه آن با فردا برای دیدن اینکه چیزی جابجا شده یا نه.'
  },
  {
    id: 'tst-smoke',
    chapter: Chapter.TESTING,
    titleEn: 'Smoke Testing',
    titleFa: 'تست دود (Smoke Test)',
    abbreviation: 'Smoke',
    shortDefinition: 'تست‌های اولیه و سریع برای اطمینان از اینکه "سرور آتش نگرفته" و بالا می‌آید.',
    deepExplanation: `چک کردن اینکه آیا صفحه اصلی لود می‌شود یا نه. اگر این تست فیل شود، اجرای بقیه تست‌های دقیق بی‌فایده است.`,
    visualPrompt: 'اولین بار که دستگاه را به برق می‌زنیم، فقط چک می‌کنیم دود بلند نشود.'
  },
  {
    id: 'tst-parallel',
    chapter: Chapter.TESTING,
    titleEn: 'Parallel Testing',
    titleFa: 'تست موازی',
    abbreviation: 'Parallel',
    shortDefinition: 'اجرای همزمان تست‌ها روی چندین هسته CPU برای افزایش سرعت.',
    deepExplanation: `با دستور php artisan test --parallel، لاراول تست‌ها را بین چند پروسس تقسیم می‌کند و زمان اجرا را به شدت کاهش می‌دهد.`,
    visualPrompt: '۴ نقاش که هر کدام یک دیوار اتاق را رنگ می‌زنند تا کار ۴ برابر سریعتر تمام شود.'
  },

  // --- General Architecture & DevOps ---
  {
    id: 'gen-grpc',
    chapter: Chapter.GENERAL,
    titleEn: 'gRPC',
    titleFa: 'جی‌آرپی‌سی (gRPC)',
    abbreviation: 'gRPC',
    shortDefinition: 'فریم‌ورک ارتباطی مدرن گوگل بر پایه HTTP/2 و Protobuf.',
    deepExplanation: `بسیار سریعتر از REST JSON است و برای ارتباط بین میکروسرویس‌ها استفاده می‌شود.`,
    visualPrompt: 'استفاده از تلگراف فشرده و فوق‌سریع به جای فرستادن نامه‌های متنی طولانی.'
  },
  {
    id: 'gen-12factor',
    chapter: Chapter.GENERAL,
    titleEn: 'The 12-Factor App',
    titleFa: 'اپلیکیشن ۱۲ فاکتوری',
    abbreviation: '12Factor',
    shortDefinition: 'مجموعه‌ای از اصول استاندارد برای ساخت اپلیکیشن‌های ابری (SaaS) مدرن.',
    deepExplanation: `شامل اصولی مثل: پیکربندی در متغیر محیطی، وابستگی‌های ایزوله، لاگ به عنوان جریان (Stream) و...`,
    visualPrompt: 'آیین‌نامه رانندگی برای ساخت نرم‌افزارهای ابری.'
  },
  {
    id: 'gen-reverse-proxy',
    chapter: Chapter.GENERAL,
    titleEn: 'Forward vs Reverse Proxy',
    titleFa: 'تفاوت پروکسی معکوس و مستقیم',
    abbreviation: 'Proxy',
    shortDefinition: 'Forward Proxy نماینده کلاینت است (فیلترشکن)، Reverse Proxy نماینده سرور است (لود بالانسر).',
    deepExplanation: `Reverse Proxy (مثل Nginx) جلوی سرورهای شما می‌نشیند و ترافیک را مدیریت می‌کند، کلاینت نمی‌داند سرور اصلی کجاست.`,
    visualPrompt: 'Forward: وکیل شما. Reverse: مسئول پذیرش شرکت.'
  },
  {
    id: 'gen-ssl-handshake',
    chapter: Chapter.GENERAL,
    titleEn: 'SSL/TLS Handshake',
    titleFa: 'دست‌دادن SSL',
    abbreviation: 'Handshake',
    shortDefinition: 'فرآیند توافق بین مرورگر و سرور برای ایجاد یک کانال امن رمزنگاری شده.',
    deepExplanation: `قبل از ارسال داده، سرور و کلاینت کلیدهای رمزنگاری را رد و بدل و تایید می‌کنند.`,
    visualPrompt: 'دو جاسوس که قبل از صحبت، کلمات رمز عبور را چک می‌کنند تا مطمئن شوند طرف مقابل خودی است.'
  },
  {
    id: 'gen-k8s-service',
    chapter: Chapter.GENERAL,
    titleEn: 'Kubernetes Service',
    titleFa: 'سرویس در کوبرنتیز',
    abbreviation: 'K8s Svc',
    shortDefinition: 'یک آدرس ثابت برای دسترسی به مجموعه‌ای از پادهای (Pod) در حال تغییر.',
    deepExplanation: `پادها می‌میرند و IP عوض می‌شود، اما Service یک IP ثابت دارد که ترافیک را به پادهای زنده هدایت می‌کند.`,
    visualPrompt: 'شماره تلفن شرکت (Service) که ثابت است، حتی اگر کارمندان (Pods) عوض شوند.'
  },
  {
    id: 'gen-docker-net',
    chapter: Chapter.GENERAL,
    titleEn: 'Docker Networking',
    titleFa: 'شبکه‌سازی داکر',
    abbreviation: 'DockerNet',
    shortDefinition: 'نحوه ارتباط کانتینرها با هم و با دنیای بیرون.',
    deepExplanation: `Bridge (پیش‌فرض): شبکه داخلی ایزوله. Host: استفاده مستقیم از شبکه سیستم میزبان. Overlay: شبکه بین چند سرور (Swarm).`,
    visualPrompt: 'کابل‌کشی داخلی یک مجتمع مسکونی.'
  },
  {
    id: 'dev-scaffolding',
    chapter: Chapter.GENERAL,
    titleEn: 'Scaffolding',
    titleFa: 'اسکفلدینگ (Scaffolding)',
    abbreviation: 'Scaffold',
    shortDefinition: 'تولید خودکار ساختار اولیه پروژه یا کد (مانند فایل‌های CRUD) توسط ابزارها.',
    deepExplanation: `در لاراول، دستوراتی مثل make:auth یا starter kit هایی مثل Breeze نوعی Scaffolding هستند که دیوارهای اولیه ساختمان نرم‌افزار را برای شما بالا می‌برند تا از صفر شروع نکنید.`,
    visualPrompt: 'داربست‌های فلزی که دور ساختمان در حال ساخت بسته می‌شوند تا کارگران روی آن کار کنند.'
  },
  {
    id: 'dev-boilerplate',
    chapter: Chapter.GENERAL,
    titleEn: 'Boilerplate Code',
    titleFa: 'کد بویلرپلیت (کلیشه‌ای)',
    abbreviation: 'Boilerplate',
    shortDefinition: 'بخش‌هایی از کد که باید در جاهای زیادی با تغییرات کم تکرار شوند.',
    deepExplanation: `برخلاف Scaffolding که یک بار تولید می‌شود، بویلرپلیت کدی است که همیشه وجود دارد (مثل ساختار HTML اولیه یا تنظیمات کانکشن دیتابیس). فریم‌ورک‌ها سعی می‌کنند این کدها را کاهش دهند.`,
    visualPrompt: 'متن ثابت و چاپی قراردادها که فقط جای اسم و تاریخ در آن خالی است.'
  },
  {
    id: 'dev-bootstrapping',
    chapter: Chapter.GENERAL,
    titleEn: 'Bootstrapping',
    titleFa: 'بوت‌استرپینگ (راه‌اندازی)',
    abbreviation: 'Bootstrap',
    shortDefinition: 'فرآیند اولیه بارگذاری و آماده‌سازی سیستم قبل از اجرای منطق اصلی.',
    deepExplanation: `در لاراول، فایل bootstrap/app.php مسئولیت لود کردن اتولودر، محیط (Environment) و سرویس کانتینر را دارد. مثل چک کردن موتور و روغن قبل از حرکت ماشین.`,
    visualPrompt: 'سفت کردن بند پوتین‌ها قبل از شروع دویدن (اصطلاح اصلی: بلند کردن خود با بند پوتین).'
  },
  {
    id: 'js-polyfill',
    chapter: Chapter.GENERAL,
    titleEn: 'Polyfill',
    titleFa: 'پلی‌فیل',
    abbreviation: 'Polyfill',
    shortDefinition: 'کدی که قابلیت‌های مدرن را به مرورگرهای قدیمی که فاقد آن هستند اضافه می‌کند.',
    deepExplanation: `اگر مرورگر کاربر از Promise پشتیبانی نکند، شما یک اسکریپت Polyfill لود می‌کنید که رفتار Promise را با کدهای قدیمی شبیه‌سازی می‌کند.`,
    visualPrompt: 'بتونه‌کاری سوراخ‌های دیوار برای صاف کردن سطح.'
  },
  {
    id: 'js-transpiler',
    chapter: Chapter.GENERAL,
    titleEn: 'Transpiler',
    titleFa: 'ترنسپایلر (Transpiler)',
    abbreviation: 'Babel',
    shortDefinition: 'کامپایلری که کد یک زبان را به کدی از همان زبان (معمولا نسخه قدیمی‌تر) تبدیل می‌کند.',
    deepExplanation: `مثل Babel که کد مدرن ES6 جاوااسکریپت را به ES5 تبدیل می‌کند تا در همه مرورگرها اجرا شود. تفاوت با کامپایلر: کامپایلر به زبان ماشین تبدیل می‌کند، ترنسپایلر به سورس کد.`,
    visualPrompt: 'مترجمی که متن ادبی سنگین را به زبان ساده و عامیانه بازنویسی می‌کند.'
  },
  {
    id: 'js-debounce',
    chapter: Chapter.GENERAL,
    titleEn: 'Debouncing',
    titleFa: 'دی‌باونسینگ (Debounce)',
    abbreviation: 'Debounce',
    shortDefinition: 'جلوگیری از اجرای مکرر یک تابع؛ اجرا فقط پس از توقف فعالیت کاربر.',
    deepExplanation: `در سرچ باکس‌ها: به جای اینکه با هر حرف تایپ شده (A, Al, Ali...) درخواست به سرور برود، صبر می‌کند تا کاربر تایپش تمام شود، سپس یک درخواست می‌فرستد.`,
    visualPrompt: 'آسانسوری که تا وقتی آدم‌ها پشت سر هم وارد می‌شوند در را نمی‌بندد، فقط وقتی کسی نیامد حرکت می‌کند.'
  },
  {
    id: 'sec-obfuscation',
    chapter: Chapter.GENERAL,
    titleEn: 'Code Obfuscation',
    titleFa: 'درهم‌سازی کد (Obfuscation)',
    abbreviation: 'Obfuscate',
    shortDefinition: 'ناخوانا کردن عمدی سورس کد برای جلوگیری از مهندسی معکوس.',
    deepExplanation: `تغییر نام متغیرها به a, b, c و حذف فاصله‌ها. برخلاف رمزنگاری (Encryption)، کد همچنان قابل اجراست اما برای انسان قابل فهم نیست.`,
    visualPrompt: 'نوشتن متن با دست‌خط خرچنگ قورباغه که فقط دکتر (کامپیوتر) می‌تواند بخواند.'
  },

  // --- Database Advanced ---
  {
    id: 'db-cte',
    chapter: Chapter.DATABASE,
    titleEn: 'Common Table Expression',
    titleFa: 'جدول موقت در کوئری (CTE)',
    abbreviation: 'CTE',
    shortDefinition: 'ایجاد یک جدول موقت با WITH برای ساده‌سازی کوئری‌های پیچیده.',
    deepExplanation: `به جای Subquery های تو در تو و ناخوانا، از CTE استفاده می‌کنیم تا کوئری خواناتر شود.`,
    codeExample: `WITH Sales_CTE AS (SELECT ...) 
SELECT * FROM Sales_CTE`,
    visualPrompt: 'چرک‌نویس ریاضی که محاسبات میانی را آنجا می‌نویسید تا فرمول اصلی شلوغ نشود.'
  },
  {
    id: 'db-window-func',
    chapter: Chapter.DATABASE,
    titleEn: 'Window Functions',
    titleFa: 'توابع پنجره‌ای',
    abbreviation: 'Window',
    shortDefinition: 'انجام محاسبات روی مجموعه‌ای از سطرها بدون Group By کردن آنها.',
    deepExplanation: `مثلا محاسبه "رتبه فروش" هر کارمند در مقایسه با بقیه، بدون اینکه سطرها در هم ادغام شوند.`,
    codeExample: `RANK() OVER (ORDER BY salary DESC)`,
    visualPrompt: 'نگاه کردن به همسایه‌ها از پنجره، بدون خروج از خانه خودتان.'
  },
  {
    id: 'db-cursor',
    chapter: Chapter.DATABASE,
    titleEn: 'Database Cursor',
    titleFa: 'کرسر دیتابیس',
    abbreviation: 'Cursor',
    shortDefinition: 'اشاره‌گری برای پیمایش سطر به سطر نتایج یک کوئری.',
    deepExplanation: `برخلاف SELECT عادی که همه نتایج را یکجا می‌آورد، کرسر مثل یک حلقه روی دیتابیس حرکت می‌کند (کُندتر اما کم‌مصرف‌تر).`,
    visualPrompt: 'انگشت شما که زیر خطوط کتاب حرکت می‌کند و کلمه به کلمه می‌خواند.'
  },
  {
    id: 'db-trigger',
    chapter: Chapter.DATABASE,
    titleEn: 'Database Trigger',
    titleFa: 'تریگر (ماشه)',
    abbreviation: 'Trigger',
    shortDefinition: 'کدی که به طور خودکار قبل یا بعد از تغییرات (Insert/Update/Delete) در دیتابیس اجرا می‌شود.',
    deepExplanation: `مثلا تریگری که هر وقت رکوردی آپدیت شد، نسخه قدیمی را در جدول Log ذخیره کند.`,
    visualPrompt: 'دزدگیر که با باز شدن در (رویداد)، آژیر می‌کشد (اکشن).'
  },
  {
    id: 'db-4nf',
    chapter: Chapter.DATABASE,
    titleEn: '4th Normal Form (4NF)',
    titleFa: 'فرم نرمال چهارم',
    abbreviation: '4NF',
    shortDefinition: 'حذف وابستگی‌های چندمقدار (Multivalued Dependencies).',
    deepExplanation: `یک رکورد نباید دو یا چند فیلد مستقل چندمقداری داشته باشد (مثلا لیست "علایق" و لیست "فرزندان" در یک جدول نباید باشد).`,
    visualPrompt: 'جدا کردن لیست خرید خانه از لیست کارهای شرکت.'
  },
  {
    id: 'db-er-diagram',
    chapter: Chapter.DATABASE,
    titleEn: 'ER Diagram',
    titleFa: 'نمودار موجودیت-رابطه (ERD)',
    abbreviation: 'ERD',
    shortDefinition: 'نقشه گرافیکی ساختار دیتابیس و روابط بین جداول.',
    deepExplanation: `مهمترین ابزار طراحی دیتابیس قبل از ساخت جداول. موجودیت‌ها (مربع)، صفات (بیضی) و روابط (لوزی) را نشان می‌دهد.`,
    visualPrompt: 'نقشه مهندسی لوله‌کشی ساختمان.'
  },
  {
    id: 'db-orm-perf',
    chapter: Chapter.DATABASE,
    titleEn: 'ORM vs Query Builder Performance',
    titleFa: 'کارایی ORM در برابر کوئری بیلدر',
    abbreviation: 'Perf',
    shortDefinition: 'ORM (الکونت) سربار (Overhead) دارد زیرا باید اشیاء را بسازد (Hydration).',
    deepExplanation: `برای کوئری‌های خیلی سنگین یا گزارش‌گیری‌ها، استفاده از Query Builder یا SQL خام سریعتر از Eloquent است.`,
    visualPrompt: 'خوردن غذا با قاشق و چنگال نقره (ORM - شیک و سنگین) در برابر خوردن با دست (SQL - سریع و مستقیم).'
  }
];
