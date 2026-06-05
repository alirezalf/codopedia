
import { Term, Chapter } from '../../types';

export const termsPart1: Term[] = [
  // ================= NEW: ADVANCED PHP =================
  {
    id: 'php-basic-fibers',
    chapter: Chapter.OOP,
    titleEn: 'PHP Fibers',
    titleFa: 'فایبرهای PHP',
    abbreviation: 'Fiber',
    shortDefinition: 'مکانیزمی برای مدیریت Concurrency (همروندی) سبک.',
    deepExplanation: `فایبرها اجازه می‌دهند اجرای کد را متوقف (Suspend) و دوباره شروع (Resume) کنید. این پایه و اساس فریم‌ورک‌های آسنکرون مثل Swoole و ReactPHP است.`,
    codeExample: `$fiber = new Fiber(function (): void {
    Fiber::suspend('suspended');
});
$fiber->start();`,
    visualPrompt: 'ریسمان‌های نازک که موازی هم تابیده می‌شوند (سبک‌تر از Thread).'
  },
  {
    id: 'php-basic-attributes',
    chapter: Chapter.OOP,
    titleEn: 'PHP Attributes',
    titleFa: 'اتربیوت‌های PHP',
    abbreviation: '#[Attr]',
    shortDefinition: 'روش استاندارد برای اضافه کردن متادیتای ساختاریافته به کلاس‌ها و متدها.',
    deepExplanation: `جایگزین مدرن برای PHPDoc و Annotation ها. با Reflection API قابل خواندن هستند.`,
    codeExample: `#[Route('/api', method: 'POST')]
public function index() {}`,
    visualPrompt: 'برچسب قیمت که روی کالا چسبیده و اطلاعات ماشین‌خوان دارد.'
  },
  {
    id: 'php-basic-weakref',
    chapter: Chapter.OOP,
    titleEn: 'WeakReference',
    titleFa: 'ارجاع ضعیف (WeakReference)',
    abbreviation: 'WeakRef',
    shortDefinition: 'ارجاع به یک شیء بدون جلوگیری از حذف آن توسط Garbage Collector.',
    deepExplanation: `مفید برای سیستم‌های کش. اگر تنها ارجاع به یک شیء Weak باشد، PHP آن را حذف می‌کند تا رم آزاد شود.`,
    codeExample: `$weak = WeakReference::create($obj);`,
    visualPrompt: 'نخ نازکی که به بادکنک وصل است اما نمی‌تواند مانع پرواز (حذف) آن شود.'
  },

  // ================= NEW: COMPUTER SCIENCE FOUNDATIONS =================
  {
    id: 'cs-high-low',
    chapter: Chapter.OOP,
    titleEn: 'High-level vs Low-level Language',
    titleFa: 'زبان سطح بالا و پایین',
    abbreviation: 'Level',
    shortDefinition: 'میزان نزدیکی زبان به فهم انسان (بالا) یا سخت‌افزار (پایین).',
    deepExplanation: `زبان سطح پایین (مثل Assembly): مستقیماً با پردازنده و حافظه کار می‌کند، سریع است اما نوشتن آن سخت است.
    زبان سطح بالا (مثل PHP, Python): به زبان انگلیسی نزدیک است، مدیریت حافظه خودکار دارد و برای توسعه نرم‌افزار راحت‌تر است.`,
    codeExample: `// Low Level (Assembly):
MOV AL, 61h

// High Level (PHP):
$a = 97;`,
    visualPrompt: 'رانندگی با دنده اتوماتیک (سطح بالا) در برابر تنظیم دستی کاربراتور موتور حین حرکت (سطح پایین).'
  },
  {
    id: 'cs-comp-inter',
    chapter: Chapter.OOP,
    titleEn: 'Compiler vs Interpreter',
    titleFa: 'تفاوت کامپایلر و مفسر',
    abbreviation: 'Comp/Inter',
    shortDefinition: 'دو روش تبدیل کد انسان به زبان ماشین.',
    deepExplanation: `کامپایلر (مثل C++): کل کد را یکجا ترجمه و به فایل اجرایی (exe) تبدیل می‌کند. خطاها قبل از اجرا مشخص می‌شوند.
    مفسر (مثل PHP, Python): کد را خط به خط می‌خواند و اجرا می‌کند. اگر خط ۵۰ خطا داشته باشد، ۴۹ خط اول اجرا می‌شوند و بعد ارور می‌دهد.`,
    codeExample: `Compiler: Translate whole book at once.
Interpreter: Translate line by line like a live translator.`,
    visualPrompt: 'مترجم همزمان (مفسر) در برابر مترجم کتاب (کامپایلر).'
  },
  {
    id: 'cs-block-text',
    chapter: Chapter.OOP,
    titleEn: 'Block-Based vs Text-Based Coding',
    titleFa: 'برنامه‌نویسی بلوکی و متنی',
    abbreviation: 'Block/Text',
    shortDefinition: 'روش‌های نوشتن الگوریتم (بصری یا نوشتاری).',
    deepExplanation: `بلوکی (مثل Scratch): برای آموزش کودکان، کدها مثل پازل به هم می‌چسبند و خطای سینتکس ندارد.
    متنی (مثل PHP): کدها تایپ می‌شوند و رعایت دقیق دستور زبان (Syntax) الزامی است.`,
    visualPrompt: 'بازی لگو (بلوکی) در برابر نوشتن رمان با ماشین تایپ (متنی).'
  },
  {
    id: 'cs-pseudo',
    chapter: Chapter.OOP,
    titleEn: 'Pseudocode',
    titleFa: 'شبه‌کد (Pseudocode)',
    abbreviation: 'Pseudo',
    shortDefinition: 'نوشتن الگوریتم به زبان ساده انسانی قبل از تبدیل به کد واقعی.',
    deepExplanation: `شبه‌کد قابل اجرا نیست، اما منطق برنامه را بدون درگیر شدن با جزئیات فنی زبان نشان می‌دهد. برای طراحی اولیه عالی است.`,
    codeExample: `IF user is logged in THEN
  Show Dashboard
ELSE
  Show Login Page
ENDIF`,
    visualPrompt: 'نقشه راه که با دست روی دستمال کاغذی می‌کشید قبل از اینکه در GPS وارد کنید.'
  },
  {
    id: 'cs-decomp',
    chapter: Chapter.OOP,
    titleEn: 'Decomposition',
    titleFa: 'تجزیه (Decompose)',
    abbreviation: 'Decomp',
    shortDefinition: 'شکستن یک مسئله بزرگ و پیچیده به بخش‌های کوچکتر و قابل حل.',
    deepExplanation: `اساس مهندسی نرم‌افزار. به جای ساختن "فروشگاه اینترنتی"، آن را به "لیست محصولات"، "سبد خرید" و "درگاه پرداخت" تجزیه می‌کنیم.`,
    visualPrompt: 'خوردن یک پیتزای بزرگ با برش دادن آن به تکه‌های کوچک.'
  },
  {
    id: 'cs-statement',
    chapter: Chapter.OOP,
    titleEn: 'Statement',
    titleFa: 'گزاره (Statement)',
    abbreviation: 'Stmt',
    shortDefinition: 'یک دستور کامل که کاری را انجام می‌دهد (معمولا با ; تمام می‌شود).',
    deepExplanation: `تفاوت با Expression: اکسپرشن مقداری را برمی‌گرداند (مثل 2+2)، اما Statement کاری انجام می‌دهد (مثل $a = 2+2;).`,
    codeExample: `$a = 5; // Statement
if ($a > 0) { ... } // Control Flow Statement`,
    visualPrompt: 'یک جمله کامل در زبان که با نقطه تمام می‌شود.'
  },
  {
    id: 'cs-errors',
    chapter: Chapter.OOP,
    titleEn: 'Types of Errors',
    titleFa: 'انواع خطاها',
    abbreviation: 'Errors',
    shortDefinition: 'دسته‌بندی خطاهای برنامه‌نویسی.',
    deepExplanation: `1. Syntax Error: غلط املایی (مثل نگذاشتن ;). برنامه اصلا اجرا نمی‌شود.
    2. Runtime Error: حین اجرا رخ می‌دهد (مثل تقسیم بر صفر).
    3. Logic Error: برنامه کار می‌کند اما نتیجه غلط می‌دهد (فرمول اشتباه). خطرناک‌ترین نوع خطا.`,
    visualPrompt: 'غلط املایی (Syntax)، پنچر شدن لاستیک وسط راه (Runtime)، رفتن به مقصد اشتباه (Logic).'
  },
  {
    id: 'cs-scope',
    chapter: Chapter.OOP,
    titleEn: 'Scope',
    titleFa: 'اسکوپ (حیطه دسترسی)',
    abbreviation: 'Scope',
    shortDefinition: 'محدوده‌ای که یک متغیر در آن قابل شناسایی و استفاده است.',
    deepExplanation: `Global: در همه جا (خطرناک).
    Local: فقط داخل تابع.
    Lexical/Static: بر اساس محل نوشتن کد تعیین می‌شود.
    در PHP متغیرهای بیرون تابع، درون تابع شناخته نمی‌شوند مگر با global یا use.`,
    codeExample: `$x = 10;
function test() {
    // echo $x; // Error!
    global $x;
    echo $x; // 10
}`,
    visualPrompt: 'دیوارهای خانه؛ صدای تلویزیون (متغیر محلی) بیرون از خانه شنیده نمی‌شود.'
  },
  {
    id: 'cs-functional',
    chapter: Chapter.OOP,
    titleEn: 'Functional Programming',
    titleFa: 'برنامه‌نویسی تابعی',
    abbreviation: 'FP',
    shortDefinition: 'پارادایمی که برنامه را به عنوان ترکیب توابع ریاضی بدون تغییر وضعیت (State) می‌بیند.',
    deepExplanation: `توابع Pure (خروجی فقط به ورودی وابسته است)، عدم تغییر متغیرها (Immutability) و توابع درجه بالا (Higher-order functions) از اصول آن هستند.`,
    codeExample: `// FP Style:
$evens = array_filter($nums, fn($n) => $n % 2 == 0);`,
    visualPrompt: 'خط لوله کارخانه که مواد اولیه از یک طرف وارد و محصول نهایی خارج می‌شود بدون تغییر محیط اطراف.'
  },

  // ================= NEW: PHP SPECIFICS =================
  {
    id: 'php-req-inc',
    chapter: Chapter.OOP,
    titleEn: 'Require vs Include',
    titleFa: 'تفاوت Require و Include',
    abbreviation: 'Req/Inc',
    shortDefinition: 'نحوه ایمپورت کردن فایل‌ها در PHP.',
    deepExplanation: `include: اگر فایل نباشد، هشدار (Warning) می‌دهد اما برنامه ادامه می‌یابد.
    require: اگر فایل نباشد، خطای مهلک (Fatal Error) می‌دهد و برنامه متوقف می‌شود.
    require_once: مطمئن می‌شود فایل قبلا لود نشده باشد (جلوگیری از تکرار).`,
    codeExample: `require 'core.php'; // Vital file
include 'banner.php'; // Optional file`,
    visualPrompt: 'Require مثل کپسول اکسیژن غواصی (حیاتی)، Include مثل کلاه آفتابگیر (اختیاری).'
  },
  {
    id: 'php-final',
    chapter: Chapter.OOP,
    titleEn: 'Final Keyword',
    titleFa: 'کلمه کلیدی Final',
    abbreviation: 'Final',
    shortDefinition: 'جلوگیری از ارث‌بری یا بازنویسی (Override) متدها.',
    deepExplanation: `اگر کلاسی final باشد، نمی‌توان آن را extend کرد. اگر متدی final باشد، فرزندان نمی‌توانند آن را تغییر دهند. برای امنیت و پایداری کد استفاده می‌شود.`,
    codeExample: `final class Security { ... }
// class Hack extends Security {} // Error!`,
    visualPrompt: 'مهر و موم کردن یک سند که دیگر قابل تغییر یا کپی برداری نیست.'
  },

  // ================= EXISTING OOP & BASICS (Preserved) =================
  {
    id: 'basic-dry',
    chapter: Chapter.OOP,
    titleEn: 'DRY Principle',
    titleFa: 'اصل DRY (تکرار ممنوع)',
    abbreviation: 'DRY',
    shortDefinition: 'Don\'t Repeat Yourself - کدهای تکراری را به تابع تبدیل کنید.',
    deepExplanation: `تکرار کد دشمن نگهداری است. اگر یک منطق در ۵ جا کپی شده باشد، برای تغییرش باید ۵ جا را ویرایش کنید (و احتمالا یکی را فراموش کنید).`,
    codeExample: `// Good (DRY):
function calculateTax($price) {
    return $price * 0.09;
}`,
    visualPrompt: 'استفاده از مهر به جای نوشتن دستی امضا برای ۱۰۰ نامه.'
  },
  {
    id: 'basic-kiss',
    chapter: Chapter.OOP,
    titleEn: 'KISS Principle',
    titleFa: 'اصل KISS (سادگی)',
    abbreviation: 'KISS',
    shortDefinition: 'Keep It Simple, Stupid - راه حل ساده بهتر از راه حل هوشمندانه اما پیچیده است.',
    deepExplanation: `کدی که امروز می‌نویسید باید ۶ ماه دیگر توسط خودتان یا همکارتان قابل خواندن باشد. از پیچیدگی غیرضروری پرهیز کنید.`,
    codeExample: `if (!$user->active) return 'No';`,
    visualPrompt: 'یک دوچرخه تک‌دنده ساده در برابر یک ماشین فرمول یک پیچیده (برای رفتن تا نانوایی).'
  },
  {
    id: 'basic-yagni',
    chapter: Chapter.OOP,
    titleEn: 'YAGNI Principle',
    titleFa: 'اصل YAGNI',
    abbreviation: 'YAGNI',
    shortDefinition: 'You Aren\'t Gonna Need It - چیزی که الان لازم نداری را نساز.',
    deepExplanation: `برنامه‌نویسان اغلب وسوسه می‌شوند کدی برای "آینده احتمالی" بنویسند. این کار فقط کد را شلوغ می‌کند. فقط فیچر امروز را پیاده کن.`,
    codeExample: `// Don't add exportToXML() if no one asked for it!`,
    visualPrompt: 'خریدن لباس اسکی در تابستان وقتی هنوز بلیط سفر نگرفته‌اید.'
  },
  {
    id: 'basic-big-o',
    chapter: Chapter.OOP,
    titleEn: 'Big O Notation',
    titleFa: 'نماد Big O',
    abbreviation: 'O(n)',
    shortDefinition: 'روشی برای سنجش کارایی الگوریتم (زمان اجرا نسبت به حجم داده).',
    deepExplanation: `O(1): عالی (زمان ثابت، مثل آرایه با ایندکس).
    O(n): خطی (حلقه foreach).
    O(n^2): کند (دو حلقه تو در تو).
    در مصاحبه‌ها بسیار مهم است که بدانید کوئری یا کد شما چه پیچیدگی دارد.`,
    codeExample: `// O(1): echo $arr[5];
// O(n^2): Nested Loops`,
    visualPrompt: 'نمودار رشد زمان اجرا. خط صاف (O(1)) در برابر خطی که به آسمان می‌رود (O(n^2)).'
  },
  {
    id: 'basic-recursion',
    chapter: Chapter.OOP,
    titleEn: 'Recursion',
    titleFa: 'بازگشت (Recursion)',
    abbreviation: 'Recur',
    shortDefinition: 'تابعی که خودش را صدا می‌زند.',
    deepExplanation: `برای حل مسائلی که به زیرمسئله‌های مشابه تقسیم می‌شوند (مثل پیمایش درخت دسته‌بندی‌ها یا محاسبه فاکتوریل). شرط خروج (Base Case) حیاتی است وگرنه لوپ بی‌نهایت می‌شود.`,
    codeExample: `function factorial($n) {
    if ($n <= 1) return 1;
    return $n * factorial($n - 1);
}`,
    visualPrompt: 'دو آینه روبروی هم که تصویر بی‌نهایت می‌سازند.'
  },
  {
    id: 'basic-stack-heap',
    chapter: Chapter.OOP,
    titleEn: 'Stack vs Heap',
    titleFa: 'حافظه Stack و Heap',
    abbreviation: 'Memory',
    shortDefinition: 'نحوه ذخیره‌سازی داده‌ها در RAM.',
    deepExplanation: `Stack: سریع، منظم، برای متغیرهای محلی و توابع (LIFO).
    Heap: بزرگ، نامنظم، برای اشیاء (Objects) و داده‌های پویا. مدیریت Heap سخت‌تر است و جایی است که Memory Leak رخ می‌دهد.`,
    codeExample: `function test() {
    $a = 10; // Stack
    $obj = new User(); // Heap
}`,
    visualPrompt: 'Stack مثل بشقاب‌های چیده شده روی هم، Heap مثل لباس‌های پخش شده روی تخت.'
  },
  {
    id: 'oop-0-1',
    chapter: Chapter.OOP,
    titleEn: 'Dependency',
    titleFa: 'وابستگی',
    abbreviation: 'Dependency',
    shortDefinition: 'وقتی یک کلاس برای کار کردن نیاز به کلاس دیگری داشته باشد.',
    deepExplanation: `مشکل وابستگی شدید (Hard Dependency) این است که اگر بخواهید موتور را عوض کنید، باید بدنه خودرو را بشکافید.`,
    codeExample: `class Car {
    public function __construct() {
        $this->engine = new Engine(); // Bad
    }
}`,
    visualPrompt: 'یک لامپ که برای روشن شدن به سیم برق متصل است.'
  },
  {
    id: 'oop-0-2',
    chapter: Chapter.OOP,
    titleEn: 'Interface vs Abstract',
    titleFa: 'تفاوت اینترفیس و کلاس انتزاعی',
    abbreviation: 'Int/Abs',
    shortDefinition: 'دو روش برای ایجاد قرارداد و ساختار پایه.',
    deepExplanation: `Interface: فقط امضا متدهاست (قرارداد محض). یک کلاس می‌تواند چند اینترفیس داشته باشد.
    Abstract Class: می‌تواند کد هم داشته باشد (متد مشترک). یک کلاس فقط یک پدر Abstract می‌تواند داشته باشد.`,
    codeExample: `interface Flyable { function fly(); }
abstract class Bird { 
   function breathe() { ... } // Shared code
   abstract function fly(); 
}`,
    visualPrompt: 'اینترفیس مثل گواهینامه رانندگی (قرارداد توانایی)، کلاس ابسترکت مثل اسکلت ساختمان (ساختار نیمه‌کاره).'
  },
  {
    id: 'oop-0-3',
    chapter: Chapter.OOP,
    titleEn: 'Abstract Class',
    titleFa: 'کلاس انتزاعی',
    abbreviation: 'Abstract',
    shortDefinition: 'کلاسی که نمی‌توان از آن نمونه (Object) ساخت و برای ارث‌بری طراحی شده است.',
    deepExplanation: `برای مفاهیم کلی مثل "حیوان" یا "خودرو" استفاده می‌شود که وجود خارجی مستقل ندارند.`,
    codeExample: `abstract class Animal { ... }`,
    visualPrompt: 'اسکلت نیمه‌کاره ساختمان که بعداً با آجر و سیمان تکمیل می‌شود'
  },
  {
    id: 'oop-0-4',
    chapter: Chapter.OOP,
    titleEn: 'Trait',
    titleFa: 'تریت (ویژگی)',
    abbreviation: 'Trait',
    shortDefinition: 'راهکاری برای کپی-پیست کردن متدها بین کلاس‌های مختلف.',
    deepExplanation: `حل مشکل عدم ارث‌بری چندگانه در PHP.`,
    codeExample: `trait Loggable { function log() { ... } }
class User { use Loggable; }`,
    visualPrompt: 'برچسب‌های ویژگی که روی وسایل مختلف می‌چسبانید.'
  },
  {
    id: 'oop-1',
    chapter: Chapter.OOP,
    titleEn: 'Object & Class',
    titleFa: 'کلاس و شیء',
    abbreviation: 'Class/Obj',
    shortDefinition: 'کلاس یک قالب (Blueprint) است و شیء نمونه‌ای واقعی ساخته شده از آن قالب.',
    deepExplanation: `مفهوم بنیادی شیءگرایی. کلاس نقشه است و آبجکت ساختمان.`,
    codeExample: `class Car { ... }
$bmw = new Car();`,
    visualPrompt: 'نقشه معماری خانه (Class) در کنار خانه ساخته شده واقعی (Object)'
  },
  {
    id: 'oop-2',
    chapter: Chapter.OOP,
    titleEn: 'Encapsulation (Public/Private)',
    titleFa: 'کپسوله‌سازی و سطوح دسترسی',
    abbreviation: 'Access',
    shortDefinition: 'کنترل دسترسی به اجزای کلاس (Public, Protected, Private).',
    deepExplanation: `Public: همه جا قابل دسترسی.
    Protected: در خود کلاس و فرزندانش قابل دسترسی.
    Private: فقط در خود کلاس (حتی فرزندان دسترسی ندارند).`,
    codeExample: `class Parent {
    public $a;
    protected $b;
    private $c;
}`,
    visualPrompt: 'Public: پارک شهر. Protected: حیاط خانه (خانواده). Private: گاوصندوق شخصی.'
  },
  {
    id: 'oop-4',
    chapter: Chapter.OOP,
    titleEn: 'Polymorphism',
    titleFa: 'چندریختی',
    abbreviation: 'Polymorphism',
    shortDefinition: 'یک رابط مشترک، با رفتارهای متفاوت.',
    deepExplanation: `صدا زدن متد draw() روی لیستی از اشکال هندسی، بدون اینکه بدانیم کدام دایره است و کدام مربع.`,
    codeExample: `function render(Shape $shape) { $shape->draw(); }`,
    visualPrompt: 'دکمه پخش (Play) که روی ابزارهای مختلف کارهای متفاوتی می‌کند.'
  },
  {
    id: 'oop-basic-1',
    chapter: Chapter.OOP,
    titleEn: 'Magic Methods',
    titleFa: 'متدهای جادویی',
    abbreviation: '__methods',
    shortDefinition: 'متدهایی که با __ شروع می‌شوند.',
    deepExplanation: `__construct, __get, __set, __toString.`,
    codeExample: `function __toString() { return "Object"; }`,
    visualPrompt: 'شعبده‌بازی که در شرایط خاص خرگوش ظاهر می‌شود'
  },
  {
    id: 'oop-basic-2',
    chapter: Chapter.OOP,
    titleEn: 'Composer',
    titleFa: 'کامپوزر',
    abbreviation: 'Composer',
    shortDefinition: 'مدیر وابستگی‌های PHP.',
    deepExplanation: `مدیریت پکیج‌ها و Autoloading.`,
    codeExample: `composer require monolog/monolog`,
    visualPrompt: 'رهبر ارکستر که نوازندگان را هماهنگ می‌کند'
  },
  {
    id: 'oop-basic-3',
    chapter: Chapter.OOP,
    titleEn: 'PSR Standards',
    titleFa: 'استانداردهای PSR',
    abbreviation: 'PSR',
    shortDefinition: 'استانداردهای نوشتن کد PHP.',
    deepExplanation: `PSR-4 (Autoloading), PSR-12 (Code Style).`,
    codeExample: `namespace App;`,
    visualPrompt: 'قوانین راهنمایی و رانندگی.'
  },
  {
    id: 'oop-basic-4',
    chapter: Chapter.OOP,
    titleEn: 'Anonymous Functions',
    titleFa: 'توابع ناشناس (کلوژر)',
    abbreviation: 'Closure',
    shortDefinition: 'توابع بدون نام.',
    deepExplanation: `استفاده در کالبک‌ها و لاراول.`,
    codeExample: `$a = function() { ... };`,
    visualPrompt: 'نامه‌ای بدون امضا.'
  },
  {
    id: 'oop-basic-5',
    chapter: Chapter.OOP,
    titleEn: 'Generators',
    titleFa: 'جنریتورها',
    abbreviation: 'yield',
    shortDefinition: 'توابع بهینه حافظه با yield.',
    deepExplanation: `تولید داده حین پیمایش به جای پر کردن رم.`,
    codeExample: `yield $i;`,
    visualPrompt: 'شیر آب (قطره قطره) در برابر سطل آب.'
  },
  {
    id: 'oop-basic-6',
    chapter: Chapter.OOP,
    titleEn: 'Static Methods',
    titleFa: 'متدهای استاتیک',
    abbreviation: 'Static',
    shortDefinition: 'متعلق به کلاس، نه شیء.',
    deepExplanation: `بدون new کردن کلاس قابل دسترسی است.`,
    codeExample: `User::count();`,
    visualPrompt: 'تلفن عمومی (Static) vs موبایل شخصی (Object).'
  },
  {
    id: 'oop-basic-7',
    chapter: Chapter.OOP,
    titleEn: 'Namespace',
    titleFa: 'فضای نام',
    abbreviation: 'Namespace',
    shortDefinition: 'جلوگیری از تداخل نام کلاس‌ها.',
    deepExplanation: `دسته‌بندی کلاس‌ها مثل پوشه‌بندی فایل‌ها.`,
    codeExample: `namespace App\Models;`,
    visualPrompt: 'نام پوشه‌ها در کامپیوتر.'
  },
  {
    id: 'oop-new-1',
    chapter: Chapter.OOP,
    titleEn: 'Nullsafe Operator',
    titleFa: 'اپراتور نال‌سیف',
    abbreviation: '?->',
    shortDefinition: 'جلوگیری از خطای call on null.',
    deepExplanation: `$user?->address`,
    codeExample: `$country = $user?->address?->country;`,
    visualPrompt: 'کیسه هوای ماشین.'
  },
  {
    id: 'oop-new-2',
    chapter: Chapter.OOP,
    titleEn: 'Match Expression',
    titleFa: 'عبارت Match',
    abbreviation: 'match',
    shortDefinition: 'نسخه مدرن Switch.',
    deepExplanation: `مقدار برمی‌گرداند و مقایسه دقیق دارد.`,
    codeExample: `match($code) { 200 => 'OK' };`,
    visualPrompt: 'دستگاه سورتر هوشمند.'
  },
  {
    id: 'oop-new-3',
    chapter: Chapter.OOP,
    titleEn: 'Late Static Binding',
    titleFa: 'اتصال استاتیک دیرهنگام',
    abbreviation: 'static::',
    shortDefinition: 'تفاوت self:: و static::',
    deepExplanation: `static:: به کلاس فرزند اشاره می‌کند.`,
    codeExample: `static::class`,
    visualPrompt: 'آینه که تصویر فرزند را نشان می‌دهد.'
  },
  {
    id: 'oop-new-4',
    chapter: Chapter.OOP,
    titleEn: 'Pass by Reference',
    titleFa: 'ارسال با مرجع',
    abbreviation: '&',
    shortDefinition: 'ارسال اصل متغیر با &.',
    deepExplanation: `تغییر در تابع روی متغیر اصلی اثر می‌گذارد.`,
    codeExample: `function add(&$val) ...`,
    visualPrompt: 'کلید خانه به جای عکس خانه.'
  },
  {
    id: 'oop-new-5',
    chapter: Chapter.OOP,
    titleEn: 'Type Hinting',
    titleFa: 'تعیین نوع (Type Hint)',
    abbreviation: 'Type',
    shortDefinition: 'مشخص کردن نوع ورودی و خروجی.',
    deepExplanation: `افزایش امنیت و خوانایی.`,
    codeExample: `function(int $a): int`,
    visualPrompt: 'قالب‌های اسباب‌بازی.'
  },
  {
    id: 'oop-new-6',
    chapter: Chapter.OOP,
    titleEn: 'Strict Types',
    titleFa: 'حالت سخت‌گیرانه',
    abbreviation: 'strict',
    shortDefinition: 'اجبار به رعایت دقیق نوع داده.',
    deepExplanation: `declare(strict_types=1);`,
    codeExample: `declare(strict_types=1);`,
    visualPrompt: 'پلیس سخت‌گیر.'
  },
  {
    id: 'basic-new-early',
    chapter: Chapter.OOP,
    titleEn: 'Early Return',
    titleFa: 'بازگشت سریع',
    abbreviation: 'Guard',
    shortDefinition: 'حذف Elseهای تودرتو.',
    deepExplanation: `چک کردن خطاها در ابتدای تابع.`,
    codeExample: `if (!$user) return;`,
    visualPrompt: 'نگهبانی دم در.'
  },
  {
    id: 'basic-new-dto',
    chapter: Chapter.OOP,
    titleEn: 'Data Transfer Object',
    titleFa: 'شیء انتقال داده (DTO)',
    abbreviation: 'DTO',
    shortDefinition: 'کلاس ساده برای جابجایی دیتا.',
    deepExplanation: `به جای آرایه از آبجکت استفاده کنید.`,
    codeExample: `new UserDTO($name, $email)`,
    visualPrompt: 'پاکت پستی استاندارد.'
  },
  {
    id: 'basic-new-magicnum',
    chapter: Chapter.OOP,
    titleEn: 'Magic Numbers',
    titleFa: 'اعداد جادویی',
    abbreviation: 'Const',
    shortDefinition: 'اعداد بدون توضیح در کد.',
    deepExplanation: `باید تبدیل به Constant شوند.`,
    codeExample: `const TAX = 0.09;`,
    visualPrompt: 'برچسب قیمت.'
  },
  {
    id: 'basic-new-fluent',
    chapter: Chapter.OOP,
    titleEn: 'Fluent Interface',
    titleFa: 'رابط روان',
    abbreviation: 'Fluent',
    shortDefinition: 'زنجیر کردن متدها.',
    deepExplanation: `$obj->doA()->doB();`,
    codeExample: `->where()->orderBy()`,
    visualPrompt: 'زنجیر.'
  },
  {
    id: 'basic-new-immutable',
    chapter: Chapter.OOP,
    titleEn: 'Immutable Objects',
    titleFa: 'اشیاء تغییرناپذیر',
    abbreviation: 'Immutable',
    shortDefinition: 'غیرقابل تغییر بعد از ساخت.',
    deepExplanation: `readonly class`,
    codeExample: `readonly class User {}`,
    visualPrompt: 'مجسمه سنگی.'
  },
  {
    id: 'basic-hardcode',
    chapter: Chapter.OOP,
    titleEn: 'Hard Coding',
    titleFa: 'هارد کد',
    abbreviation: 'Hard',
    shortDefinition: 'نوشتن مقادیر ثابت در کد.',
    deepExplanation: `استفاده از env به جای هارد کد.`,
    codeExample: `env('DB_HOST')`,
    visualPrompt: 'سیمان دور لوله‌ها.'
  },
  {
    id: 'basic-cleancode',
    chapter: Chapter.OOP,
    titleEn: 'Clean Code Naming',
    titleFa: 'نام‌گذاری در کد تمیز',
    abbreviation: 'Name',
    shortDefinition: 'نام‌های توصیفی.',
    deepExplanation: `$daysSinceLogin`,
    codeExample: `$d vs $days`,
    visualPrompt: 'برچسب شفاف.'
  },
  {
    id: 'basic-refactor',
    chapter: Chapter.OOP,
    titleEn: 'Refactoring',
    titleFa: 'بازآرایی',
    abbreviation: 'Refactor',
    shortDefinition: 'تمیز کردن کد بدون تغییر رفتار.',
    deepExplanation: `بهبود ساختار داخلی.`,
    codeExample: `Extract Method`,
    visualPrompt: 'مرتب کردن کمد.'
  },
  {
    id: 'basic-spaghetti',
    chapter: Chapter.OOP,
    titleEn: 'Spaghetti Code',
    titleFa: 'کد اسپاگتی',
    abbreviation: 'Spaghetti',
    shortDefinition: 'کد درهم و پیچیده.',
    deepExplanation: `فاقد ساختار و مدولار بودن.`,
    codeExample: `goto, nested ifs`,
    visualPrompt: 'بشقاب ماکارونی.'
  },
  {
    id: 'basic-deprecation',
    chapter: Chapter.OOP,
    titleEn: 'Deprecation',
    titleFa: 'منسوخ شدن',
    abbreviation: 'Deprecated',
    shortDefinition: 'ویژگی که نباید استفاده شود.',
    deepExplanation: `در آینده حذف می‌شود.`,
    codeExample: `@deprecated`,
    visualPrompt: 'تابلو خطر ریزش پل.'
  },
  // ================= SOLID PRINCIPLES =================
  {
    id: 'sol-1',
    chapter: Chapter.SOLID,
    titleEn: 'Single Responsibility',
    titleFa: 'اصل تک وظیفه‌ای (SRP)',
    abbreviation: 'SRP',
    shortDefinition: 'هر کلاس باید فقط یک دلیل برای تغییر داشته باشد.',
    deepExplanation: `یک کلاس نباید هم ایمیل بفرستد، هم در دیتابیس ذخیره کند و هم فاکتور صادر کند.`,
    codeExample: `// Bad: User class handles everything
// Good: User, UserMailer, UserRepository`,
    visualPrompt: 'چاقوی سوئیسی (Bad) در برابر جعبه ابزار با ابزارهای تخصصی (Good).'
  },
  {
    id: 'sol-2',
    chapter: Chapter.SOLID,
    titleEn: 'Open/Closed Principle',
    titleFa: 'اصل باز/بسته (OCP)',
    abbreviation: 'OCP',
    shortDefinition: 'باز برای توسعه، بسته برای تغییر.',
    deepExplanation: `باید بتوانید ویژگی جدید اضافه کنید بدون اینکه کد قدیمی را دستکاری کنید (با استفاده از اینترفیس).`,
    codeExample: `interface Shape { area(); }
class Circle implements Shape ...`,
    visualPrompt: 'پریز برق که اجازه می‌دهد هر دستگاهی وصل کنید بدون سیم‌کشی مجدد.'
  },
  {
    id: 'sol-3',
    chapter: Chapter.SOLID,
    titleEn: 'Liskov Substitution',
    titleFa: 'اصل جایگزینی لیسکوف (LSP)',
    abbreviation: 'LSP',
    shortDefinition: 'فرزندان باید بتوانند جایگزین پدر شوند بدون خرابی برنامه.',
    deepExplanation: `اگر کلاس "پنگوئن" از "پرنده" ارث ببرد ولی متد fly() را خطا بدهد، این اصل نقض شده.`,
    codeExample: `class Bird { fly() }
class Penguin extends Bird { fly() { throw Error; } } // Violates LSP`,
    visualPrompt: 'استفاده از لامپ کم‌مصرف به جای لامپ رشته‌ای در همان سرپیچ.'
  },
  {
    id: 'sol-4',
    chapter: Chapter.SOLID,
    titleEn: 'Interface Segregation',
    titleFa: 'اصل تفکیک اینترفیس (ISP)',
    abbreviation: 'ISP',
    shortDefinition: 'چند اینترفیس کوچک بهتر از یک اینترفیس بزرگ است.',
    deepExplanation: `کلاس نباید مجبور به پیاده‌سازی متدی باشد که نیاز ندارد.`,
    codeExample: `interface Worker { work(); eat(); }
class Robot implements Worker { eat() { ??? } } // Bad`,
    visualPrompt: 'منوی رستوران که غذاها دسته‌بندی شده‌اند، نه یک لیست طولانی و درهم.'
  },
  {
    id: 'sol-5',
    chapter: Chapter.SOLID,
    titleEn: 'Dependency Inversion',
    titleFa: 'اصل وارونگی وابستگی (DIP)',
    abbreviation: 'DIP',
    shortDefinition: 'وابستگی به انتزاعیات (Interface) به جای جزئیات (Concrete Class).',
    deepExplanation: `کد شما نباید به MySQL وابسته باشد، بلکه به DBConnectionInterface وابسته باشد.`,
    codeExample: `function __construct(DBInterface $db) ...`,
    visualPrompt: 'دو شاخه برق استاندارد که به هر نوع پریزی می‌خورد.'
  },
  // ================= DESIGN PATTERNS =================
  {
    id: 'pat-1',
    chapter: Chapter.PATTERNS,
    titleEn: 'Singleton Pattern',
    titleFa: 'الگوی سینگلتون',
    abbreviation: 'Singleton',
    shortDefinition: 'تضمین اینکه از یک کلاس فقط یک نمونه ساخته شود.',
    deepExplanation: `برای اتصال دیتابیس یا تنظیمات برنامه استفاده می‌شود.`,
    codeExample: `class DB {
  private static $instance;
  public static function getInstance() ...
}`,
    visualPrompt: 'رئیس جمهور یک کشور (فقط یک نفر در هر زمان).'
  },
  {
    id: 'pat-2',
    chapter: Chapter.PATTERNS,
    titleEn: 'Factory Method',
    titleFa: 'الگوی فکتوری',
    abbreviation: 'Factory',
    shortDefinition: 'اینترفیسی برای ساخت اشیاء، اما اجازه می‌دهد زیرکلاس‌ها نوع شیء را تعیین کنند.',
    deepExplanation: `به جای new کردن مستقیم، از متد create استفاده می‌کنیم.`,
    codeExample: `UserFactory::create('admin');`,
    visualPrompt: 'کارخانه ماشین‌سازی که هم سواری تولید می‌کند هم کامیون.'
  },
  {
    id: 'pat-3',
    chapter: Chapter.PATTERNS,
    titleEn: 'Repository Pattern',
    titleFa: 'الگوی مخزن (Repository)',
    abbreviation: 'Repo',
    shortDefinition: 'لایه واسط بین منطق برنامه و دیتابیس.',
    deepExplanation: `جدا کردن کوئری‌های دیتابیس از کنترلر.`,
    codeExample: `$userRepo->findActiveUsers();`,
    visualPrompt: 'کتابدار که کتاب را برای شما پیدا می‌کند و شما درگیر قفسه‌چینی نمی‌شوید.'
  },
  {
    id: 'pat-new-strategy',
    chapter: Chapter.PATTERNS,
    titleEn: 'Strategy Pattern',
    titleFa: 'الگوی استراتژی',
    abbreviation: 'Strategy',
    shortDefinition: 'تعریف خانواده‌ای از الگوریتم‌ها و قابلیت تعویض آن‌ها.',
    deepExplanation: `پرداخت آنلاین: درگاه ملت، سامان، پاسارگاد. همه یک اینترفیس دارند (pay) اما روش اجرا متفاوت است.`,
    codeExample: `$payment->setGateway(new Mellat());
$payment->pay(1000);`,
    visualPrompt: 'GPS که مسیرهای مختلف (سریع، کوتاه، بدون ترافیک) را پیشنهاد می‌دهد.'
  },
  {
    id: 'pat-new-decorator',
    chapter: Chapter.PATTERNS,
    titleEn: 'Decorator Pattern',
    titleFa: 'الگوی دکوراتور',
    abbreviation: 'Decorator',
    shortDefinition: 'اضافه کردن مسئولیت جدید به شیء به صورت داینامیک.',
    deepExplanation: `بدون تغییر کلاس اصلی، ویژگی جدید اضافه می‌کنیم (مثل اضافه کردن شیر به قهوه).`,
    codeExample: `new Milk(new Coffee());`,
    visualPrompt: 'تزیین کیک تولد با لایه‌های مختلف.'
  },
  {
    id: 'pat-new-adapter',
    chapter: Chapter.PATTERNS,
    titleEn: 'Adapter Pattern',
    titleFa: 'الگوی آداپتور',
    abbreviation: 'Adapter',
    shortDefinition: 'تبدیل رابط یک کلاس به رابطی که کلاینت انتظار دارد.',
    deepExplanation: `وقتی می‌خواهید از کتابخانه‌ای استفاده کنید که متدهایش با کد شما سازگار نیست.`,
    codeExample: `class StripeAdapter implements PaymentInterface ...`,
    visualPrompt: 'مبدل دوشاخه برق (آداپتور مسافرتی).'
  },
  {
    id: 'pat-new-observer',
    chapter: Chapter.PATTERNS,
    titleEn: 'Observer Pattern',
    titleFa: 'الگوی ناظر (Observer)',
    abbreviation: 'Observer',
    shortDefinition: 'یک وابستگی یک‌به-چند که وقتی شیء تغییر کرد، به همه ناظران خبر می‌دهد.',
    deepExplanation: `اساس کار Event/Listener در لاراول.`,
    codeExample: `$subject->notify(); // All observers update`,
    visualPrompt: 'اشتراک روزنامه؛ وقتی چاپ شد برای همه مشترکین ارسال می‌شود.'
  }
];
