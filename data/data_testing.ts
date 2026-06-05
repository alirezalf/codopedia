
import { Term, Chapter } from '../types';

export const testingTerms: Term[] = [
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
  }
];
