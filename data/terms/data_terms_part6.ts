
import { Term, Chapter } from '../../types';

export const termsPart6: Term[] = [
  // ================= CHAPTER 6: TESTING =================
  {
    id: 'tst-unit',
    chapter: Chapter.TESTING,
    titleEn: 'Unit Testing',
    titleFa: 'تست واحد (Unit Test)',
    abbreviation: 'Unit',
    shortDefinition: 'تست کردن کوچکترین بخش کد (معمولاً یک متد یا کلاس) به صورت ایزوله.',
    deepExplanation: `در Unit Test نباید به دیتابیس، شبکه یا فایل‌سیستم وصل شوید. هدف این است که مطمئن شویم منطق داخلی تابع درست کار می‌کند. سرعت اجرای این تست‌ها بسیار بالاست.`,
    codeExample: `public function test_addition() {
    $calculator = new Calculator();
    $this->assertEquals(4, $calculator->add(2, 2));
}`,
    visualPrompt: 'تست کردن یک قطعه آجر قبل از استفاده در ساختمان، نه تست کردن کل دیوار.'
  },
  {
    id: 'tst-feature',
    chapter: Chapter.TESTING,
    titleEn: 'Feature / Integration Testing',
    titleFa: 'تست ویژگی / یکپارچگی',
    abbreviation: 'Feature',
    shortDefinition: 'تست کردن همکاری چند اجزاء با هم (مثلا کنترلر + دیتابیس).',
    deepExplanation: `در لاراول Feature Test ها معمولاً یک درخواست HTTP می‌فرستند و پاسخ را چک می‌کنند. اینجا دیتابیس واقعی درگیر می‌شود.`,
    codeExample: `public function test_user_can_login() {
    $response = $this->post('/login', ['email' => 'a@b.com', 'password' => '123']);
    $response->assertRedirect('/home');
}`,
    visualPrompt: 'تست کردن موتور خودرو وقتی روشن است (شامل پیستون، شمع و سوخت‌رسانی با هم).'
  },
  {
    id: 'tst-tdd',
    chapter: Chapter.TESTING,
    titleEn: 'Test Driven Development',
    titleFa: 'توسعه تست-محور (TDD)',
    abbreviation: 'TDD',
    shortDefinition: 'روشی که در آن اول تست را می‌نویسید (که فیل می‌شود)، بعد کد را می‌نویسید تا تست پاس شود.',
    deepExplanation: `چرخه TDD: قرمز (نوشتن تست ناموفق) -> سبز (نوشتن حداقل کد برای پاس شدن) -> آبی (ریفکتور کردن کد). این روش باعث می‌شود کدی بدون تست نداشته باشید.`,
    visualPrompt: 'اول دروازه را می‌کارید (Test)، بعد توپ را شوت می‌کنید (Code).'
  },
  {
    id: 'tst-mock',
    chapter: Chapter.TESTING,
    titleEn: 'Mocking',
    titleFa: 'ماک کردن (Mocking)',
    abbreviation: 'Mock',
    shortDefinition: 'شبیه‌سازی رفتار کلاس‌های پیچیده یا سرویس‌های خارجی.',
    deepExplanation: `وقتی می‌خواهید تابع "پرداخت" را تست کنید، نباید واقعاً به بانک وصل شوید. بانک را Mock می‌کنید تا همیشه بگوید "پرداخت موفق بود".`,
    codeExample: `// شبیه‌سازی سرویس پرداخت
$gateway = Mockery::mock(PaymentGateway::class);
$gateway->shouldReceive('charge')->once()->andReturn(true);`,
    visualPrompt: 'استفاده از مانکن در تست تصادف خودرو به جای انسان واقعی.'
  },
  {
    id: 'tst-assert',
    chapter: Chapter.TESTING,
    titleEn: 'Assertions',
    titleFa: 'ادعاها (Assertions)',
    abbreviation: 'Assert',
    shortDefinition: 'دستوراتی که نتیجه واقعی را با نتیجه مورد انتظار مقایسه می‌کنند.',
    deepExplanation: `قلب تپنده تست. اگر Assertion غلط باشد، تست فیل می‌شود.
    انواع: assertEquals, assertTrue, assertDatabaseHas, assertRedirect.`,
    codeExample: `$this->assertTrue(true); // Pass
$this->assertEquals(5, 2+2); // Fail`,
    visualPrompt: 'چک لیست بازرس که تیک می‌زند آیا محصول سالم است یا خیر.'
  },
  {
    id: 'tst-pest',
    chapter: Chapter.TESTING,
    titleEn: 'Pest PHP',
    titleFa: 'فریم‌ورک تست Pest',
    abbreviation: 'Pest',
    shortDefinition: 'یک فریم‌ورک تست‌نویسی مدرن و زیبا روی PHPUnit.',
    deepExplanation: `سینتکس آن بسیار ساده‌تر از PHPUnit کلاسیک است و شبیه زبان طبیعی است. لاراول به سمت استفاده پیش‌فرض از Pest می‌رود.`,
    codeExample: `test('sum', function () {
    expect(1 + 1)->toBe(2);
});`,
    visualPrompt: 'نوشتن نامه اداری با زبان محاوره و ساده.'
  },
  {
    id: 'tst-dusk',
    chapter: Chapter.TESTING,
    titleEn: 'Laravel Dusk',
    titleFa: 'لاراول داسک',
    abbreviation: 'Dusk',
    shortDefinition: 'ابزار تست مرورگر (Browser Testing) و E2E.',
    deepExplanation: `داسک یک مرورگر کروم واقعی را باز می‌کند، دکمه‌ها را کلیک می‌کند و فرم‌ها را پر می‌کند. برای تست جاوااسکریپت و تعاملات فرانت‌اند عالی است.`,
    codeExample: `$browser->visit('/login')
        ->type('email', 'ali@test.com')
        ->press('Login')
        ->assertPathIs('/home');`,
    visualPrompt: 'یک ربات که پشت کامپیوتر نشسته و مثل کاربر واقعی با موس و کیبورد کار می‌کند.'
  },
  {
    id: 'tst-refresh-db',
    chapter: Chapter.TESTING,
    titleEn: 'RefreshDatabase',
    titleFa: 'بازنشانی دیتابیس',
    abbreviation: 'RefreshDB',
    shortDefinition: 'تریت (Trait) برای ریست کردن دیتابیس بعد از هر تست.',
    deepExplanation: `برای اینکه تغییرات یک تست روی تست بعدی اثر نگذارد، لاراول از ترنزکشن استفاده می‌کند و بعد از تست Rollback می‌کند تا دیتابیس همیشه تمیز بماند.`,
    codeExample: `use RefreshDatabase;`,
    visualPrompt: 'تخته وایت‌بردی که بعد از هر کلاس درس کاملاً پاک می‌شود.'
  },
  {
    id: 'tst-faking',
    chapter: Chapter.TESTING,
    titleEn: 'Faking (Mail/Queue/Event)',
    titleFa: 'فیک کردن سرویس‌ها',
    abbreviation: 'Fake',
    shortDefinition: 'جایگزینی سیستم‌های اصلی لاراول با نسخه‌های تست.',
    deepExplanation: `به جای ارسال واقعی ایمیل یا قرار دادن جاب در ردیس، از Mail::fake() استفاده می‌کنیم تا فقط چک کنیم که "آیا درخواست ارسال ایمیل داده شد؟".`,
    codeExample: `Mail::fake();
// ... run logic ...
Mail::assertSent(OrderShipped::class);`,
    visualPrompt: 'تیر مشقی در مانور نظامی.'
  },
  
  // --- Supplementary & Mixed ---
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
  }
];
