
import { Term, Chapter } from '../../types';

export const termsPart5: Term[] = [
  // ================= NEW: DATABASE ADVANCED =================
  {
    id: 'db-new-partition',
    chapter: Chapter.DATABASE,
    titleEn: 'Database Partitioning',
    titleFa: 'پارتیشن‌بندی دیتابیس',
    abbreviation: 'Partition',
    shortDefinition: 'تقسیم یک جدول بزرگ به قطعات کوچکتر (Partition) برای افزایش سرعت.',
    deepExplanation: `مثلا جدول "سفارشات" را بر اساس سال به "سفارشات_۱۴۰۰"، "سفارشات_۱۴۰۱" و ... تقسیم می‌کنیم. دیتابیس هوشمندانه می‌فهمد که برای جستجوی سفارش امروز فقط باید پارت آخر را بگردد.`,
    codeExample: `CREATE TABLE orders ... PARTITION BY RANGE (year)`,
    visualPrompt: 'قفسه‌بندی پرونده‌ها بر اساس سال، به جای ریختن همه در یک کمد بزرگ.'
  },
  {
    id: 'db-new-wal',
    chapter: Chapter.DATABASE,
    titleEn: 'Write-Ahead Logging',
    titleFa: 'لاگ‌نویسی پیش‌دستی (WAL)',
    abbreviation: 'WAL',
    shortDefinition: 'تکنیکی برای تضمین اتمیک بودن و دوام داده‌ها.',
    deepExplanation: `قبل از اینکه تغییرات در فایل اصلی دیتابیس نوشته شود، ابتدا در یک فایل لاگ (WAL) ثبت می‌شود. اگر حین نوشتن برق برود، دیتابیس بعد از ریستارت از روی لاگ خودش را تعمیر می‌کند.`,
    visualPrompt: 'نوشتن فاکتور در دفتر روزنامه قبل از وارد کردن در سیستم حسابداری.'
  },
  {
    id: 'db-new-clustered-idx',
    chapter: Chapter.DATABASE,
    titleEn: 'Clustered vs Non-Clustered Index',
    titleFa: 'ایندکس خوشه‌ای و غیرخوشه‌ای',
    abbreviation: 'Clustered',
    shortDefinition: 'نحوه ذخیره فیزیکی داده‌ها بر اساس ایندکس.',
    deepExplanation: `Clustered: داده‌های جدول فیزیکی بر اساس ایندکس مرتب شده‌اند (مثل دیکشنری). هر جدول فقط یک Clustered Index دارد (معمولا Primary Key).
    Non-Clustered: یک لیست جداگانه که به داده‌های اصلی اشاره می‌کند (مثل فهرست آخر کتاب).`,
    visualPrompt: 'Clustered: خود کتابچه تلفن. Non-Clustered: کارتی که می‌گوید "علی" در صفحه ۵۰ است.'
  },

  // ================= CHAPTER 9: DATABASE =================
  {
    id: 'db-rdbms',
    chapter: Chapter.DATABASE,
    titleEn: 'Relational DBMS',
    titleFa: 'سیستم مدیریت دیتابیس رابطه‌ای (RDBMS)',
    abbreviation: 'RDBMS',
    shortDefinition: 'نرم‌افزاری برای ذخیره داده‌ها به صورت جداول مرتبط.',
    deepExplanation: `اساس کار دیتابیس‌های کلاسیک (MySQL, PostgreSQL, SQL Server). داده‌ها در سطر و ستون ذخیره می‌شوند و روابط با کلید خارجی تعریف می‌شوند.`,
    codeExample: `Table: Users (id, name)
Table: Posts (id, user_id, title)`,
    visualPrompt: 'کمد بایگانی فایل‌ها که هر کشو مخصوص یک نوع فرم است و فرم‌ها با شماره سریال به هم ارجاع می‌دهند.'
  },
  {
    id: 'db-1',
    chapter: Chapter.DATABASE,
    titleEn: 'SQL vs NoSQL',
    titleFa: 'تفاوت SQL و NoSQL',
    abbreviation: 'RDBMS',
    shortDefinition: 'پایگاه داده رابطه‌ای (جدولی) در برابر غیررابطه‌ای (سندی/گراف).',
    deepExplanation: `SQL (مثل MySQL): داده‌ها ساختار دقیق (Schema) دارند. برای داده‌های مالی و روابط پیچیده عالی است.
    NoSQL (مثل MongoDB): داده‌ها ساختار آزاد (JSON-like) دارند. برای بیگ‌دیتا، سرعت بالا و تغییرات مداوم ساختار مناسب است.`,
    codeExample: `// SQL:
INSERT INTO users (name, age) VALUES ('Ali', 25);

// NoSQL (JSON):
{ "name": "Ali", "age": 25, "skills": ["PHP"] }`,
    visualPrompt: 'SQL مثل فایل اکسل منظم است، NoSQL مثل پوشه‌ای پر از پرونده‌های با اندازه‌های مختلف.'
  },
  {
    id: 'db-2',
    chapter: Chapter.DATABASE,
    titleEn: 'Inner Join',
    titleFa: 'اینر جوین (Inner Join)',
    abbreviation: 'Inner',
    shortDefinition: 'ترکیب دو جدول و نمایش فقط ردیف‌هایی که در هر دو مشترک هستند.',
    deepExplanation: `اگر جدول "کاربران" و "سفارشات" را Inner Join کنید، کاربرانی که هیچ سفارشی ندارند نمایش داده نمی‌شوند. فقط اشتراک دو مجموعه.`,
    codeExample: `SELECT users.name, orders.price 
FROM users 
INNER JOIN orders ON users.id = orders.user_id;`,
    visualPrompt: 'ناحیه مشترک (وسط) در نمودار ون دو دایره.'
  },
  {
    id: 'db-3',
    chapter: Chapter.DATABASE,
    titleEn: 'Left Join vs Right Join',
    titleFa: 'لفت جوین و رایت جوین',
    abbreviation: 'Outer',
    shortDefinition: 'نمایش تمام ردیف‌های یک جدول + ردیف‌های مشترک جدول دیگر.',
    deepExplanation: `Left Join: تمام کاربران را نشان می‌دهد، حتی اگر سفارشی نداشته باشند (قسمت سفارش NULL می‌شود).
    Right Join: تمام سفارش‌ها را نشان می‌دهد (حتی اگر کاربرش حذف شده باشد - که البته با FK نباید بشود).`,
    codeExample: `SELECT * FROM users 
LEFT JOIN orders ON users.id = orders.user_id;
// نتیجه: همه یوزرها می‌آیند، اگر سفارش نداشتند NULL می‌شود`,
    visualPrompt: 'نمودار ون که کل دایره چپ رنگ شده است.'
  },
  {
    id: 'db-4',
    chapter: Chapter.DATABASE,
    titleEn: 'Database Migrations',
    titleFa: 'مایگریشن‌ها',
    abbreviation: 'Migration',
    shortDefinition: 'کنترل نسخه (Version Control) برای ساختار دیتابیس.',
    deepExplanation: `به جای اینکه دستی در phpMyAdmin جدول بسازید، کد می‌نویسید. این باعث می‌شود تمام تیم دقیقاً دیتابیس یکسانی داشته باشند.`,
    codeExample: `Schema::create('users', function (Blueprint $table) {
    $table->id();
    $table->string('email')->unique();
    $table->timestamps();
});
// Run: php artisan migrate`,
    visualPrompt: 'نقشه معماری ساختمان که تاریخچه تغییرات (مثلا برداشتن دیوار) را ثبت کرده است.'
  },
  {
    id: 'db-rel-1',
    chapter: Chapter.DATABASE,
    titleEn: 'One To One Relation',
    titleFa: 'رابطه یک به یک (1:1)',
    abbreviation: 'HasOne',
    shortDefinition: 'هر رکورد فقط با یک رکورد دیگر ارتباط دارد.',
    deepExplanation: `مثال: هر User فقط یک Profile دارد و هر Profile متعلق به یک User است. معمولا جدول پروفایل را جدا می‌کنیم تا جدول یوزر سنگین نشود.`,
    codeExample: `// User Model
public function profile() {
    return $this->hasOne(Profile::class);
}`,
    visualPrompt: 'رابطه بین انسان و کد ملی.'
  },
  {
    id: 'db-rel-2',
    chapter: Chapter.DATABASE,
    titleEn: 'One To Many Relation',
    titleFa: 'رابطه یک به چند (1:N)',
    abbreviation: 'HasMany',
    shortDefinition: 'یک رکورد والد، چندین فرزند دارد.',
    deepExplanation: `رایج‌ترین رابطه. مثال: یک "دسته‌بندی" (Category) شامل چندین "پست" (Post) است. کلید خارجی (category_id) در جدول فرزند (Post) قرار می‌گیرد.`,
    codeExample: `// Category Model
public function posts() {
    return $this->hasMany(Post::class);
}`,
    visualPrompt: 'یک درخت که یک تنه دارد ولی شاخه‌های زیادی دارد.'
  },
  {
    id: 'db-rel-3',
    chapter: Chapter.DATABASE,
    titleEn: 'Many To Many Relation',
    titleFa: 'رابطه چند به چند (N:M)',
    abbreviation: 'BelongsToMany',
    shortDefinition: 'چندین رکورد از طرفین با هم در ارتباطند (نیاز به جدول واسط).',
    deepExplanation: `مثال: هر "دانشجو" چندین "درس" دارد و هر "درس" چندین "دانشجو".
    یک جدول واسط (Pivot Table) مثلا به نام course_student نیاز است که فقط user_id و course_id را نگه می‌دارد.`,
    codeExample: `// Student Model
public function courses() {
    return $this->belongsToMany(Course::class);
}`,
    visualPrompt: 'شبکه پروازهای فرودگاه (از هر شهر به چندین شهر پرواز هست و برعکس).'
  },
  {
    id: 'db-acid',
    chapter: Chapter.DATABASE,
    titleEn: 'ACID Properties',
    titleFa: 'خواص ACID',
    abbreviation: 'ACID',
    shortDefinition: 'چهار ویژگی تضمین کننده صحت تراکنش‌ها.',
    deepExplanation: `Atomicity: یا همه دستورات اجرا شوند یا هیچکدام.
    Consistency: دیتابیس همیشه در وضعیت معتبر باشد.
    Isolation: تراکنش‌های همزمان روی هم اثر نگذارند.
    Durability: اگر برق رفت، دیتای کامیت شده نپرد.`,
    codeExample: `DB::transaction(function () {
    DB::table('users')->update(['votes' => 1]);
    DB::table('posts')->delete();
});`,
    visualPrompt: 'گاوصندوق ضدبمب که محتویاتش تحت هر شرایطی امن و یکپارچه است.'
  },
  {
    id: 'db-index-deep',
    chapter: Chapter.DATABASE,
    titleEn: 'B-Tree Indexing',
    titleFa: 'ایندکس‌گذاری B-Tree',
    abbreviation: 'Index',
    shortDefinition: 'ساختار درختی برای جستجوی دودویی و سریع.',
    deepExplanation: `بدون ایندکس، دیتابیس باید خط به خط بگردد (Full Table Scan). با ایندکس، داده‌ها در یک درخت مرتب می‌شوند.`,
    codeExample: `CREATE INDEX idx_email ON users(email);
// جستجو روی ایمیل الان O(log n) شد`,
    visualPrompt: 'پیدا کردن کلمه در دیکشنری (با حروف الفبا) در مقابل پیدا کردن در کتاب معمولی.'
  },
  {
    id: 'db-norm',
    chapter: Chapter.DATABASE,
    titleEn: 'Normalization Forms',
    titleFa: 'فرم‌های نرمال‌سازی',
    abbreviation: '1NF-3NF',
    shortDefinition: 'قوانین ریاضی برای حذف تکرار داده‌ها.',
    deepExplanation: `1NF: هر سلول فقط یک مقدار داشته باشد (آرایه نباشد).
    2NF: وابستگی جزئی نداشته باشیم.
    3NF: وابستگی با واسطه نداشته باشیم (ستون C به B وابسته باشد و B به A).`,
    codeExample: `// Unnormalized:
User: [id, name, city, city_zip] (zip depends on city)

// Normalized:
User: [id, name, city_id]
City: [id, name, zip]`,
    visualPrompt: 'تفکیک زباله خشک و تر در سطل‌های جداگانه برای مدیریت بهتر.'
  },
  {
    id: 'db-new-n1',
    chapter: Chapter.DATABASE,
    titleEn: 'N+1 Problem',
    titleFa: 'مشکل N+1',
    abbreviation: 'N+1',
    shortDefinition: 'اجرای کوئری‌های اضافی و غیرضروری در لوپ.',
    deepExplanation: `بزرگترین قاتل پرفورمنس در ORMها. وقتی در حلقه، ریلیشن را صدا می‌زنید، برای هر ردیف یک کوئری به دیتابیس زده می‌شود.`,
    codeExample: `// Problem (101 queries for 100 books):
foreach ($books as $book) { echo $book->author->name; }

// Solution (2 queries):
$books = Book::with('author')->get();`,
    visualPrompt: 'پستچی که برای تحویل ۱۰ نامه به یک ساختمان، ۱۰ بار جداگانه از اداره پست می‌آید و برمی‌گردد.'
  },
  {
    id: 'db-new-fk',
    chapter: Chapter.DATABASE,
    titleEn: 'Foreign Key Constraints',
    titleFa: 'قیدهای کلید خارجی (Foreign Keys)',
    abbreviation: 'FK',
    shortDefinition: 'تضمین اینکه دیتای نامعتبر در روابط وارد نشود.',
    deepExplanation: `اگر FK داشته باشید، دیتابیس اجازه نمی‌دهد سفارشی برای کاربری که وجود ندارد ثبت کنید (Referential Integrity).`,
    codeExample: `$table->foreignId('user_id')
      ->constrained()
      ->onDelete('cascade'); // اگر یوزر پاک شد، سفارش هم پاک شود`,
    visualPrompt: 'طناب ایمنی که کوهنوردان را به هم وصل می‌کند؛ اگر یکی بیفتد، بقیه هم واکنش نشان می‌دهند.'
  },
  {
    id: 'db-new-sharding',
    chapter: Chapter.DATABASE,
    titleEn: 'Database Sharding',
    titleFa: 'شاردینگ (Sharding)',
    abbreviation: 'Shard',
    shortDefinition: 'تکه تکه کردن دیتابیس بزرگ به چندین سرور.',
    deepExplanation: `وقتی دیتابیس ۱۰ ترابایت می‌شود، روی یک سرور جا نمی‌شود. شاردینگ یعنی: یوزرهای A-M روی سرور ۱، یوزرهای N-Z روی سرور ۲.`,
    codeExample: `// Logic:
$shardId = $userId % 2; // 0 or 1
$connection = "db_shard_" . $shardId;`,
    visualPrompt: 'به جای یک کتاب قطور ۱۰۰۰ صفحه‌ای، دو جلد ۵۰۰ صفحه‌ای داریم.'
  },
  {
    id: 'db-new-storedproc',
    chapter: Chapter.DATABASE,
    titleEn: 'Stored Procedures',
    titleFa: 'استورد پروسیجر',
    abbreviation: 'SP',
    shortDefinition: 'توابعی که درون خود دیتابیس ذخیره و اجرا می‌شوند.',
    deepExplanation: `کد SQL که کامپایل شده و در دیتابیس مانده. سرعتش بالاست اما منطق بیزینس را وارد دیتابیس می‌کند (که گاهی بد است).`,
    codeExample: `CREATE PROCEDURE GetUsers()
BEGIN
  SELECT * FROM users;
END;`,
    visualPrompt: 'آشپزی که دستور پخت غذا را حفظ است و لازم نیست شما هر بار دستور را برایش بخوانید.'
  },
  {
    id: 'db-new-deadlock',
    chapter: Chapter.DATABASE,
    titleEn: 'Deadlock',
    titleFa: 'بن‌بست (Deadlock)',
    abbreviation: 'Lock',
    shortDefinition: 'وقتی دو تراکنش منتظر آزادسازی منبع توسط دیگری هستند و هر دو گیر می‌کنند.',
    deepExplanation: `تراکنش A جدول ۱ را قفل کرده و منتظر جدول ۲ است. تراکنش B جدول ۲ را قفل کرده و منتظر جدول ۱ است. هیچکدام تمام نمی‌شوند.`,
    codeExample: `// Transaction A locks Table 1 -> wants Table 2
// Transaction B locks Table 2 -> wants Table 1
// Result: DB Error: Deadlock found`,
    visualPrompt: 'چهارراهی که چهار ماشین از چهار طرف آمده‌اند و راه همدیگر را بسته‌اند.'
  },
  // ================= NEW ITEMS: SQLite & Postgres =================
  {
    id: 'db-new-sqlite',
    chapter: Chapter.DATABASE,
    titleEn: 'SQLite Database',
    titleFa: 'دیتابیس اس‌کیوال‌لایت',
    abbreviation: 'SQLite',
    shortDefinition: 'پایگاه داده رابطه‌ای سبک، بدون سرور و مبتنی بر فایل.',
    deepExplanation: `برخلاف MySQL نیاز به نصب سرویس ندارد و کل دیتابیس در یک فایل (database.sqlite) ذخیره می‌شود. عالی برای اپ موبایل، تستینگ و پروژه‌های کوچک.`,
    codeExample: `// .env file
DB_CONNECTION=sqlite
// No username/password needed usually`,
    visualPrompt: 'یک دفترچه یادداشت جیبی (SQLite) در برابر یک بایگانی بزرگ اداری (MySQL).'
  },
  {
    id: 'db-new-postgres',
    chapter: Chapter.DATABASE,
    titleEn: 'PostgreSQL',
    titleFa: 'پستگرس‌کیوال',
    abbreviation: 'PgSQL',
    shortDefinition: 'پیشرفته‌ترین دیتابیس متن‌باز جهان با قابلیت‌های شی‌گرا.',
    deepExplanation: `قدرتمندتر از MySQL در مدیریت داده‌های پیچیده. پشتیبانی عالی از JSON (NoSQL features)، ایندکس‌های پیشرفته و GIS (داده‌های جغرافیایی).`,
    codeExample: `// Storing JSON in SQL column
CREATE TABLE users (
    data JSONB
);
// Query JSON directly:
SELECT * FROM users WHERE data->>'role' = 'admin';`,
    visualPrompt: 'ماشین آفرود سنگین و مجهز که از هر مسیری (JSON, GIS, SQL) عبور می‌کند.'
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
