/**
 * ============================================================================
 * برآورد قیمت — همه‌ی قیمت‌ها و متن‌های بخش «برآورد قیمت» فقط در همین فایل است
 * ============================================================================
 * همه‌ی عددها به «میلیون تومان» هستند. مثلا 7 یعنی ۷ میلیون و 0.7 یعنی ۷۰۰ هزار تومان.
 * برای عوض کردن قیمت فقط عدد جلوی price را تغییر بده و فایل را ذخیره کن.
 *
 * عددها برآورد هستند و از تعرفه‌های عمومی بازار ایران در سال ۱۴۰۵ گرفته شده‌اند
 * (codeyas.com ،enegah.com ،mahsign.com ،karaaweb.ir ،filtori.com ،reza-khalili.ir).
 * کنار هر عددی که منبع مستقیم نداشته نوشته شده «تخمینی».
 * ============================================================================
 */

window.KIAN_ESTIMATE = {
  // تاریخ آخرین بازبینی قیمت‌ها (زیر جمع کل نمایش داده می‌شود)
  updated: { fa: "دی ۱۴۰۵", en: "December 2026" },

  // بازه‌ای که کنار جمع کل نشان داده می‌شود: از ۱۰٪ کمتر تا ۲۵٪ بیشتر
  range: { below: 0.1, above: 0.25 },

  // هزینه‌ی هر صفحه بیشتر از تعداد صفحه‌های داخل قیمت پایه
  extraPage: 0.7,
  maxPages: 40,

  defaults: { type: "corporate", design: "ready", speed: "normal" },

  // ------------------------------------------------------------------ نوع سایت
  categories: [
    { id: "personal", fa: "شخصی", en: "Personal" },
    { id: "business", fa: "کسب‌وکار", en: "Business" },
    { id: "sales", fa: "فروش", en: "Selling" },
    { id: "booking", fa: "نوبت و رزرو", en: "Booking" },
    { id: "content", fa: "محتوا و آموزش", en: "Content & courses" },
    { id: "platform", fa: "سامانه اختصاصی", en: "Custom platform" },
  ],

  // price: قیمت پایه | pages: صفحه‌های داخل قیمت | days: روز کاری
  // layout: شکل پیش‌نمایش (page, article, shop, booking, panel)
  // includes: امکاناتی که داخل قیمت پایه است | suggests: امکانات پیشنهادی
  types: [
    { id: "landing", cat: "personal", icon: "landing", price: 6, pages: 1, days: 6, layout: "page",
      includes: [], suggests: ["seo", "chat"],
      fa: ["لندینگ تک‌صفحه‌ای", "یک صفحه برای تبلیغ، کمپین یا معرفی یک محصول."],
      en: ["Landing page", "One focused page for an ad, a campaign or a single product."] },
    { id: "resume", cat: "personal", icon: "person", price: 12, pages: 4, days: 9, layout: "page",
      includes: [], suggests: ["bilingual", "seo"],
      fa: ["شخصی و رزومه", "معرفی خودت، سابقه‌ها و راه‌های تماس."],
      en: ["Personal & resume", "Introduce yourself, your background and how to reach you."] },
    { id: "portfolio", cat: "personal", icon: "gallery", price: 14, pages: 6, days: 12, layout: "shop",
      includes: ["gallery"], suggests: ["bilingual", "seo"],
      fa: ["نمونه‌کار", "برای عکاس، معمار، طراح و هر کسی که کارش باید دیده شود."],
      en: ["Portfolio", "For photographers, architects, designers and anyone whose work must be seen."] },

    { id: "corporate", cat: "business", icon: "building", price: 22, pages: 10, days: 18, layout: "page",
      includes: [], suggests: ["seo", "bilingual", "sms"],
      fa: ["شرکتی", "معرفی شرکت، خدمات، پروژه‌ها و فرم تماس."],
      en: ["Corporate", "Company profile, services, projects and a contact form."] },
    { id: "services", cat: "business", icon: "tool", price: 20, pages: 8, days: 16, layout: "page",
      includes: [], suggests: ["booking", "seo", "chat"],
      fa: ["خدماتی", "برای تعمیرات، بیمه، حقوقی، ساختمانی و کارهای مشابه."],
      en: ["Local services", "For repair, insurance, legal, construction and similar work."] },
    // تخمینی
    { id: "realestate", cat: "business", icon: "home", price: 40, pages: 10, days: 28, layout: "shop",
      includes: ["filter", "gallery"], suggests: ["map", "calculator", "bilingual"],
      fa: ["املاک", "فهرست ملک‌ها با فیلتر، عکس و درخواست بازدید."],
      en: ["Real estate", "Property listings with filters, photos and viewing requests."] },

    { id: "shop", cat: "sales", icon: "cart", price: 35, pages: 10, days: 28, layout: "shop",
      includes: ["payment", "account"], suggests: ["sms", "filter", "discount"],
      fa: ["فروشگاه اینترنتی", "سبد خرید، درگاه پرداخت و مدیریت سفارش، تا حدود ۱۵۰ محصول."],
      en: ["Online store", "Cart, payment gateway and order management, up to about 150 products."] },
    { id: "bigshop", cat: "sales", icon: "bag", price: 75, pages: 15, days: 45, layout: "shop",
      includes: ["payment", "account", "filter", "discount"], suggests: ["accounting", "sms", "roles"],
      fa: ["فروشگاه بزرگ", "برای محصولات زیاد، فیلتر کامل، تخفیف و باشگاه مشتری."],
      en: ["Large store", "For big catalogs with full filtering, discounts and a loyalty club."] },
    { id: "digital", cat: "sales", icon: "download", price: 28, pages: 8, days: 22, layout: "shop", // تخمینی
      includes: ["payment", "account"], suggests: ["shopbot", "discount"],
      fa: ["فروش فایل و محصول دیجیتال", "دانلود خودکار بعد از پرداخت، برای فایل، لایسنس و اشتراک."],
      en: ["Digital products", "Automatic download after payment for files, licences and subscriptions."] },
    { id: "market", cat: "sales", icon: "market", price: 120, pages: 15, days: 70, layout: "shop",
      includes: ["payment", "account", "filter", "roles", "adminpanel"], suggests: ["sms", "security", "app"],
      fa: ["فروشگاه چندفروشنده", "هر فروشنده پنل خودش را دارد، شبیه دیجی‌کالا و باسلام."],
      en: ["Multi-vendor marketplace", "Every seller gets their own dashboard."] },

    { id: "menu", cat: "booking", icon: "cup", price: 18, pages: 4, days: 10, layout: "shop",
      includes: [], suggests: ["payment", "booking", "gallery"],
      fa: ["کافه و رستوران", "منوی آنلاین با QR، معرفی فضا و آدرس."],
      en: ["Cafe & restaurant", "Online QR menu, photos of the place and directions."] },
    { id: "clinic", cat: "booking", icon: "health", price: 35, pages: 10, days: 24, layout: "booking",
      includes: ["booking"], suggests: ["sms", "payment", "seo"],
      fa: ["پزشکی و کلینیک", "معرفی پزشک و خدمات، همراه نوبت‌دهی آنلاین."],
      en: ["Clinic & medical", "Doctors, services and online appointments."] },
    { id: "salon", cat: "booking", icon: "scissors", price: 30, pages: 8, days: 20, layout: "booking", // تخمینی
      includes: ["booking"], suggests: ["sms", "gallery", "telegrambot"],
      fa: ["سالن، باشگاه و مشاوره", "رزرو وقت، معرفی کارکنان و نمونه‌کارها."],
      en: ["Salon, gym & coaching", "Appointments, staff profiles and previous work."] },
    { id: "travel", cat: "booking", icon: "plane", price: 70, pages: 12, days: 45, layout: "booking", // تخمینی
      includes: ["booking", "payment", "filter"], suggests: ["bilingual", "sms", "map"],
      fa: ["تور، هتل و اقامتگاه", "تقویم ظرفیت، رزرو و پرداخت آنلاین."],
      en: ["Travel & stays", "Availability calendar, booking and online payment."] },

    { id: "blog", cat: "content", icon: "pen", price: 13, pages: 5, days: 10, layout: "article",
      includes: ["blog"], suggests: ["seo", "newsletter"],
      fa: ["وبلاگ", "نوشتن و دسته‌بندی مطلب، با پنل ساده."],
      en: ["Blog", "Write and organise posts with a simple editor."] },
    { id: "news", cat: "content", icon: "news", price: 32, pages: 10, days: 25, layout: "article", // تخمینی
      includes: ["blog", "search"], suggests: ["push", "roles", "speed"],
      fa: ["خبری و مجله", "چند نویسنده، دسته‌بندی زیاد و صفحه اول پویا."],
      en: ["News & magazine", "Several authors, many categories and a dynamic front page."] },
    { id: "course", cat: "content", icon: "course", price: 45, pages: 10, days: 35, layout: "panel", // تخمینی
      includes: ["account", "payment"], suggests: ["exam", "discount", "sms"],
      fa: ["آموزشی و دوره آنلاین", "فروش دوره، پخش ویدیو و پنل هنرجو."],
      en: ["Online courses", "Sell courses, stream videos and give students a dashboard."] },

    { id: "ads", cat: "platform", icon: "pin", price: 90, pages: 12, days: 55, layout: "shop", // تخمینی
      includes: ["account", "filter", "adminpanel"], suggests: ["map", "sms", "app"],
      fa: ["آگهی و نیازمندی", "کاربرها آگهی می‌گذارند و مدیر تأیید می‌کند، شبیه دیوار."],
      en: ["Classifieds", "People post ads and an admin approves them."] },
    { id: "platform", cat: "platform", icon: "panel", price: 150, pages: 12, days: 75, layout: "panel",
      includes: ["account", "adminpanel", "roles"], suggests: ["api", "security", "sms"],
      fa: ["سامانه و نرم‌افزار تحت وب", "برای فرایند خاص خودت: CRM، اتوماسیون، پنل سازمانی یا استارتاپ."],
      en: ["Web app & SaaS", "Built around your own process: CRM, automation, internal tools or a startup."] },
  ],

  // --------------------------------------------------------------------- طراحی
  // pct: چند درصد قیمت پایه | max: سقف مبلغ (میلیون تومان)
  designs: [
    { id: "ready", pct: 0, max: 0, days: 0,
      fa: ["مرتب و استاندارد", "قالب آماده با رنگ و لوگوی خودت"],
      en: ["Clean & standard", "A ready theme with your colours and logo"] },
    { id: "custom", pct: 0.6, max: 35, days: 7,
      fa: ["اختصاصی", "صفحه‌ها از صفر برای برند خودت"],
      en: ["Custom", "Pages designed from scratch for your brand"] },
    { id: "cinema", pct: 1, max: 60, days: 14, // تخمینی
      fa: ["سینمایی", "اختصاصی، با موشن و المان سه‌بعدی"],
      en: ["Cinematic", "Custom, with motion and 3D elements"] },
  ],

  // --------------------------------------------------------------- زمان تحویل
  speeds: [
    { id: "relaxed", pct: -0.05, time: 1.4, fa: "عجله ندارم", en: "No rush" }, // تخمینی
    { id: "normal", pct: 0, time: 1, fa: "معمولی", en: "Normal" },
    { id: "fast", pct: 0.25, time: 0.65, fa: "فوری", en: "Urgent" }, // تخمینی
  ],

  // ------------------------------------------------------------------- امکانات
  groups: [
    { id: "sell", fa: "فروش و پرداخت", en: "Sales & payment" },
    { id: "users", fa: "کاربر و پنل", en: "Users & panels" },
    { id: "talk", fa: "پیامک و پیام‌رسان", en: "SMS & messengers" },
    { id: "smart", fa: "ابزار هوشمند", en: "Smart tools" },
    { id: "content", fa: "محتوا و زبان", en: "Content & language" },
    { id: "tech", fa: "فنی و پشتیبانی", en: "Technical & support" },
  ],

  // part: چیزی که در پیش‌نمایش روشن می‌شود
  addons: [
    { id: "payment", group: "sell", price: 4, days: 2, part: "pay",
      fa: ["درگاه پرداخت", "زرین‌پال، بانک یا درگاه‌های دیگر"], en: ["Payment gateway", "Zarinpal, bank or other gateways"] },
    { id: "discount", group: "sell", price: 6, days: 3, part: "tag",
      fa: ["کد تخفیف و باشگاه مشتری", "امتیاز، کد تخفیف و جشنواره"], en: ["Discounts & loyalty", "Points, coupon codes and campaigns"] },
    { id: "filter", group: "sell", price: 7, days: 3, part: "filter",
      fa: ["فیلتر پیشرفته", "بر اساس قیمت، ویژگی، برند و غیره"], en: ["Advanced filters", "By price, attribute, brand and more"] },
    { id: "compare", group: "sell", price: 5, days: 2,
      fa: ["مقایسه محصول", "چند محصول کنار هم"], en: ["Product comparison", "Several products side by side"] },
    { id: "installment", group: "sell", price: 6, days: 3, // تخمینی
      fa: ["خرید اقساطی", "اتصال به سرویس‌های پرداخت اقساطی"], en: ["Instalments", "Connect to pay-later services"] },
    { id: "accounting", group: "sell", price: 12, days: 6, // تخمینی
      fa: ["اتصال به حسابداری و انبار", "موجودی و فاکتور خودکار به‌روز می‌شود"], en: ["Accounting & stock sync", "Stock and invoices update automatically"] },

    { id: "account", group: "users", price: 9, days: 4, part: "user", // تخمینی
      fa: ["پنل کاربری", "ثبت‌نام، ورود، پروفایل و سابقه سفارش"], en: ["User panel", "Sign up, log in, profile and history"] },
    { id: "adminpanel", group: "users", price: 14, days: 6, // تخمینی
      fa: ["پنل مدیریت اختصاصی", "داشبورد، گزارش و آمار برای خودت"], en: ["Custom admin panel", "Dashboard, reports and statistics for you"] },
    { id: "roles", group: "users", price: 6, days: 3, // تخمینی
      fa: ["چند سطح دسترسی", "مدیر، نویسنده، فروشنده، پشتیبان"], en: ["Access levels", "Manager, author, seller, support"] },
    { id: "wallet", group: "users", price: 7, days: 3, // تخمینی
      fa: ["کیف پول داخلی", "شارژ حساب و پرداخت از موجودی"], en: ["Wallet", "Top up and pay from balance"] },
    { id: "ticket", group: "users", price: 5, days: 2, // تخمینی
      fa: ["تیکت پشتیبانی", "پیگیری درخواست کاربرها"], en: ["Support tickets", "Track requests from users"] },
    { id: "exam", group: "users", price: 9, days: 4, // تخمینی
      fa: ["آزمون آنلاین و گواهی", "نمره‌دهی خودکار و صدور گواهی"], en: ["Online exams", "Automatic grading and certificates"] },

    { id: "sms", group: "talk", price: 5, days: 2, part: "sms", // تخمینی
      fa: ["پنل پیامکی", "پیامک خودکار سفارش، نوبت و خبر"], en: ["SMS panel", "Automatic texts for orders, bookings and news"] },
    { id: "otp", group: "talk", price: 3, days: 1, // تخمینی
      fa: ["ورود با کد پیامکی", "بدون رمز، فقط با شماره موبایل"], en: ["SMS login", "Phone number instead of a password"] },
    { id: "telegrambot", group: "talk", price: 6, days: 3, part: "bot",
      fa: ["ربات تلگرام", "پاسخ خودکار و خبر سفارش داخل تلگرام"], en: ["Telegram bot", "Automatic replies and order alerts"] },
    { id: "shopbot", group: "talk", price: 14, days: 7, part: "bot",
      fa: ["ربات فروشگاهی تلگرام", "محصول، سبد خرید و پرداخت داخل ربات"], en: ["Telegram store bot", "Products, cart and payment inside the bot"] },
    { id: "irbot", group: "talk", price: 6, days: 3,
      fa: ["ربات بله یا ایتا", "همان امکانات در پیام‌رسان داخلی"], en: ["Bale or Eitaa bot", "The same features on local messengers"] },
    { id: "chat", group: "talk", price: 2, days: 1, part: "chat", // تخمینی
      fa: ["گفتگوی آنلاین", "چت زنده گوشه سایت"], en: ["Live chat", "A chat bubble in the corner"] },
    { id: "push", group: "talk", price: 3, days: 2, // تخمینی
      fa: ["اعلان مرورگر", "خبر دادن به کاربر حتی بیرون از سایت"], en: ["Push notifications", "Reach visitors after they leave"] },

    { id: "ai", group: "smart", price: 10, days: 5, part: "ai", // تخمینی
      fa: ["دستیار هوش مصنوعی", "جواب سؤال مشتری از روی محتوای خودت"], en: ["AI assistant", "Answers customers from your own content"] },
    { id: "booking", group: "smart", price: 7, days: 4, part: "cal", // تخمینی
      fa: ["نوبت‌دهی و رزرو", "تقویم، ظرفیت و یادآوری"], en: ["Booking", "Calendar, capacity and reminders"] },
    { id: "calculator", group: "smart", price: 6, days: 3, part: "calc", // تخمینی
      fa: ["ماشین‌حساب اختصاصی", "مثل همین بخش، برای کار خودت"], en: ["Custom calculator", "Like this one, made for your business"] },
    { id: "search", group: "smart", price: 5, days: 2, part: "search", // تخمینی
      fa: ["جستجوی هوشمند", "پیشنهاد لحظه‌ای موقع تایپ"], en: ["Smart search", "Live suggestions while typing"] },
    { id: "map", group: "smart", price: 4, days: 2, part: "map", // تخمینی
      fa: ["نقشه تعاملی", "نمایش شعبه، ملک یا آگهی روی نقشه"], en: ["Interactive map", "Branches, properties or ads on a map"] },

    { id: "bilingual", group: "content", price: 9, days: 5, part: "lang", // تخمینی
      fa: ["دوزبانه", "فارسی و یک زبان دیگر با چیدمان درست"], en: ["Two languages", "Persian plus one more, properly laid out"] },
    { id: "blog", group: "content", price: 4, days: 2, // تخمینی
      fa: ["بخش وبلاگ", "برای مقاله، خبر و جذب از گوگل"], en: ["Blog section", "Articles and news that bring Google traffic"] },
    { id: "gallery", group: "content", price: 3, days: 1, // تخمینی
      fa: ["گالری عکس و ویدیو", "نمایش مرتب و سبک"], en: ["Photo & video gallery", "Tidy and lightweight"] },
    { id: "copy", group: "content", price: 6, days: 4, // تخمینی
      fa: ["نوشتن متن صفحه‌ها", "وقتی متن آماده نداری"], en: ["Copywriting", "When you have no text ready"] },
    { id: "logo", group: "content", price: 5, days: 3, part: "logo", // تخمینی
      fa: ["لوگو و رنگ برند", "هویت بصری ساده برای شروع"], en: ["Logo & brand colours", "A simple identity to start with"] },
    { id: "newsletter", group: "content", price: 3, days: 1, // تخمینی
      fa: ["خبرنامه ایمیلی", "جمع کردن ایمیل و ارسال گروهی"], en: ["Newsletter", "Collect emails and send campaigns"] },

    { id: "seo", group: "tech", price: 7, days: 3, part: "seo",
      fa: ["سئوی داخلی", "ساختار و سرعت مناسب گوگل"], en: ["On-page SEO", "Structure and speed Google likes"] },
    { id: "speed", group: "tech", price: 5, days: 2,
      fa: ["بهینه‌سازی سرعت", "اجرای روان روی گوشی و سیستم ضعیف"], en: ["Speed tuning", "Smooth on phones and weak machines"] },
    { id: "security", group: "tech", price: 7, days: 3, part: "lock",
      fa: ["امنیت پیشرفته", "پشتیبان‌گیری خودکار و جلوگیری از حمله"], en: ["Advanced security", "Automatic backups and attack protection"] },
    { id: "api", group: "tech", price: 10, days: 5, // تخمینی
      fa: ["اتصال به سرویس دیگر", "API برای CRM، ارسال یا سامانه خودت"], en: ["Third-party integration", "API to a CRM, shipping or your own system"] },
    { id: "pwa", group: "tech", price: 8, days: 3, part: "phone", // تخمینی
      fa: ["نصب روی گوشی (PWA)", "سایت مثل اپ روی صفحه گوشی می‌نشیند"], en: ["Installable (PWA)", "The site sits on the phone like an app"] },
    { id: "app", group: "tech", price: 50, days: 30, part: "phone",
      fa: ["اپلیکیشن موبایل", "اپ جدا، متصل به همین سایت"], en: ["Mobile app", "A separate app connected to the site"] },
    { id: "support", group: "tech", price: 10, days: 0,
      fa: ["پشتیبانی یک‌ساله", "رفع خطا، به‌روزرسانی و پشتیبان‌گیری"], en: ["One-year support", "Fixes, updates and backups"] },
  ],

  // ----------------------------------------------------- راه‌های کم کردن هزینه
  // pct منفی است: ‎-0.08 یعنی ۸ درصد کمتر. هر دو عدد تخمینی‌اند.
  savings: [
    { id: "ready", pct: -0.08,
      fa: ["متن و عکس‌ها آماده است", "خودم مرتب تحویل می‌دهم"], en: ["My text and photos are ready", "I hand them over organised"] },
    { id: "phase", pct: -0.1,
      fa: ["اول نسخه جمع‌وجور", "بقیه امکانات بعد از انتشار اضافه شود"], en: ["Start with a compact version", "The rest is added after launch"] },
  ],

  // -------------------------------------------------------------- متن‌های ثابت
  text: {
    fa: {
      nav: "برآورد قیمت",
      index: "05",
      label: "برآورد قیمت",
      headline: "سایتت چقدر خرج دارد؟",
      sub: "نوع سایت را انتخاب کن، امکانات را کم و زیاد کن و همان لحظه ببین هزینه چقدر می‌شود.",
      stepType: "چه سایتی می‌خواهی؟",
      stepSize: "اندازه و ظاهر",
      stepAddons: "چه امکاناتی داشته باشد؟",
      stepTime: "زمان و صرفه‌جویی",
      all: "همه",
      from: "از",
      pages: "تعداد صفحه",
      pagesIncluded: "{n} صفحه داخل قیمت است",
      pagesExtra: "{n} صفحه اضافه",
      design: "سبک طراحی",
      addSuggested: "افزودن پیشنهادی‌ها",
      suggested: "پیشنهادی",
      included: "داخل قیمت",
      free: "بدون هزینه",
      unit: "میلیون تومان",
      unitShort: "میلیون",
      total: "برآورد هزینه",
      between: "معمولاً بین {a} تا {b} میلیون",
      time: "زمان ساخت",
      weeks: "حدود {n} هفته",
      base: "سایت {name}",
      baseWord: "قیمت پایه",
      order: "سفارش با همین انتخاب‌ها",
      telegram: "فرستادن در تلگرام",
      copy: "کپی خلاصه",
      copied: "کپی شد",
      reset: "شروع دوباره",
      remove: "حذف",
      items: "ریز هزینه",
      see: "دیدن جزئیات",
      note: "این عدد برآورد است، نه قیمت قطعی. دامنه و هاست جداست و معمولاً سالی ۲ تا ۱۵ میلیون تومان می‌شود. قیمت‌ها: {date}",
      msgIntro: "سلام، این برآورد را در سایت ساختم و می‌خواهم درباره‌اش صحبت کنیم:",
      filled: "خلاصه در فرم سفارش نوشته شد.",
      preview: "پیش‌نمایش سایتی که داری می‌سازی",
    },
    en: {
      nav: "Estimate",
      index: "05",
      label: "PRICE ESTIMATE",
      headline: "What will your site cost?",
      sub: "Pick a type of site, add or remove features and watch the cost change as you go.",
      stepType: "What kind of site do you need?",
      stepSize: "Size and look",
      stepAddons: "What should it be able to do?",
      stepTime: "Timing and savings",
      all: "All",
      from: "from",
      pages: "Number of pages",
      pagesIncluded: "{n} pages included",
      pagesExtra: "{n} extra pages",
      design: "Design style",
      addSuggested: "Add the suggested ones",
      suggested: "Suggested",
      included: "Included",
      free: "No extra cost",
      unit: "million Toman",
      unitShort: "M",
      total: "Estimated cost",
      between: "Usually between {a} and {b} million",
      time: "Build time",
      weeks: "About {n} weeks",
      base: "{name} site",
      baseWord: "Base price",
      order: "Order with these choices",
      telegram: "Send on Telegram",
      copy: "Copy summary",
      copied: "Copied",
      reset: "Start over",
      remove: "Remove",
      items: "Cost breakdown",
      see: "See details",
      note: "This is an estimate, not a final price. Domain and hosting are separate, usually 2 to 15 million Toman a year. Prices: {date}",
      msgIntro: "Hi, I put this estimate together on your site and would like to talk about it:",
      filled: "The summary is now in the order form.",
      preview: "Preview of the site you are putting together",
    },
  },
};

// متن‌های این بخش را به متن‌های اصلی سایت وصل می‌کند تا با دکمه فا/EN عوض شوند.
(function () {
  const content = window.KIAN_CONFIG && window.KIAN_CONFIG.content;
  if (!content) return;
  ["fa", "en"].forEach((lang) => {
    if (!content[lang]) return;
    content[lang].estimate = window.KIAN_ESTIMATE.text[lang];
    content[lang].nav.estimate = window.KIAN_ESTIMATE.text[lang].nav;
  });
})();
