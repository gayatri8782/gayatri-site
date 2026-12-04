// All fixed website text, in English and Tamil.
// Blog posts and the About page are edited in Pages CMS instead.

export type Lang = 'en' | 'ta';
export const langs: Lang[] = ['en', 'ta'];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Build a link that works with any base path. path starts with '/'. */
export function url(path: string): string {
  return base + path;
}

/** Link to the same page in a given language. */
export function localPath(lang: Lang, path: string): string {
  return url(lang === 'ta' ? '/ta' + (path === '/' ? '/' : path) : path);
}

export const topicNames: Record<string, { en: string; ta: string }> = {
  understanding: { en: 'Understanding ADHD', ta: 'ADHD-ஐப் புரிந்துகொள்ளுதல்' },
  routines: { en: 'Daily routines', ta: 'அன்றாட நடைமுறைகள்' },
  wellbeing: { en: 'Parent wellbeing', ta: 'பெற்றோர் நலம்' },
  relationships: { en: 'ADHD and relationships', ta: 'ADHD-யும் உறவுகளும்' },
  family: { en: 'Family and school', ta: 'குடும்பமும் பள்ளியும்' },
};

export const t = {
  en: {
    htmlLang: 'en',
    brand: 'Gayatri',
    role: 'ADHD Family Coach',
    otherLang: 'தமிழ்',
    otherLangLabel: 'Read this site in Tamil',
    skip: 'Skip to content',
    menu: 'Menu',
    nav: { blog: 'Blog', about: 'About', guide: 'Free guide', coaching: 'Coaching', contact: 'Contact' },
    metaDescription:
      'Gayatri writes about ADHD for parents and couples, in English and Tamil: practical routines, calmer conversations and a clearer understanding of the ADHD brain.',

    heroTitle: 'Coaching for families and couples living with ADHD',
    heroText:
      'Practical routines, calmer conversations and a clearer understanding of the ADHD brain, in English and தமிழ்.',
    heroBlog: 'Read the blog',
    heroGuide: 'Get the free guide',
    kolamNote: 'A kolam is drawn at the doorstep each morning: a small, steady routine that welcomes the day.',

    helpTitle: 'Who I work with',
    parentsTitle: 'Parents of children with ADHD',
    parentsText:
      'For meltdowns, homework battles, school worries and the tiredness that comes with them. Together we build routines that fit your child’s brain and your family.',
    parentsTopics: ['Morning and bedtime routines', 'Homework without tears', 'Talking to school and relatives'],
    couplesTitle: 'Couples where a partner has ADHD',
    couplesText:
      'For forgotten tasks that feel like not caring, an uneven load at home and the same argument on repeat. We work on shared systems and conversations that don’t escalate.',
    couplesTopics: ['A fair way to share chores', 'Reminders without nagging', 'Making up after an argument'],
    openingSoon: 'Coaching sessions will open soon. Join the list to hear first.',

    latestTitle: 'From the blog',
    allArticles: 'All articles',
    noPosts: 'The first articles are on their way.',

    aboutTitle: 'Hello, I’m Gayatri',
    aboutText:
      'I write in English and Tamil so that ADHD can be understood in the language families speak at home. I hold a doctorate in Tamil literature and am training as a life coach specialising in ADHD.',
    aboutMore: 'More about me',

    guideTitle: 'Ten calm routines for ADHD mornings',
    guideText:
      'A free, printable guide in English and Tamil. It’s being written now. Join the list and it will reach your inbox first.',
    guideButton: 'Join the list',
    guideEmailNote: 'Or write to',

    blogTitle: 'Articles',
    blogIntro: 'Plain-language writing on ADHD for parents and couples.',
    blogInOther: 'Articles in Tamil',
    filterAll: 'All topics',
    minRead: 'min read',
    backToBlog: 'All articles',

    coachingTitle: 'Coaching',
    coachingIntro:
      'I’m completing my coach training now. One-to-one programmes will open once I’m fully trained, so the guidance you get is careful and well grounded.',
    coachingParents: 'For parents',
    coachingParentsText:
      'A programme of sessions over about two months, to understand your child’s ADHD, build routines that hold, and look after yourself along the way.',
    coachingCouples: 'For couples',
    coachingCouplesText:
      'A programme of sessions for both partners, to share the load more fairly, swap blame for systems, and talk without the conversation boiling over.',
    coachingNote:
      'Coaching is not therapy, diagnosis or medical treatment. If you are looking for an ADHD assessment or medication, a paediatrician, psychiatrist or psychologist is the right first step.',
    coachingCta: 'Join the list to hear when sessions open',

    contactTitle: 'Get in touch',
    contactIntro: 'Questions, ideas for articles, or a topic you’d like covered in Tamil? I’d love to hear from you.',
    email: 'Email',
    whatsapp: 'WhatsApp Channel',
    instagram: 'Instagram',
    youtube: 'YouTube',
    facebook: 'Facebook',

    footerNote:
      'Coaching is not therapy, diagnosis or medical treatment. For an assessment or medication, please see a qualified doctor or psychologist.',
    privacy: 'Privacy',
    disclaimer: 'Disclaimer',
    notFoundTitle: 'This page isn’t here',
    notFoundText: 'The link may be old, or the page may have moved.',
    goHome: 'Go to the home page',
  },

  ta: {
    htmlLang: 'ta',
    brand: 'காயத்ரி',
    role: 'ADHD குடும்பப் பயிற்சியாளர்',
    otherLang: 'English',
    otherLangLabel: 'இந்தத் தளத்தை ஆங்கிலத்தில் படிக்க',
    skip: 'உள்ளடக்கத்துக்குச் செல்ல',
    menu: 'பட்டியல்',
    nav: { blog: 'கட்டுரைகள்', about: 'என்னைப் பற்றி', guide: 'இலவச வழிகாட்டி', coaching: 'பயிற்சி', contact: 'தொடர்புக்கு' },
    metaDescription:
      'பெற்றோருக்கும் தம்பதிகளுக்கும், தமிழிலும் ஆங்கிலத்திலும் ADHD பற்றிய எளிய, நடைமுறைக் கட்டுரைகள்.',

    heroTitle: 'ADHD உள்ள குடும்பங்களுக்கும் தம்பதிகளுக்குமான வழிகாட்டல்',
    heroText:
      'நடைமுறைக்கு உகந்த அன்றாடப் பழக்கங்கள், அமைதியான உரையாடல்கள், ADHD மூளையைப் பற்றிய தெளிவான புரிதல்; தமிழிலும் ஆங்கிலத்திலும்.',
    heroBlog: 'கட்டுரைகளைப் படியுங்கள்',
    heroGuide: 'இலவச வழிகாட்டியைப் பெறுங்கள்',
    kolamNote: 'ஒவ்வொரு காலையும் வாசலில் இடப்படும் கோலம்: நாளை வரவேற்கும் சிறிய, நிலையான ஒரு பழக்கம்.',

    helpTitle: 'நான் யாருக்கு உதவுகிறேன்',
    parentsTitle: 'ADHD உள்ள குழந்தைகளின் பெற்றோர்',
    parentsText:
      'கோபவெடிப்புகள், வீட்டுப்பாடப் போராட்டங்கள், பள்ளி குறித்த கவலைகள், அவற்றோடு வரும் சோர்வு. உங்கள் குழந்தையின் மூளைக்கும் உங்கள் குடும்பத்துக்கும் ஏற்ற நடைமுறைகளை இணைந்து உருவாக்குவோம்.',
    parentsTopics: ['காலை, இரவு நேர நடைமுறைகள்', 'கண்ணீரில்லா வீட்டுப்பாடம்', 'பள்ளியிடமும் உறவினர்களிடமும் பேசுவது'],
    couplesTitle: 'துணைவருக்கு ADHD உள்ள தம்பதிகள்',
    couplesText:
      'அக்கறையின்மையாகத் தோன்றும் மறதி, சமமற்ற வீட்டுச் சுமை, மீண்டும் மீண்டும் வரும் அதே சண்டை. இருவருக்கும் பொருந்தும் அமைப்புகளையும், பெரிதாகாத உரையாடல்களையும் உருவாக்குவோம்.',
    couplesTopics: ['வீட்டுவேலைகளை நியாயமாகப் பகிர்தல்', 'நச்சரிப்பில்லா நினைவூட்டல்கள்', 'சண்டைக்குப் பின் சமாதானம்'],
    openingSoon: 'பயிற்சி அமர்வுகள் விரைவில் தொடங்கும். முதலில் தெரிந்துகொள்ள பட்டியலில் இணையுங்கள்.',

    latestTitle: 'சமீபத்திய கட்டுரைகள்',
    allArticles: 'அனைத்துக் கட்டுரைகளும்',
    noPosts: 'முதல் கட்டுரைகள் விரைவில் வருகின்றன.',

    aboutTitle: 'வணக்கம், நான் காயத்ரி',
    aboutText:
      'குடும்பங்கள் வீட்டில் பேசும் மொழியிலேயே ADHD புரிந்துகொள்ளப்பட வேண்டும் என்பதற்காக, தமிழிலும் ஆங்கிலத்திலும் எழுதுகிறேன். தமிழ் இலக்கியத்தில் முனைவர் பட்டம் பெற்ற நான், ADHD-யில் சிறப்புக் கவனம் செலுத்தும் வாழ்க்கைப் பயிற்சியாளராகப் பயிற்சி பெற்று வருகிறேன்.',
    aboutMore: 'என்னைப் பற்றி மேலும்',

    guideTitle: 'ADHD காலைகளுக்கான பத்து அமைதியான நடைமுறைகள்',
    guideText:
      'தமிழிலும் ஆங்கிலத்திலும், அச்சிடக்கூடிய இலவச வழிகாட்டி. இப்போது எழுதப்பட்டு வருகிறது. பட்டியலில் இணைந்தால், முதலில் உங்கள் மின்னஞ்சலுக்கு வரும்.',
    guideButton: 'பட்டியலில் இணையுங்கள்',
    guideEmailNote: 'அல்லது எழுதுங்கள்:',

    blogTitle: 'கட்டுரைகள்',
    blogIntro: 'பெற்றோருக்கும் தம்பதிகளுக்கும், ADHD பற்றிய எளிய நடைமுறைக் கட்டுரைகள்.',
    blogInOther: 'ஆங்கிலக் கட்டுரைகள்',
    filterAll: 'அனைத்துத் தலைப்புகளும்',
    minRead: 'நிமிட வாசிப்பு',
    backToBlog: 'அனைத்துக் கட்டுரைகளும்',

    coachingTitle: 'பயிற்சி',
    coachingIntro:
      'நான் இப்போது பயிற்சியாளர் பயிற்சியை நிறைவு செய்து வருகிறேன். முழுமையாகப் பயிற்சி பெற்ற பிறகே தனிநபர் அமர்வுகள் தொடங்கும்; அப்போதுதான் நான் தரும் வழிகாட்டல் கவனமானதாகவும் உறுதியானதாகவும் இருக்கும்.',
    coachingParents: 'பெற்றோருக்கு',
    coachingParentsText:
      'சுமார் இரண்டு மாதங்களில் சில அமர்வுகள்: உங்கள் குழந்தையின் ADHD-ஐப் புரிந்துகொள்ள, நிலைக்கும் நடைமுறைகளை உருவாக்க, இடையில் உங்களையும் கவனித்துக்கொள்ள.',
    coachingCouples: 'தம்பதிகளுக்கு',
    coachingCouplesText:
      'இருவருக்குமான அமர்வுகள்: சுமையை நியாயமாகப் பகிர, குற்றம் சாட்டுவதற்குப் பதில் அமைப்புகளை உருவாக்க, உரையாடல் கொதிநிலைக்குப் போகாமல் பேச.',
    coachingNote:
      'பயிற்சி (coaching) என்பது சிகிச்சையோ, நோயறிதலோ, மருத்துவமோ அல்ல. ADHD மதிப்பீடு அல்லது மருந்துகளுக்கு, குழந்தை நல மருத்துவர், மனநல மருத்துவர் அல்லது உளவியலாளரை முதலில் அணுகுங்கள்.',
    coachingCta: 'அமர்வுகள் தொடங்கும்போது தெரிந்துகொள்ள பட்டியலில் இணையுங்கள்',

    contactTitle: 'தொடர்பு கொள்ள',
    contactIntro: 'கேள்விகள், கட்டுரை யோசனைகள், தமிழில் எழுத வேண்டிய ஒரு தலைப்பு? உங்களிடமிருந்து கேட்க ஆவலாக இருக்கிறேன்.',
    email: 'மின்னஞ்சல்',
    whatsapp: 'WhatsApp சேனல்',
    instagram: 'Instagram',
    youtube: 'YouTube',
    facebook: 'Facebook',

    footerNote:
      'பயிற்சி (coaching) என்பது சிகிச்சையோ, நோயறிதலோ, மருத்துவமோ அல்ல. மதிப்பீடு அல்லது மருந்துகளுக்கு, தகுதியான மருத்துவர் அல்லது உளவியலாளரை அணுகவும்.',
    privacy: 'தனியுரிமை',
    disclaimer: 'பொறுப்புத் துறப்பு',
    notFoundTitle: 'இந்தப் பக்கம் இங்கு இல்லை',
    notFoundText: 'இணைப்பு பழையதாக இருக்கலாம், அல்லது பக்கம் இடம் மாறியிருக்கலாம்.',
    goHome: 'முகப்புப் பக்கத்துக்குச் செல்ல',
  },
} as const;

export function readingMinutes(text: string, lang: Lang = 'en'): number {
  const words = text.trim().split(/\s+/).length;
  // Tamil words are longer, so readers cover fewer of them a minute.
  return Math.max(1, Math.round(words / (lang === 'ta' ? 110 : 200)));
}

export function formatDate(d: Date, lang: Lang): string {
  return d.toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Web address for a post: the "url" field, else the filename without its date. */
export function postSlug(post: { id: string; data: { url?: string | null } }): string {
  if (post.data.url) return post.data.url.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
  const name = post.id.split('/').pop() || post.id;
  return name.replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

export function postLang(post: { id: string }): Lang {
  return post.id.startsWith('ta/') ? 'ta' : 'en';
}
