export type Lang = 'en' | 'ar';

export const contact = {
  phone: '+20 109 823 8870',
  phoneHref: 'tel:+201098238870',
  whatsapp: 'https://wa.me/201098238870',
  email: 'abdelrahmansafwat676@gmail.com',
  instagram: 'https://www.instagram.com/nexflow__ai/',
  tiktok: 'https://www.tiktok.com/@nexflow__ai',
  formEndpoint:
    'https://script.google.com/macros/s/AKfycbx1u184h6y4QgCtxCtL_n4K-K7knauhTMXwemfkol0L0r_kFALNS_1nsBGlmskKlNOJ/exec',
};

export const tools = ['n8n', 'WhatsApp', 'Instagram', 'Shopify', 'Telegram', 'Google Sheets', 'Supabase', 'OpenAI'];

type Service = { id: string; title: string; desc: string };
type Step = { title: string; desc: string };
type Fact = { value: string; label: string };

type UI = {
  meta: { title: string; description: string };
  nav: { services: string; work: string; process: string; contact: string; cta: string; switchLang: string };
  hero: { eyebrow: string; line1: string; line2: string; desc: string; primary: string; secondary: string; toolsLabel: string };
  facts: Fact[];
  services: { eyebrow: string; title: string; intro: string; items: Service[] };
  work: { eyebrow: string; title: string; intro: string; read: string };
  process: { eyebrow: string; title: string; steps: Step[] };
  contact: {
    eyebrow: string; title: string; desc: string;
    name: string; namePh: string; phone: string; service: string; servicePh: string; message: string; messagePh: string;
    submit: string; sending: string; error: string; successTitle: string; successDesc: string;
    direct: string; call: string; whatsapp: string; email: string;
  };
  caseStudy: { back: string; problem: string; solution: string; results: string; flow: string; next: string; ctaTitle: string; ctaBtn: string };
  footer: { tagline: string; rights: string };
};

