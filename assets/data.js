// ===============================
//  بيانات الموقع — عدّل هنا بس
// ===============================
// video: رابط يوتيوب للشرح (اتركه فاضي "" إذا ما فيه فيديو)
// tag: نص الشارة الصغيرة، tagType: free | paid | (فاضي)

window.DZD = {
  store: "https://dzd-tv.com",
  whatsapp: "https://wa.me/966547293316",
  telegram: "https://t.me/DZDSTORE",

  devices: [
    { id: "tv",      label: "شاشة تلفزيون",       hint: "سامسونج، إل جي، هايسنس، سوني، TCL" },
    { id: "android", label: "جوال أو تابلت أندرويد", hint: "وأجهزة Android TV والبوكس" },
    { id: "apple",   label: "آيفون أو آيباد",      hint: "وأجهزة ماك" },
    { id: "pc",      label: "كمبيوتر ويندوز",      hint: "لابتوب أو كمبيوتر مكتبي" }
  ],

  // دليل ماركات الشاشات: كل ماركة توديك لأي قسم
  tvBrands: [
    { name: "سامسونج",        os: "Tizen",      go: "samsung" },
    { name: "إل جي",          os: "webOS",      go: "lg" },
    { name: "هايسنس",         os: "VIDAA",      go: "lg" },
    { name: "سوني / TCL",     os: "Android TV", go: "android" },
    { name: "أجهزة أندرويد بوكس", os: "Android", go: "android" }
  ],

  sections: [
    {
      id: "samsung", device: "tv", eyebrow: "SAMSUNG · TIZEN",
      title: "شاشات سامسونج", sub: "حمّل التطبيق من متجر التطبيقات في الشاشة",
      apps: [
        { name: "0Player", tag: "مجاني", tagType: "free",
          desc: "تطبيق تشغيل مجاني، تفعّله من موقعه الرسمي ثم تدخل بيانات اشتراكك.",
          buttons: [{ label: "موقع التفعيل", url: "https://0player.com" }], video: "" },
        { name: "BOB Player", tag: "يحتاج اشتراك", tagType: "paid",
          desc: "تطبيق مستقر على الشاشات الذكية، يحتاج تفعيل مدفوع تقدر تشتريه من متجرنا.",
          buttons: [{ label: "اشترك في BOB Player", url: "https://dzd-tv.com/bob-player-%D8%AA%D8%B7%D8%A8%D9%8A%D9%82/p1895266633" }], video: "" }
      ]
    },
    {
      id: "lg", device: "tv", eyebrow: "LG · HISENSE",
      title: "شاشات إل جي وهايسنس", sub: "حمّل التطبيق من متجر التطبيقات في الشاشة",
      apps: [
        { name: "0Player", tag: "مجاني", tagType: "free",
          desc: "تطبيق تشغيل مجاني، تفعّله من موقعه الرسمي ثم تدخل بيانات اشتراكك.",
          buttons: [{ label: "موقع التفعيل", url: "https://0player.com" }], video: "" },
        { name: "BOB Player", tag: "يحتاج اشتراك", tagType: "paid",
          desc: "تطبيق مستقر على الشاشات الذكية، يحتاج تفعيل مدفوع تقدر تشتريه من متجرنا.",
          buttons: [{ label: "اشترك في BOB Player", url: "https://dzd-tv.com/bob-player-%D8%AA%D8%B7%D8%A8%D9%8A%D9%82/p1895266633" }], video: "" }
      ]
    },
    {
      id: "android", device: "android", eyebrow: "ANDROID",
      title: "أجهزة أندرويد", sub: "الجوالات، التابلت، شاشات Android TV وأجهزة البوكس",
      apps: [
        { name: "NEXT+", tag: "أندرويد",
          desc: "التطبيق الأساسي لأجهزة أندرويد، متوفر في Google Play.",
          buttons: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.code.next" }], video: "" },
        { name: "CASTORA", tag: "أندرويد",
          desc: "تطبيق بديل لأجهزة أندرويد، متوفر في Google Play.",
          buttons: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.codemaster.castora" }], video: "" },
        { name: "Downloader", tag: "للشاشات والبوكس",
          desc: "لتحميل التطبيقات على شاشات Android TV وأجهزة البوكس اللي ما فيها التطبيق في المتجر.",
          buttons: [{ label: "Google Play", url: "https://play.google.com/store/apps/details/Downloader_by_AFTVnews?id=com.esaba.downloader&hl=ar" }], video: "" }
      ]
    },
    {
      id: "apple", device: "apple", eyebrow: "APPLE",
      title: "آيفون، آيباد وماك", sub: "التطبيق من App Store مباشرة",
      apps: [
        { name: "VAR Player", tag: "iPhone · iPad · Mac",
          desc: "حمّله من App Store، وأدخل بيانات اشتراكك اللي توصلك بعد الطلب.",
          buttons: [{ label: "App Store", url: "https://apps.apple.com/sa/app/var-player-unlock-your-world/id6477530321?l=ar" }], video: "" }
      ]
    },
    {
      id: "pc", device: "pc", eyebrow: "WINDOWS",
      title: "كمبيوتر ويندوز", sub: "تحميل مباشر لملف التثبيت",
      apps: [
        { name: "IPlay Hub", tag: "ويندوز",
          desc: "تطبيق ويندوز لتشغيل اشتراكك على الكمبيوتر واللابتوب.",
          buttons: [{ label: "تحميل IPlay Hub", url: "https://apks.splayer.in/windows/iplay.exe" }], video: "",
          steps: ["حمّل ملف التثبيت من الزر", "افتح الملف واضغط تثبيت",
                  "إذا ظهر تحذير من ويندوز اضغط «مزيد من المعلومات» ثم «تشغيل على أي حال»",
                  "افتح التطبيق وأدخل بيانات اشتراكك"] },
        { name: "NEXT+", tag: "ويندوز",
          desc: "نسخة ويندوز من تطبيق NEXT+.",
          buttons: [{ label: "تحميل NEXT+", url: "https://apks.splayer.in/windows/next.exe" }], video: "" }
      ]
    }
  ],

  speeds: [
    { label: "SD", value: "30 – 40 ميقا" },
    { label: "HD / FHD", value: "40 – 50 ميقا" },
    { label: "جودة عالية", value: "50+ ميقا" }
  ],

  faq: [
    { q: "التطبيق ما يفتح أو يطلع خطأ", a: "تأكد إن بيانات الاشتراك مكتوبة صح بدون مسافات، وجرّب تحذف التطبيق وتنزله من جديد. إذا استمرت المشكلة راسلنا." },
    { q: "فيه تقطيع أو تعليق", a: "افحص سرعة الإنترنت من الزر فوق. إذا كانت أقل من المطلوب، قرّب الجهاز من الراوتر أو استخدم كيبل، وأعد تشغيل الراوتر." },
    { q: "وين ألقى رقم السيرفر؟", a: "يوصلك مع بيانات الاشتراك بعد إتمام الطلب. إذا ما لقيته راسلنا ونرسله لك." },
    { q: "ليه بعض التطبيقات تحتاج اشتراك؟", a: "بعض التطبيقات مثل BOB Player تحتاج تفعيل مدفوع من الشركة المطورة لها، وهذا منفصل عن اشتراكك." }
  ]
};
