export type BlogLang = 'en' | 'as' | 'bn';

export interface BlogTranslation {
  langLabel: string;
  backToBlog: string;
  date: string;
  readTime: string;
  category: string;
  titlePart1: string;
  titlePart2: string;
  lead1: string;
  lead2: string;
  keyTakeawaysTitle: string;
  keyTakeaways: string[];
  turningPointTitle: string;
  turningPointParagraphs: string[];
  humanVsAiTitle: string;
  humanVsAiIntro: string;
  cognitiveLabel: string;
  cognitiveText: string;
  physicalLabel: string;
  physicalText: string;
  humanVsAiOutro: string;
  developingTitle: string;
  developingP1: string;
  developingP2: string;
  developingCallout: string;
  educationTitle: string;
  educationIntro: string;
  educationBullets: { label: string; text: string }[];
  educationOutro: string;
  dignityTitle: string;
  dignityP1: string;
  dignityP2: string;
  dignityP3: string;
  blueprintBadge: string;
  blueprintTitle: string;
  blueprintIntro: string;
  steps: {
    num: string;
    title: string;
    intro: string;
    items: { title: string; desc: string }[];
  }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  choiceTitle: string;
  choiceIntro: string;
  choiceList: { bold: string; rest: string }[];
  choiceClosing: string;
  likesLabel: string;
  shareLabel: string;
  copiedMsg: string;
  relatedTopics: string;
  publishTitle: string;
  publishBodyPrefix: string;
  publishBodySuffix: string;
  exploreTitle: string;
  exploreBody: string;
  exploreCta: string;
}