export const ui: Record<Lang, UI> = {
  en: {
    meta: {
      title: 'Nexflow | AI Agents, Workflows & Business Automation',
      description:
        'Nexflow builds AI agents, workflow automation, business systems and SaaS products for growing companies. See real projects and results.',
    },
    nav: { services: 'Services', work: 'Work', process: 'How we work', contact: 'Contact', cta: 'Book a call', switchLang: 'العربية' },
    hero: {
      eyebrow: 'AI Agents · Workflows · Agentic Systems',
      line1: 'Your team does the important work.',
      line2: 'We automate the rest.',
      desc: 'We build AI agents and automated workflows for growing businesses: sales and support assistants on Instagram and WhatsApp, finance and operations automation, custom business systems, and SaaS products.',
      primary: 'See our work',
      secondary: 'Book a consultation',
      toolsLabel: 'We build on tools you already use',
    },
    facts: [
      { value: '65 images', label: 'AI-generated ad creatives in under 5 minutes' },
      { value: 'AR + EN', label: 'Agents that talk to your customers in Arabic and English' },
      { value: 'People first', label: 'AI supports your team. It doesn’t replace it.' },
    ],
    services: {
      eyebrow: 'Services',
      title: 'What we build',
      intro: 'Most of our work starts with one repetitive process that is slowing a team down. Some of it grows into a full system.',
      items: [
        { id: 'agents', title: 'AI Agents & Automation', desc: 'Assistants and workflows that take the repetitive work off your team: answering customers on WhatsApp and Instagram, following up on leads, moving data between your tools, and keeping records up to date.' },
        { id: 'finance', title: 'Finance & HR Automation', desc: 'Invoices, commissions, fixed costs, attendance and payroll, calculated and recorded automatically, so your accountant reviews the numbers instead of typing them.' },
        { id: 'crm', title: 'CRM & Sales Systems', desc: 'A clear view of every lead and deal, automatic follow-ups, sales reports, and marketing campaigns set up and running. Your sales team still closes; we make sure no lead gets lost.' },
        { id: 'saas', title: 'SaaS & Custom Platforms', desc: 'SaaS products from idea to launch: user accounts, subscriptions, dashboards and admin panels. We also build ERP-style platforms for companies that need one system to run everything.' },
        { id: 'consulting', title: 'AI Consulting', desc: 'Not sure where AI fits in your business? We sit with your team, look at how work actually gets done today, and show you where automation will save the most time and money.' },
        { id: 'web', title: 'Websites', desc: 'Fast, clean websites and landing pages that bring in leads and connect directly to your sales and follow-up workflows.' },
      ],
    },
    work: {
      eyebrow: 'Work',
      title: 'Selected projects',
      intro: 'A few systems we built and run for clients and for ourselves.',
      read: 'Read the case study',
    },
    process: {
      eyebrow: 'How we work',
      title: 'From first call to a working system',
      steps: [
        { title: 'Understand', desc: 'We map how your team works today and find the repetitive tasks that take up the most time.' },
        { title: 'Plan', desc: 'We agree on the solution together: what gets automated, what stays with your team, and which tools it connects to.' },
        { title: 'Build & launch', desc: 'We build it, test it on real cases, and launch it in phases, with a demo at every step.' },
        { title: 'Support & improve', desc: 'After launch we monitor the system, fix issues, and improve it as your business grows.' },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Have a process that’s slowing your team down?',
      desc: 'Tell us about it. We’ll review it with you and tell you honestly whether automation is worth it.',
      name: 'Name', namePh: 'Your full name',
      phone: 'Phone / WhatsApp',
      service: 'What do you need?', servicePh: 'Choose a service',
      message: 'Message', messagePh: 'A few lines about your business and what you need',
      submit: 'Send request', sending: 'Sending…',
      error: 'Something went wrong. Please try again or reach us on WhatsApp.',
      successTitle: 'Thanks, we got your request.',
      successDesc: 'We’ll get back to you within 24 hours.',
      direct: 'Or reach us directly', call: 'Call', whatsapp: 'WhatsApp', email: 'Email',
    },
    caseStudy: {
      back: 'All projects', problem: 'The problem', solution: 'What we built', results: 'The result', flow: 'How it works',
      next: 'Next project', ctaTitle: 'Want something like this for your business?', ctaBtn: 'Book a call',
    },
    footer: { tagline: 'AI Agents · Workflows · Agentic Systems', rights: 'Nexflow' },
  },

  ar: {
    meta: {
      title: 'Nexflow | وكلاء ذكاء اصطناعي وأتمتة للشركات',
      description: 'Nexflow بتبني وكلاء ذكاء اصطناعي، أتمتة لسير العمل، أنظمة أعمال، ومنتجات SaaS للشركات اللي بتكبر.',
    },
    nav: { services: 'خدماتنا', work: 'شغلنا', process: 'طريقة شغلنا', contact: 'تواصل معانا', cta: 'احجز مكالمة', switchLang: 'English' },
    hero: {
      eyebrow: 'AI Agents · Workflows · Agentic Systems',
      line1: 'فريقك يركز في الشغل المهم.',
      line2: 'والباقي علينا نأتمته.',
      desc: 'بنبني وكلاء ذكاء اصطناعي وأنظمة أتمتة للشركات اللي بتكبر: مساعدين مبيعات وخدمة عملاء على Instagram وWhatsApp، أتمتة الحسابات والعمليات، أنظمة أعمال مخصصة، ومنتجات SaaS.',
      primary: 'شوف شغلنا',
      secondary: 'احجز استشارة',
      toolsLabel: 'بنبني على الأدوات اللي بتستخدمها أصلاً',
    },
    facts: [
      { value: '65 صورة', label: 'إعلانية بالذكاء الاصطناعي في أقل من 5 دقايق' },
      { value: 'عربي + إنجليزي', label: 'وكلاء بيكلموا عملاءك باللغتين' },
      { value: 'الناس أولاً', label: 'الذكاء الاصطناعي بيساعد فريقك، مش بيستبدله' },
    ],
    services: {
      eyebrow: 'خدماتنا',
      title: 'بنبني إيه',
      intro: 'أغلب شغلنا بيبدأ بعملية واحدة متكررة معطّلة الفريق، وساعات بتكبر لنظام كامل.',
      items: [
        { id: 'agents', title: 'وكلاء الذكاء الاصطناعي والأتمتة', desc: 'مساعدين وأنظمة بتشيل الشغل المتكرر من على فريقك: الرد على العملاء على WhatsApp وInstagram، متابعة العملاء المحتملين، نقل البيانات بين أدواتك، وتحديث السجلات أول بأول.' },
        { id: 'finance', title: 'أتمتة الحسابات والموارد البشرية', desc: 'الفواتير والعمولات والمصاريف الثابتة والحضور والمرتبات بتتحسب وتتسجل لوحدها، والمحاسب يراجع الأرقام بدل ما يكتبها.' },
        { id: 'crm', title: 'أنظمة CRM والمبيعات', desc: 'كل عميل محتمل وكل صفقة قدامك، متابعة تلقائية، تقارير مبيعات، وحملات تسويق متظبطة وشغالة. فريق المبيعات هو اللي بيقفل البيعة، وإحنا بنضمن إن مفيش عميل يضيع.' },
        { id: 'saas', title: 'منتجات SaaS ومنصات مخصصة', desc: 'منتجات SaaS من الفكرة لحد الإطلاق: حسابات المستخدمين، الاشتراكات، لوحات التحكم ولوحة الإدارة. وكمان منصات على شكل ERP للشركات اللي محتاجة نظام واحد يدير كل حاجة.' },
        { id: 'consulting', title: 'استشارات الذكاء الاصطناعي', desc: 'مش عارف الذكاء الاصطناعي ممكن يفيدك فين؟ بنقعد مع فريقك، نفهم الشغل ماشي إزاي، ونوضحلك فين الأتمتة هتوفر أكتر وقت وفلوس.' },
        { id: 'web', title: 'المواقع', desc: 'مواقع وصفحات هبوط سريعة ونظيفة بتجيبلك عملاء، ومتوصلة مباشرة بأنظمة المبيعات والمتابعة عندك.' },
      ],
    },
    work: {
      eyebrow: 'شغلنا',
      title: 'مشاريع نفذناها',
      intro: 'شوية أنظمة بنيناها وشغالين عليها لعملائنا ولينا.',
      read: 'اقرا تفاصيل المشروع',
    },
    process: {
      eyebrow: 'طريقة شغلنا',
      title: 'من أول مكالمة لحد نظام شغال',
      steps: [
        { title: 'نفهم', desc: 'بنفهم فريقك شغال إزاي النهارده، ونحدد المهام المتكررة اللي واخدة أكتر وقت.' },
        { title: 'نخطط', desc: 'بنتفق على الحل سوا: إيه اللي هيتأتمت، وإيه اللي يفضل مع فريقك، وهيتربط بأنهي أدوات.' },
        { title: 'نبني ونطلق', desc: 'بنبني النظام، نجربه على حالات حقيقية، ونطلقه على مراحل مع ديمو في كل مرحلة.' },
        { title: 'ندعم ونطوّر', desc: 'بعد الإطلاق بنتابع النظام، نصلح أي مشكلة، ونطوّره مع نمو شغلك.' },
      ],
    },
    contact: {
      eyebrow: 'تواصل معانا',
      title: 'عندك عملية بتعطّل فريقك؟',
      desc: 'احكيلنا عنها. هنراجعها معاك ونقولك بصراحة لو الأتمتة تستاهل ولا لأ.',
      name: 'الاسم', namePh: 'اسمك بالكامل',
      phone: 'التليفون / واتساب',
      service: 'محتاج إيه؟', servicePh: 'اختار الخدمة',
      message: 'رسالتك', messagePh: 'كام سطر عن شغلك وعن اللي محتاجه',
      submit: 'ابعت الطلب', sending: 'بيتبعت…',
      error: 'حصلت مشكلة. جرب تاني أو كلمنا على واتساب.',
      successTitle: 'شكراً، طلبك وصلنا.',
      successDesc: 'هنرد عليك خلال 24 ساعة.',
      direct: 'أو كلمنا مباشرة', call: 'اتصال', whatsapp: 'واتساب', email: 'إيميل',
    },
    caseStudy: {
      back: 'كل المشاريع', problem: 'المشكلة', solution: 'عملنا إيه', results: 'النتيجة', flow: 'النظام شغال إزاي',
      next: 'المشروع اللي بعده', ctaTitle: 'عايز حاجة زي دي لشغلك؟', ctaBtn: 'احجز مكالمة',
    },
    footer: { tagline: 'AI Agents · Workflows · Agentic Systems', rights: 'Nexflow' },
  },
};

type CaseText = { category: string; title: string; summary: string; problem: string; solution: string; results: string[]; flow: string[] };
export type CaseStudy = { slug: string; client: string; stack: string[]; highlight?: Record<Lang, string>; en: CaseText; ar: CaseText };

export const caseStudies: CaseStudy[] = [
  {
    slug: 'onlymed-instagram-agent',
    client: 'OnlyMed',
    stack: ['Instagram Graph API', 'n8n', 'AI agent'],
    en: {
      category: 'AI sales & support agent',
      title: 'An Instagram sales assistant for a supplements brand',
      summary: 'An AI agent inside OnlyMed’s Instagram page that answers product and price questions and walks customers through ordering, day and night.',
      problem: 'OnlyMed’s Instagram page was getting a steady flow of the same questions about products, prices, availability and how to order. Someone had to watch the inbox all day, and every slow reply was a customer who might buy somewhere else.',
      solution: 'We connected an AI agent directly to the Instagram page. It understands what the customer is asking, answers from the brand’s product information, and when someone wants to buy, it guides them through the order step by step. Anything it can’t handle goes to the team.',
      results: [
        'Customers get an answer in seconds, at any hour',
        'The team no longer spends the day on repeated questions',
        'Fewer lost sales from late replies or missed follow-ups',
        'Consistent answers about products and prices',
      ],
      flow: ['Customer sends a message or comment on Instagram', 'n8n receives it and passes it to the AI agent', 'The agent checks the product information and the customer’s intent', 'Questions get an instant reply; buyers get guided through the order', 'Anything unusual is handed to the team'],
    },
    ar: {
      category: 'وكيل مبيعات وخدمة عملاء',
      title: 'مساعد مبيعات على Instagram لبراند مكملات غذائية',
      summary: 'وكيل ذكاء اصطناعي جوه صفحة OnlyMed على Instagram بيرد على أسئلة المنتجات والأسعار وبيوصّل العميل لحد الطلب، ليل ونهار.',
      problem: 'صفحة OnlyMed على Instagram كانت بتستقبل نفس الأسئلة طول الوقت عن المنتجات والأسعار والتوفر وطريقة الطلب. كان لازم حد يتابع الرسايل طول اليوم، وأي رد متأخر معناه عميل ممكن يشتري من مكان تاني.',
      solution: 'ربطنا وكيل ذكاء اصطناعي بالصفحة مباشرة. بيفهم العميل بيسأل عن إيه، ويرد من معلومات منتجات البراند، ولما حد يكون عايز يشتري بيمشّيه في الطلب خطوة بخطوة. وأي حاجة مش قادر عليها بتروح للفريق.',
      results: [
        'العميل بياخد رد في ثواني في أي وقت',
        'الفريق مبقاش بيضيع يومه في نفس الأسئلة',
        'مبيعات أقل بتضيع بسبب التأخير أو نسيان المتابعة',
        'ردود ثابتة ودقيقة عن المنتجات والأسعار',
      ],
      flow: ['العميل يبعت رسالة أو كومنت على Instagram', 'n8n يستقبلها ويبعتها للوكيل', 'الوكيل يراجع معلومات المنتجات ويفهم العميل عايز إيه', 'الأسئلة بتاخد رد فوري، واللي عايز يشتري بيتوجه للطلب', 'أي حالة غريبة بتتحول للفريق'],
    },
  },
  {
    slug: 'shopify-checkout-recovery',
    client: 'E-commerce store',
    stack: ['Shopify API', 'n8n'],
    en: {
      category: 'E-commerce automation',
      title: 'Recovering abandoned Shopify checkouts',
      summary: 'A workflow that follows up on every unfinished checkout and records which ones were recovered and which were lost.',
      problem: 'Customers were adding products, starting checkout, and leaving. Without a follow-up process most of these went unnoticed, and nobody knew how many sales were slipping away.',
      solution: 'We built a workflow that picks up every abandoned checkout from Shopify, checks whether the customer came back and paid, and if not, runs a follow-up sequence. Every checkout ends up marked as recovered or lost, so the numbers are always clear.',
      results: [
        'Every abandoned checkout gets a follow-up, automatically',
        'No manual chasing from the sales team',
        'A clear record of recovered and lost checkouts',
        'More chances to turn interested visitors into orders',
      ],
      flow: ['Shopify reports an abandoned checkout', 'n8n checks whether the order was completed', 'Completed: logged as recovered', 'Not completed: the follow-up sequence starts', 'Window ends with no order: logged as lost'],
    },
    ar: {
      category: 'أتمتة للمتاجر الإلكترونية',
      title: 'استرجاع عمليات الشراء اللي ماكملتش على Shopify',
      summary: 'نظام بيتابع كل عملية شراء ماكملتش، وبيسجل إيه اللي رجع وإيه اللي ضاع.',
      problem: 'العملاء كانوا بيضيفوا منتجات ويبدأوا الدفع وبعدين يمشوا. من غير متابعة أغلب الحالات دي كانت بتعدي من غير ما حد ياخد باله، ومحدش عارف قد إيه مبيعات بتضيع.',
      solution: 'عملنا workflow بياخد كل عملية شراء ماكملتش من Shopify، ويشوف العميل رجع دفع ولا لأ، ولو مارجعش يبدأ سلسلة متابعة. وكل عملية في الآخر بتتسجل إنها رجعت أو ضاعت، فالأرقام دايماً واضحة.',
      results: [
        'كل عملية ماكملتش بتتابع لوحدها',
        'فريق المبيعات مبقاش بيجري ورا العملاء يدوي',
        'سجل واضح باللي رجع واللي ضاع',
        'فرص أكتر إن الزائر المهتم يتحول لطلب',
      ],
      flow: ['Shopify يبلّغ إن في عملية شراء ماكملتش', 'n8n يشوف الطلب اتكمل ولا لأ', 'اتكمل: يتسجل إنه رجع', 'ماتكملش: تبدأ رسايل المتابعة', 'المدة خلصت من غير طلب: يتسجل إنه ضاع'],
    },
  },
  {
    slug: 'marketing-house-ai-creatives',
    client: 'Marketing House',
    stack: ['n8n', 'fal.ai', 'Flux', 'Google Sheets'],
    highlight: { en: '65 images in under 5 minutes', ar: '65 صورة في أقل من 5 دقايق' },
    en: {
      category: 'AI creative production',
      title: 'Ad creatives at scale for a marketing agency',
      summary: 'A system that turns campaign ideas into ready-to-use ad images, producing 65 images in under 5 minutes.',
      problem: 'Testing many ad variations is how performance campaigns win, but the agency was always waiting on design. There were never enough creatives to test new angles, fight ad fatigue, or target different audiences.',
      solution: 'We built a workflow where the team writes campaign hooks in a Google Sheet. An AI model turns each hook into a detailed image prompt, the images are generated automatically, and the finished files are saved and linked back in the same sheet, ready for the ad account.',
      results: [
        '65 images generated in under 5 minutes',
        'Much less waiting on design for test creatives',
        'Lower cost per creative',
        'Faster testing across audiences and campaigns',
      ],
      flow: ['The team adds campaign hooks to a Google Sheet', 'An AI model writes a detailed prompt for each one', 'Images are generated with Flux through fal.ai', 'Selected images can be turned into short video loops', 'Files are stored and the links are written back to the sheet'],
    },
    ar: {
      category: 'إنتاج محتوى بالذكاء الاصطناعي',
      title: 'تصميمات إعلانية بالجملة لوكالة تسويق',
      summary: 'نظام بيحوّل أفكار الحملات لصور إعلانية جاهزة، وطلّع 65 صورة في أقل من 5 دقايق.',
      problem: 'تجربة أشكال كتير من الإعلان هي اللي بتكسّب الحملات، بس الوكالة كانت دايماً مستنية التصميم. عمر ما كان فيه تصميمات كفاية تجرب بيها زوايا جديدة أو تغيّر للجمهور اللي زهق أو تستهدف جماهير مختلفة.',
      solution: 'عملنا workflow الفريق فيه بيكتب أفكار الحملة في Google Sheet. موديل ذكاء اصطناعي بيحوّل كل فكرة لوصف تفصيلي للصورة، والصور بتتعمل أوتوماتيك، والملفات النهائية بتتحفظ ولينكاتها بترجع في نفس الشيت، جاهزة لحساب الإعلانات.',
      results: [
        '65 صورة في أقل من 5 دقايق',
        'انتظار أقل بكتير للتصميم في تصميمات التجربة',
        'تكلفة أقل للتصميم الواحد',
        'تجربة أسرع على جماهير وحملات مختلفة',
      ],
      flow: ['الفريق يكتب أفكار الحملة في Google Sheet', 'موديل ذكاء اصطناعي يكتب وصف تفصيلي لكل فكرة', 'الصور تتعمل بـ Flux عن طريق fal.ai', 'الصور المختارة ممكن تتحول لفيديوهات قصيرة', 'الملفات تتحفظ واللينكات ترجع للشيت'],
    },
  },
  {
    slug: 'telegram-expense-tracker',
    client: 'Internal tool',
    stack: ['Telegram', 'n8n', 'Google Sheets'],
    en: {
      category: 'Finance automation',
      title: 'Logging expenses and commissions from Telegram',
      summary: 'A Telegram bot that lets the team record expenses and commissions in one message and keeps project margins up to date.',
      problem: 'Expenses like ad spend and tool subscriptions were often logged late or forgotten, and commissions were reconciled by hand across several spreadsheets. Reports came late and project margins were never quite right.',
      solution: 'We built a Telegram bot connected to an n8n workflow. Team members send a short message with the amount and the project. The workflow does the calculations, converts currencies, updates the project margin, records everything in the company’s Google Sheets ledger, and replies with a confirmation.',
      results: [
        'Logging an expense takes one message',
        'No more manual spreadsheet reconciliation',
        'Project margins update with every entry',
        'One clear financial record for the whole team',
      ],
      flow: ['A team member sends “/expense 150 usd hosting project-A”', 'n8n reads the amount, currency and project', 'The amount is converted and the project margin recalculated', 'The entry is added to the Google Sheets ledger', 'The bot replies with the updated margin'],
    },
    ar: {
      category: 'أتمتة الحسابات',
      title: 'تسجيل المصاريف والعمولات من Telegram',
      summary: 'بوت على Telegram بيخلي الفريق يسجل المصاريف والعمولات في رسالة واحدة، وبيحدّث هوامش ربح المشاريع لوحده.',
      problem: 'مصاريف زي الإعلانات واشتراكات الأدوات كانت بتتسجل متأخر أو بتتنسي، والعمولات كانت بتتراجع يدوي على كذا شيت. التقارير كانت بتتأخر وهوامش الربح عمرها ما كانت مظبوطة.',
      solution: 'عملنا بوت على Telegram متوصل بـ workflow على n8n. الفريق بيبعت رسالة قصيرة فيها المبلغ والمشروع. النظام بيعمل الحسابات ويحوّل العملة ويحدّث هامش ربح المشروع ويسجل كل حاجة في دفتر الحسابات على Google Sheets، وبعدها يرد بتأكيد.',
      results: [
        'تسجيل أي مصروف بقى رسالة واحدة',
        'مفيش مراجعة يدوية للشيتات',
        'هوامش الربح بتتحدث مع كل عملية',
        'سجل مالي واحد واضح للفريق كله',
      ],
      flow: ['حد من الفريق يبعت “/expense 150 usd hosting project-A”', 'n8n يقرا المبلغ والعملة والمشروع', 'المبلغ يتحوّل وهامش ربح المشروع يتحسب من جديد', 'العملية تتضاف لدفتر الحسابات على Google Sheets', 'البوت يرد بهامش الربح الجديد'],
    },
  },
];

export const path = (lang: Lang, p = '') => (lang === 'ar' ? `/ar${p}` : p || '/');
