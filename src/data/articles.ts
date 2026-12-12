/**
 * Articles content model — kept fully separate from UI so it can later be
 * served from a CMS or admin panel without touching components.
 * Dates are real publication dates assigned at authoring time (ISO 8601).
 * Reading time is computed from actual word counts (see readingTime()).
 */

export type Block =
  | { t: "lead"; x: string }
  | { t: "h2"; id: string; x: string }
  | { t: "h3"; x: string }
  | { t: "p"; x: string }
  | { t: "list"; items: string[] }
  | { t: "code"; x: string }
  | { t: "note"; title: string; x: string }
  | { t: "quote"; x: string };

export type CoverArt = "backtest" | "risk" | "pine";

export interface ArticleLang {
  title: string;
  excerpt: string;
  blocks: Block[];
}

export interface Article {
  slug: string;
  dateISO: string;
  updatedISO: string;
  category: { fa: string; en: string };
  cover: CoverArt;
  fa: ArticleLang;
  en: ArticleLang;
}

export const articles: Article[] = [
  /* --------------------------- Article 01 — backtest --------------------------- */
  {
    slug: "evaluating-trading-strategies",
    dateISO: "2025-11-18",
    updatedISO: "2025-11-18",
    category: { fa: "استراتژی معاملاتی", en: "Trading Strategy" },
    cover: "backtest",
    fa: {
      title: "چگونه یک استراتژی معاملاتی را ارزیابی کنیم؟ از بک‌تست تا اجرای واقعی",
      excerpt:
        "هر استراتژی قبل از اینکه سرمایه‌ای به آن اعتماد شود، باید از یک مسیر ارزیابی شفاف عبور کند؛ از تعریف دقیق قواعد تا بک‌تست، آزمون روی داده‌های جدید و اجرای آزمایشی.",
      blocks: [
        { t: "lead", x: "بیشتر استراتژی‌های معاملاتی روی کاغذ عالی به‌نظر می‌رسند. تفاوت یک ارزیابی حرفه‌ای با یک امید صرف، در این است که قواعد دقیقاً تعریف شده باشند، داده‌ها قابل اعتماد باشند و نتایج با معیارهای درست خوانده شوند — نه با احساسات." },
        { t: "h2", id: "what-is-strategy", x: "استراتژی معاملاتی دقیقاً چیست؟" },
        { t: "p", x: "استراتژی معاملاتی یک مجموعه‌قاعده‌ی مشخص و قابل تکرار است: چه زمانی وارد شوید، چه زمانی خارج شوید، با چه حجمی معامله کنید و در چه شرایطی اصلاً معامله نکنید. اگر قواعد آن‌قدر دقیق نباشند که یک نفر دیگر (یا یک برنامه) بتواند بدون تفسیر شخصی آن را اجرا کند، هنوز استراتژی ندارید؛ یک ایده دارید." },
        { t: "p", x: "این دقت در تعریف، پیش‌نیاز هر ارزیابی است. بک‌تست روی یک ایده‌ی مبهم، فقط یک تصویر زیبا از گذشته می‌سازد که در آینده تکرار نمی‌شود." },
        { t: "h2", id: "backtest-vs-live", x: "بک‌تست؛ اولین آزمون، نه آخرین" },
        { t: "p", x: "بک‌تست یعنی اجرای قواعد استراتژی روی داده‌های تاریخی برای دیدن عملکرد احتمالی. بک‌تست ابزار ارزشمندی است، اما باید جایگاهش را درست فهمید: بک‌تست به ما می‌گوید استراتژی در گذشته چه می‌کرد؛ نه اینکه در آینده چه خواهد کرد." },
        { t: "p", x: "تفاوت بنیادین بک‌تست با معاملات زنده در چند نکته است: در بازار واقعی سفارش‌ها با لغزش (Slippage) اجرا می‌شوند، کارمزد و اسپرد واقعی وجود دارد، نقدشوندگی همیشه در دسترس نیست و مهم‌تر از همه، روان معامله‌گر در معاملات واقعی وارد معادله می‌شود. خروجی بک‌تست باید بعد از کسر واقع‌بینانه‌ی این هزینه‌ها خوانده شود." },
        { t: "h2", id: "data-quality", x: "کیفیت داده؛ زیربنای ارزیابی" },
        { t: "p", x: "نتیجه‌ی ارزیابی هر استراتژی، بدترین نقطه‌ی ضعف داده‌هایش را به ارث می‌برد. داده‌ی ناقص، داده‌ی بازسازی‌شده‌ی نادرست، یا داده‌ای که شکاف‌های قیمتی را پاک کرده، بک‌تستی تولید می‌کند که بهتر از واقعیت به‌نظر می‌رسد." },
        { t: "list", items: [
          "بازه‌ی زمانی کافی: داده باید شامل روندهای صعودی، نزولی و خنثی باشد؛ نه فقط یک رالی خوش‌اقبال.",
          "تقسیم داده: بخشی از داده برای طراحی، بخشی برای آزمون (Out-of-Sample) کنار گذاشته شود.",
          "کارمزد و اسپرد واقع‌بینانه: هزینه‌ها را کمی بدتر از واقعیت در نظر بگیرید تا حاشیه‌ی اطمینان بسازید.",
          "حذف سوگیری بقا (Survivorship Bias): اگر روی دارایی‌هایی تست می‌کنید که امروز وجود دارند، مراقب باشید نتایج فقط 'برندگان دیروز' را نشان ندهد.",
        ] },
        { t: "h2", id: "metrics", x: "معیارهایی که واقعاً معنا دارند" },
        { t: "p", x: "سود خالص، جذاب‌ترین و بی‌فایده‌ترین عدد گزارش بک‌تست است — اگر تنها نگاه‌شود. یک استراتژی باید با مجموعه‌ای از معیارها قضاوت شود:" },
        { t: "list", items: [
          "حداکثر افت سرمایه (Max Drawdown): بزرگ‌ترین ریزی از قله تا دره. سؤال اصلی این است: «آیا من روحیه و سرمایه‌ی تحمل این عدد را دارم؟»",
          "ضریب سود (Profit Factor): نسبت مجموع سودها به مجموع زیان‌ها؛ عددی نزدیک به ۱ یعنی استراتژی حاشیه‌ی اطمینان ندارد.",
          "نرخ برد در کنار ریسک به ریوارد: هیچ‌کدام به‌تنهایی معنا ندارند؛ ترکیبشان امید ریاضی معامله را می‌سازد.",
          "تعداد معاملات: نتایج حاصل از ۱۵ معامله، از نظر آماری تقریباً هیچ چیزی را اثبات نمی‌کند.",
          "ثبات توزیع سود: اگر بیشتر سود از چند معامله‌ی خوش‌شانس آمده، استراتژی شکننده است.",
        ] },
        { t: "h2", id: "overfitting", x: "تله‌ی اورفیت؛ وقتی استراتژی گذشته را حفظ کرده است" },
        { t: "p", x: "اورفیتینگ زمانی رخ می‌دهد که پارامترهای استراتژی آن‌قدر روی داده‌ی تاریخی بهینه شوند که اساساً نویزهای گذشته را حفظ کرده باشد. علائمش را بشناسید: تعداد زیاد پارامترها، مقادیر جادویی و غیرگرد برای هر پارامتر، و عملکردی که روی داده‌ی جدید فرو می‌ریزد." },
        { t: "quote", x: "یک استراتژی خوب باید روی داده‌هایی که هرگز ندیده نیز محترمانه رفتار کند؛ نه اینکه فقط روی داده‌های آموزشی برق بزند." },
        { t: "p", x: "حفاظت اصولی در برابر اورفیت ساده است اما انضباط می‌خواهد: پارامترها را کم نگه دارید، منطق را ساده نگه دارید و حتماً بخشی از داده را برای آزمون نهایی نگه دارید. اگر نتیجه‌ی Out-of-Sample با نتیجه‌ی طراحی به‌طور معناداری متفاوت بود، به جای بهینه‌سازی بیشتر، به منطق استراتژی برگردید." },
        { t: "h2", id: "backtest-limits", x: "محدودیت‌هایی که بک‌تست نمی‌تواند پوشش دهد" },
        { t: "list", items: [
          "لغزش قیمت و عمق واقعی بازار در لحظه‌ی اجرا.",
          "شرایط روانی معامله‌گر هنگام دنبال‌کردن سیستم در زیان‌های متوالی.",
          "رویدادهای خبری و خلأ نقدشوندگی که در داده‌ی کندل‌ها دیده نمی‌شود.",
          "تغییر رژیم بازار: بازاری که استراتژی در آن ساخته شده، ممکن است فاز خودش را عوض کند.",
        ] },
        { t: "h2", id: "forward-test", x: "اجرا قبل از اعتماد: فورواردتست و اجرای آزمایشی" },
        { t: "p", x: "پس از قبولی در بک‌تست، نوبت فورواردتست است: اجرای استراتژی به‌صورت زنده اما بدون سرمایه‌ی واقعی (یا با حداقل حجم) برای مدتی معین — مثلاً چند هفته تا چند ماه. در این مرحله، فرضیه‌های اجرایی (لغزش، هشدارها، تأخیرها) با واقعیت تطبیق داده می‌شوند." },
        { t: "p", x: "قصد داشته باشید از قبل معیار قبولی را بنویسید: «اگر پس از N معامله‌ی آزمایشی، نتایج در محدوده‌ی X تا Y بود، استراتژی وارد چرخه‌ی استفاده می‌شود.» این تصمیم از پیش نوشته‌شده، شما را از دو خطای رایج نجات می‌دهد: تسلیم‌شدن در اولین زیان، و ادامه‌دادن روی امید در آخرین زیان." },
        { t: "note", title: "جمع‌بندی", x: "ارزیابی استراتژی یک قیف است: تعریف دقیق قواعد، بک‌تست روی داده‌ی سالم، اندازه‌گیری با معیارهای درست، آزمون روی داده‌ی ندیده و در نهایت اجرای آزمایشی کنترل‌شده. استراتژی‌ای ارزش سرمایه دارد که از تمام این مراحل زنده بیرون آمده باشد." },
      ],
    },
    en: {
      title: "How to Evaluate a Trading Strategy: From Backtest to Live Execution",
      excerpt:
        "Before a strategy earns any capital, it should survive a transparent evaluation pipeline: precise rules, clean data, honest metrics, out-of-sample validation, and a supervised pilot run.",
      blocks: [
        { t: "lead", x: "Most strategies look brilliant on paper. The difference between professional evaluation and plain hope is precisely defined rules, trustworthy data, and metrics that are read correctly — not emotionally." },
        { t: "h2", id: "what-is-strategy", x: "What exactly is a trading strategy?" },
        { t: "p", x: "A trading strategy is a specific, repeatable set of rules: when to enter, when to exit, at what size, and under which conditions not to trade at all. If the rules aren't precise enough for another person — or a program — to execute without personal interpretation, you don't have a strategy yet; you have an idea. And a backtest of a vague idea only produces a pretty picture of the past." },
        { t: "h2", id: "backtest-vs-live", x: "Backtest — the first exam, not the last" },
        { t: "p", x: "Backtesting means running the strategy's rules over historical data to see its hypothetical performance. It's a valuable tool with a clear place: it shows what the strategy would have done, not what it will do. In live markets you face slippage, real spreads and fees, incomplete liquidity, and — most importantly — your own psychology. Backtest results should always be read after a realistic deduction of these costs." },
        { t: "h2", id: "data-quality", x: "Data quality — the foundation of evaluation" },
        { t: "p", x: "An evaluation inherits the weakest point of its data. Incomplete data, wrongly reconstructed candles, or datasets scrubbed of price gaps produce backtests that look better than reality." },
        { t: "list", items: [
          "Sufficient time range: include bullish, bearish and sideways regimes — not just one lucky rally.",
          "Data splitting: design on one part, validate on untouched out-of-sample data.",
          "Realistic costs: model fees and spread slightly worse than reality to build a safety margin.",
          "Survivorship bias: testing only on assets that exist today quietly shows you yesterday's winners.",
        ] },
        { t: "h2", id: "metrics", x: "Metrics that actually mean something" },
        { t: "p", x: "Net profit is the most attractive — and least useful — number in a backtest report when read alone. Judge a strategy with a set of metrics:" },
        { t: "list", items: [
          "Max drawdown: the largest peak-to-valley decline. The real question is: can I psychologically and financially survive this number?",
          "Profit factor: gross profit over gross loss; values near 1 leave no safety margin.",
          "Win rate together with risk/reward: neither means anything alone; their combination defines expectancy.",
          "Number of trades: results from 15 trades prove almost nothing statistically.",
          "Stability of profit distribution: if most profit comes from a few lucky trades, the strategy is fragile.",
        ] },
        { t: "h2", id: "overfitting", x: "The overfitting trap — when the strategy has memorized the past" },
        { t: "p", x: "Overfitting happens when parameters are tuned so aggressively to historical data that the strategy has memorized its noise. Know the symptoms: too many parameters, magic non-rounded values, and performance that collapses on new data." },
        { t: "quote", x: "A good strategy should behave respectably on data it has never seen — not merely shine on the data it was trained on." },
        { t: "p", x: "Protection is simple but takes discipline: keep few parameters, keep logic simple, and always hold out data for final validation. If out-of-sample results differ meaningfully, return to the strategy's logic instead of optimizing further." },
        { t: "h2", id: "backtest-limits", x: "What a backtest cannot cover" },
        { t: "list", items: [
          "Slippage and real market depth at execution time.",
          "The trader's psychology while following a system through losing streaks.",
          "News events and liquidity gaps invisible in candle data.",
          "Regime change: the market a strategy was built in may change its phase.",
        ] },
        { t: "h2", id: "forward-test", x: "Before trust: forward testing and pilot execution" },
        { t: "p", x: "After passing the backtest, run the strategy live but without real capital (or with minimal size) for a defined period — weeks to a few months. This validates execution assumptions: slippage, alerts and delays. Write acceptance criteria in advance: after N pilot trades, results should fall within range X to Y. A pre-written decision saves you from two classic errors: quitting at the first loss, and hoping through the last one." },
        { t: "note", title: "Bottom line", x: "Strategy evaluation is a funnel: precise rules, backtesting on clean data, correct metrics, out-of-sample validation and finally a controlled pilot run. A strategy deserves capital only after surviving every stage." },
      ],
    },
  },

  /* ---------------------------- Article 02 — risk ----------------------------- */
  {
    slug: "risk-management-in-trading",
    dateISO: "2025-12-02",
    updatedISO: "2025-12-02",
    category: { fa: "مدیریت ریسک", en: "Risk Management" },
    cover: "risk",
    fa: {
      title: "مدیریت ریسک در معاملات؛ چرا کنترل ریسک از پیدا کردن نقطه ورود مهم‌تر است؟",
      excerpt:
        "نقطه‌ی ورود هیجان معامله است، اما مدیریت ریسک بقای آن. این مقاله درباره‌ی ریاضیات ساده اما بی‌رحمی است که تعیین می‌کند چه کسی در بلندمدت در بازار می‌ماند.",
      blocks: [
        { t: "lead", x: "دو معامله‌گر با سیستم ورود کاملاً یکسان می‌توانند سرنوشت کاملاً متفاوتی داشته باشند؛ تفاوتشان در چیزی است که کمتر نمایشی است و بیشتر تعیین‌کننده: مدیریت ریسک." },
        { t: "h2", id: "what-is-risk", x: "ریسک چیست و چرا قابل‌کنترل‌ترین متغیر است؟" },
        { t: "p", x: "در هر معامله سه متغیر را می‌شناسید: ورود، خروج و بازار. از این سه، فقط یکی واقعاً در کنترل شماست: چقدر از سرمایه‌تان ممکن است از دست برود. بازار هر کاری می‌خواهد بکند؛ اما سقف زیان هر معامله را شما قبل از ورود تعیین می‌کنید. مدیریت ریسک یعنی تبدیل‌کردن نامطلوب‌ترین سناریو به یک عدد مشخص و از قبل پذیرفته‌شده." },
        { t: "h2", id: "fixed-percent", x: "ریسک هر معامله: قاعده‌ی درصد ثابت" },
        { t: "p", x: "روش پایه و آزموده‌شده، ریسک‌کردن درصدی ثابت و کوچک از سرمایه در هر معامله است؛ معمولاً چیزی در محدوده‌ی ۰٫۵ تا ۲ درصد. جادوی آن در بقاست: با ریسک ۱٪، حتی ده زیان متوالی — سناریویی که دیر یا زود برای هر سیستمی رخ می‌دهد — کمتر از ۱۰٪ از سرمایه را می‌بلعد و شما هنوز در بازی هستید." },
        { t: "p", x: "نکته‌ی ظریف اما مهم: با کاهش سرمایه، مبلغ ریسک نیز خودبه‌خود کوچک می‌شود و برعکس. همین مکانیسم ساده، بقای حساب را در دوره‌های سخت تضمین می‌کند و رشد را در دوره‌های خوب شتاب می‌دهد." },
        { t: "h2", id: "risk-reward", x: "نسبت ریسک به بازده" },
        { t: "p", x: "نسبت ریسک به بازده یعنی به ازای هر واحد زیان احتمالی، چند واحد سود هدف‌گذاری کرده‌اید. این نسبت مستقیماً تعیین می‌کند با چه نرخ بردی می‌توانید سودده بمانید: با نسبت ۱ به ۲، حتی با نرخ برد ۴۰٪ هم برتری ریاضی مثبت دارید؛ درحالی‌که با نسبت ۱ به ۰٫۵، باید بیش از دو سوم معاملات را ببرید تا فقط سر به سر شوید." },
        { t: "quote", x: "معامله‌گر حرفه‌ای به‌دنبال حدس‌زدن درست نیست؛ به‌دنبال ساختن معاملاتی است که حتی وقتی اشتباه می‌کند، کم می‌بازد و وقتی درست می‌گوید، به‌اندازه‌ی کافی می‌برد." },
        { t: "h2", id: "drawdown", x: "افت سرمایه و ریاضیات بی‌رحم آن" },
        { t: "p", x: "افت سرمایه (Drawdown) با ریاضیات بازگشت قرینه نیست و همین نکته را بسیاری دست‌کم می‌گیرند: زیان ۱۰٪ برای جبران به سود ۱۱٪ نیاز دارد، زیان ۲۵٪ به ۳۳٪، زیان ۵۰٪ به ۱۰۰٪ و زیان ۷۵٪ به ۳۰۰٪. هرچه چاه عمیق‌تر، طناب بیرون‌آمدن باید چند برابر بلندتر باشد." },
        { t: "note", title: "قاعده‌ی عملی", x: "پیش از هر استراتژی، بزرگ‌ترین افت سرمایه‌ای را که می‌توانیم «تحمل و ادامه» بدهیم بنویسیم و درصد ریسک هر معامله را طوری تنظیم کنیم که حتی بدترین دوره‌ی محتمل سیستم، ما را از آن خط عبور ندهد." },
        { t: "h2", id: "position-sizing", x: "مدیریت حجم معامله" },
        { t: "p", x: "حجم معامله حلقه‌ی اتصال ریسکِ حساب به فاصله‌ی حد ضرر است. فرمول ساده است: مبلغ ریسک مجاز (درصد ثابت × موجودی) تقسیم بر فاصله‌ی نقطه‌ی ورود تا حد ضرر. این یعنی حجم نباید از روی احساس یا «اطمینان این معامله» تعیین شود؛ باید از روی ساختار همان معامله محاسبه شود. معامله با حد ضرر دور، حجم کوچک‌تر می‌خواهد؛ معامله با حد ضرر نزدیک، حجم بزرگ‌تر — با همان ریسک ریالی ثابت." },
        { t: "h2", id: "consistency", x: "ثبات در اجرا؛ مزیت پنهان" },
        { t: "p", x: "سیستم‌های معاملاتی در مقیاس ده‌ها و صدها معامله معنا پیدا می‌کنند، نه در تک‌معامله. بزرگ‌ترین تخریب‌کننده‌ی مزیت آماری، اجرای گزینشی است: گرفتن معامله‌ی A، ردکردن B و پریدن وسط C. ثبات یعنی اجرای همان قواعد با همان حجم‌بندی، در روزهای خوب و بد — و دقیقاً همین است که داشتن برنامه‌ی مکتوب را از «نیت خوب» جدا می‌کند." },
        { t: "h2", id: "common-mistakes", x: "خطاهای رایج مدیریت سرمایه" },
        { t: "list", items: [
          "جابه‌جاکردن حد ضرر به دورتر شدن از قیمت، به بهانه‌ی «دادن فرصت به بازار».",
          "میانگین‌کم‌کردن (افزودن به موقعیت زیان‌ده) بدون برنامه‌ی از پیش تعریف‌شده.",
          "افزایش حجم بعد از برد برای «استفاده از فرم» و افزایش حجم بعد از باخت برای «جبران» — هر دو یک ریشه دارند.",
          "نادیده‌گرفتن همبستگی موقعیت‌ها: چند معامله‌ی هم‌جهت روی نمادهای وابسته، عملاً یک ریسک بزرگ است.",
          "تعریف‌نکردن حداکثر زیان روزانه یا هفتگی؛ خطی که عبور از آن یعنی توقف اجباری و مرور.",
        ] },
        { t: "note", title: "جمع‌بندی", x: "ورود خوب شما را وارد بازی می‌کند؛ مدیریت ریسک شما را در بازی نگه می‌دارد. درصد ریسک ثابت، نسبت ریسک به بازده منطقی، احترام به ریاضیات افت سرمایه و اجرای منظم — این چهار ستون، تفاوت یک سرگرمی پرهزینه با یک کسب‌وکار معاملاتی است." },
      ],
    },
    en: {
      title: "Risk Management First: Why Position Control Beats Entry Hunting",
      excerpt:
        "Entries are the exciting part of trading. Risk is the surviving part. This is the unglamorous math that decides who's still trading a year from now.",
      blocks: [
        { t: "lead", x: "Two traders with the exact same entry system can end up with completely different fates; the difference lies in what is least visible yet most decisive: risk management." },
        { t: "h2", id: "what-is-risk", x: "What is risk — and why is it the most controllable variable?" },
        { t: "p", x: "Every trade has three variables: entry, exit, and the market. Only one is truly under your control: how much of your capital may be lost. The market does whatever it wants; the maximum loss of each trade is something you define before entering. Risk management means converting the worst-case scenario into a known, pre-accepted number." },
        { t: "h2", id: "fixed-percent", x: "Risk per trade: the fixed-percent rule" },
        { t: "p", x: "The proven baseline is risking a small fixed percent of equity per trade — typically 0.5% to 2%. Its magic is survival: at 1% risk, even ten consecutive losses — a scenario every system eventually faces — draws under 10% of capital, and you're still in the game. As equity falls, the risked amount shrinks automatically, and vice versa; a simple mechanism that protects the account in hard times and accelerates growth in good ones." },
        { t: "h2", id: "risk-reward", x: "The risk-to-reward ratio" },
        { t: "p", x: "Risk/reward states how many units of profit you target per unit of potential loss. It directly sets the win rate you need: at 1:2 you remain profitable even at a 40% win rate, while at 1:0.5 you must win more than two-thirds of trades just to break even." },
        { t: "quote", x: "A professional trader is not trying to guess right; they're building trades that lose little when wrong and win enough when right." },
        { t: "h2", id: "drawdown", x: "Drawdown and its ruthless math" },
        { t: "p", x: "Recovery from drawdown is not symmetrical — and this is widely underestimated: a 10% loss needs an 11% gain, 25% needs 33%, 50% needs 100%, and 75% needs 300%. The deeper the hole, the exponentially longer the rope required to climb out." },
        { t: "note", title: "Practical rule", x: "Before any strategy, write down the maximum drawdown you can actually tolerate and size your per-trade risk so that even the system's worst probable period never crosses that line." },
        { t: "h2", id: "position-sizing", x: "Position sizing" },
        { t: "p", x: "Position size connects account risk to stop distance. The formula is simple: allowed risk amount (fixed percent × equity) divided by entry-to-stop distance. Size should never come from confidence in 'this one trade' — it must be computed from the trade's own structure. A wide stop means smaller size; a tight stop allows larger size — at the same constant monetary risk." },
        { t: "h2", id: "consistency", x: "Consistency — the hidden edge" },
        { t: "p", x: "Trading systems become meaningful over dozens or hundreds of trades, not single ones. The greatest destroyer of statistical edge is selective execution: taking trade A, skipping B, jumping into C midway. Consistency means the same rules and the same sizing on good days and bad — precisely what separates a written plan from 'good intentions'." },
        { t: "h2", id: "common-mistakes", x: "Common money-management mistakes" },
        { t: "list", items: [
          "Widening a stop loss to 'give the market room'.",
          "Averaging down into losers without a predefined plan.",
          "Raising size after wins to 'ride form' and after losses to 'recover' — both share one root.",
          "Ignoring correlation: several same-direction trades on linked instruments are effectively one big risk.",
          "No daily/weekly loss limit — a line whose crossing means a mandatory stop and review.",
        ] },
        { t: "note", title: "Bottom line", x: "Good entries get you into the game; risk management keeps you there. Fixed-percent risk, sane risk/reward, respect for drawdown math and disciplined execution — these four pillars separate an expensive hobby from a trading business." },
      ],
    },
  },

  /* ---------------------------- Article 03 — pine ----------------------------- */
  {
    slug: "pine-script-tradingview-guide",
    dateISO: "2025-12-16",
    updatedISO: "2025-12-16",
    category: { fa: "ابزارسازی", en: "Tooling" },
    cover: "pine",
    fa: {
      title: "آشنایی با Pine Script؛ چگونه ابزارها و استراتژی‌های معاملاتی بسازیم؟",
      excerpt:
        "Pine Script زبان اسکریپت‌نویسی TradingView است؛ زبانی کوچک اما توانمند که ایده‌های تحلیلی را به اندیکاتور، استراتژی قابل بک‌تست و هشدارهای خودکار تبدیل می‌کند.",
      blocks: [
        { t: "lead", x: "اگر روی چارت TradingView تحلیل می‌کنید، Pine Script کوتاه‌ترین راه برای تبدیل چشم‌انداز تحلیلی‌تان به ابزار است: خطی که همیشه درست رسم شود، شرطی که همیشه رعایت شود و هشداری که به‌موقع برسد." },
        { t: "h2", id: "what-is-pine", x: "Pine Script چیست و چرا محبوب شد؟" },
        { t: "p", x: "Pine Script زبان داخلی TradingView برای ساخت اندیکاتورها و استراتژی‌های سفارشی است. محبوبیتش از چند ویژگی می‌آید: مستقیماً روی چارت اجرا می‌شود، به داده‌ی تاریخی عظیم پلتفرم دسترسی دارد، نحوه‌ی نوشتنش نزدیک به زبان تحلیلی است و موتور بک‌تست و هشدار داخلی دارد. برای ایده‌های تحلیلی-عددی، تقریباً سریع‌ترین مسیر «از فکر تا اجرا» را ارائه می‌دهد." },
        { t: "h2", id: "structure", x: "ساختار یک اسکریپت" },
        { t: "p", x: "هر اسکریپت Pine با اعلان نسخه و نوع آن شروع می‌شود. کوچک‌ترین اندیکاتور ممکن چیزی شبیه این است:" },
        { t: "code", x: "//@version=5\nindicator(\"First Tool\", overlay=true)\n\nemaFast = ta.ema(close, 20)\nemaSlow = ta.ema(close, 50)\n\nplot(emaFast, color=color.new(#087455, 0), linewidth=2)\nplot(emaSlow, color=color.new(#E2B369, 0), linewidth=2)" },
        { t: "p", x: "تیغه‌ی دو لبه‌ی سادگی Pine این است: خواندن اسکریپت ساده است، اما مدل اجرایش — اجرای کد روی هر کندل، از چپ به راست تاریخ — اگر خوب فهمیده نشود، رفتارهای غافلگیرکننده می‌سازد. مهم‌ترین مفهوم سری‌ها (Series) هستند: در Pine، متغیری مثل close در واقع کل تاریخچه‌ی قیمت بسته‌شدن است و با [1] به مقدار کندل قبلی دسترسی دارید." },
        { t: "h2", id: "indicator-vs-strategy", x: "اندیکاتور یا استراتژی؟" },
        { t: "p", x: "دومین تصمیم، انتخاب نوع اسکریپت است. indicator برای محاسبه و نمایش است: خطوط، ناحیه‌ها، سیگنال‌های بصری و هشدار. strategy برای شبیه‌سازی معامله است: ورود و خروج روی داده‌ی تاریخی، گزارش عملکرد و منحنی سرمایه. قانون تجربی: ابتدا منطق را در قالب اندیکاتور پایدار و خوانا بسازید؛ وقتی سیگنال‌ها قابل دفاع شدند، همان منطق را به استراتژی تبدیل کنید تا قابل سنجیدن شود." },
        { t: "h2", id: "market-data", x: "کار با داده‌های بازار" },
        { t: "p", x: "Pine دسترسی مستقیم به سری‌های open، high، low، close، volume و time می‌دهد و کتابخانه‌ی ta بیشتر اندیکاتورهای کلاسیک (میانگین‌ها، RSI، MACD، ATR و…) را آماده دارد. با request.security می‌توانید داده‌ی تایم‌فریم‌ها یا نمادهای دیگر را وارد کنید — همان جایی که باید مراقب پدیده‌ی Repaint باشید: اگر نگاه اسکریپت به «آینده‌ی کندلِ در حال ساخت» بیفتد، سیگنال‌ها در لحظه یک چیز نشان می‌دهند و بعداً چیز دیگری ثبت می‌کنند." },
        { t: "code", x: "// نمونه‌ی درخواست داده از تایم‌فریم بالاتر (بدون نگاه به آینده)\nhtfTrend = request.security(syminfo.tickerid, \"D\", close[1], lookahead=barmerge.lookahead_off)" },
        { t: "h2", id: "backtesting", x: "بک‌تست با strategy" },
        { t: "p", x: "در حالت استراتژی، با توابعی مثل strategy.entry و strategy.exit موقعیت‌ها را باز و بسته می‌کنید و موتور گزارش کامل می‌دهد: سود خالص، افت سرمایه، نرخ برد و جزئیات هر معامله. تنظیمات commission و slippage را واقع‌بینانه پر کنید؛ پیش‌فرض صفرِ آن‌ها خوش‌بینانه‌ترین دنیاست. حواستان به بحث ارزیابی درست باشد — بک‌تستِ Pine هم همان قواعد ارزیابی را می‌طلبد: داده‌ی کافی، هزینه‌های واقعی و آزمون روی دوره‌های دیده‌نشده." },
        { t: "h2", id: "alerts", x: "هشدارها؛ چطور ابزار به ما خبر دهد" },
        { t: "p", x: "با alertcondition می‌توانید شرط‌هایی تعریف کنید که کاربر در رابط TradingView به هشدار تبدیل کند، و با تابع alert پیام‌های داینامیک بسازید. ترکیب هشدار با Webhook یعنی سیگنال می‌تواند به ربات تلگرام، گوگل‌شیت یا سیستم اجرای خودکار برسد؛ جایی که برنامه‌نویسی تحلیلی به «ابزار عملیاتی» تبدیل می‌شود." },
        { t: "h2", id: "limits", x: "محدودیت‌های فنی که باید بدانید" },
        { t: "list", items: [
          "سقف تعداد کندل‌های قابل پردازش و محدودیت‌های محاسباتی هر پلن.",
          "عدم دسترسی به داده‌ی خارج از پلتفرم (مثلاً اخبار یا داده‌ی سفارش‌جریانی).",
          "خطر Repaint در استفاده‌ی نادرست از security و کندل‌های در حال ساخت.",
          "استراتژی روی جزئیات درون‌کندلی حدس می‌زند؛ واقعیت اجرا ممکن است متفاوت باشد.",
          "اسکریپت‌ها فقط روی چارت اجرا می‌شوند؛ برای پایش دائمی به هشدار و سرویس بیرونی نیاز دارید.",
        ] },
        { t: "h2", id: "principles", x: "اصول طراحی یک ابزار خوب معاملاتی" },
        { t: "list", items: [
          "قاعده‌ی مشخص و قابل‌بیان: اگر نمی‌توانید سیگنال را در یک جمله تعریف کنید، ابزار هم نمی‌تواند.",
          "خوانایی: رنگ، ضخامت و جای هر عنصر باید فوراً معنا بدهد؛ چارت محل اغراق نیست.",
          "پارامترهای کم و معنادار: هر ورودی باید دلیل تحلیلی داشته باشد، نه فقط «قابل تنظیم بودن».",
          "مستندسازی: نحوه‌ی نصب، تنظیمات پیش‌فرض و محدودیت‌ها را همراه ابزار تحویل بدهید.",
        ] },
        { t: "note", title: "جمع‌بندی", x: "Pine Script ابزارِ ابزارسازی است: کوچک، سریع و نزدیک به چارت. قدرت واقعی‌اش وقتی آشکار می‌شود که منطق تحلیلی شفاف بوده، بک‌تست با معیارهای درست خوانده شده و خروجی نهایی — چه اندیکاتور، چه استراتژی — همراه مستندات و هشدارِ درست تحویل شود." },
      ],
    },
    en: {
      title: "Pine Script, Practically: Building Trading Indicators and Strategies",
      excerpt:
        "TradingView's scripting language turns analytical ideas into indicators, backtestable strategies and live alerts — provided you understand how it actually executes.",
      blocks: [
        { t: "lead", x: "If you analyze on TradingView charts, Pine Script is the shortest path from analytical insight to working tool: a line always drawn correctly, a condition always applied, an alert delivered on time." },
        { t: "h2", id: "what-is-pine", x: "What is Pine Script and why did it catch on?" },
        { t: "p", x: "Pine Script is TradingView's built-in language for custom indicators and strategies. Its popularity comes from running directly on the chart, instant access to massive historical data, an analysis-friendly syntax, and a built-in backtest engine and alert system. For quantitative-analytical ideas it's nearly the fastest route from thought to execution." },
        { t: "h2", id: "structure", x: "Structure of a script" },
        { t: "p", x: "Every Pine script starts by declaring its version and type. The smallest possible indicator looks like this:" },
        { t: "code", x: "//@version=5\nindicator(\"First Tool\", overlay=true)\n\nemaFast = ta.ema(close, 20)\nemaSlow = ta.ema(close, 50)\n\nplot(emaFast, color=color.new(#087455, 0), linewidth=2)\nplot(emaSlow, color=color.new(#E2B369, 0), linewidth=2)" },
        { t: "p", x: "Pine's simplicity is double-edged: scripts read easily, but its execution model — code runs on every bar, left-to-right through history — must be understood or behavior surprises you. The key concept is series: close is the whole history of closing prices, and [1] reaches the previous bar's value." },
        { t: "h2", id: "indicator-vs-strategy", x: "Indicator or strategy?" },
        { t: "p", x: "The second decision is script type. indicator computes and displays: lines, zones, visual signals and alerts. strategy simulates trading: entries/exits on history, performance reports and equity curves. Rule of thumb: stabilize the logic as a readable indicator first; once signals are defensible, port the same logic into a strategy to make it measurable." },
        { t: "h2", id: "market-data", x: "Working with market data" },
        { t: "p", x: "Pine exposes open, high, low, close, volume and time series directly, and the ta library covers classic indicators (moving averages, RSI, MACD, ATR...). With request.security you can import other timeframes or symbols — exactly where repainting lurks: if the script peeks into 'the future of the forming bar', signals show one thing live and record another later." },
        { t: "code", x: "// Request higher-timeframe data without lookahead\nhtfTrend = request.security(syminfo.tickerid, \"D\", close[1], lookahead=barmerge.lookahead_off)" },
        { t: "h2", id: "backtesting", x: "Backtesting with strategy" },
        { t: "p", x: "In strategy mode, strategy.entry and strategy.exit open and close positions, and the engine reports net profit, drawdown, win rate and per-trade detail. Set realistic commission and slippage — their zero defaults are the most optimistic world possible. And remember proper evaluation rules apply here too: enough data, real costs, and testing on unseen periods." },
        { t: "h2", id: "alerts", x: "Alerts — how the tool reports back" },
        { t: "p", x: "alertcondition defines user-configurable alert conditions; the alert function builds dynamic messages. Combine alerts with webhooks and a signal can reach a Telegram bot, a spreadsheet or an execution system — where analytical programming becomes an operational tool." },
        { t: "h2", id: "limits", x: "Technical limits worth knowing" },
        { t: "list", items: [
          "Caps on processable bars and per-plan compute limits.",
          "No access to off-platform data (news feeds, order flow).",
          "Repainting risk from misusing security and forming bars.",
          "Strategies estimate intra-bar behavior; real execution may differ.",
          "Scripts only run on an open chart; continuous monitoring needs alerts and external services.",
        ] },
        { t: "h2", id: "principles", x: "Principles of a good trading tool" },
        { t: "list", items: [
          "A rule you can state: if you can't define the signal in one sentence, the tool can't either.",
          "Readability: color, weight and placement must mean something instantly; charts are no place for clutter.",
          "Few, meaningful parameters: every input needs an analytical reason, not just adjustability.",
          "Documentation: ship installation, defaults and limitations alongside the tool.",
        ] },
        { t: "note", title: "Bottom line", x: "Pine Script is a tool-building tool: small, fast, close to the chart. Its real power shows when the underlying logic is transparent, backtests are read with correct metrics, and the final deliverable — indicator or strategy — ships with proper docs and alerts." },
      ],
    },
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

/** Rough reading time in minutes, computed from the actual word count (~170 wpm for FA technical prose). */
export function readingTime(a: Article, lang: "fa" | "en"): number {
  const words = a[lang].blocks
    .map((b) => ("items" in b ? b.items.join(" ") : b.x))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / (lang === "fa" ? 170 : 200)));
}
