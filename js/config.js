/**
 * ============================================================================
 * KIAN — PERSONAL PORTFOLIO CONFIGURATION
 * ============================================================================
 * Edit all personal info, text, links, timeline items, and projects right here.
 * Both English ('en') and Persian ('fa') are supported out of the box.
 * Default language: 'fa' (switchable anytime via the navbar toggle).
 * ============================================================================
 */

window.KIAN_CONFIG = {
  defaultLang: "fa", // Persian first ('fa'), switchable to English ('en')

  brand: {
    wordmark: "Kianabarnak",
    fullName: "Kianabarnak",
    portraitHero: "assets/images/portrait-cutout.png",
    portraitAbout: "assets/images/portrait-cutout.png",
  },

  contactInfo: {
    email: "mh.abarnak@gmail.com",
    locationEn: "Available Worldwide",
    locationFa: "آماده همکاری بین‌المللی",
    telegram: "Emc2_17", // Telegram username without @. Empty = no Telegram button.
    // Web app address of backend/order-form.gs. Empty = the form hands the message
    // to the visitor's own Telegram or email app instead of sending it.
    formEndpoint: "",
    socials: [
      { name: "Instagram", handle: "@kianabarnak", url: "https://instagram.com/kianabarnak" },
    ],
  },

  content: {
    en: {
      metaTitle: "Kianabarnak — Website Developer & Programmer",
      nav: {
        home: "Home",
        about: "About",
        projects: "Projects",
        skills: "Skills",
        journey: "Journey",
        contact: "Contact",
        cta: "Start a Project",
      },
      preloader: {
        status: "WELCOME",
      },
      hero: {
        availability: "Available for New Projects",
        sliderLabel: "FEATURED WORK",
        sliderLive: "Visit Live Site",
        introSmall: "Hi, I'm Kianabarnak.",
        headlineTop: "Website",
        headlineBottom: "Developer",
        tagline: "100% end-to-end website design, programming & complete launch — built to attract your clients.",
        ctaPrimary: "Start Your Website",
        ctaSecondary: "Explore Work",
        rightIntro:
          "I handle 100% of building a complete website — from standout design and interactive motion to clean code and fast performance.",
        rightLink: "More about me",
        pillars: [
          { num: "01", title: "Development", sub: "Modern & Responsive Web" },
          { num: "02", title: "UI/UX Design", sub: "Minimal Digital Interfaces" },
          { num: "03", title: "Artificial Intelligence", sub: "Smart Workflows & Tools" },
          { num: "04", title: "Creative Technology", sub: "Ideas to Real Products" },
        ],
      },
      about: {
        index: "01",
        label: "ABOUT ME",
        headline:
          "From first idea to final launch — 100% of designing, coding, and delivering a complete website is built directly by me.",
        paragraphs: [
          "I'm Kian (Kianabarnak) — a programmer and full website builder passionate about technology, clean code, and modern digital design.",
          "Every stage of a complete website — visual structure, interactive motion, responsive layout, programming, and final optimization — is implemented 100% hands-on by me.",
          "For me, programming isn't just writing code; it's solving real problems and turning ideas into fast, refined, production-ready websites.",
        ],
        photoCaption: "Kianabarnak // WEBSITE DEVELOPER",
        traitsLabel: "MINDSET & PRINCIPLES",
        traitsIntro:
          "Always curious about technology and computing — driven to learn, experiment, and build with intention.",
        traits: [
          { num: "01", title: "Creativity & Ideation", desc: "Turning raw concepts into clear, structured digital products." },
          { num: "02", title: "Relentless Curiosity", desc: "Continuously exploring emerging technologies and modern tools." },
          { num: "03", title: "Technical Problem Solving", desc: "Approaching complex engineering challenges with clarity and patience." },
          { num: "04", title: "Builder's Instinct", desc: "Driven by the process of shipping new, meaningful projects." },
          { num: "05", title: "Obsession With Detail", desc: "Precision in layout, motion, code quality, and final output." },
          { num: "06", title: "Modern Innovation", desc: "Leveraging contemporary workflows and AI tools thoughtfully." },
        ],
      },
      projects: {
        index: "02",
        label: "SELECTED PROJECTS",
        headline: "Live Websites I've Built",
        sub: "Real production websites designed, coded, and launched 100% end-to-end.",
        viewCase: "Inspect Project",
        placeholderBadge: "Live Website",
        modal: {
          category: "Discipline",
          status: "Status",
          stack: "Focus & Tools",
          overview: "Project Brief",
          note: "",
          liveBtn: "Visit Live Website ↗",
          codeBtn: "Request Similar Project",
          close: "Close",
        },
        categories: [
          { id: "all", label: "All Projects" },
          { id: "web", label: "Web Platforms" },
          { id: "ecommerce", label: "E-Commerce" },
        ],
        items: [
          {
            id: "proj-euroturk",
            num: "01",
            category: "web",
            categoryLabel: "Web Development",
            title: "EuroTurk Capital",
            subtitle: "Greece Real Estate & Golden Visa Platform — Bilingual, Interactive Calculator & AI Assistant",
            status: "Live Production Website",
            isReal: true,
            year: "2026",
            image: "assets/images/project-euroturk.jpg",
            imageSmall: "assets/images/project-euroturk-640.jpg",
            visualStyle: "editorial-web",
            tags: ["Full Website", "Bilingual FA/EN", "Comparison & Calculator", "AI Assistant"],
            description:
              "Complete end-to-end website for EuroTurk Capital — a Greek real estate and Golden Visa residency advisory platform featuring 100+ Athens property listings, project comparison, cost & yield calculator, and an integrated AI assistant.",
            liveUrl: "https://euroturkcapital.com/",
            codeUrl: "#contact",
          },
          {
            id: "proj-forsat",
            num: "02",
            category: "web",
            categoryLabel: "Web Development",
            title: "Forsat Istanbul",
            subtitle: "Istanbul Real Estate, Turkish Residency & Citizenship Investment Platform",
            status: "Live Production Website",
            isReal: true,
            year: "2026",
            image: "assets/images/project-forsat.jpg",
            imageSmall: "assets/images/project-forsat-640.jpg",
            visualStyle: "editorial-web",
            tags: ["Full Website", "Real Estate", "Citizenship Calculator", "Responsive UI"],
            description:
              "Complete Persian-language Istanbul real estate, residency, and Turkish citizenship-by-investment platform featuring developer-direct listings, interactive cost & citizenship calculator, legal pre-purchase verification, and consultation booking.",
            liveUrl: "https://forsatistanbul.github.io/",
            codeUrl: "#contact",
          },
          {
            id: "proj-jarahabzar",
            num: "03",
            category: "ecommerce",
            categoryLabel: "E-Commerce & Web",
            title: "Jarah Abzar Gharb",
            subtitle: "Online Medical, Orthopedic & Rehabilitation Equipment Store",
            status: "Live Production Website",
            isReal: true,
            year: "2026",
            image: "assets/images/project-jarahabzar.jpg",
            imageSmall: "assets/images/project-jarahabzar-640.jpg",
            visualStyle: "editorial-ui",
            tags: ["E-Commerce Store", "Medical Equipment", "Product Catalog", "Responsive UX"],
            description:
              "Full online store for Jarah Abzar Gharb specializing in medical, orthopedic, home healthcare, and rehabilitation equipment with categorized product shelves, featured brands, and smooth shopping navigation.",
            liveUrl: "https://jarahabzargharb.ir/",
            codeUrl: "#contact",
          },
        ],
      },
      showcase: {
        heading: "Websites I've Built",
        hint: "Drag the row, or click a site to bring it forward.",
        prev: "Site on the left",
        next: "Site on the right",
        unlock: "Unlock the projects",
        visit: "Visit live site ↗",
      },
      lab: {
        headline: "My Mini Lab",
        sub: "Three physics experiments built with code. Drag them, open them, feed them.",
        cradle: { title: "Newton's cradle", note: "Pull one ball back and let it go." },
        cat: {
          title: "Schrödinger's cat",
          note: "Is it awake or asleep? Nobody knows until you open the box.",
          unknown: "awake + asleep",
          awake: "Awake!",
          asleep: "Asleep",
        },
        hole: { title: "Black hole", note: "Click it and watch it swallow this section's words." },
      },
      skills: {
        index: "03",
        label: "SKILLS & EXPERTISE",
        headline: "What I Build",
        sub: "End-to-end digital products — websites, mobile apps, UI design, and AI systems built 100% hands-on.",
        disciplines: [
          {
            num: "01",
            icon: "web",
            title: "Full Website Development",
            desc: "100% end-to-end design, programming, motion, and launch of modern, fast, client-converting websites.",
            tools: ["100% End-to-End", "Modern CSS & JS", "3D Motion", "Speed & SEO", "Responsive"],
          },
          {
            num: "02",
            icon: "mobile",
            title: "Android & iOS App Development",
            desc: "Complete mobile application programming for Android and iPhone with smooth native-like UX and clean architecture.",
            tools: ["Android Apps", "iOS / iPhone", "Cross-Platform", "REST APIs", "App Performance"],
          },
          {
            num: "03",
            icon: "ui",
            title: "UI & Digital Design",
            desc: "Crafting visually striking, minimal, modern interfaces engineered for clarity, elegance, and high user trust.",
            tools: ["UI Design", "UX Flow", "Design Systems", "Micro-interactions", "Dark & Luxury UI"],
          },
          {
            num: "04",
            icon: "ai",
            title: "Artificial Intelligence",
            desc: "Building smart assistants, AI workflows, and intelligent product features integrated directly into websites and apps.",
            tools: ["AI Assistants", "Smart Workflows", "Automation", "LLM Integration", "Next-Gen Products"],
          },
        ],
      },
      journey: {
        index: "04",
        label: "EXPERIENCE & VISION",
        headline: "Trajectory & Goals",
        sub: "Where I am now, what is already online, and where I am heading.",
        goalManifesto:
          "My goal is to advance deeply in programming and information technology, sharpen my technical expertise, and build professional digital products that unite compelling design with rock-solid engineering — creating real value for people and businesses while expanding my work internationally.",
        timeline: [
          {
            period: "PRESENT // FOCUS",
            role: "Web Development & Digital Craft",
            org: "Independent Learning & Building",
            desc: "Designing and building modern, responsive web experiences while deepening foundations in programming, UI design, and contemporary AI tools.",
            editable: false,
          },
          {
            period: "2026 // LIVE WORK",
            role: "Three Real Websites Online",
            org: "EuroTurk Capital, Forsat Istanbul, Jarah Abzar Gharb",
            desc: "Two real estate and residency platforms and one medical equipment store, each designed, coded and launched end to end. All three are in the project slider above.",
            editable: false,
          },
          {
            period: "HORIZON // VISION",
            role: "High-Impact Products & Global Presence",
            org: "Long-Term Direction",
            desc: "Building technically powerful, visually unforgettable digital products that deliver real value to individuals and businesses on an international stage.",
            editable: false,
          },
        ],
      },
      contact: {
        index: "06",
        label: "CONTACT",
        headlineTop: "Let's build",
        headlineBottom: "something great",
        sub: "For collaborations, professional inquiries, project proposals, or exchanging ideas — reach out directly.",
        emailLabel: "DIRECT EMAIL",
        telegramBtn: "Message on Telegram",
        copyBtn: "Copy",
        copiedBtn: "Copied",
        socialLabel: "SOCIAL CHANNELS",
        form: {
          nameLabel: "Your Name",
          namePlaceholder: "Enter your name",
          emailLabel: "Email Address",
          emailPlaceholder: "you@domain.com",
          messageLabel: "Project or Idea",
          messagePlaceholder: "Tell me about what you want to build...",
          submitBtn: "Send Message",
          sending: "Sending…",
          sentTitle: "Message sent",
          sentText: "Thank you. I have your message and will reply by email.",
          readyTitle: "Your message is ready",
          readyText: "Choose how to send it. The text is already filled in, so you only need to press send.",
          failedTitle: "We couldn't confirm delivery",
          failedText: "Your text is still here. Please send it with one of these instead.",
          openTelegram: "Send on Telegram",
          openMailClient: "Send by email",
        },
      },
      footer: {
        tagline: "Kianabarnak — Full Website Design & Programming.",
        backToTop: "Back to top",
        rights: "All rights reserved.",
        madeBefore: "Crafted with",
        madeAfter: "by Kianabarnak",
      },
    },

    fa: {
      metaTitle: "Kianabarnak — برنامه‌نویس و سازنده کامل وب‌سایت",
      nav: {
        home: "خانه",
        about: "درباره من",
        projects: "نمونه‌کارها",
        skills: "مهارت‌ها",
        journey: "مسیر و اهداف",
        contact: "ارتباط",
        cta: "سفارش سایت",
      },
      preloader: {
        status: "خوش آمدید",
      },
      hero: {
        availability: "آماده پذیرش پروژه جدید",
        sliderLabel: "نمونه‌کارهای منتخب",
        sliderLive: "مشاهده سایت زنده",
        introSmall: "سلام، من کیان ابرناک هستم.",
        headlineTop: "برنامه‌نویس و",
        headlineBottom: "سازنده وب‌سایت",
        tagline: "پیاده‌سازی ۱۰۰٪ یک سایت کامل، مدرن و مشتری‌پسند؛ از طراحی تا کدنویسی و اجرا با خودم.",
        ctaPrimary: "سفارش پروژه شما",
        ctaSecondary: "مشاهده نمونه‌کارها",
        rightIntro:
          "برنامه‌نویس و سایت‌نویس؛ طراحی، کدنویسی، موشن و پیاده‌سازی صددرصدی یک وب‌سایت کامل از صفر تا صد توسط خودم انجام می‌شود.",
        rightLink: "بیشتر درباره من",
        pillars: [
          { num: "01", title: "توسعه وب", sub: "طراحی مدرن و واکنش‌گرا" },
          { num: "02", title: "طراحی UI/UX", sub: "رابط کاربری زیبا و ساده" },
          { num: "03", title: "هوش مصنوعی", sub: "ابزارهای هوشمند و مدرن" },
          { num: "04", title: "تکنولوژی خلاقانه", sub: "تبدیل ایده به محصول واقعی" },
        ],
      },
      about: {
        index: "01",
        label: "درباره من",
        headline:
          "پیاده‌سازی ۱۰۰٪ یک وب‌سایت کامل از ایده و طراحی تا کدنویسی تمیز و اجرای نهایی، تماماً توسط خودم انجام می‌شود.",
        paragraphs: [
          "من کیان ابرناک هستم؛ برنامه‌نویس و سایت‌نویس، علاقه‌مند به دنیای تکنولوژی، نرم‌افزار و طراحی دیجیتال مدرن.",
          "تمام مراحل ساخت یک وب‌سایت کامل — از طراحی رابط کاربری و تجربه کاربری تا برنامه‌نویسی، انیمیشن‌های مدرن، واکنش‌گرایی و بهینه‌سازی سرعت — را ۱۰۰٪ خودم پیاده‌سازی می‌کنم.",
          "برای من برنامه‌نویسی فقط نوشتن کد نیست؛ بلکه راهی برای حل مسئله، خلق ایده‌های جدید و تبدیل آن‌ها به وب‌سایت‌ها و محصولات دیجیتال واقعی و کاربردی است.",
        ],
        photoCaption: "کیان ابرناک // برنامه‌نویس و سایت‌نویس",
        traitsLabel: "علایق و شخصیت من",
        traitsIntro:
          "من به تکنولوژی و دنیای کامپیوتر علاقه دارم و همیشه دوست دارم چیزهای جدید یاد بگیرم و تجربه کنم.",
        traits: [
          { num: "01", title: "خلاقیت و ایده‌پردازی", desc: "علاقه به خلق ایده‌های تازه و تبدیل مفاهیم خام به محصول دیجیتال." },
          { num: "02", title: "کنجکاوی و یادگیری مداوم", desc: "پیگیری و یادگیری تکنولوژی‌ها و ابزارهای مدرن دنیای وب و نرم‌افزار." },
          { num: "03", title: "حل مسائل و چالش‌های فنی", desc: "لذت از تحلیل مسائل پیچیده و پیدا کردن راه‌حل‌های دقیق و مهندسی." },
          { num: "04", title: "علاقه به ساخت پروژه‌های جدید", desc: "انگیزه همیشگی برای شروع و به ثمر رساندن پروژه‌های کاربردی." },
          { num: "05", title: "توجه به جزئیات و کیفیت", desc: "وسواس حرفه‌ای روی زیبایی خروجی، نظم کد و تجربه کاربری." },
          { num: "06", title: "نوآوری و ابزارهای مدرن", desc: "استفاده هوشمندانه از فناوری‌های روز برای خلق کیفیت بالاتر." },
        ],
      },
      projects: {
        index: "02",
        label: "نمونه‌کارها",
        headline: "پروژه‌های واقعی و آنلاین من",
        sub: "وب‌سایت‌های واقعی که به‌صورت ۱۰۰٪ از طراحی تا کدنویسی و اجرا توسط کیان ابرناک پیاده‌سازی شده‌اند.",
        viewCase: "مشاهده جزئیات",
        placeholderBadge: "پروژه واقعی",
        modal: {
          category: "دسته‌بندی",
          status: "وضعیت",
          stack: "تمرکز و ابزارها",
          overview: "معرفی پروژه",
          note: "",
          liveBtn: "مشاهده سایت زنده ↗",
          codeBtn: "سفارش پروژه مشابه",
          close: "بستن",
        },
        categories: [
          { id: "all", label: "همه پروژه‌ها" },
          { id: "web", label: "پلتفرم‌های وب" },
          { id: "ecommerce", label: "فروشگاه اینترنتی" },
        ],
        items: [
          {
            id: "proj-euroturk",
            num: "01",
            category: "web",
            categoryLabel: "طراحی و توسعه وب‌سایت",
            title: "EuroTurk Capital",
            subtitle: "پلتفرم جامع اقامت و املاک یونان — دوزبانه، مقایسه پروژه‌ها، ماشین‌حساب و دستیار هوشمند",
            status: "پروژه واقعی · آنلاین",
            isReal: true,
            year: "2026",
            image: "assets/images/project-euroturk.jpg",
            imageSmall: "assets/images/project-euroturk-640.jpg",
            visualStyle: "editorial-web",
            tags: ["پیاده‌سازی کامل سایت", "دوزبانه FA/EN", "مقایسه و ماشین‌حساب", "دستیار هوشمند AI"],
            description:
              "وب‌سایت کامل و آنلاین EuroTurk Capital در حوزه مشاوره اقامت گلدن ویزا و املاک آتن و یونان؛ شامل نمایش بیش از ۱۰۰ پروژه، فیلترهای پیشرفته، مقایسه همزمان پروژه‌ها، ماشین‌حساب هزینه و سود و دستیار هوشمند.",
            liveUrl: "https://euroturkcapital.com/",
            codeUrl: "#contact",
          },
          {
            id: "proj-forsat",
            num: "02",
            category: "web",
            categoryLabel: "طراحی و توسعه وب‌سایت",
            title: "فرصت استانبول | Forsat Istanbul",
            subtitle: "پلتفرم خرید ملک، اقامت و شهروندی ترکیه — ماشین‌حساب هزینه‌ها و مشاوره مستقیم",
            status: "پروژه واقعی · آنلاین",
            isReal: true,
            year: "2026",
            image: "assets/images/project-forsat.jpg",
            imageSmall: "assets/images/project-forsat-640.jpg",
            visualStyle: "editorial-web",
            tags: ["پیاده‌سازی کامل سایت", "املاک استانبول", "ماشین‌حساب شهروندی", "طراحی واکنش‌گرا"],
            description:
              "وب‌سایت جامع «فرصت استانبول» در حوزه خرید ملک، اقامت و اخذ پاسپورت ترکیه؛ شامل معرفی مستقیم پروژه‌های سازندگان، ماشین‌حساب هزینه و شهروندی، بررسی حقوقی پیش از خرید و ثبت مشاوره.",
            liveUrl: "https://forsatistanbul.github.io/",
            codeUrl: "#contact",
          },
          {
            id: "proj-jarahabzar",
            num: "03",
            category: "ecommerce",
            categoryLabel: "فروشگاه اینترنتی و وب",
            title: "جراح ابزار غرب | Jarah Abzar Gharb",
            subtitle: "فروشگاه آنلاین تجهیزات پزشکی، ارتوپدی، توانبخشی و مراقبت خانگی",
            status: "پروژه واقعی · آنلاین",
            isReal: true,
            year: "2026",
            image: "assets/images/project-jarahabzar.jpg",
            imageSmall: "assets/images/project-jarahabzar-640.jpg",
            visualStyle: "editorial-ui",
            tags: ["فروشگاه اینترنتی", "تجهیزات پزشکی", "دسته‌بندی محصولات", "تجربه کاربری روان"],
            description:
              "فروشگاه اینترنتی تخصصی «جراح ابزار غرب» برای عرضه تجهیزات پزشکی، ارتوپدی، توانبخشی و مراقبت‌های خانگی با نمایش محصولات جدید، پرفروش، برندهای معتبر و جستجوی سریع.",
            liveUrl: "https://jarahabzargharb.ir/",
            codeUrl: "#contact",
          },
        ],
      },
      showcase: {
        heading: "وب‌سایت‌هایی که ساخته‌ام",
        hint: "ردیف را بکشید یا روی هر سایت کلیک کنید تا جلو بیاید.",
        prev: "سایت سمت چپ",
        next: "سایت سمت راست",
        unlock: "باز کردن قفل پروژه‌ها",
        visit: "مشاهده سایت زنده ↗",
      },
      lab: {
        headline: "آزمایشگاه کوچک من",
        sub: "سه آزمایش فیزیک که با کد ساخته شده‌اند. بکشید، باز کنید و امتحان کنید.",
        cradle: { title: "گهوارهٔ نیوتن", note: "یکی از گوی‌ها را عقب بکشید و رها کنید." },
        cat: {
          title: "گربهٔ شرودینگر",
          note: "بیدار است یا خواب؟ تا در جعبه را باز نکنید معلوم نمی‌شود.",
          unknown: "هم بیدار، هم خواب",
          awake: "بیدار است!",
          asleep: "خواب است",
        },
        hole: { title: "سیاه‌چاله", note: "رویش کلیک کنید تا کلمه‌های این بخش را ببلعد." },
      },
      skills: {
        index: "03",
        label: "زمینه‌های فعالیت",
        headline: "حوزه‌های تمرکز من",
        sub: "پیاده‌سازی کامل و ۱۰۰٪ وب‌سایت، اپلیکیشن موبایل (اندروید و آیفون)، طراحی رابط کاربری و هوش مصنوعی.",
        disciplines: [
          {
            num: "01",
            icon: "web",
            title: "طراحی و پیاده‌سازی کامل وب‌سایت",
            desc: "پیاده‌سازی صددرصدی یک وب‌سایت کامل و مدرن — از ایده‌پردازی و طراحی تا کدنویسی، موشن، سئو و اجرای نهایی تماماً با خودم.",
            tools: ["۱۰۰٪ پیاده‌سازی کامل", "وب‌سایت اختصاصی", "موشن و سه‌بعدی", "واکنش‌گرا", "سرعت بالا"],
          },
          {
            num: "02",
            icon: "mobile",
            title: "برنامه‌نویسی اپلیکیشن اندروید و آیفون",
            desc: "طراحی و برنامه‌نویسی کامل اپلیکیشن‌های موبایل برای اندروید و iOS (آیفون) با رابط کاربری روان، سریع و استاندارد.",
            tools: ["اپلیکیشن اندروید", "اپلیکیشن آیفون (iOS)", "معماری تمیز", "اتصال به API", "عملکرد روان"],
          },
          {
            num: "03",
            icon: "ui",
            title: "طراحی رابط کاربری و UX",
            desc: "طراحی رابط‌های کاربری چشم‌نواز، مدرن، ساده و کاربرپسند که برند شما را متمایز کرده و مشتری را جذب می‌کند.",
            tools: ["طراحی UI مدرن", "تجربه کاربری (UX)", "دیزاین سیستم", "تایپوگرافی دقیق", "میکروتعامل‌ها"],
          },
          {
            num: "04",
            icon: "ai",
            title: "هوش مصنوعی و سیستم‌های هوشمند",
            desc: "استفاده از هوش مصنوعی، ساخت دستیارهای هوشمند و اتوماسیون برای خلق محصولات دیجیتال هوشمند و متمایز.",
            tools: ["دستیار هوشمند AI", "اتوماسیون هوشمند", "یکپارچه‌سازی در وب و اپ", "ایده‌پردازی هوشمند", "نوآوری"],
          },
        ],
      },
      journey: {
        index: "04",
        label: "اهداف و مسیر من",
        headline: "چشم‌انداز و مسیر رشد",
        sub: "الان کجا هستم، چه چیزهایی آنلاین شده و به کدام سمت می‌روم.",
        goalManifesto:
          "هدف من پیشرفت در دنیای برنامه‌نویسی و فناوری اطلاعات، توسعه مهارت‌های تخصصی و ساخت پروژه‌های دیجیتال حرفه‌ای است. دوست دارم در آینده پروژه‌هایی خلق کنم که علاوه بر طراحی جذاب، از نظر فنی قدرتمند باشند و بتوانند برای افراد و کسب‌وکارها ارزش واقعی ایجاد کنند؛ و فعالیت حرفه‌ای خود را در فضای بین‌المللی گسترش دهم.",
        timeline: [
          {
            period: "اکنون // تمرکز اصلی",
            role: "توسعه وب و طراحی دیجیتال",
            org: "یادگیری تخصصی و ساخت پروژه",
            desc: "طراحی و پیاده‌سازی وب‌سایت‌های مدرن و واکنش‌گرا، تقویت مهارت‌های برنامه‌نویسی و بهره‌گیری از ابزارهای هوش مصنوعی.",
            editable: false,
          },
          {
            period: "۲۰۲۶ // کارهای آنلاین",
            role: "سه وب‌سایت واقعی و آنلاین",
            org: "EuroTurk Capital، فرصت استانبول، جراح ابزار غرب",
            desc: "دو پلتفرم املاک و اقامت و یک فروشگاه تجهیزات پزشکی، که طراحی، کدنویسی و اجرای هر سه را کامل خودم انجام داده‌ام. هر سه را در اسلاید پروژه‌ها می‌بینید.",
            editable: false,
          },
          {
            period: "آینده // چشم‌انداز",
            role: "خلق محصولات اثرگذار در سطح بین‌المللی",
            org: "مسیر بلندمدت حرفه‌ای",
            desc: "ساخت محصولات دیجیتال قدرتمند از نظر فنی و جذاب از نظر طراحی که برای افراد و کسب‌وکارها در سطح جهانی ارزش واقعی خلق کنند.",
            editable: false,
          },
        ],
      },
      contact: {
        index: "06",
        label: "ارتباط با من",
        headlineTop: "بیایید چیزی",
        headlineBottom: "فوق‌العاده بسازیم",
        sub: "برای همکاری، ارتباط کاری، پیشنهاد پروژه یا تبادل ایده می‌توانی از راه‌های ارتباطی زیر با من در تماس باشی.",
        emailLabel: "ایمیل مستقیم",
        telegramBtn: "پیام در تلگرام",
        copyBtn: "کپی",
        copiedBtn: "کپی شد",
        socialLabel: "شبکه‌های ارتباطی",
        form: {
          nameLabel: "نام شما",
          namePlaceholder: "نام و نام خانوادگی",
          emailLabel: "ایمیل",
          emailPlaceholder: "you@domain.com",
          messageLabel: "پیام یا پیشنهاد پروژه",
          messagePlaceholder: "در مورد ایده یا پروژه خود بنویسید...",
          submitBtn: "ارسال پیام",
          sending: "در حال ارسال…",
          sentTitle: "پیام شما ارسال شد",
          sentText: "ممنون از پیام شما. پیام به دستم رسید و از طریق ایمیل پاسخ می‌دهم.",
          readyTitle: "پیام شما آماده است",
          readyText: "راه ارسال را انتخاب کنید. متن از قبل نوشته شده و فقط باید دکمه ارسال را بزنید.",
          failedTitle: "ارسال پیام تأیید نشد",
          failedText: "متن شما همین‌جا محفوظ است. لطفاً آن را از یکی از این راه‌ها بفرستید.",
          openTelegram: "ارسال در تلگرام",
          openMailClient: "ارسال با ایمیل",
        },
      },
      footer: {
        tagline: "کیان ابرناک — برنامه‌نویس و سازنده کامل وب‌سایت",
        backToTop: "بازگشت به بالا",
        rights: "تمامی حقوق محفوظ است.",
        madeBefore: "ساخته شده با",
        madeAfter: "توسط کیان ابرناک",
      },
    },
  },

  // ==========================================================================
  // SITE UPDATES & CHANGELOG FEED (Editable — newest item first!)
  // Every time you add a new item with a new `id`, the bell automatically lights up!
  // ==========================================================================
  updates: [
    {
      id: "upd-62",
      version: "v6.2",
      tag: { fa: "جدید", en: "NEW" },
      date: { fa: "آخرین آپدیت", en: "Latest Release" },
      title: {
        fa: "پیش‌نمایش سبک‌ها در برآورد قیمت",
        en: "Style Previews in the Estimate",
      },
      summary: {
        fa: "ببینید هر سبک طراحی چه حال‌وهوایی دارد و بعد انتخاب کنید. قیمت‌ها هم پایین‌تر آمده‌اند.",
        en: "See how each design style feels, then choose. Prices are lower too.",
      },
      highlights: {
        fa: [
          "۴۸ نوع سایت در ۹ دسته",
          "۱۲ سبک طراحی، از مرتب و استاندارد تا سینمایی",
          "پیدا کردن سبک از روی حسی که می‌خواهید",
        ],
        en: [
          "48 types of site in 9 categories",
          "12 design styles, from clean and standard to cinematic",
          "Find a style by the feeling you want",
        ],
      },
    },
    {
      id: "upd-61",
      version: "v6.1",
      tag: { fa: "جدید", en: "NEW" },
      date: { fa: "آپدیت قبلی", en: "Previous" },
      title: {
        fa: "برآورد آنلاین قیمت سایت",
        en: "Online Website Price Estimate",
      },
      summary: {
        fa: "نوع سایت و امکانات را انتخاب کنید و همان لحظه ببینید ساخت آن حدوداً چقدر هزینه و زمان می‌برد.",
        en: "Pick a type of site and its features, and see roughly what it costs and how long it takes.",
      },
      highlights: {
        fa: [
          "۱۹ نوع سایت در ۶ دسته و ۳۷ امکان قابل انتخاب",
          "پیش‌نمایش زنده سایتی که می‌سازید",
          "فرستادن خلاصه انتخاب‌ها به فرم سفارش",
        ],
        en: [
          "19 types of site in 6 categories and 37 optional features",
          "A live preview of the site you are putting together",
          "Send your choices straight to the order form",
        ],
      },
    },
    {
      id: "upd-60",
      version: "v6.0",
      tag: { fa: "جدید", en: "NEW" },
      date: { fa: "آپدیت قبلی", en: "Previous" },
      title: {
        fa: "اسلاید سه‌بعدی پروژه‌ها و آزمایشگاه کوچک",
        en: "3D Project Slider & Mini Lab",
      },
      summary: {
        fa: "پروژه‌ها حالا در یک ردیف سه‌بعدی نرم و بی‌پایان دیده می‌شوند و سه آزمایش فیزیک تعاملی به سایت اضافه شده است.",
        en: "Projects now glide past in a smooth, endless 3D row, and three interactive physics experiments have joined the site.",
      },
      highlights: {
        fa: [
          "اسلاید پروژه‌ها با حرکت نرم و کشیدن با موس یا انگشت، پشت قفل </>",
          "گهوارهٔ نیوتن، گربهٔ شرودینگر و سیاه‌چاله‌ای که کلمه‌ها را می‌بلعد",
        ],
        en: [
          "A project slider with soft motion and mouse or finger dragging, behind the </> padlock",
          "Newton's cradle, Schrödinger's cat and a black hole that swallows words",
        ],
      },
    },
    {
      id: "upd-52",
      version: "v5.2",
      tag: { fa: "امکانات", en: "FEATURES" },
      date: { fa: "آپدیت قبلی", en: "Previous" },
      title: {
        fa: "بهینه‌سازی عمیق سرعت، رفع کامل پرش اسکرول و ارتقای گرافیک قفل",
        en: "Deep Speed Optimization, Zero-Jump Scroll & Upgraded 3D Lock",
      },
      summary: {
        fa: "سایت برای اجرای روان روی همه دستگاه‌ها (حتی اندروید و سیستم‌های با رم ۴ و ۸ گیگ) بهینه‌سازی شد، پرش‌های اسکرول کامل حذف شدند و گرافیک قفل سه‌بعدی و مدار اتمی ارتقا یافت.",
        en: "Deeply optimized for silky performance even on 4GB/8GB Android and budget devices, eliminated all scroll jumps, and upgraded the 3D </> padlock and SVG quantum atom.",
      },
      highlights: {
        fa: [
          "ارتقای قفل سه‌بعدی </> با انعکاس نور متحرک، حلقه رمز چرخان و کریستال‌های قرمز",
          "بهینه‌سازی مصرف رم و GPU (حلقه‌های هوشمند، کش محاسبات اسکرول و CSS Containment)",
          "حذف کامل پرش بخش «درباره من» و ارتقای مدار اتمی به نسخه SVG با الکترون گرد",
        ],
        en: [
          "Upgraded 3D </> padlock with metallic sheen sweep, rotating dial & crimson shards",
          "Major RAM & GPU optimization (on-demand RAF, cached scroll metrics & CSS containment)",
          "Zero-jump scrolling across all sections & crisp round-electron SVG atom",
        ],
      },
    },
    {
      id: "upd-44",
      version: "v4.4",
      tag: { fa: "گرافیک", en: "DESIGN" },
      date: { fa: "آپدیت قبلی", en: "Previous" },
      title: {
        fa: "قفل کدنویسی سه‌بعدی </> با دستور زنده unlock(projects)",
        en: "3D </> Developer Padlock with Live unlock(projects)",
      },
      summary: {
        fa: "جایگزینی صندوقچه‌ها با قفل فولادی و سایبری مخصوص برنامه‌نویسان: با اسکرول، دستور unlock(projects) و deploy(portfolio) زنده تایپ می‌شود، قفل باز می‌شود و پروژه‌ها یکی‌یکی رونمایی می‌شوند.",
        en: "Replaced chests with brushed-steel & cyber </> developer padlocks: scrolling live-types unlock(projects) & deploy(portfolio), pops the chrome shackle open, and launches each project into place.",
      },
      highlights: {
        fa: [
          "قفل سه‌بعدی کروم و تیتانیوم با نماد حکاکی‌شده نورانی </>",
          "تایپ زنده دستور unlock(projects) و deploy(portfolio) همگام با اسکرول",
          "حلقه‌های انرژی قرمز، کدهای معلق پس‌زمینه و توقف چسبنده در دسکتاپ و گوشی",
        ],
        en: [
          "3D chrome-steel padlock with glowing carved </> emblem",
          "Live scroll-synced terminal typing of unlock(projects) & deploy(portfolio)",
          "Concentric crimson energy rings & smooth one-way sticky reveal",
        ],
      },
    },
    {
      id: "upd-39",
      version: "v3.9",
      tag: { fa: "جدید", en: "NEW" },
      date: { fa: "آخرین آپدیت", en: "Latest Release" },
      title: {
        fa: "پنل اعلانات و اطلاع‌رسانی زنده سایت",
        en: "Live Site Notifications & Changelog Panel",
      },
      summary: {
        fa: "زنگوله اعلانات به هدر سایت اضافه شد تا از این پس همه آپدیت‌ها، قابلیت‌های تازه و پروژه‌های جدید به صورت منظم و پشت سر هم اینجا اطلاع‌رسانی شوند.",
        en: "Added a luxury notification bell and changelog drawer to the navbar so every new feature, visual upgrade, and project launch is announced chronologically.",
      },
      highlights: {
        fa: [
          "نمایش نشانگر هوشمند برای آپدیت‌های خوانده‌نشده",
          "ثبت تاریخچه کامل تغییرات سایت به ترتیب از جدید به قدیم",
          "مخفی شدن نشانگر پیش‌فرض ویندوز و نمایش کامل نشانگر اختصاصی سایت",
        ],
        en: [
          "Smart unread indicator badge whenever a new update ships",
          "Chronological history of all site improvements",
          "Default OS pointer hidden so only the custom luxury cursor appears",
        ],
      },
    },
    {
      id: "upd-38",
      version: "v3.8",
      tag: { fa: "گرافیک و تعامل", en: "3D & INTERACTION" },
      date: { fa: "آپدیت اخیر", en: "Recent" },
      title: {
        fa: "صندوقچه‌های سه‌بعدی، لوگوی ka_ و دنیای تعاملی E = mc²",
        en: "3D Treasure Chests, ka_ Brand Logo & E = mc² Playground",
      },
      summary: {
        fa: "دو صندوقچه سه‌بعدی با طراحی کاملاً متفاوت (صندوقچه گنج سلطنتی + گاوصندوق تیتانیومی سایبری) برای رونمایی پروژه‌ها، همراه با لوگوی اختصاصی ka_ و المان‌های بازیگوش E = mc²، </> و چشم‌های هوشمند اضافه شد.",
        en: "Launched two distinct 3D SVG chests (Royal Obsidian Chest + Armored Cyber Vault) for scroll-driven project reveals, alongside the new interactive ka_ logo and playable E = mc², </>, and tracking eyes.",
      },
      highlights: {
        fa: [
          "باز شدن آرام صندوقچه با اسکرول و قفل ماندن پس از رونمایی کامل",
          "المان‌های معلق E = mc²، </>، مدار اتمی و چشم‌های قابل کشیدن و بازی",
          "چیدمان بهینه‌شده و بدون همپوشانی در نسخه گوشی و دسکتاپ",
        ],
        en: [
          "Smooth one-way scroll-driven unboxing that stays open once revealed",
          "Draggable elastic E = mc², </>, atomic orbit, and playful eyes",
          "Clean zero-overlap composition on both mobile and desktop",
        ],
      },
    },
    {
      id: "upd-37",
      version: "v3.7",
      tag: { fa: "امکانات", en: "FEATURES" },
      date: { fa: "آپدیت قبلی", en: "Earlier" },
      title: {
        fa: "صفحه لودینگ سینمایی ۳ مرحله‌ای و شمارنده جهانی لایک",
        en: "3-Beat Cinematic Preloader & Global Shared Like Counter",
      },
      summary: {
        fa: "لودینگ ورودی سایت با نمایش مرحله‌ای لوگوی ka_، نام kianabarnak و خوش‌آمدید بازطراحی شد و دکمه قلب فوتر به شمارنده جهانی همه بازدیدکنندگان متصل شد.",
        en: "Redesigned the entrance preloader into a 3-beat ka_ sequence and upgraded the footer heart button into a live global shared like counter.",
      },
      highlights: {
        fa: [
          "موشن ۳ مرحله‌ای لوگو، نام برند و خوش‌آمدید با نوار لیزری قرمز",
          "شمارنده اشتراکی لایک‌ها برای نمایش مجموع واقعی همه بازدیدکننده‌ها",
        ],
        en: [
          "Staged ka_ logo, kianabarnak wordmark, and welcome beam animation",
          "Shared global heart counter reflecting total likes from all visitors",
        ],
      },
    },
    {
      id: "upd-35",
      version: "v3.5",
      tag: { fa: "نمونه‌کارها", en: "PORTFOLIO" },
      date: { fa: "پروژه‌ها", en: "Projects" },
      title: {
        fa: "انتشار ۳ پروژه واقعی و زنده در نمایشگر سه‌بعدی",
        en: "3 Live Real-World Projects in 3D Coverflow Showcase",
      },
      summary: {
        fa: "سه وب‌سایت زنده EuroTurk Capital، فرصت استانبول و جراح ابزار غرب با پیش‌نمایش واقعی و قابلیت درگ نرم در سایت منتشر شدند.",
        en: "Published EuroTurk Capital, Forsat Istanbul, and Jarah Abzar Gharb with live previews and silky drag-to-browse 3D cards.",
      },
      highlights: {
        fa: [
          "پلتفرم املاک و اقامت یونان — EuroTurk Capital",
          "پلتفرم جامع اقامت و املاک ترکیه — فرصت استانبول",
          "فروشگاه تخصصی تجهیزات — جراح ابزار غرب",
        ],
        en: [
          "Greece Residency & Real Estate — EuroTurk Capital",
          "Turkey Residency & Property — Forsat Istanbul",
          "Specialized E-Commerce Store — Jarah Abzar Gharb",
        ],
      },
    },
  ],
};