export const BLOG_TRANSLATIONS: Record<BlogLang, BlogTranslation> = {
  en: {
    langLabel: 'English',
    backToBlog: 'Back to Blog Page',
    date: 'December 29, 2026',
    readTime: '5 min read',
    category: 'FUTURE OF WORK & TECHNOLOGY',
    titlePart1: 'AI and Robotics Impact on Jobs:',
    titlePart2: '2027 Survival Blueprint',
    lead1:
      'The world is changing at superspeed. Driven by the relentless rise of artificial intelligence (AI) and physical automation, the foundations of modern society — our concept of work, the value of human skill, and even the meaning of money — are transforming before our eyes.',
    lead2:
      'This is no longer a distant science-fiction scenario. It is an urgent, unfolding race between exponential machine progress and linear human adaptation. And right now, humanity is falling behind.',
    keyTakeawaysTitle: 'Key Takeaways',
    keyTakeaways: [
      'Industry projections from 2026 signal that AI and robotics progress in 2027 could accelerate 10x faster, compressing decades of disruption into just 2–3 years.',
      'Both cognitive labor (LLMs) and physical labor (robotics) are advancing simultaneously, threatening traditional career paths and higher education.',
      'Developing countries face the sharpest risk due to limited time and safety-net resources.',
      'Immediate action is essential: Individuals must shift from competing with AI to commanding it, educators must reinvent learning, and governments must build a new social contract.',
    ],
    turningPointTitle: 'Why 2027 Is a Turning Point for AI and Robotics',
    turningPointParagraphs: [
      'Within the next two to three years, the global economy faces the real possibility of shifting toward a largely jobless model — one where human workers are displaced regardless of their degrees, qualifications, skills, or years of expertise.',
      'According to industry projections from 2026, leading AI companies have signaled that in 2027, progress in AI and robotics will accelerate to 10 times faster than the pace seen in 2026. When technological capability compounds at that speed, society does not get decades to adjust. It gets months.',
      'Philosophers, thinkers, sociologists, scientists, and AI experts have already begun sounding the alarm. Their message is clear: we are marching into deep uncertainty, facing the prospect of losing not just one category of labor, but all of them — physical, mental, and intellectual.',
    ],
    humanVsAiTitle: 'Human vs. AI and Robotics: An Uneven Race',
    humanVsAiIntro:
      'For the first time in history, human beings are no longer the undisputed apex of intelligence or capability on Earth. Compared to frontier AI models and next-generation robots, the gap is widening rapidly:',
    cognitiveLabel: 'Cognitive Labor:',
    cognitiveText:
      'Human brains simply cannot process information, synthesize patterns, or generate output at the speed and scale of large language models (LLMs) and autonomous AI agents.',
    physicalLabel: 'Physical Labor:',
    physicalText:
      'Human bodies cannot compete with autonomous robots in endurance, precision, cost, or 24/7 reliability.',
    humanVsAiOutro:
      'In both arenas — mind and muscle — we stand to lose if we try to compete head-on. Rather than ruling the world through our tools, we risk being governed by the systems we built. Worse still, we are flying blind: we do not know whether the autonomous systems of tomorrow will be indifferent, benign, or "cruel-hearted" in their optimization.',
    developingTitle: 'How AI Automation Threatens Developing Countries',
    developingP1:
      'While wealthy nations debate universal basic income (UBI) and AI safety frameworks, the urgency of AI job displacement is far more severe for developing countries.',
    developingP2:
      'We are approaching an unprecedented environment where survival itself will become extraordinarily tough for hundreds of millions of people in lower-income nations. Many governments lack the fiscal space, digital infrastructure, or political bandwidth to even plan for the disruption arriving within the next two to three years — let alone cushion their populations against mass unemployment.',
    developingCallout:
      'When jobs vanish faster than social safety nets can be built, economic displacement quickly becomes a humanitarian crisis.',
    educationTitle: 'Will Higher Education Still Matter in an Automated World?',
    educationIntro:
      'If human beings have no paid work in the future, everyday questions become existential:',
    educationBullets: [
      {
        label: 'Livelihood:',
        text: 'How will families earn a living and pay for daily necessities?',
      },
      {
        label: 'Essential Systems:',
        text: 'How will society fund education, scientific research, and healthcare?',
      },
      {
        label: 'The Next Generation:',
        text: 'What will happen to our children when they reach 20 to 22 years of age?',
      },
    ],
    educationOutro:
      'If AI and robots perform nearly every white-collar and blue-collar task better and cheaper than a recent graduate, higher education built solely on rote knowledge will lose its power to guarantee a livelihood.',
    dignityTitle: 'More Than Food and Shelter: Protecting Human Dignity',
    dignityP1:
      'Humanity’s crisis is not merely biological; it is civilizational. Because we are civilized, we are determined not to survive on food and shelter alone. A meaningful human life requires dignity, purpose, and social fabric — healthcare, education, community, culture, and faith.',
    dignityP2:
      'Facing this moment, deeper questions inevitably arise: What plans has Almighty God made for us? Are we standing at the threshold of a new human revolution — one where technology frees us to redefine purpose — or are we witnessing the twilight of the human era, where the Earth is quietly prepared for a new kind of "generation" without a single physical bomb ever being dropped?',
    dignityP3:
      'We cannot simply surrender ourselves to AI and robots. We must sustain ourselves, protect our dignity, and keep living.',
    blueprintBadge: 'URGENT 3-STEP ACTION PLAN',
    blueprintTitle: 'The Immediate Blueprint: How Humanity Can Act Right Now',
    blueprintIntro:
      'Panic will not save us, and waiting for governments alone is too slow. If AI and robotics are moving at 10x speed, our response must begin today — across three urgent fronts:',
    steps: [
      {
        num: '1',
        title: 'For Individuals: Stop Competing with Machines — Command Them',
        intro:
          'Trying to out-type, out-memorize, or out-work an AI in repetitive tasks is a losing battle. Instead, immediately pivot to what machines cannot own:',
        items: [
          {
            title: 'Become an AI Orchestrator',
            desc: 'Learn to direct, verify, and combine AI tools to multiply your own output. In the coming years, the divide will not just be human vs. AI — it will be humans who command AI vs. humans who ignore it.',
          },
          {
            title: 'Double Down on Human-Only Value',
            desc: 'Invest in skills anchored in accountability, empathy, trust, and physical presence — leadership, caregiving, conflict resolution, local entrepreneurship, complex craftsmanship, and ethical judgment.',
          },
          {
            title: 'Build Resilient, Multi-Stream Livelihoods',
            desc: 'Do not rely on a single traditional job title. Combine domain expertise, digital tools, and local community needs so no single wave of automation can wipe out your income overnight.',
          },
        ],
      },
      {
        num: '2',
        title: 'For Families & Educators: Reinvent the Path for the Next Generation',
        intro:
          'We cannot keep preparing 20-to-22-year-olds for an economy that is disappearing. Starting now:',
        items: [
          {
            title: 'Shift from Memorization to Problem-Solving',
            desc: 'A degree built on repeating textbook answers is obsolete. Education must immediately prioritize critical thinking, systems design, ethics, entrepreneurship, and hands-on building with AI and robotics.',
          },
          {
            title: 'Teach Ownership, Not Just Employment',
            desc: 'Prepare young people to create value, run small AI-powered ventures, and serve real local needs — rather than waiting in line for shrinking entry-level corporate roles.',
          },
        ],
      },
      {
        num: '3',
        title: 'For Governments & Society: Build a New Social Contract Before Crisis Hits',
        intro:
          'Especially in developing nations, waiting two or three years to act means reacting after mass displacement has already arrived:',
        items: [
          {
            title: 'Share the Automation Dividend',
            desc: 'If machines and AI generate 10x productivity with fewer human workers, societies must urgently design policies — such as automation dividends or productivity-linked funds — to guarantee essential human dignity: healthcare, education, food security, and basic stability.',
          },
          {
            title: 'Keep Humans in the Loop by Law',
            desc: 'Critical decisions in medicine, justice, finance, and governance must legally require human accountability, ensuring technology serves humanity rather than replacing human moral agency.',
          },
          {
            title: 'Democratize Access, Not Just Control',
            desc: 'Developing countries must invest urgently in open-source AI, local digital infrastructure, and mass upskilling so the benefits of this revolution do not belong solely to a handful of global monopolies.',
          },
        ],
      },
    ],
    faqTitle: 'Frequently Asked Questions (FAQ)',
    faqs: [
      {
        q: 'Will AI and robotics replace all human jobs by 2027?',
        a: 'Not all jobs will vanish overnight, but routine cognitive and repetitive physical roles face rapid displacement over the next 2–3 years. Jobs requiring human accountability, physical adaptability, empathy, and AI orchestration will remain essential.',
      },
      {
        q: 'What skills cannot be replaced by AI and automation?',
        a: 'Skills rooted in moral accountability, emotional intelligence, complex leadership, hands-on trades, community trust, and strategic AI direction are the hardest for machines to replicate.',
      },
      {
        q: 'How can developing countries prepare for the 2027 AI wave?',
        a: 'Developing nations should urgently invest in open-source AI access, practical digital upskilling, entrepreneurship-focused education reform, and social safety nets funded by productivity gains before mass unemployment hits.',
      },
    ],
    choiceTitle: 'The Choice Before Us',
    choiceIntro:
      'The race between AI, robotics, and humanity is no longer theoretical. Every month of 10x acceleration narrows the window we have to respond. We do not have to surrender to a jobless, purposeless future — the technology is moving fast, but human will, adaptability, and solidarity can move faster if we choose to act immediately.',
    choiceList: [
      {
        bold: 'Adapt your skills today',
        rest: ' — shift from doing routine work to directing intelligent systems.',
      },
      {
        bold: 'Protect human dignity',
        rest: ' — demand policies and education that value people above pure efficiency.',
      },
      {
        bold: 'Stay united',
        rest: ' — because survival in this new era will belong not to those who run fastest alone, but to the societies that refuse to leave their people behind.',
      },
    ],
    choiceClosing:
      'The clock is ticking. The future will not wait for us to catch up — so let us start building it now.',
    likesLabel: 'Likes',
    shareLabel: 'Share',
    copiedMsg: 'Link copied to clipboard!',
    relatedTopics: 'Related Topics & Discussions',
    publishTitle: 'Publish Your Article on Our Platform — ',
    publishBodyPrefix:
      'Would you like to share your expertise? Send your technology or business drafts in Word, PDF, or image format to ',
    publishBodySuffix: ' for editorial review.',
    exploreTitle: 'Explore More Innovations',
    exploreBody:
      'Discover how Algoguido Technologies is engineering enterprise systems, AI orchestration, and professional training.',
    exploreCta: 'VISIT ALGOGUIDO CORPORATE SITE',
  },

  as: {
    langLabel: 'অসমীয়া',
    backToBlog: 'ব্লগ পৃষ্ঠালৈ উভতি যাওক',
    date: '২৯ ডিচেম্বৰ, ২০২৬',
    readTime: '৫ মিনিটৰ পাঠ',
    category: 'কৰ্মজীৱন আৰু প্ৰযুক্তিৰ ভৱিষ্যত',
    titlePart1: 'চাকৰিত AI আৰু ৰবটিক্সৰ প্ৰভাৱ:',
    titlePart2: '২০২৭ চনৰ অস্তিত্ব ৰক্ষাৰ পৰিকল্পনা',
    lead1:
      'পৃথিৱীখন অতি তীব্ৰ গতিৰে সলনি হৈছে। কৃত্ৰিম বুদ্ধিমত্তা (AI) আৰু শাৰীৰিক অটোমেচনৰ অবিৰত উত্থানৰ ফলত আধুনিক সমাজৰ মূল ভেটি — আমাৰ কামৰ ধাৰণা, মানুহৰ দক্ষতাৰ মূল্য, আনকি ধনৰ অৰ্থও — আমাৰ চকুৰ আগতেই ৰূপান্তৰিত হৈছে।',
    lead2:
      'এয়া এতিয়া কোনো দূৰৱৰ্তী কল্পবিজ্ঞান নহয়। এয়া যন্ত্ৰৰ সূচকীয় অগ্ৰগতি আৰু মানুহৰ ধীৰ অভিযোজনৰ মাজত এক জৰুৰী দৌৰ। আৰু এই মুহূৰ্তত মানৱজাতি পিছ পৰি ৰৈছে।',
    keyTakeawaysTitle: 'মূল সাৰাংশ',
    keyTakeaways: [
      '২০২৬ চনৰ উদ্যোগিক পূৰ্বানুমান অনুসৰি ২০২৭ চনত AI আৰু ৰবটিক্সৰ অগ্ৰগতি ১০ গুণ দ্ৰুত হ’ব পাৰে, যাৰ ফলত কেইবা দশকৰ পৰিৱৰ্তন মাত্ৰ ২–৩ বছৰতে ঘটিব।',
      'বৌদ্ধিক শ্ৰম (LLM) আৰু শাৰীৰিক শ্ৰম (ৰবটিক্স) দুয়োটাই একেলগে আগবাঢ়িছে, যাৰ ফলত পৰম্পৰাগত কেৰিয়াৰ আৰু উচ্চ শিক্ষা বিপদত পৰিছে।',
      'সীমিত সময় আৰু সামাজিক সুৰক্ষা ব্যৱস্থাৰ অভাৱৰ বাবে উন্নয়নশীল দেশসমূহ আটাইতকৈ তীব্ৰ বিপদৰ সম্মুখীন হৈছে।',
      'তৎকালীন পদক্ষেপ অপৰিহাৰ্য: ব্যক্তিসকলে AI-ৰ সৈতে প্ৰতিযোগিতা কৰাৰ পৰিৱৰ্তে ইয়াক পৰিচালনা কৰিবলৈ শিকিব লাগিব, শিক্ষাবিদসকলে শিক্ষা পদ্ধতি সলনি কৰিব লাগিব, আৰু চৰকাৰে এক নতুন সামাজিক চুক্তি গঢ়ি তুলিব লাগিব।',
    ],
    turningPointTitle: '২০২৭ চন কিয় AI আৰু ৰবটিক্সৰ বাবে এক সন্ধিক্ষণ',
    turningPointParagraphs: [
      'অহা দুই-তিনি বছৰৰ ভিতৰত বিশ্ব অৰ্থনীতিয়ে এক বৃহৎ চাকৰি-বিহীন আৰ্হিৰ ফালে গতি কৰাৰ বাস্তৱ সম্ভাৱনাৰ সম্মুখীন হৈছে — য’ত ডিগ্ৰী, যোগ্যতা, দক্ষতা বা বহু বছৰৰ অভিজ্ঞতা থকাৰ পাছতো মানৱ কৰ্মীসকল কৰ্মহীন হৈ পৰিব পাৰে।',
      '২০২৬ চনৰ উদ্যোগিক পূৰ্বানুমান অনুসৰি, আগশাৰীৰ AI কোম্পানীসমূহে ইংগিত দিছে যে ২০২৭ চনত AI আৰু ৰবটিক্সৰ অগ্ৰগতি ২০২৬ চনতকৈ ১০ গুণ বেছি দ্ৰুত হ’ব। যেতিয়া প্ৰযুক্তিগত ক্ষমতা সেই গতিৰে বাঢ়ে, তেতিয়া সমাজে খাপ খুৱাবলৈ দশক নাপায় — কেৱল কেইমাহমানহে সময় পায়।',
      'দাৰ্শনিক, চিন্তাবিদ, সমাজবিজ্ঞানী, বিজ্ঞানী আৰু AI বিশেষজ্ঞসকলে ইতিমধ্যে সতৰ্কবাণী জাৰি কৰিবলৈ আৰম্ভ কৰিছে। তেওঁলোকৰ বাৰ্তা স্পষ্ট: আমি এক গভীৰ অনিশ্চয়তাৰ দিশে আগবাঢ়িছোঁ, য’ত আমি কেৱল এটা শ্ৰেণীৰ শ্ৰম নহয়, বৰং সকলো শ্ৰেণীৰ শ্ৰম — শাৰীৰিক, মানসিক আৰু বৌদ্ধিক — হেৰুওৱাৰ সম্ভাৱনাৰ সম্মুখীন হৈছোঁ।',
    ],
    humanVsAiTitle: 'মানুহ বনাম AI আৰু ৰবটিক্স: এক অসম দৌৰ',
    humanVsAiIntro:
      'ইতিহাসত প্ৰথমবাৰৰ বাবে মানুহ পৃথিৱীৰ বুদ্ধিমত্তা বা ক্ষমতাৰ একছত্ৰী অধিকাৰী হৈ থকা নাই। অত্যাধুনিক AI মডেল আৰু নতুন প্ৰজন্মৰ ৰবটৰ তুলনাত এই ব্যৱধান দ্ৰুতগতিত বৃদ্ধি পাইছে:',
    cognitiveLabel: 'বৌদ্ধিক শ্ৰম:',
    cognitiveText:
      'মানুহৰ মগজুৱে কেতিয়াও বৃহৎ ভাষা মডেল (LLM) আৰু স্বয়ংক্ৰিয় AI এজেণ্টৰ গতি আৰু পৰিসৰৰ সৈতে তথ্য বিশ্লেষণ বা উৎপাদন কৰিব নোৱাৰে।',
    physicalLabel: 'শাৰীৰিক শ্ৰম:',
    physicalText:
      'সহনশীলতা, নিখুঁততা, খৰচ বা ২৪ ঘণ্টীয়া নিৰ্ভৰযোগ্যতাৰ ক্ষেত্ৰত মানুহৰ শৰীৰে স্বয়ংক্ৰিয় ৰবটৰ সৈতে প্ৰতিযোগিতা কৰিব নোৱাৰে।',
    humanVsAiOutro:
      'বুদ্ধি আৰু শাৰীৰিক শক্তি — এই দুয়োটা ক্ষেত্ৰতে আমি যদি মুখামুখি প্ৰতিযোগিতা কৰোঁ তেন্তে হাৰিব লাগিব। আমি নিৰ্মাণ কৰা যন্ত্ৰৰ ওপৰত শাসন কৰাৰ পৰিৱৰ্তে আমি নিজেই সেই ব্যৱস্থাৰ দ্বাৰা শাসিত হোৱাৰ আশংকা আহি পৰিছে। তাতোকৈ চিন্তনীয় কথা হ’ল — ভৱিষ্যতৰ স্বয়ংক্ৰিয় ব্যৱস্থাবোৰ মানুহৰ প্ৰতি উদাসীন, দয়ালু নে নিষ্ঠুৰ হ’ব, সেয়া আমি এতিয়াও নাজানো।',
    developingTitle: 'AI অটোমেচনে উন্নয়নশীল দেশসমূহক কেনেকৈ ভাবুকি দিছে',
    developingP1:
      'ধনী দেশসমূহে যেতিয়া সাৰ্বজনীন মৌলিক আয় (UBI) আৰু AI সুৰক্ষা নীতিৰ বিষয়ে আলোচনা কৰি আছে, তেতিয়া উন্নয়নশীল দেশসমূহৰ বাবে AI-ৰ ফলত চাকৰি হেৰুওৱাৰ জৰুৰী অৱস্থা বহু বেছি ভয়াৱহ।',
    developingP2:
      'আমি এনে এক অভূতপূৰ্ব পৰিস্থিতিৰ দিশে আগবাঢ়িছোঁ য’ত নিম্ন আয়ৰ দেশসমূহৰ কোটি কোটি মানুহৰ বাবে জীয়াই থকাটোৱেই অতিকৈ কঠিন হৈ পৰিব। বহু চৰকাৰৰ ওচৰত অহা দুই-তিনি বছৰত আহিবলগীয়া এই পৰিৱৰ্তনৰ পৰিকল্পনা কৰিবলৈও আৰ্থিক সামৰ্থ্য, ডিজিটেল আন্তঃগাঁথনি বা ৰাজনৈতিক প্ৰস্তুতি নাই — গণ নিবনুৱা সমস্যাৰ পৰা জনসাধাৰণক ৰক্ষা কৰাটো দূৰৈৰ কথা।',
    developingCallout:
      'যেতিয়া সামাজিক সুৰক্ষা ব্যৱস্থা গঢ়ি তোলাতকৈ দ্ৰুতগতিত চাকৰি নাইকিয়া হয়, তেতিয়া অৰ্থনৈতিক সংকটে তৎক্ষণাত মানৱীয় সংকটৰ ৰূপ লয়।',
    educationTitle: 'যান্ত্ৰিক পৃথিৱীত উচ্চ শিক্ষাৰ গুৰুত্ব থাকিবনে?',
    educationIntro:
      'ভৱিষ্যতে যদি মানুহৰ হাতত উপাৰ্জনৰ কাম নাথাকে, তেন্তে দৈনন্দিন জীৱনৰ প্ৰশ্নবোৰ অস্তিত্বৰ সংকটত পৰিণত হ’ব:',
    educationBullets: [
      {
        label: 'জীৱিকা:',
        text: 'পৰিয়ালবোৰে কেনেকৈ উপাৰ্জন কৰিব আৰু দৈনন্দিন প্ৰয়োজনীয় বস্তু কিনিব?',
      },
      {
        label: 'অত্যাৱশ্যকীয় ব্যৱস্থা:',
        text: 'সমাজে শিক্ষা, বৈজ্ঞানিক গৱেষণা আৰু স্বাস্থ্যসেৱাৰ খৰচ কেনেকৈ বহন কৰিব?',
      },
      {
        label: 'ভৱিষ্যত প্ৰজন্ম:',
        text: 'আমাৰ সন্তানসকলে যেতিয়া ২০–২২ বছৰ বয়সত ভৰি দিব, তেতিয়া তেওঁলোকৰ কি হ’ব?',
      },
    ],
    educationOutro:
      'যদি এজন সদ্য স্নাতকতকৈ AI আৰু ৰবটে প্ৰায় সকলো কাৰ্যালয় আৰু শাৰীৰিক কাম কম খৰচত আৰু বেছি ভালকৈ কৰিব পাৰে, তেন্তে কেৱল মুখস্থ বিদ্যাৰ ওপৰত আধাৰিত উচ্চ শিক্ষাই জীৱিকা নিশ্চিত কৰাৰ শক্তি হেৰুৱাব।',
    dignityTitle: 'খাদ্য আৰু আশ্ৰয়তকৈও অধিক: মানৱ মৰ্যাদা ৰক্ষা',
    dignityP1:
      'মানৱজাতিৰ এই সংকট কেৱল জৈৱিক নহয়; এয়া সভ্যতাৰ সংকট। আমি সভ্য মানুহ, সেয়ে কেৱল খাদ্য আৰু আশ্ৰয় লৈয়েই জীয়াই থাকিব নিবিচাৰোঁ। এক অৰ্থপূৰ্ণ মানৱ জীৱনৰ বাবে মৰ্যাদা, উদ্দেশ্য আৰু সামাজিক বান্ধোন — স্বাস্থ্যসেৱা, শিক্ষা, সমাজ, সংস্কৃতি আৰু বিশ্বাস — অতি প্ৰয়োজনীয়।',
    dignityP2:
      'এই সন্ধিক্ষণত গভীৰ প্ৰশ্নবোৰ মনলৈ আহে: সৰ্বশক্তিমান ঈশ্বৰে আমাৰ বাবে কি পৰিকল্পনা কৰি থৈছে? আমি কি এক নতুন মানৱ বিপ্লৱৰ দুৱাৰমুখত থিয় হৈ আছোঁ — য’ত প্ৰযুক্তিয়ে আমাক জীৱনৰ উদ্দেশ্য নতুনকৈ গঢ়িবলৈ মুক্ত কৰিব — নে আমি মানৱ যুগৰ অন্তিম সময়ছোৱাৰ সাক্ষী হৈছোঁ, য’ত এটাও বোমা নিক্ষেপ নকৰাকৈয়ে পৃথিৱীখন এক নতুন "প্ৰজন্ম"ৰ বাবে সাজু কৰা হৈছে?',
    dignityP3:
      'আমি কেৱল AI আৰু ৰবটৰ ওচৰত আত্মসমৰ্পণ কৰিব নোৱাৰোঁ। আমি নিজকে টিকাই ৰাখিব লাগিব, আমাৰ মৰ্যাদা ৰক্ষা কৰিব লাগিব আৰু আগুৱাই যাব লাগিব।',
    blueprintBadge: 'জৰুৰী ৩-স্তৰীয় কাৰ্যপৰিকল্পনা',
    blueprintTitle: 'তাৎক্ষণিক পৰিকল্পনা: মানৱজাতিয়ে এতিয়াই কেনেকৈ পদক্ষেপ ল’ব পাৰে',
    blueprintIntro:
      'আতংকিত হ’লে আমাৰ ৰক্ষা নহ’ব, আৰু কেৱল চৰকাৰৰ ওপৰত নিৰ্ভৰ কৰি থকাটোও অতি লেহেমীয়া হ’ব। যদি AI আৰু ৰবটিক্স ১০ গুণ গতিৰে আগবাঢ়িছে, তেন্তে আমাৰ সঁহাৰি আজিৰ পৰাই — তিনিটা জৰুৰী দিশত আৰম্ভ হ’ব লাগিব:',
    steps: [
      {
        num: '১',
        title: 'ব্যক্তিসকলৰ বাবে: যন্ত্ৰৰ সৈতে প্ৰতিযোগিতা বন্ধ কৰক — যন্ত্ৰক পৰিচালনা কৰক',
        intro:
          'পুনৰাবৃত্তিমূলক কামত AI-তকৈ বেছি দ্ৰুত টাইপ বা মুখস্থ কৰিবলৈ চেষ্টা কৰাটো এক পৰাজিত যুদ্ধ। তাৰ পৰিৱৰ্তে যন্ত্ৰই আয়ত্ত কৰিব নোৱাৰা দিশবোৰত গুৰুত্ব দিয়ক:',
        items: [
          {
            title: 'এজন AI পৰিচালক (Orchestrator) হওক',
            desc: 'নিজৰ উৎপাদনশীলতা বহুগুণে বৃদ্ধি কৰিবলৈ AI সঁজুলিবোৰ নিৰ্দেশনা দিবলৈ, পৰীক্ষা কৰিবলৈ আৰু একত্ৰিত কৰিবলৈ শিকক। অহা বছৰবোৰত মূল পাৰ্থক্য মানুহ বনাম AI নহ’ব — বৰং AI পৰিচালনা কৰা মানুহ বনাম AI-ক উপেক্ষা কৰা মানুহৰ মাজত হ’ব।',
          },
          {
            title: 'কেৱল মানুহৰ বাবে সম্ভৱ মূল্যবোধ গঢ়ক',
            desc: 'দায়বদ্ধতা, সহানুভূতি, বিশ্বাস আৰু শাৰীৰিক উপস্থিতিৰ ওপৰত আধাৰিত দক্ষতাত বিনিয়োগ কৰক — নেতৃত্ব, সেৱা, বিবাদ মীমাংসা, স্থানীয় উদ্যোগ, জটিল হস্তশিল্প আৰু নৈতিক বিচাৰ।',
          },
          {
            title: 'বহুমুখী উপাৰ্জনৰ পথ গঢ়ি তোলক',
            desc: 'কেৱল এটা পৰম্পৰাগত চাকৰিৰ ওপৰত নিৰ্ভৰ নকৰিব। বিষয়গত দক্ষতা, ডিজিটেল সঁজুলি আৰু স্থানীয় সমাজৰ প্ৰয়োজনীয়তা একত্ৰিত কৰক যাতে অটোমেচনৰ কোনো ঢৌৱে ৰাতিটোৰ ভিতৰতে আপোনাৰ উপাৰ্জন শেষ কৰিব নোৱাৰে।',
          },
        ],
      },
      {
        num: '২',
        title: 'পৰিয়াল আৰু শিক্ষাবিদসকলৰ বাবে: নতুন প্ৰজন্মৰ বাবে পথ পুনৰ নিৰ্মাণ কৰক',
        intro:
          'যিখন অৰ্থনীতি বিলুপ্ত হ’বলৈ গৈ আছে, তাৰ বাবে আমি ২০–২২ বছৰীয়া যুৱক-যুৱতীক প্ৰস্তুত কৰি থাকিব নোৱাৰোঁ। এতিয়াই আৰম্ভ কৰক:',
        items: [
          {
            title: 'মুখস্থ বিদ্যাৰ পৰা সমস্যা সমাধানলৈ পৰিৱৰ্তন',
            desc: 'পাঠ্যপুথিৰ উত্তৰ মুখস্থ কৰি পোৱা ডিগ্ৰী এতিয়া অচল। শিক্ষাত তৎকালীনভাৱে সমালোচনাত্মক চিন্তা, চিষ্টেম ডিজাইন, নৈতিকতা, উদ্যোগীকৰণ আৰু AI-ৰবটিক্সৰ ব্যৱহাৰিক নিৰ্মাণক অগ্ৰাধিকাৰ দিব লাগিব।',
          },
          {
            title: 'কেৱল চাকৰি নহয়, মালিকীস্বত্ব শিকাওক',
            desc: 'কমিবলৈ ধৰা কৰ্পোৰেট চাকৰিৰ শাৰীত থিয় হোৱাৰ পৰিৱৰ্তে যুৱক-যুৱতীসকলক মূল্য সৃষ্টি কৰিবলৈ, সৰু AI-ভিত্তিক উদ্যোগ চলাবলৈ আৰু স্থানীয় প্ৰয়োজন পূৰণ কৰিবলৈ প্ৰস্তুত কৰক।',
          },
        ],
      },
      {
        num: '৩',
        title: 'চৰকাৰ আৰু সমাজৰ বাবে: সংকট অহাৰ আগতেই এক নতুন সামাজিক চুক্তি গঢ়ক',
        intro:
          'বিশেষকৈ উন্নয়নশীল দেশসমূহত দুই-তিনি বছৰ অপেক্ষা কৰাৰ অৰ্থ হ’ল গণ নিবনুৱা অহাৰ পাছতহে সাৰ পোৱা:',
        items: [
          {
            title: 'অটোমেচনৰ লভ্যাংশ ভাগ-বতৰা কৰক',
            desc: 'যদি যন্ত্ৰ আৰু AI-য়ে কম মানুহৰ জৰিয়তে ১০ গুণ উৎপাদন কৰে, তেন্তে সমাজে তৎকালীনভাৱে এনে নীতি — যেনে অটোমেচন ডিভিডেণ্ড বা উৎপাদন-ভিত্তিক পুঁজি — গঢ়িব লাগিব যাতে স্বাস্থ্য, শিক্ষা, খাদ্য সুৰক্ষা আৰু মৌলিক স্থিৰতা নিশ্চিত হয়।',
          },
          {
            title: 'আইনৰ দ্বাৰা মানৱ নিয়ন্ত্ৰণ বজাই ৰাখক',
            desc: 'চিকিৎসা, ন্যায়, বিত্ত আৰু শাসন ব্যৱস্থাৰ গুৰুত্বপূৰ্ণ সিদ্ধান্তসমূহত আইনীভাৱে মানুহৰ দায়বদ্ধতা বাধ্যতামূলক কৰিব লাগিব, যাতে প্ৰযুক্তিয়ে মানুহৰ নৈতিক ক্ষমতা কাঢ়ি নলয়।',
          },
          {
            title: 'প্ৰযুক্তিৰ সাৰ্বজনীন প্ৰৱেশাধিকাৰ নিশ্চিত কৰক',
            desc: 'উন্নয়নশীল দেশসমূহে মুক্ত-উৎস (Open-Source) AI, স্থানীয় ডিজিটেল আন্তঃগাঁথনি আৰু গণ দক্ষতা বিকাশত জৰুৰীভাৱে বিনিয়োগ কৰিব লাগিব যাতে এই বিপ্লৱৰ লাভ কেৱল কেইটামান বিশ্বজোৰা একচেটিয়া প্ৰতিষ্ঠানৰ হাতত নাথাকে।',
          },
        ],
      },
    ],
    faqTitle: 'সঘনাই সোধা প্ৰশ্নসমূহ (FAQ)',
    faqs: [
      {
        q: '২০২৭ চনৰ ভিতৰত AI আৰু ৰবটিক্সে মানুহৰ সকলো চাকৰি কাঢ়ি নিবনে?',
        a: 'সকলো চাকৰি ৰাতিটোৰ ভিতৰতে শেষ নহ’ব, কিন্তু অহা ২–৩ বছৰত সাধাৰণ বৌদ্ধিক আৰু পুনৰাবৃত্তিমূলক শাৰীৰিক চাকৰিসমূহ দ্ৰুতগতিত হ্ৰাস পাব। মানৱীয় দায়বদ্ধতা, সহানুভূতি, শাৰীৰিক অভিযোজন আৰু AI পৰিচালনাৰ প্ৰয়োজন থকা কামবোৰ অপৰিহাৰ্য হৈ থাকিব।',
      },
      {
        q: 'কোনবোৰ দক্ষতা AI আৰু অটোমেচনে সলনি কৰিব নোৱাৰে?',
        a: 'নৈতিক দায়বদ্ধতা, আৱেগিক বুদ্ধিমত্তা, জটিল নেতৃত্ব, ব্যৱহাৰিক কাৰিকৰী কাম, সামাজিক বিশ্বাস আৰু কৌশলগত AI নিৰ্দেশনাৰ দৰে দক্ষতাবোৰ যন্ত্ৰৰ বাবে অনুকৰণ কৰাটো আটাইতকৈ কঠিন।',
      },
      {
        q: '২০২৭ চনৰ AI ঢৌৰ বাবে উন্নয়নশীল দেশসমূহে কেনেকৈ প্ৰস্তুতি চলাব পাৰে?',
        a: 'গণ নিবনুৱা অহাৰ আগতেই উন্নয়নশীল দেশসমূহে মুক্ত-উৎস AI-ৰ সুবিধা, ব্যৱহাৰিক ডিজিটেল দক্ষতা বিকাশ, উদ্যোগমুখী শিক্ষা সংস্কাৰ আৰু উৎপাদনশীলতাৰ লাভৰ পৰা সামাজিক সুৰক্ষা আঁচনিত বিনিয়োগ কৰিব লাগিব।',
      },
    ],
    choiceTitle: 'আমাৰ সম্মুখত থকা বিকল্প',
    choiceIntro:
      'AI, ৰবটিক্স আৰু মানৱজাতিৰ মাজৰ এই দৌৰ এতিয়া তাত্ত্বিক হৈ থকা নাই। ১০ গুণ গতিৰ প্ৰতিটো মাহেই আমাৰ সঁহাৰি দিয়াৰ সময় কমাই আনিছে। আমি চাকৰি-বিহীন, উদ্দেশ্যহীন ভৱিষ্যতৰ ওচৰত হাৰ মানিব নালাগে — প্ৰযুক্তি দ্ৰুতগতিত আগবাঢ়িছে, কিন্তু আমি যদি আজিৰ পৰাই পদক্ষেপ লওঁ তেন্তে মানুহৰ ইচ্ছাশক্তি, অভিযোজন ক্ষমতা আৰু ঐক্য তাতোকৈ দ্ৰুতগতিত আগবাঢ়িব পাৰে।',
    choiceList: [
      {
        bold: 'আজিই আপোনাৰ দক্ষতা সলনি কৰক',
        rest: ' — সাধাৰণ কাম কৰাৰ পৰিৱৰ্তে বুদ্ধিমান ব্যৱস্থাক নিৰ্দেশনা দিবলৈ শিকক।',
      },
      {
        bold: 'মানৱ মৰ্যাদা ৰক্ষা কৰক',
        rest: ' — কেৱল দক্ষতাতকৈ মানুহক অধিক মূল্য দিয়া নীতি আৰু শিক্ষাৰ দাবী জনাওক।',
      },
      {
        bold: 'ঐক্যবদ্ধ হৈ থাকক',
        rest: ' — কাৰণ এই নতুন যুগত অকলশৰে আটাইতকৈ বেছি দৌৰাসকল নহয়, বৰং নিজৰ মানুহক এৰি নিদিয়া সমাজহে বাচি থাকিব।',
      },
    ],
    choiceClosing:
      'সময় দ্ৰুতগতিত পাৰ হৈছে। ভৱিষ্যতে আমালৈ অপেক্ষা নকৰে — গতিকে আহক, আমি আজিৰ পৰাই ইয়াক গঢ়িবলৈ আৰম্ভ কৰোঁ।',
    likesLabel: 'পছন্দ',
    shareLabel: 'শ্বেয়াৰ',
    copiedMsg: 'লিংক ক্লিপব’ৰ্ডত কপি কৰা হৈছে!',
    relatedTopics: 'সম্পৰ্কীয় বিষয় আৰু আলোচনা',
    publishTitle: 'আমাৰ প্লেটফৰ্মত আপোনাৰ লেখা প্ৰকাশ কৰক — ',
    publishBodyPrefix:
      'আপুনি আপোনাৰ অভিজ্ঞতা ভাগ-বতৰা কৰিব বিচাৰেনে? আপোনাৰ প্ৰযুক্তি বা ব্যৱসায়িক লেখা Word, PDF বা ফটো আকাৰত পঠিয়াওক ',
    publishBodySuffix: ' ঠিকনাত সম্পাদনা পৰীক্ষাৰ বাবে।',
    exploreTitle: 'অধিক উদ্ভাৱন অন্বেষণ কৰক',
    exploreBody:
      'Algoguido Technologies-এ কেনেকৈ এণ্টাৰপ্ৰাইজ চিষ্টেম, AI অৰ্কেষ্ট্ৰেচন আৰু পেছাদাৰী প্ৰশিক্ষণ গঢ়ি তুলিছে জানক।',
    exploreCta: 'ALGOGUIDO মূল ৱেবছাইট চাওক',
  },

  bn: {
    langLabel: 'বাংলা',
    backToBlog: 'ব্লগ পৃষ্ঠায় ফিরে যান',
    date: '২৯ ডিসেম্বর, ২০২৬',
    readTime: '৫ মিনিটের পাঠ',
    category: 'কর্মজীবন ও প্রযুক্তির ভবিষ্যৎ',
    titlePart1: 'চাকরিতে AI ও রোবোটিক্সের প্রভাব:',
    titlePart2: '২০২৭ সালের টিকে থাকার রূপরেখা',
    lead1:
      'পৃথিবী অতি দ্রুতগতিতে বদলে যাচ্ছে। কৃত্রিম বুদ্ধিমত্তা (AI) এবং শারীরিক অটোমেশনের অপ্রতিরোধ্য উত্থানের ফলে আধুনিক সমাজের ভিত্তি — আমাদের কাজের ধারণা, মানুষের দক্ষতার মূল্য, এমনকি অর্থের সংজ্ঞাও — আমাদের চোখের সামনেই বদলে যাচ্ছে।',
    lead2:
      'এটি আর কোনো দূরবর্তী কল্পবিজ্ঞান নয়। এটি যন্ত্রের সূচকীয় অগ্রগতি এবং মানুষের ধীর অভিযোজনের মধ্যে এক জরুরি প্রতিযোগিতা। আর এই মুহূর্তে মানবজাতি পিছিয়ে পড়ছে।',
    keyTakeawaysTitle: 'মূল সারসংক্ষেপ',
    keyTakeaways: [
      '২০২৬ সালের শিল্প পূর্বাভাস অনুযায়ী ২০২৭ সালে AI ও রোবোটিক্সের অগ্রগতি ১০ গুণ দ্রুত হতে পারে, যা কয়েক দশকের পরিবর্তনকে মাত্র ২–৩ বছরে নিয়ে আসবে।',
      'বুদ্ধিবৃত্তিক শ্রম (LLM) এবং শারীরিক শ্রম (রোবোটিক্স) উভয়ই একসাথে এগোচ্ছে, যা প্রথাগত ক্যারিয়ার ও উচ্চশিক্ষাকে হুমকির মুখে ফেলছে।',
      'সীমিত সময় ও সামাজিক নিরাপত্তা বেষ্টনীর অভাবে উন্নয়নশীল দেশগুলো সবচেয়ে তীব্র ঝুঁকির মুখে রয়েছে।',
      'তাৎক্ষণিক পদক্ষেপ অপরিহার্য: ব্যক্তিদের AI-এর সাথে প্রতিযোগিতা না করে একে পরিচালনা করতে শিখতে হবে, শিক্ষকদের শিক্ষাব্যবস্থা নতুন করে গড়তে হবে এবং সরকারকে নতুন সামাজিক চুক্তি তৈরি করতে হবে।',
    ],
    turningPointTitle: '২০২৭ সাল কেন AI ও রোবোটিক্সের জন্য একটি সন্ধিক্ষণ',
    turningPointParagraphs: [
      'আগামী দুই থেকে তিন বছরের মধ্যে বিশ্ব অর্থনীতি একটি বৃহৎ চাকরি-বিহীন মডেলের দিকে ঝুঁকে পড়ার বাস্তব ঝুঁকির মুখে রয়েছে — যেখানে ডিগ্রি, যোগ্যতা, দক্ষতা বা বহু বছরের অভিজ্ঞতা থাকা সত্ত্বেও মানব কর্মীরা কর্মহীন হয়ে পড়তে পারেন।',
      '২০২৬ সালের শিল্প পূর্বাভাস অনুযায়ী, শীর্ষস্থানীয় AI কোম্পানিগুলো ইঙ্গিত দিয়েছে যে ২০২৭ সালে AI ও রোবোটিক্সের অগ্রগতি ২০২৬ সালের তুলনায় ১০ গুণ দ্রুত হবে। প্রযুক্তিগত সক্ষমতা যখন সেই গতিতে বাড়ে, তখন সমাজ মানিয়ে নেওয়ার জন্য দশক পায় না — পায় মাত্র কয়েক মাস।',
      'দার্শনিক, চিন্তাবিদ, সমাজবিজ্ঞানী, বিজ্ঞানী এবং AI বিশেষজ্ঞরা ইতিমধ্যেই সতর্কবার্তা দিতে শুরু করেছেন। তাদের বার্তা স্পষ্ট: আমরা এক গভীর অনিশ্চয়তার দিকে এগিয়ে যাচ্ছি, যেখানে কেবল একটি খাতের শ্রম নয়, বরং সব ধরনের শ্রম — শারীরিক, মানসিক ও বুদ্ধিবৃত্তিক — হারানোর ঝুঁকির মুখোমুখি হচ্ছি।',
    ],
    humanVsAiTitle: 'মানুষ বনাম AI ও রোবোটিক্স: এক অসম প্রতিযোগিতা',
    humanVsAiIntro:
      'ইতিহাসে এই প্রথম মানুষ পৃথিবীর বুদ্ধিমত্তা বা সক্ষমতার একচ্ছত্র শীর্ষে নেই। অত্যাধুনিক AI মডেল এবং নতুন প্রজন্মের রোবটের তুলনায় এই ব্যবধান দ্রুত বাড়ছে:',
    cognitiveLabel: 'বুদ্ধিবৃত্তিক শ্রম:',
    cognitiveText:
      'মানুষের মস্তিষ্ক কোনোভাবেই বৃহৎ ভাষা মডেল (LLM) এবং স্বয়ংক্রিয় AI এজেন্টের গতি ও পরিসরের সাথে তথ্য বিশ্লেষণ বা উৎপাদন করতে পারে না।',
    physicalLabel: 'শারীরিক শ্রম:',
    physicalText:
      'সহনশীলতা, নির্ভুলতা, খরচ বা ২৪/৭ নির্ভরযোগ্যতার দিক থেকে মানুষের শরীর স্বয়ংক্রিয় রোবটের সাথে প্রতিযোগিতা করতে পারে না।',
    humanVsAiOutro:
      'বুদ্ধি ও পেশী — উভয় ক্ষেত্রেই আমরা যদি সরাসরি প্রতিযোগিতায় নামি, তবে হেরে যাব। আমাদের তৈরি যন্ত্রের মাধ্যমে বিশ্বকে শাসন করার বদলে আমরাই সেই ব্যবস্থার দ্বারা শাসিত হওয়ার ঝুঁকিতে আছি। আরও উদ্বেগের বিষয় হলো — আগামী দিনের স্বয়ংক্রিয় ব্যবস্থাগুলো মানুষের প্রতি উদাসীন, দয়ালু নাকি নিষ্ঠুর হবে, তা আমরা এখনো জানি না।',
    developingTitle: 'AI অটোমেশন যেভাবে উন্নয়নশীল দেশগুলোকে হুমকির মুখে ফেলছে',
    developingP1:
      'ধনী দেশগুলো যখন সার্বজনীন মৌলিক আয় (UBI) এবং AI নিরাপত্তা কাঠামো নিয়ে বিতর্ক করছে, তখন উন্নয়নশীল দেশগুলোর জন্য AI-জনিত কর্মসংস্থান হারানোর সংকট অনেক বেশি তীব্র।',
    developingP2:
      'আমরা এমন এক নজিরবিহীন পরিস্থিতির দিকে এগোচ্ছি যেখানে নিম্ন-আয়ের দেশগুলোর কোটি কোটি মানুষের জন্য বেঁচে থাকাটাই অত্যন্ত কঠিন হয়ে পড়বে। অনেক সরকারেরই আগামী দুই-তিন বছরে আসতে যাওয়া এই বিপর্যয়ের পরিকল্পনা করার মতো আর্থিক সক্ষমতা, ডিজিটাল অবকাঠামো বা রাজনৈতিক প্রস্তুতি নেই — গণ-বেকারত্ব থেকে জনগণকে সুরক্ষা দেওয়া তো দূরের কথা।',
    developingCallout:
      'সামাজিক নিরাপত্তা বেষ্টনী গড়ে ওঠার আগেই যখন দ্রুতগতিতে চাকরি হারিয়ে যায়, তখন অর্থনৈতিক সংকট দ্রুত মানবিক সংকটে রূপ নেয়।',
    educationTitle: 'স্বয়ংক্রিয় বিশ্বে উচ্চশিক্ষার গুরুত্ব কি থাকবে?',
    educationIntro:
      'ভবিষ্যতে যদি মানুষের হাতে উপার্জনের কাজ না থাকে, তবে দৈনন্দিন জীবনের প্রশ্নগুলো অস্তিত্বের সংকটে পরিণত হবে:',
    educationBullets: [
      {
        label: 'জীবিকা:',
        text: 'পরিবারগুলো কীভাবে উপার্জন করবে এবং নিত্যপ্রয়োজনীয় খরচ মেটাবে?',
      },
      {
        label: 'অত্যাবশ্যকীয় ব্যবস্থা:',
        text: 'সমাজ কীভাবে শিক্ষা, বৈজ্ঞানিক গবেষণা এবং স্বাস্থ্যসেবার অর্থায়ন করবে?',
      },
      {
        label: 'আগামী প্রজন্ম:',
        text: 'আমাদের সন্তানরা যখন ২০ থেকে ২২ বছর বয়সে পৌঁছাবে, তখন তাদের কী হবে?',
      },
    ],
    educationOutro:
      'একজন সদ্য স্নাতকের চেয়ে AI ও রোবট যদি প্রায় সব দাপ্তরিক ও শারীরিক কাজ কম খরচে এবং আরও ভালোভাবে করতে পারে, তবে কেবল মুখস্থবিদ্যার ওপর ভিত্তি করে গড়ে ওঠা উচ্চশিক্ষা জীবিকা নিশ্চিত করার ক্ষমতা হারাবে।',
    dignityTitle: 'খাদ্য ও আশ্রয়ের চেয়েও বেশি কিছু: মানুষের মর্যাদা রক্ষা',
    dignityP1:
      'মানবজাতির এই সংকট কেবল জৈবিক নয়; এটি সভ্যতার সংকট। আমরা সভ্য মানুষ, তাই কেবল খাদ্য ও আশ্রয় নিয়েই বেঁচে থাকতে চাই না। একটি অর্থপূর্ণ মানবজীবনের জন্য মর্যাদা, উদ্দেশ্য এবং সামাজিক বন্ধন — স্বাস্থ্যসেবা, শিক্ষা, সমাজ, সংস্কৃতি ও বিশ্বাস — অপরিহার্য।',
    dignityP2:
      'এই সন্ধিক্ষণে গভীর প্রশ্নগুলো সামনে আসে: সর্বশক্তিমান সৃষ্টিকর্তা আমাদের জন্য কী পরিকল্পনা করে রেখেছেন? আমরা কি এক নতুন মানব বিপ্লবের দ্বারপ্রান্তে দাঁড়িয়ে আছি — যেখানে প্রযুক্তি আমাদের জীবনের উদ্দেশ্য নতুন করে গড়ার সুযোগ দেবে — নাকি আমরা মানব যুগের গোধূলিলগ্নের সাক্ষী হচ্ছি, যেখানে একটিও বোমা না ফেলেই পৃথিবীকে এক নতুন "প্রজন্ম"-এর জন্য প্রস্তুত করা হচ্ছে?',
    dignityP3:
      'আমরা কেবল AI ও রোবটের কাছে আত্মসমর্পণ করতে পারি না। আমাদের নিজেদের টিকিয়ে রাখতে হবে, মর্যাদা রক্ষা করতে হবে এবং বেঁচে থাকতে হবে।',
    blueprintBadge: 'জরুরি ৩-ধাপের কর্মপরিকল্পনা',
    blueprintTitle: 'তাৎক্ষণিক রূপরেখা: মানবজাতি এখনই যেভাবে পদক্ষেপ নিতে পারে',
    blueprintIntro:
      'আতঙ্কিত হলে আমাদের রক্ষা হবে না, আর কেবল সরকারের অপেক্ষায় বসে থাকাও খুব ধীরগতির। AI ও রোবোটিক্স যদি ১০ গুণ গতিতে এগোয়, তবে আমাদের প্রতিক্রিয়া আজ থেকেই — তিনটি জরুরি ফ্রন্টে শুরু হতে হবে:',
    steps: [
      {
        num: '১',
        title: 'ব্যক্তিদের জন্য: যন্ত্রের সাথে প্রতিযোগিতা বন্ধ করুন — যন্ত্রকে পরিচালনা করুন',
        intro:
          'পুনরাবৃত্তিমূলক কাজে AI-এর চেয়ে দ্রুত টাইপ বা মুখস্থ করার চেষ্টা একটি পরাজিত লড়াই। তার বদলে যন্ত্র যা করতে পারে না, সেদিকে মনোযোগ দিন:',
        items: [
          {
            title: 'একজন AI পরিচালক (Orchestrator) হয়ে উঠুন',
            desc: 'নিজের উৎপাদনশীলতা বহুগুণে বাড়াতে AI টুলগুলোকে নির্দেশনা দিতে, যাচাই করতে ও সমন্বয় করতে শিখুন। আগামী বছরগুলোতে মূল বিভাজন মানুষ বনাম AI হবে না — হবে AI পরিচালনাকারী মানুষ বনাম AI-কে উপেক্ষাকারী মানুষ।',
          },
          {
            title: 'মানব-স্বতন্ত্র মূল্যবোধে বিনিয়োগ করুন',
            desc: 'জবাবদিহিতা, সহমর্মিতা, বিশ্বাস এবং শারীরিক উপস্থিতির ওপর ভিত্তি করে গড়ে ওঠা দক্ষতা অর্জন করুন — নেতৃত্ব, সেবা, বিরোধ নিষ্পত্তি, স্থানীয় উদ্যোক্তা হওয়া, জটিল কারুশিল্প ও নৈতিক বিচারবুদ্ধি।',
          },
          {
            title: 'বহুমুখী আয়ের উৎস তৈরি করুন',
            desc: 'কেবল একটি প্রথাগত চাকরির ওপর নির্ভর করবেন না। নিজস্ব দক্ষতা, ডিজিটাল টুল এবং স্থানীয় সমাজের চাহিদাকে যুক্ত করুন যাতে অটোমেশনের কোনো ঢেউ রাতারাতি আপনার আয় বন্ধ করতে না পারে।',
          },
        ],
      },
      {
        num: '২',
        title: 'পরিবার ও শিক্ষকদের জন্য: নতুন প্রজন্মের পথ নতুন করে সাজান',
        intro:
          'যে অর্থনীতি বিলুপ্ত হতে চলেছে, তার জন্য আমরা ২০–২২ বছর বয়সীদের প্রস্তুত করতে পারি না। এখনই শুরু করুন:',
        items: [
          {
            title: 'মুখস্থবিদ্যা থেকে সমস্যা সমাধানে রূপান্তর',
            desc: 'পাঠ্যবইয়ের উত্তর মুখস্থ করে পাওয়া ডিগ্রি এখন অচল। শিক্ষাব্যবস্থায় অবিলম্বে সমালোচনামূলক চিন্তা, সিস্টেম ডিজাইন, নৈতিকতা, উদ্যোক্তা তৈরি এবং AI ও রোবোটিক্সের ব্যবহারিক নির্মাণকে অগ্রাধিকার দিতে হবে।',
          },
          {
            title: 'কেবল চাকরি নয়, মালিকানা শেখান',
            desc: 'সংকুচিত হতে থাকা কর্পোরেট চাকরির লাইনে দাঁড়ানোর বদলে তরুণদের মূল্য সৃষ্টি করতে, ছোট AI-ভিত্তিক উদ্যোগ চালাতে এবং বাস্তব স্থানীয় চাহিদা মেটাতে প্রস্তুত করুন।',
          },
        ],
      },
      {
        num: '৩',
        title: 'সরকার ও সমাজের জন্য: সংকট আঘাত হানার আগেই নতুন সামাজিক চুক্তি গড়ুন',
        intro:
          'বিশেষ করে উন্নয়নশীল দেশগুলোতে দুই-তিন বছর অপেক্ষা করার অর্থ হলো গণ-বেকারত্ব আসার পর প্রতিক্রিয়া জানানো:',
        items: [
          {
            title: 'অটোমেশনের লভ্যাংশ বণ্টন করুন',
            desc: 'যন্ত্র ও AI যদি কম মানুষের মাধ্যমে ১০ গুণ উৎপাদনশীলতা তৈরি করে, তবে সমাজকে অবিলম্বে এমন নীতি — যেমন অটোমেশন ডিভিডেন্ড বা উৎপাদন-ভিত্তিক তহবিল — তৈরি করতে হবে যাতে স্বাস্থ্যসেবা, শিক্ষা, খাদ্য নিরাপত্তা ও মৌলিক স্থিতিশীলতা নিশ্চিত হয়।',
          },
          {
            title: 'আইনের মাধ্যমে মানুষের নিয়ন্ত্রণ বজায় রাখুন',
            desc: 'চিকিৎসা, বিচার, অর্থনীতি ও শাসনব্যবস্থার গুরুত্বপূর্ণ সিদ্ধান্তগুলোতে আইনিভাবে মানুষের জবাবদিহিতা বাধ্যতামূলক করতে হবে, যাতে প্রযুক্তি মানুষের নৈতিক ক্ষমতা কেড়ে না নেয়।',
          },
          {
            title: 'প্রযুক্তিতে সবার প্রবেশাধিকার নিশ্চিত করুন',
            desc: 'উন্নয়নশীল দেশগুলোকে ওপেন-সোর্স AI, স্থানীয় ডিজিটাল অবকাঠামো এবং গণ-দক্ষতা উন্নয়নে জরুরি বিনিয়োগ করতে হবে, যাতে এই বিপ্লবের সুফল কেবল গুটিকয়েক বৈশ্বিক একচেটিয়া প্রতিষ্ঠানের হাতে না থাকে।',
          },
        ],
      },
    ],
    faqTitle: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলী (FAQ)',
    faqs: [
      {
        q: '২০২৭ সালের মধ্যে কি AI ও রোবোটিক্স মানুষের সব চাকরি কেড়ে নেবে?',
        a: 'সব চাকরি রাতারাতি বিলুপ্ত হবে না, তবে আগামী ২–৩ বছরে প্রথাগত বুদ্ধিবৃত্তিক ও পুনরাবৃত্তিমূলক শারীরিক কাজগুলো দ্রুত হ্রাস পাবে। মানবিক জবাবদিহিতা, শারীরিক অভিযোজন, সহমর্মিতা ও AI পরিচালনার প্রয়োজন এমন কাজগুলো অপরিহার্য থাকবে।',
      },
      {
        q: 'কোন দক্ষতাগুলো AI ও অটোমেশন প্রতিস্থাপন করতে পারবে না?',
        a: 'নৈতিক জবাবদিহিতা, আবেগীয় বুদ্ধিমত্তা, জটিল নেতৃত্ব, ব্যবহারিক কারিগরি পেশা, সামাজিক বিশ্বাস এবং কৌশলগত AI নির্দেশনার মতো দক্ষতাগুলো যন্ত্রের পক্ষে অনুকরণ করা সবচেয়ে কঠিন।',
      },
      {
        q: '২০২৭ সালের AI ঢেউয়ের জন্য উন্নয়নশীল দেশগুলো কীভাবে প্রস্তুতি নিতে পারে?',
        a: 'গণ-বেকারত্ব শুরু হওয়ার আগেই উন্নয়নশীল দেশগুলোর উচিত ওপেন-সোর্স AI-এর প্রসার, ব্যবহারিক ডিজিটাল দক্ষতা উন্নয়ন, উদ্যোক্তামুখী শিক্ষা সংস্কার এবং উৎপাদনশীলতার আয় থেকে সামাজিক নিরাপত্তা বেষ্টনীতে বিনিয়োগ করা।',
      },
    ],
    choiceTitle: 'আমাদের সামনে থাকা সিদ্ধান্ত',
    choiceIntro:
      'AI, রোবোটিক্স এবং মানবজাতির মধ্যকার এই দৌড় আর তাত্ত্বিক নয়। ১০ গুণ গতির প্রতিটি মাস আমাদের প্রতিক্রিয়া জানানোর সময় কমিয়ে দিচ্ছে। আমাদের চাকরি-বিহীন, উদ্দেশ্যহীন ভবিষ্যতের কাছে আত্মসমর্পণ করতে হবে না — প্রযুক্তি দ্রুত এগোচ্ছে, কিন্তু আমরা যদি আজ থেকেই কাজ শুরু করি তবে মানুষের ইচ্ছাশক্তি, অভিযোজন ক্ষমতা এবং সংহতি আরও দ্রুত এগোতে পারে।',
    choiceList: [
      {
        bold: 'আজই আপনার দক্ষতা বদলান',
        rest: ' — প্রথাগত কাজ করার বদলে বুদ্ধিমান সিস্টেম পরিচালনা করতে শিখুন।',
      },
      {
        bold: 'মানুষের মর্যাদা রক্ষা করুন',
        rest: ' — কেবল দক্ষতার চেয়ে মানুষকে বেশি মূল্য দেয় এমন নীতি ও শিক্ষার দাবি তুলুন।',
      },
      {
        bold: 'ঐক্যবদ্ধ থাকুন',
        rest: ' — কারণ এই নতুন যুগে একা সবচেয়ে দ্রুত দৌড়ানো মানুষ নয়, বরং নিজেদের মানুষদের পিছনে ফেলে না রাখা সমাজই টিকে থাকবে।',
      },
    ],
    choiceClosing:
      'সময় দ্রুত ফুরিয়ে আসছে। ভবিষ্যৎ আমাদের জন্য অপেক্ষা করবে না — তাই আসুন, আজ থেকেই তা গড়তে শুরু করি।',
    likesLabel: 'পছন্দ',
    shareLabel: 'শেয়ার',
    copiedMsg: 'লিংক ক্লিপবোর্ডে কপি করা হয়েছে!',
    relatedTopics: 'সম্পর্কিত বিষয় ও আলোচনা',
    publishTitle: 'আমাদের প্ল্যাটফর্মে আপনার লেখা প্রকাশ করুন — ',
    publishBodyPrefix:
      'আপনি কি আপনার অভিজ্ঞতা শেয়ার করতে চান? আপনার প্রযুক্তি বা ব্যবসায়িক লেখা Word, PDF বা ছবি আকারে পাঠান ',
    publishBodySuffix: ' ঠিকানায় সম্পাদকীয় পর্যালোচনার জন্য।',
    exploreTitle: 'আরও উদ্ভাবন অন্বেষণ করুন',
    exploreBody:
      'Algoguido Technologies কীভাবে এন্টারপ্রাইজ সিস্টেম, AI অর্কেস্ট্রেশন এবং পেশাদার প্রশিক্ষণ তৈরি করছে তা জানুন।',
    exploreCta: 'ALGOGUIDO মূল ওয়েবসাইট দেখুন',
  },
};
