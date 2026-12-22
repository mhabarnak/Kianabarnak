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
  extraPage: 0.4,
  maxPages: 40,

  defaults: { type: "corporate", design: "standard", speed: "normal" },

  // ------------------------------------------------------------------ نوع سایت
  categories: [
    { id: "personal", fa: "شخصی و حرفه‌ای", en: "Personal" },
    { id: "business", fa: "شرکت و خدمات", en: "Companies" },
    { id: "sales", fa: "فروشگاه", en: "Stores" },
    { id: "food", fa: "غذا و نوشیدنی", en: "Food & drink" },
    { id: "health", fa: "سلامت و زیبایی", en: "Health & beauty" },
    { id: "travel", fa: "املاک، سفر، خودرو", en: "Property & travel" },
    { id: "learn", fa: "آموزش", en: "Education" },
    { id: "content", fa: "محتوا و رسانه", en: "Media" },
    { id: "platform", fa: "سامانه اختصاصی", en: "Platforms" },
  ],

  // price: قیمت پایه | pages: صفحه‌های داخل قیمت | days: روز کاری
  // includes: امکاناتی که داخل قیمت پایه است | suggests: امکانات پیشنهادی
  // id هر نوع باید در samples/data.js هم باشد؛ نمونه‌سایت و عکسش از آنجا می‌آید
  types: [
    { id: "landing", cat: "personal", price: 4, pages: 1, days: 6, includes: [], suggests: ["seo", "chat"],
      fa: ["لندینگ تک‌صفحه‌ای", "یک صفحه برای تبلیغ، کمپین یا معرفی یک محصول."],
      en: ["Landing page", "One focused page for an ad, a campaign or a single product."] },
    { id: "resume", cat: "personal", price: 7, pages: 4, days: 9, includes: [], suggests: ["bilingual", "seo"],
      fa: ["شخصی و رزومه", "معرفی خودت، سابقه‌ها و راه‌های تماس."],
      en: ["Personal & resume", "Introduce yourself, your background and how to reach you."] },
    { id: "portfolio", cat: "personal", price: 9, pages: 6, days: 12, includes: ["gallery"], suggests: ["bilingual", "motion"],
      fa: ["نمونه‌کار", "برای طراح، معمار و هر کسی که کارش باید دیده شود."],
      en: ["Portfolio", "For designers, architects and anyone whose work must be seen."] },
    { id: "photographer", cat: "personal", price: 11, pages: 6, days: 13, includes: ["gallery"], suggests: ["booking", "instagram"], // تخمینی
      fa: ["عکاس و آتلیه", "گالری سبک، معرفی خدمات و رزرو وقت عکاسی."],
      en: ["Photographer", "A light gallery, services and session booking."] },
    { id: "artist", cat: "personal", price: 11, pages: 5, days: 13, includes: ["gallery"], suggests: ["videohero", "newsletter"], // تخمینی
      fa: ["هنرمند و موسیقی", "آلبوم، کنسرت، ویدیو و فروش محصول هوادار."],
      en: ["Artist & music", "Albums, concerts, videos and merch."] },
    { id: "links", cat: "personal", price: 3, pages: 1, days: 4, includes: [], suggests: ["analytics", "instagram"], // تخمینی
      fa: ["صفحه لینک‌ها", "یک صفحه برای بیوی اینستاگرام با همه راه‌های ارتباط."],
      en: ["Link page", "One page for your Instagram bio with every link."] },

    { id: "corporate", cat: "business", price: 14, pages: 10, days: 18, includes: [], suggests: ["seo", "bilingual", "sms"],
      fa: ["شرکتی", "معرفی شرکت، خدمات، پروژه‌ها و فرم تماس."],
      en: ["Corporate", "Company profile, services, projects and a contact form."] },
    { id: "factory", cat: "business", price: 17, pages: 10, days: 20, includes: ["gallery"], suggests: ["bilingual", "seo", "pdf"], // تخمینی
      fa: ["کارخانه و تولیدی", "خط تولید، کاتالوگ محصول و استعلام قیمت."],
      en: ["Factory", "Production line, product catalogue and quote requests."] },
    { id: "construction", cat: "business", price: 15, pages: 8, days: 18, includes: ["gallery"], suggests: ["tour360", "seo"], // تخمینی
      fa: ["معماری و ساختمانی", "پروژه‌ها با عکس، متراژ و مرحله ساخت."],
      en: ["Architecture & construction", "Projects with photos, area and progress."] },
    { id: "law", cat: "business", price: 13, pages: 7, days: 15, includes: [], suggests: ["booking", "seo"], // تخمینی
      fa: ["وکالت و مشاوره", "زمینه‌های کاری، مقاله و رزرو جلسه مشاوره."],
      en: ["Law & consulting", "Practice areas, articles and consultation booking."] },
    { id: "repair", cat: "business", price: 12, pages: 7, days: 14, includes: [], suggests: ["booking", "sms", "seo"], // تخمینی
      fa: ["خدمات فنی و تعمیرات", "درخواست تعمیرکار، محدوده کاری و نرخ خدمات."],
      en: ["Repair & home services", "Request a technician, service areas and rates."] },
    { id: "agency", cat: "business", price: 16, pages: 8, days: 18, includes: ["gallery"], suggests: ["motion", "seo"], // تخمینی
      fa: ["آژانس تبلیغاتی", "نمونه کمپین، خدمات و فرم دریافت پروژه."],
      en: ["Creative agency", "Campaigns, services and a project brief form."] },
    { id: "startup", cat: "business", price: 15, pages: 6, days: 16, includes: [], suggests: ["motion", "analytics"], // تخمینی
      fa: ["استارتاپ و محصول", "معرفی محصول، قیمت پلن‌ها و ثبت‌نام اولیه."],
      en: ["Startup & product", "Product story, plans and early sign-ups."] },

    { id: "shop", cat: "sales", price: 22, pages: 10, days: 28, includes: ["payment", "account"], suggests: ["sms", "filter", "shipping"],
      fa: ["فروشگاه اینترنتی", "سبد خرید، درگاه پرداخت و مدیریت سفارش، تا حدود ۱۵۰ محصول."],
      en: ["Online store", "Cart, payment gateway and order management, up to about 150 products."] },
    { id: "fashion", cat: "sales", price: 25, pages: 10, days: 30, includes: ["payment", "account", "filter"], suggests: ["instagram", "wishlist", "discount"], // تخمینی
      fa: ["پوشاک و مد", "رنگ و سایز، راهنمای اندازه و ست پیشنهادی."],
      en: ["Fashion", "Colours and sizes, size guide and outfit ideas."] },
    { id: "electronics", cat: "sales", price: 27, pages: 12, days: 32, includes: ["payment", "account", "filter"], suggests: ["compare", "installment", "reviews"], // تخمینی
      fa: ["دیجیتال و لوازم", "مشخصات فنی، مقایسه و خرید قسطی."],
      en: ["Electronics", "Specs, comparison and instalments."] },
    { id: "beauty", cat: "sales", price: 24, pages: 10, days: 29, includes: ["payment", "account"], suggests: ["reviews", "discount", "instagram"], // تخمینی
      fa: ["آرایشی و عطر", "دسته‌بندی بر اساس نیاز، نظر خریدارها و هدیه."],
      en: ["Beauty & perfume", "Browse by need, buyer reviews and gifts."] },
    { id: "grocery", cat: "sales", price: 26, pages: 10, days: 30, includes: ["payment", "account"], suggests: ["shipping", "sms", "app"], // تخمینی
      fa: ["میوه و سوپرمارکت", "سفارش سریع، بازه تحویل و سبد تکراری."],
      en: ["Grocery", "Quick orders, delivery slots and repeat baskets."] },
    { id: "furniture", cat: "sales", price: 25, pages: 10, days: 30, includes: ["payment", "account", "gallery"], suggests: ["model3d", "installment"], // تخمینی
      fa: ["مبل و دکوراسیون", "عکس بزرگ، انتخاب پارچه و سفارش اندازه دلخواه."],
      en: ["Furniture & decor", "Large photos, fabric choice and custom sizes."] },
    { id: "jewelry", cat: "sales", price: 27, pages: 8, days: 30, includes: ["payment", "account", "gallery"], suggests: ["model3d", "security"], // تخمینی
      fa: ["طلا و جواهر", "قیمت بر اساس نرخ روز طلا و سفارش ساخت."],
      en: ["Jewellery", "Prices tied to the daily gold rate and custom orders."] },
    { id: "digital", cat: "sales", price: 18, pages: 8, days: 22, includes: ["payment", "account"], suggests: ["shopbot", "discount", "subscription"], // تخمینی
      fa: ["فروش فایل و محصول دیجیتال", "دانلود خودکار بعد از پرداخت، برای فایل، لایسنس و اشتراک."],
      en: ["Digital products", "Automatic download after payment for files, licences and subscriptions."] },
    { id: "bigshop", cat: "sales", price: 48, pages: 15, days: 45, includes: ["payment", "account", "filter", "discount"], suggests: ["accounting", "sms", "roles"],
      fa: ["فروشگاه بزرگ", "برای محصولات زیاد، فیلتر کامل، تخفیف و باشگاه مشتری."],
      en: ["Large store", "For big catalogs with full filtering, discounts and a loyalty club."] },
    { id: "market", cat: "sales", price: 78, pages: 15, days: 70, includes: ["payment", "account", "filter", "roles", "adminpanel"], suggests: ["sms", "security", "app"],
      fa: ["فروشگاه چندفروشنده", "هر فروشنده پنل خودش را دارد، شبیه دیجی‌کالا و باسلام."],
      en: ["Multi-vendor marketplace", "Every seller gets their own dashboard."] },

    { id: "cafe", cat: "food", price: 11, pages: 4, days: 10, includes: [], suggests: ["payment", "gallery", "instagram"],
      fa: ["کافه", "منوی آنلاین با QR، معرفی فضا و آدرس."],
      en: ["Cafe", "Online QR menu, photos of the place and directions."] },
    { id: "restaurant", cat: "food", price: 15, pages: 5, days: 14, includes: ["booking"], suggests: ["payment", "sms", "map"], // تخمینی
      fa: ["رستوران", "منو، رزرو میز و سفارش بیرون‌بر."],
      en: ["Restaurant", "Menu, table booking and takeaway."] },
    { id: "fastfood", cat: "food", price: 18, pages: 5, days: 18, includes: ["payment"], suggests: ["sms", "shipping", "discount"], // تخمینی
      fa: ["فست‌فود و سفارش آنلاین", "سفارش مستقیم بدون کارمزد اپ‌های واسط."],
      en: ["Fast food & ordering", "Direct orders without third-party fees."] },
    { id: "bakery", cat: "food", price: 14, pages: 5, days: 14, includes: ["gallery"], suggests: ["payment", "sms", "instagram"], // تخمینی
      fa: ["قنادی و کیک", "سفارش کیک با طرح، وزن و تاریخ تحویل."],
      en: ["Bakery & cakes", "Order by design, weight and delivery date."] },

    { id: "clinic", cat: "health", price: 22, pages: 10, days: 24, includes: ["booking"], suggests: ["sms", "payment", "seo"],
      fa: ["پزشکی و کلینیک", "معرفی پزشک و خدمات، همراه نوبت‌دهی آنلاین."],
      en: ["Clinic & medical", "Doctors, services and online appointments."] },
    { id: "dentist", cat: "health", price: 19, pages: 8, days: 21, includes: ["booking"], suggests: ["gallery", "sms", "reviews"], // تخمینی
      fa: ["دندان‌پزشکی", "قبل و بعد درمان، نوبت و پرداخت مرحله‌ای."],
      en: ["Dentist", "Before and after, appointments and staged payment."] },
    { id: "salon", cat: "health", price: 17, pages: 7, days: 19, includes: ["booking"], suggests: ["sms", "gallery", "instagram"], // تخمینی
      fa: ["سالن زیبایی", "رزرو وقت، معرفی کارکنان و نمونه‌کارها."],
      en: ["Beauty salon", "Appointments, staff profiles and previous work."] },
    { id: "gym", cat: "health", price: 19, pages: 7, days: 20, includes: ["booking"], suggests: ["account", "payment", "sms"], // تخمینی
      fa: ["باشگاه ورزشی", "برنامه کلاس‌ها، ثبت‌نام و تمدید عضویت."],
      en: ["Gym", "Class schedule, sign-up and membership renewal."] },
    { id: "pet", cat: "health", price: 18, pages: 8, days: 20, includes: ["booking"], suggests: ["payment", "sms"], // تخمینی
      fa: ["دامپزشکی و پت‌شاپ", "نوبت، غذای حیوان و پرونده هر پت."],
      en: ["Vet & pet shop", "Appointments, pet food and a file for each pet."] },

    { id: "realestate", cat: "travel", price: 25, pages: 10, days: 28, includes: ["filter", "gallery"], suggests: ["map", "calculator", "tour360"], // تخمینی
      fa: ["املاک", "فهرست ملک‌ها با فیلتر، عکس و درخواست بازدید."],
      en: ["Real estate", "Property listings with filters, photos and viewing requests."] },
    { id: "travel", cat: "travel", price: 42, pages: 12, days: 42, includes: ["booking", "payment", "filter"], suggests: ["bilingual", "sms", "map"], // تخمینی
      fa: ["آژانس مسافرتی", "تور، ظرفیت، رزرو و پرداخت آنلاین."],
      en: ["Travel agency", "Tours, availability, booking and online payment."] },
    { id: "hotel", cat: "travel", price: 34, pages: 9, days: 34, includes: ["booking", "payment", "gallery"], suggests: ["bilingual", "tour360", "map"], // تخمینی
      fa: ["هتل و اقامتگاه", "اتاق‌ها، تقویم خالی و رزرو مستقیم."],
      en: ["Hotel & stays", "Rooms, availability calendar and direct booking."] },
    { id: "auto", cat: "travel", price: 24, pages: 9, days: 26, includes: ["filter", "gallery"], suggests: ["calculator", "compare", "sms"], // تخمینی
      fa: ["خودرو و نمایشگاه", "فهرست خودرو، کارشناسی و محاسبه اقساط."],
      en: ["Car dealer", "Vehicle listings, inspection and instalment calculator."] },

    { id: "course", cat: "learn", price: 29, pages: 10, days: 35, includes: ["account", "payment"], suggests: ["exam", "discount", "sms"], // تخمینی
      fa: ["آموزشگاه و دوره آنلاین", "فروش دوره، پخش ویدیو و پنل هنرجو."],
      en: ["Online courses", "Sell courses, stream videos and give students a dashboard."] },
    { id: "school", cat: "learn", price: 19, pages: 12, days: 24, includes: ["gallery"], suggests: ["account", "sms", "blog"], // تخمینی
      fa: ["مدرسه و مهدکودک", "معرفی، تقویم، اطلاعیه و پیش‌ثبت‌نام."],
      en: ["School & kindergarten", "Profile, calendar, notices and pre-registration."] },

    { id: "blog", cat: "content", price: 8, pages: 5, days: 10, includes: ["blog"], suggests: ["seo", "newsletter"],
      fa: ["وبلاگ", "نوشتن و دسته‌بندی مطلب، با پنل ساده."],
      en: ["Blog", "Write and organise posts with a simple editor."] },
    { id: "news", cat: "content", price: 20, pages: 10, days: 25, includes: ["blog", "search"], suggests: ["push", "roles", "speed"], // تخمینی
      fa: ["خبری و مجله", "چند نویسنده، دسته‌بندی زیاد و صفحه اول پویا."],
      en: ["News & magazine", "Several authors, many categories and a dynamic front page."] },
    { id: "podcast", cat: "content", price: 12, pages: 5, days: 14, includes: ["blog"], suggests: ["newsletter", "push"], // تخمینی
      fa: ["پادکست و رسانه صوتی", "پخش قسمت‌ها، متن گفتگو و لینک پادگیرها."],
      en: ["Podcast", "Episode player, transcripts and podcast app links."] },
    { id: "event", cat: "content", price: 16, pages: 5, days: 16, includes: ["payment"], suggests: ["sms", "ticketqr", "map"], // تخمینی
      fa: ["همایش و رویداد", "برنامه، سخنران‌ها و فروش بلیت."],
      en: ["Event & conference", "Schedule, speakers and ticket sales."] },
    { id: "charity", cat: "content", price: 15, pages: 7, days: 17, includes: ["payment"], suggests: ["sms", "blog", "bilingual"], // تخمینی
      fa: ["خیریه و سازمان مردمی", "کمک آنلاین، پروژه‌ها و گزارش شفاف."],
      en: ["Charity & NGO", "Online donations, projects and open reports."] },

    { id: "ads", cat: "platform", price: 58, pages: 12, days: 55, includes: ["account", "filter", "adminpanel"], suggests: ["map", "sms", "app"], // تخمینی
      fa: ["آگهی و نیازمندی", "کاربرها آگهی می‌گذارند و مدیر تأیید می‌کند، شبیه دیوار."],
      en: ["Classifieds", "People post ads and an admin approves them."] },
    { id: "forum", cat: "platform", price: 32, pages: 8, days: 32, includes: ["account", "search"], suggests: ["push", "roles"], // تخمینی
      fa: ["انجمن و شبکه اجتماعی", "گفتگو، امتیاز، پیام خصوصی و گروه‌بندی."],
      en: ["Community & forum", "Discussions, points, private messages and groups."] },
    { id: "crm", cat: "platform", price: 68, pages: 10, days: 58, includes: ["account", "adminpanel", "roles"], suggests: ["api", "sms", "analytics"], // تخمینی
      fa: ["مدیریت مشتری (CRM)", "پیگیری فروش، تماس‌ها و وظیفه‌های تیم."],
      en: ["CRM", "Track sales, calls and team tasks."] },
    { id: "platform", cat: "platform", price: 78, pages: 12, days: 64, includes: ["account", "adminpanel", "roles", "booking"], suggests: ["sms", "payment", "app"], // تخمینی
      fa: ["سامانه نوبت و رزرو", "چند شعبه و کارمند، تقویم و پرداخت در یک پنل."],
      en: ["Booking platform", "Many branches and staff, calendar and payment in one panel."] },
    { id: "saas", cat: "platform", price: 95, pages: 12, days: 75, includes: ["account", "adminpanel", "roles"], suggests: ["api", "security", "subscription"],
      fa: ["سامانه و نرم‌افزار تحت وب", "برای فرایند خاص خودت: اتوماسیون، پنل سازمانی یا محصول اشتراکی."],
      en: ["Web app & SaaS", "Built around your own process: automation, internal tools or a subscription product."] },
  ],

  // --------------------------------------------------------------------- طراحی
  // pct: چند درصد قیمت پایه | max: سقف مبلغ (میلیون تومان)
  // حال‌وهواها: برای کسی که هنوز نمی‌داند چه سبکی می‌خواهد
  moods: [
    { id: "calm", fa: "آرام و ساده", en: "Calm & simple" },
    { id: "formal", fa: "رسمی و قابل اعتماد", en: "Formal & trusted" },
    { id: "happy", fa: "شاد و صمیمی", en: "Happy & friendly" },
    { id: "loud", fa: "پرانرژی و چشمگیر", en: "Bold & loud" },
    { id: "modern", fa: "مدرن و امروزی", en: "Modern" },
    { id: "special", fa: "خاص و گران‌قیمت", en: "Special & premium" },
  ],

  // moods: حال‌وهواهایی که سبک در آن‌ها دیده می‌شود | font: فونت سبک
  // id هر سبک باید در SAMPLE_STYLES داخل samples/data.js هم باشد
  designs: [
    { id: "standard", pct: 0, max: 0, days: 0,
      moods: ["calm", "formal"], font: { fa: "وزیرمتن، ساده و خوانا", en: "Vazirmatn, plain and readable" },
      fa: ["مرتب و استاندارد", "چیدمان آشنا و خوانا، با رنگ و لوگوی خودت"], en: ["Clean & standard", "A familiar, readable layout with your colours"] },
    { id: "minimal", pct: 0.08, max: 4, days: 1, // تخمینی
      moods: ["calm"], font: { fa: "وزیرمتن نازک", en: "Vazirmatn Light" },
      fa: ["مینیمال", "خلوت، با فاصله زیاد و تمرکز روی محتوا"], en: ["Minimal", "Quiet, spacious and focused on content"] },
    { id: "bold", pct: 0.12, max: 6, days: 2, // تخمینی
      moods: ["loud"], font: { fa: "روبیک خیلی ضخیم", en: "Rubik Black" },
      fa: ["پررنگ", "تیتر خیلی بزرگ روی رنگ برند"], en: ["Bold colour", "Huge headlines on your brand colour"] },
    { id: "pastel", pct: 0.12, max: 6, days: 2, // تخمینی
      moods: ["happy"], font: { fa: "لمونادا، گرد و نرم", en: "Lemonada, soft and round" },
      fa: ["شاد و رنگی", "شکل‌های نرم و رنگ‌های گرم، مناسب کودک و خوراکی"], en: ["Playful", "Soft shapes and warm colours"] },
    { id: "magazine", pct: 0.15, max: 7, days: 3, // تخمینی
      moods: ["formal", "calm"], font: { fa: "مرکزی، شبیه روزنامه", en: "Markazi, like a newspaper" },
      fa: ["مجله‌ای", "ستون‌بندی روزنامه‌ای با تیترهای کلاسیک"], en: ["Editorial", "Newspaper columns and classic headlines"] },
    { id: "glass", pct: 0.15, max: 7, days: 3, // تخمینی
      moods: ["modern"], font: { fa: "وزیرمتن", en: "Vazirmatn" },
      fa: ["شیشه‌ای", "لایه‌های شفاف روی نورهای رنگی"], en: ["Glass", "See-through layers over coloured light"] },
    { id: "brutal", pct: 0.15, max: 7, days: 3, // تخمینی
      moods: ["loud", "happy"], font: { fa: "لاله‌زار، درشت و بامزه", en: "Lalezar, big and fun" },
      fa: ["کارتونی و جسور", "خط‌های ضخیم، سایه سخت و رنگ تند"], en: ["Neo-brutal", "Thick lines, hard shadows and loud colour"] },
    { id: "tech", pct: 0.18, max: 8, days: 3, // تخمینی
      moods: ["modern"], font: { fa: "وزیرمتن روی زمینه تیره", en: "Vazirmatn on dark" },
      fa: ["فناورانه", "تیره و شبکه‌ای، برای محصول دیجیتال"], en: ["Tech", "Dark and grid based, for digital products"] },
    { id: "persian", pct: 0.2, max: 9, days: 4, // تخمینی
      moods: ["special", "formal"], font: { fa: "مرکزی، نزدیک به نسخ", en: "Markazi, close to Naskh" },
      fa: ["ایرانی", "طاق، کاشی و رنگ فیروزه‌ای"], en: ["Persian", "Arches, tilework and turquoise"] },
    { id: "luxury", pct: 0.22, max: 10, days: 4, // تخمینی
      moods: ["special"], font: { fa: "مرکزی طلایی", en: "Markazi in gold" },
      fa: ["لوکس و تیره", "زمینه تیره با طلایی، برای برند خاص"], en: ["Dark luxury", "Dark with gold, for premium brands"] },
    { id: "custom", pct: 0.45, max: 20, days: 7,
      moods: ["special", "loud"], font: { fa: "هر فونتی که به برندت بیاید", en: "Any font that suits your brand" },
      fa: ["اختصاصی", "از صفر برای برند خودت، بدون قالب آماده"], en: ["Fully custom", "Designed from scratch for your brand"] },
    { id: "cinema", pct: 0.75, max: 38, days: 14, // تخمینی
      moods: ["modern", "special"], font: { fa: "وزیرمتن خیلی ضخیم", en: "Vazirmatn Black" },
      fa: ["سینمایی و سه‌بعدی", "صحنه‌ها با اسکرول جلو می‌روند"], en: ["Cinematic 3D", "Scenes that move as you scroll"] },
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
    { id: "visual", fa: "جلوه و تصویر", en: "Visuals" },
    { id: "growth", fa: "دیده‌شدن و تبلیغ", en: "Growth" },
    { id: "tech", fa: "فنی و پشتیبانی", en: "Technical & support" },
  ],

  // part: چیزی که در نمونه‌سایت روشن می‌شود (samples/sample.js)
  addons: [
    { id: "payment", group: "sell", price: 2.5, days: 2,
      fa: ["درگاه پرداخت", "زرین‌پال، بانک یا درگاه‌های دیگر"], en: ["Payment gateway", "Zarinpal, bank or other gateways"] },
    { id: "discount", group: "sell", price: 4, days: 3,
      fa: ["کد تخفیف و باشگاه مشتری", "امتیاز، کد تخفیف و جشنواره"], en: ["Discounts & loyalty", "Points, coupon codes and campaigns"] },
    { id: "filter", group: "sell", price: 4.5, days: 3,
      fa: ["فیلتر پیشرفته", "بر اساس قیمت، ویژگی، برند و غیره"], en: ["Advanced filters", "By price, attribute, brand and more"] },
    { id: "compare", group: "sell", price: 3, days: 2,
      fa: ["مقایسه محصول", "چند محصول کنار هم"], en: ["Product comparison", "Several products side by side"] },
    { id: "installment", group: "sell", price: 4, days: 3, // تخمینی
      fa: ["خرید اقساطی", "اتصال به سرویس‌های پرداخت اقساطی"], en: ["Instalments", "Connect to pay-later services"] },
    { id: "accounting", group: "sell", price: 8, days: 6, // تخمینی
      fa: ["اتصال به حسابداری و انبار", "موجودی و فاکتور خودکار به‌روز می‌شود"], en: ["Accounting & stock sync", "Stock and invoices update automatically"] },
    { id: "shipping", group: "sell", price: 2.5, days: 2, // تخمینی
      fa: ["محاسبه و پیگیری ارسال", "پست، تیپاکس و پیک با کد رهگیری"], en: ["Shipping & tracking", "Post and courier rates with tracking codes"] },
    { id: "subscription", group: "sell", price: 5, days: 3, // تخمینی
      fa: ["اشتراک و پرداخت دوره‌ای", "تمدید ماهانه یا سالانه"], en: ["Subscriptions", "Monthly or yearly renewal"] },
    { id: "wishlist", group: "sell", price: 1.5, days: 1, // تخمینی
      fa: ["علاقه‌مندی‌ها", "ذخیره محصول و خبر موجود شدن"], en: ["Wishlist", "Save products and get stock alerts"] },
    { id: "reviews", group: "sell", price: 2, days: 1, // تخمینی
      fa: ["نظر و امتیاز خریدار", "با عکس و تأیید خرید"], en: ["Reviews & ratings", "With photos and verified purchases"] },

    { id: "account", group: "users", price: 6, days: 4, part: "user", // تخمینی
      fa: ["پنل کاربری", "ثبت‌نام، ورود، پروفایل و سابقه سفارش"], en: ["User panel", "Sign up, log in, profile and history"] },
    { id: "adminpanel", group: "users", price: 9, days: 6, // تخمینی
      fa: ["پنل مدیریت اختصاصی", "داشبورد، گزارش و آمار برای خودت"], en: ["Custom admin panel", "Dashboard, reports and statistics for you"] },
    { id: "roles", group: "users", price: 4, days: 3, // تخمینی
      fa: ["چند سطح دسترسی", "مدیر، نویسنده، فروشنده، پشتیبان"], en: ["Access levels", "Manager, author, seller, support"] },
    { id: "wallet", group: "users", price: 4.5, days: 3, // تخمینی
      fa: ["کیف پول داخلی", "شارژ حساب و پرداخت از موجودی"], en: ["Wallet", "Top up and pay from balance"] },
    { id: "ticket", group: "users", price: 3, days: 2, // تخمینی
      fa: ["تیکت پشتیبانی", "پیگیری درخواست کاربرها"], en: ["Support tickets", "Track requests from users"] },
    { id: "exam", group: "users", price: 6, days: 4, // تخمینی
      fa: ["آزمون آنلاین و گواهی", "نمره‌دهی خودکار و صدور گواهی"], en: ["Online exams", "Automatic grading and certificates"] },

    { id: "sms", group: "talk", price: 3, days: 2, // تخمینی
      fa: ["پنل پیامکی", "پیامک خودکار سفارش، نوبت و خبر"], en: ["SMS panel", "Automatic texts for orders, bookings and news"] },
    { id: "otp", group: "talk", price: 2, days: 1, // تخمینی
      fa: ["ورود با کد پیامکی", "بدون رمز، فقط با شماره موبایل"], en: ["SMS login", "Phone number instead of a password"] },
    { id: "telegrambot", group: "talk", price: 4, days: 3,
      fa: ["ربات تلگرام", "پاسخ خودکار و خبر سفارش داخل تلگرام"], en: ["Telegram bot", "Automatic replies and order alerts"] },
    { id: "shopbot", group: "talk", price: 9, days: 7,
      fa: ["ربات فروشگاهی تلگرام", "محصول، سبد خرید و پرداخت داخل ربات"], en: ["Telegram store bot", "Products, cart and payment inside the bot"] },
    { id: "irbot", group: "talk", price: 4, days: 3,
      fa: ["ربات بله یا ایتا", "همان امکانات در پیام‌رسان داخلی"], en: ["Bale or Eitaa bot", "The same features on local messengers"] },
    { id: "chat", group: "talk", price: 1.2, days: 1, part: "chat", // تخمینی
      fa: ["گفتگوی آنلاین", "چت زنده گوشه سایت"], en: ["Live chat", "A chat bubble in the corner"] },
    { id: "push", group: "talk", price: 2, days: 2, // تخمینی
      fa: ["اعلان مرورگر", "خبر دادن به کاربر حتی بیرون از سایت"], en: ["Push notifications", "Reach visitors after they leave"] },

    { id: "ai", group: "smart", price: 6.5, days: 5, part: "ai", // تخمینی
      fa: ["دستیار هوش مصنوعی", "جواب سؤال مشتری از روی محتوای خودت"], en: ["AI assistant", "Answers customers from your own content"] },
    { id: "booking", group: "smart", price: 4.5, days: 4, // تخمینی
      fa: ["نوبت‌دهی و رزرو", "تقویم، ظرفیت و یادآوری"], en: ["Booking", "Calendar, capacity and reminders"] },
    { id: "ticketqr", group: "smart", price: 4, days: 2, // تخمینی
      fa: ["بلیت و کد QR", "صدور خودکار و کنترل ورود با گوشی"], en: ["QR tickets", "Issued automatically and scanned at the door"] },
    { id: "pdf", group: "smart", price: 2.5, days: 2, // تخمینی
      fa: ["فاکتور و کاتالوگ PDF", "ساخت خودکار با لوگوی خودت"], en: ["PDF invoices & catalogue", "Generated with your own logo"] },
    { id: "calculator", group: "smart", price: 4, days: 3, // تخمینی
      fa: ["ماشین‌حساب اختصاصی", "مثل همین بخش، برای کار خودت"], en: ["Custom calculator", "Like this one, made for your business"] },
    { id: "search", group: "smart", price: 3, days: 2, part: "search", // تخمینی
      fa: ["جستجوی هوشمند", "پیشنهاد لحظه‌ای موقع تایپ"], en: ["Smart search", "Live suggestions while typing"] },
    { id: "map", group: "smart", price: 2.5, days: 2, part: "map", // تخمینی
      fa: ["نقشه تعاملی", "نمایش شعبه، ملک یا آگهی روی نقشه"], en: ["Interactive map", "Branches, properties or ads on a map"] },

    { id: "bilingual", group: "content", price: 6, days: 5, part: "lang", // تخمینی
      fa: ["دوزبانه", "فارسی و یک زبان دیگر با چیدمان درست"], en: ["Two languages", "Persian plus one more, properly laid out"] },
    { id: "blog", group: "content", price: 2.5, days: 2, // تخمینی
      fa: ["بخش وبلاگ", "برای مقاله، خبر و جذب از گوگل"], en: ["Blog section", "Articles and news that bring Google traffic"] },
    { id: "gallery", group: "content", price: 2, days: 1, // تخمینی
      fa: ["گالری عکس و ویدیو", "نمایش مرتب و سبک"], en: ["Photo & video gallery", "Tidy and lightweight"] },
    { id: "copy", group: "content", price: 4, days: 4, // تخمینی
      fa: ["نوشتن متن صفحه‌ها", "وقتی متن آماده نداری"], en: ["Copywriting", "When you have no text ready"] },
    { id: "logo", group: "content", price: 3, days: 3, // تخمینی
      fa: ["لوگو و رنگ برند", "هویت بصری ساده برای شروع"], en: ["Logo & brand colours", "A simple identity to start with"] },
    { id: "newsletter", group: "growth", price: 2, days: 1, // تخمینی
      fa: ["خبرنامه ایمیلی", "جمع کردن ایمیل و ارسال گروهی"], en: ["Newsletter", "Collect emails and send campaigns"] },

    { id: "motion", group: "visual", price: 4, days: 3, // تخمینی
      fa: ["انیمیشن و حرکت", "ورود نرم بخش‌ها و واکنش به ماوس"], en: ["Motion", "Smooth entrances and hover effects"] },
    { id: "model3d", group: "visual", price: 7, days: 4, // تخمینی
      fa: ["محصول سه‌بعدی چرخان", "مشتری محصول را با انگشت می‌چرخاند"], en: ["3D product viewer", "Customers spin the product themselves"] },
    { id: "tour360", group: "visual", price: 7, days: 4, // تخمینی
      fa: ["تور مجازی ۳۶۰ درجه", "گشتن داخل ملک، هتل یا فروشگاه"], en: ["360° virtual tour", "Walk through a property, hotel or shop"] },
    { id: "videohero", group: "visual", price: 2, days: 1, // تخمینی
      fa: ["ویدیوی تمام‌صفحه", "شروع سایت با فیلم کوتاه و سبک"], en: ["Full-screen video", "Open the site with a short, light clip"] },
    { id: "darkmode", group: "visual", price: 2, days: 1, // تخمینی
      fa: ["حالت روشن و تیره", "بازدیدکننده خودش عوض می‌کند"], en: ["Light & dark mode", "Visitors switch it themselves"] },
    { id: "icons", group: "visual", price: 3.5, days: 3, // تخمینی
      fa: ["تصویر و آیکون اختصاصی", "تصویرهای سه‌بعدی مثل همین نمونه‌ها"], en: ["Custom illustrations", "3D pictures like the ones in these samples"] },

    { id: "seo", group: "growth", price: 4.5, days: 3,
      fa: ["سئوی داخلی", "ساختار و سرعت مناسب گوگل"], en: ["On-page SEO", "Structure and speed Google likes"] },
    { id: "analytics", group: "growth", price: 1.5, days: 1, // تخمینی
      fa: ["آمار بازدید", "از کجا آمدند و چه دیدند"], en: ["Analytics", "Where visitors come from and what they see"] },
    { id: "instagram", group: "growth", price: 1.5, days: 1, // تخمینی
      fa: ["اتصال اینستاگرام", "آخرین پست‌ها خودکار در سایت"], en: ["Instagram feed", "Latest posts appear on the site"] },
    { id: "adpage", group: "growth", price: 2.5, days: 2, // تخمینی
      fa: ["صفحه فرود تبلیغ", "یک صفحه جدا برای هر کمپین"], en: ["Campaign page", "A separate page for each campaign"] },
    { id: "referral", group: "growth", price: 4, days: 2, // تخمینی
      fa: ["معرفی به دوستان", "کد دعوت و پاداش برای هر دو نفر"], en: ["Referral programme", "Invite codes with rewards for both sides"] },
    { id: "googlemap", group: "growth", price: 1.5, days: 1, // تخمینی
      fa: ["ثبت در نقشه‌ها", "گوگل‌مپ، نشان و بلد"], en: ["Map listings", "Google Maps, Neshan and Balad"] },

    { id: "speed", group: "tech", price: 3, days: 2,
      fa: ["بهینه‌سازی سرعت", "اجرای روان روی گوشی و سیستم ضعیف"], en: ["Speed tuning", "Smooth on phones and weak machines"] },
    { id: "security", group: "tech", price: 4.5, days: 3,
      fa: ["امنیت پیشرفته", "پشتیبان‌گیری خودکار و جلوگیری از حمله"], en: ["Advanced security", "Automatic backups and attack protection"] },
    { id: "api", group: "tech", price: 6.5, days: 5, // تخمینی
      fa: ["اتصال به سرویس دیگر", "API برای CRM، ارسال یا سامانه خودت"], en: ["Third-party integration", "API to a CRM, shipping or your own system"] },
    { id: "pwa", group: "tech", price: 5, days: 3, // تخمینی
      fa: ["نصب روی گوشی (PWA)", "سایت مثل اپ روی صفحه گوشی می‌نشیند"], en: ["Installable (PWA)", "The site sits on the phone like an app"] },
    { id: "app", group: "tech", price: 33, days: 30,
      fa: ["اپلیکیشن موبایل", "اپ جدا، متصل به همین سایت"], en: ["Mobile app", "A separate app connected to the site"] },
    { id: "support", group: "tech", price: 6.5, days: 0,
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
      sub: "نوع سایت و سبکی را که دوست داری انتخاب کن و همان لحظه ببین هزینه از چقدر شروع می‌شود.",
      stepType: "چه سایتی می‌خواهی؟",
      stepStyle: "چه ظاهری داشته باشد؟",
      styleHint: "هنوز چیزی در ذهنت نیست؟ بگو سایتت چه حسی داشته باشد تا سبک‌های نزدیک به آن را ببینی.",
      styleNote: "این‌ها سایت کامل نیستند و فقط فونت، رنگ و حال‌وهوای هر سبک را نشان می‌دهند. سایت خودت با محتوای خودت و خیلی کامل‌تر ساخته می‌شود.",
      anyMood: "همه سبک‌ها",
      font: "فونت",
      startsAt: "شروع از {n} میلیون",
      open: "دیدن این سبک",
      openFull: "باز کردن در صفحه جدا",
      desktop: "دسکتاپ",
      phone: "گوشی",
      close: "بستن",
      choose: "همین سبک را می‌خواهم",
      next: "سبک بعدی",
      prev: "سبک قبلی",
      sampleNote: "این سایت کامل نیست؛ فقط فونت، رنگ و حال‌وهوای سبک را نشان می‌دهد.",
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
      preview: "پیش‌نمایش سبک",
    },
    en: {
      nav: "Estimate",
      index: "05",
      label: "PRICE ESTIMATE",
      headline: "What will your site cost?",
      sub: "Pick a type of site and a style you like, and see right away where the cost starts.",
      stepType: "What kind of site do you need?",
      stepStyle: "How should it look?",
      styleHint: "Nothing in mind yet? Say how the site should feel and see the styles that come close.",
      styleNote: "These are not complete sites. They only show the fonts, colours and feel of each style. Yours is built with your own content and goes much further. The previews are in Persian.",
      anyMood: "All styles",
      font: "Font",
      startsAt: "Starts at {n} M",
      open: "See this style",
      openFull: "Open in a new tab",
      desktop: "Desktop",
      phone: "Phone",
      close: "Close",
      choose: "I want this style",
      next: "Next style",
      prev: "Previous style",
      sampleNote: "Not a complete site. It only shows the fonts, colours and feel of the style.",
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
      preview: "Style preview",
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
