// Centralized affiliate & recommended-tool registry for B4WeMeet.
//
// HOW TO MONETIZE:
// Replace any `affiliateUrl` below with your personal tracking URL from the
// listed affiliate network (PartnerStack, Impact, Amazon Associates, or Direct).
// Every outbound recommendation across the site routes through `/go/<slug>`
// (handled in worker/index.ts via worker/go.ts), so updating a URL here
// updates every page on the site automatically.
//
// When `affiliateUrl` is empty, `/go/<slug>` redirects cleanly to `officialUrl`.

export type AffiliateCategory =
  | 'resume'
  | 'mock-interview'
  | 'coaching'
  | 'meeting-notes'
  | 'scheduling'
  | 'virtual-setup'
  | 'salary';

export interface AffiliateTool {
  /** URL-safe slug used in /go/<slug>. Keep stable once published. */
  slug: string;
  name: string;
  category: AffiliateCategory;
  /** Short positioning label shown in comparison tables and cards. */
  bestFor: string;
  /** Concise, evergreen pricing model description (avoid fragile promo dates). */
  pricing: string;
  /** One-sentence summary of what the tool does before or during a meeting/interview. */
  summary: string;
  highlights: string[];
  /** Honest limitation so recommendations stay credible and helpful. */
  tradeoff: string;
  /** Canonical vendor page used as fallback before affiliate IDs are added. */
  officialUrl: string;
  /** Paste your affiliate tracking link here once approved. */
  affiliateUrl?: string;
  /** Affiliate network reference for site owner setup. */
  network: string;
  /** Short CTA button copy. */
  ctaLabel: string;
}

export const AFFILIATE_TOOLS: AffiliateTool[] = [
  // --- Resume Builders & Review Services ---
  {
    slug: 'topresume',
    name: 'TopResume',
    category: 'resume',
    bestFor: 'Hands-off professional resume rewrites & free critiques',
    pricing: 'Free written critique; paid rewrite packages',
    summary:
      'Pairs you with an industry-matched human resume writer and includes a free automated + human review to spot ATS gaps before you apply.',
    highlights: [
      'Free initial resume critique with actionable feedback',
      'Human writers matched to your target industry and seniority',
      'Optional LinkedIn makeover and cover letter bundles',
    ],
    tradeoff: 'Higher upfront cost than DIY builders; turnaround takes several business days.',
    officialUrl: 'https://www.topresume.com/',
    network: 'Impact / Direct (high CPA per rewrite & free review lead)',
    ctaLabel: 'Get a free resume review',
  },
  {
    slug: 'kickresume',
    name: 'Kickresume',
    category: 'resume',
    bestFor: 'Fast, recruiter-tested resumes & cover letters',
    pricing: 'Free tier; paid monthly/annual plans',
    summary:
      'Clean resume and cover letter builder with ATS-friendly templates, AI bullet-point drafting, and real-world examples by job title.',
    highlights: [
      'ATS-safe templates designed with typographers and recruiters',
      'Role-specific resume examples you can adapt in minutes',
      'Built-in cover letter matching and grammar checks',
    ],
    tradeoff: 'Best templates and unlimited downloads require a paid subscription.',
    officialUrl: 'https://www.kickresume.com/',
    network: 'PartnerStack / Direct (recurring commission)',
    ctaLabel: 'Explore Kickresume',
  },
  {
    slug: 'teal',
    name: 'Teal',
    category: 'resume',
    bestFor: 'Tailoring one master resume to every job posting',
    pricing: 'Generous free tier; Teal+ subscription',
    summary:
      'Combines a job-application tracker with a keyword-matching resume builder so you can tailor bullet points to each job description without starting over.',
    highlights: [
      'Side-by-side job description keyword match score',
      'Toggle bullet points on/off per application from one career history',
      'Chrome extension to bookmark roles and track interview stages',
    ],
    tradeoff: 'Unlimited AI bullet rewrites and full keyword analysis sit on Teal+.',
    officialUrl: 'https://www.tealhq.com/',
    network: 'PartnerStack / Direct',
    ctaLabel: 'Try Teal free',
  },
  {
    slug: 'jobscan',
    name: 'Jobscan',
    category: 'resume',
    bestFor: 'ATS keyword matching before submitting applications',
    pricing: 'Free scans; paid monthly/quarterly plans',
    summary:
      'Compares your resume against a specific job description to surface missing hard skills, title mismatches, and formatting issues that trip up applicant tracking systems.',
    highlights: [
      'Detailed ATS compatibility report against any job posting',
      'LinkedIn profile optimization scanner included on paid tiers',
      'Clear checklist of exact keywords recruiters filter on',
    ],
    tradeoff: 'Over-optimizing for a score can make copy sound robotic — edit for human readers too.',
    officialUrl: 'https://www.jobscan.co/',
    network: 'Impact / Direct',
    ctaLabel: 'Scan your resume',
  },
  {
    slug: 'enhancv',
    name: 'Enhancv',
    category: 'resume',
    bestFor: 'Modern, customizable layouts for mid-to-senior roles',
    pricing: 'Free trial; paid monthly/quarterly plans',
    summary:
      'Flexible drag-and-drop resume builder with real-time content analyzer that flags vague bullets, passive phrasing, and missing measurable outcomes.',
    highlights: [
      'Live content feedback catches weak verbs and unquantified impact',
      'Clean single-column and two-column ATS-readable layouts',
      'Built-in tailoring assistant for specific roles',
    ],
    tradeoff: 'Free exports carry branding; exporting clean PDFs requires a paid plan.',
    officialUrl: 'https://enhancv.com/',
    network: 'PartnerStack / Direct',
    ctaLabel: 'Try Enhancv',
  },

  // --- Mock Interview & Coaching Platforms ---
  {
    slug: 'big-interview',
    name: 'Big Interview',
    category: 'mock-interview',
    bestFor: 'Structured video mock interviews & self-paced curriculum',
    pricing: 'Monthly and multi-month plans',
    summary:
      'Combines a step-by-step video curriculum with an AI-assisted mock interview studio where you record answers and review pacing, filler words, and clarity.',
    highlights: [
      'Role- and industry-specific question banks (behavioral, nursing, management, tech)',
      'Record-and-review practice with instant feedback on delivery',
      'Structured lessons for career changers and returning job seekers',
    ],
    tradeoff: 'No live human interviewer on standard tiers; best paired with a peer or coach.',
    officialUrl: 'https://biginterview.com/',
    network: 'ShareASale / Direct',
    ctaLabel: 'Explore Big Interview',
  },
  {
    slug: 'yoodli',
    name: 'Yoodli',
    category: 'mock-interview',
    bestFor: 'AI speech coaching on pacing, filler words & conciseness',
    pricing: 'Free tier; Pro plans for unlimited practice',
    summary:
      'Private AI speech coach that analyzes your spoken answers for filler words, talking speed, eye contact, and rambling — ideal for rehearsing your elevator pitch and STAR stories aloud.',
    highlights: [
      'Instant private transcript with filler-word and pacing metrics',
      'Interactive AI follow-up questions that simulate real pushback',
      'Great for non-native speakers and nervous presenters',
    ],
    tradeoff: 'Focuses on delivery and communication rather than deep technical grading.',
    officialUrl: 'https://yoodli.ai/',
    network: 'PartnerStack / Direct',
    ctaLabel: 'Practice with Yoodli',
  },
  {
    slug: 'exponent',
    name: 'Exponent',
    category: 'mock-interview',
    bestFor: 'Tech, PM, engineering & system design interview prep',
    pricing: 'Free peer mocks; paid membership + optional 1:1 coaching',
    summary:
      'Structured courses, peer mock-interview matching, and vetted coaches for software engineers, product managers, engineering managers, and data roles.',
    highlights: [
      'Daily peer-to-peer mock interviews with structured rubrics',
      'Deep system design, behavioral, and product-sense question walkthroughs',
      'Optional 1:1 sessions with interviewers from top tech companies',
    ],
    tradeoff: 'Geared primarily toward tech and product roles rather than general corporate or clinical jobs.',
    officialUrl: 'https://www.tryexponent.com/',
    network: 'PartnerStack / Direct (recurring + high-ticket coaching)',
    ctaLabel: 'Explore Exponent',
  },
  {
    slug: 'interviewing-io',
    name: 'interviewing.io',
    category: 'coaching',
    bestFor: 'Anonymous live technical mocks with senior engineers',
    pricing: 'Pay-per-session mocks and coaching bundles',
    summary:
      'Book anonymous live technical and system-design mock interviews with senior engineers who give candid, rubric-scored feedback you rarely get after a real rejection.',
    highlights: [
      'Anonymous format removes pressure while simulating real rigor',
      'Actionable written and verbal feedback from experienced interviewers',
      'Covers algorithms, system design, frontend, and engineering management',
    ],
    tradeoff: 'Premium per-session pricing — best used 1–2 weeks before high-stakes loops.',
    officialUrl: 'https://interviewing.io/',
    network: 'Direct / Referral',
    ctaLabel: 'Browse interviewing.io',
  },
  {
    slug: 'igotanoffer',
    name: 'IGotAnOffer',
    category: 'coaching',
    bestFor: '1:1 coaching for consulting, tech, leadership & salary negotiation',
    pricing: 'Pay-per-hour or multi-session coaching packages',
    summary:
      'Marketplace of vetted ex-hiring-managers and interviewers offering 1:1 mock interviews, case prep, executive coaching, and offer negotiation sessions.',
    highlights: [
      'Filter coaches by exact target role, level, and company background',
      'Transparent hourly pricing with verified candidate reviews',
      'Dedicated coaches for behavioral, case, leadership, and salary negotiation',
    ],
    tradeoff: 'Human coaching costs more than self-serve apps; arrive with your prep pack ready to maximize the hour.',
    officialUrl: 'https://igotanoffer.com/',
    network: 'Direct / Affiliate',
    ctaLabel: 'Find a 1:1 coach',
  },

  // --- Salary Negotiation ---
  {
    slug: 'levels-fyi',
    name: 'Levels.fyi',
    category: 'salary',
    bestFor: 'Verified compensation benchmarks & negotiation coaching',
    pricing: 'Free salary data; paid 1:1 negotiation coaching',
    summary:
      'Benchmark base salary, bonus, and equity bands by role, level, and city — and optionally work with a dedicated negotiation coach when an offer lands.',
    highlights: [
      'Verified total-compensation data across tech, finance, and corporate roles',
      'Clear breakdown of base, equity, and sign-on bonus levers',
      'Optional negotiation coaching backed by real recruiter playbooks',
    ],
    tradeoff: 'Strongest data density is in tech and major metros; smaller industries have thinner samples.',
    officialUrl: 'https://www.levels.fyi/services/',
    network: 'Direct / Referral',
    ctaLabel: 'Check benchmarks & coaching',
  },

  // --- AI Meeting Assistants & Notetakers ---
  {
    slug: 'fathom',
    name: 'Fathom',
    category: 'meeting-notes',
    bestFor: 'Free, clean AI meeting summaries & action items',
    pricing: 'Generous free plan; paid Team/Pro tiers',
    summary:
      'Records, transcribes, and summarizes Zoom, Google Meet, and Teams calls automatically, highlighting decisions and next steps within seconds of hanging up.',
    highlights: [
      'Unlimited free recordings and transcriptions for individual users',
      'Instant structured summaries with clickable timestamp clips',
      'Clean CRM and doc sync on paid team plans',
    ],
    tradeoff: 'Joins calls as a visible meeting bot — always give participants a heads-up.',
    officialUrl: 'https://fathom.video/',
    network: 'PartnerStack / Direct (recurring commission)',
    ctaLabel: 'Try Fathom free',
  },
  {
    slug: 'fireflies',
    name: 'Fireflies.ai',
    category: 'meeting-notes',
    bestFor: 'Searchable meeting archive & CRM/workflow integrations',
    pricing: 'Free tier; Pro & Business per-seat plans',
    summary:
      'Captures calls across video platforms, builds a searchable archive of past meetings, and pushes notes and action items into Slack, Notion, HubSpot, and Salesforce.',
    highlights: [
      'Deep integrations with 40+ CRMs, project trackers, and doc tools',
      'Ask-AI search across all past meetings before your next call',
      'Speaker talk-time analytics and custom topic trackers',
    ],
    tradeoff: 'Free tier has limited storage and AI credits; teams usually need Pro or Business.',
    officialUrl: 'https://fireflies.ai/',
    network: 'PartnerStack / FirstPromoter (recurring commission)',
    ctaLabel: 'Explore Fireflies.ai',
  },
  {
    slug: 'otter',
    name: 'Otter.ai',
    category: 'meeting-notes',
    bestFor: 'Live transcription for both virtual and in-person meetings',
    pricing: 'Free monthly minutes; Pro & Business plans',
    summary:
      'Real-time transcription and AI meeting assistant with a standout mobile app for capturing in-person meetings, workshops, and phone calls alongside Zoom/Meet.',
    highlights: [
      'Live transcript you can highlight and comment on during the call',
      'Strong mobile app for in-person meetings and hallway syncs',
      'Automatic slide capture and action-item assignment',
    ],
    tradeoff: 'Monthly minute caps on lower tiers can run out quickly for heavy meeting schedules.',
    officialUrl: 'https://otter.ai/',
    network: 'Impact / Direct',
    ctaLabel: 'Try Otter.ai',
  },
  {
    slug: 'notion',
    name: 'Notion',
    category: 'meeting-notes',
    bestFor: 'All-in-one meeting agendas, prep docs & team wiki',
    pricing: 'Free personal plan; Plus & Business with Notion AI',
    summary:
      'Turn recurring 1:1 templates, pre-meeting agendas, and interview scorecards into a linked workspace with built-in AI summaries and action-item tracking.',
    highlights: [
      'Reusable templates for 1:1s, client onboarding, and sprint reviews',
      'Links meeting notes directly to projects, tasks, and past context',
      'Notion AI summarizes long threads and drafts follow-ups in place',
    ],
    tradeoff: 'Takes light upfront setup to keep a team workspace organized.',
    officialUrl: 'https://www.notion.so/',
    network: 'PartnerStack (high-converting SaaS affiliate)',
    ctaLabel: 'Get started with Notion',
  },

  // --- Meeting Scheduling Apps ---
  {
    slug: 'calendly',
    name: 'Calendly',
    category: 'scheduling',
    bestFor: 'Reliable standard for external bookings & team routing',
    pricing: 'Free 1-event plan; Standard & Teams per-seat plans',
    summary:
      'Eliminates back-and-forth scheduling emails with polished booking pages, pre-meeting intake questions, buffer times, and automatic reminders.',
    highlights: [
      'Built-in pre-meeting questions so you arrive with context',
      'Automatic reminders and rescheduling workflows reduce no-shows',
      'Deep calendar, Zoom, Teams, and CRM integrations',
    ],
    tradeoff: 'Multiple event types, custom branding, and automated reminders require a paid plan.',
    officialUrl: 'https://calendly.com/',
    network: 'PartnerStack / Direct',
    ctaLabel: 'Try Calendly free',
  },
  {
    slug: 'savvycal',
    name: 'SavvyCal',
    category: 'scheduling',
    bestFor: 'Polite, recipient-friendly scheduling with calendar overlay',
    pricing: 'Paid monthly/annual plans',
    summary:
      'Lets recipients overlay their own calendar on top of your availability and ranks your preferred time blocks so booking feels collaborative instead of transactional.',
    highlights: [
      'Recipients overlay their own calendar to pick slots in seconds',
      'Ranked availability protects deep-work blocks while offering flexibility',
      'Built-in meeting polls for coordinating multi-person groups',
    ],
    tradeoff: 'No permanent free tier for active scheduling links; aimed at professionals who book frequently.',
    officialUrl: 'https://savvycal.com/',
    network: 'FirstPromoter / Direct (recurring commission)',
    ctaLabel: 'Explore SavvyCal',
  },
  {
    slug: 'cal-com',
    name: 'Cal.com',
    category: 'scheduling',
    bestFor: 'Generous free tier & open-source flexibility',
    pricing: 'Free individual plan; paid Team plans',
    summary:
      'Open-source scheduling platform offering unlimited event types on the free individual plan, custom intake forms, and self-hosting or managed cloud options.',
    highlights: [
      'Unlimited event types and multiple calendar connections on the free tier',
      'Customizable pre-meeting booking questions and workflows',
      'Clean, fast booking experience with strong privacy posture',
    ],
    tradeoff: 'Advanced routing and team round-robin features require paid team tiers.',
    officialUrl: 'https://cal.com/',
    network: 'Direct / Partner program',
    ctaLabel: 'Try Cal.com free',
  },
  {
    slug: 'reclaim',
    name: 'Reclaim.ai',
    category: 'scheduling',
    bestFor: 'Smart 1:1s & protecting focus time around meetings',
    pricing: 'Free Lite plan; paid Starter & Business plans',
    summary:
      'Automatically defends focus blocks, adds prep buffers before important meetings, and dynamically reschedules flexible 1:1s when conflicts pop up.',
    highlights: [
      'Auto-schedules pre-meeting prep and decompression buffers',
      'Smart 1:1s find the least disruptive time for both calendars',
      'Defends habits and deep work from meeting creep',
    ],
    tradeoff: 'Best suited for Google Calendar/Outlook power users who manage packed weeks.',
    officialUrl: 'https://reclaim.ai/',
    network: 'PartnerStack / Direct',
    ctaLabel: 'Explore Reclaim.ai',
  },

  // --- Virtual Interview & Remote Meeting Setup (Hardware / Amazon Associates) ---
  {
    slug: 'logitech-brio-100',
    name: 'Logitech Brio 500 / 4K Webcam',
    category: 'virtual-setup',
    bestFor: 'Crisp, natural video with auto light correction',
    pricing: 'Mid-range hardware (one-time purchase)',
    summary:
      'A dedicated 1080p/4K webcam at eye level instantly upgrades sharpness, color balance, and framing over built-in laptop cameras.',
    highlights: [
      'Auto light correction prevents washed-out or shadowy faces',
      'Built-in privacy shutter for peace of mind between calls',
      'Plug-and-play USB-C with reliable framing on Zoom, Meet, and Teams',
    ],
    tradeoff: 'Still benefits from a basic front-facing light source in dim rooms.',
    officialUrl: 'https://www.amazon.com/s?k=Logitech+Brio+500+webcam',
    network: 'Amazon Associates',
    ctaLabel: 'Check price on Amazon',
  },
  {
    slug: 'shure-mv7-mic',
    name: 'Shure MV7+ / Samson Q2U USB Microphone',
    category: 'virtual-setup',
    bestFor: 'Clear, echo-free voice that cuts out room noise',
    pricing: 'Budget (Q2U) to prosumer (MV7+) one-time purchase',
    summary:
      'Dynamic USB microphones reject keyboard clicks, HVAC hum, and room echo far better than laptop mics — and audio clarity is the #1 factor in how confident you sound on video calls.',
    highlights: [
      'Dynamic capsule focuses on your voice and rejects background noise',
      'Plug-and-play USB with zero audio interface required',
      'Headphone jack for zero-latency monitoring if needed',
    ],
    tradeoff: 'Requires positioning 4–6 inches from your mouth for best sound.',
    officialUrl: 'https://www.amazon.com/s?k=Samson+Q2U+USB+dynamic+microphone',
    network: 'Amazon Associates',
    ctaLabel: 'Check price on Amazon',
  },
  {
    slug: 'elgato-key-light',
    name: 'Elgato Key Light Neo / Desk Video Light',
    category: 'virtual-setup',
    bestFor: 'Soft, glare-free lighting without harsh ring-light reflections',
    pricing: 'Affordable to mid-range one-time purchase',
    summary:
      'Edge-lit LED desk light that clips onto your monitor or sits behind your laptop, giving even, flattering lighting without blinding glare on glasses.',
    highlights: [
      'Diffused panel avoids harsh ring reflections in eyeglasses',
      'Adjustable color temperature matches daylight or warm room bulbs',
      'USB-powered and compact enough for small desks',
    ],
    tradeoff: 'Position slightly above eye level and angled down for the most natural look.',
    officialUrl: 'https://www.amazon.com/s?k=Elgato+Key+Light+Neo',
    network: 'Amazon Associates',
    ctaLabel: 'Check price on Amazon',
  },
  {
    slug: 'laptop-stand',
    name: 'Adjustable Aluminum Laptop Stand',
    category: 'virtual-setup',
    bestFor: 'Raising your camera to eye level without stacking books',
    pricing: 'Budget one-time purchase',
    summary:
      'Lifting your laptop camera to eye level eliminates the unflattering upward angle and immediately improves eye contact during remote interviews.',
    highlights: [
      'Puts your lens at natural eye level for confident presence',
      'Folds flat and improves posture during back-to-back calls',
      'Pairs with any external keyboard or standalone webcam',
    ],
    tradeoff: 'Pair with a basic external keyboard if you plan to type notes during meetings.',
    officialUrl: 'https://www.amazon.com/s?k=adjustable+aluminum+laptop+stand',
    network: 'Amazon Associates',
    ctaLabel: 'Check price on Amazon',
  },
];

export const AMAZON_ASSOCIATES_TAG = 'tt-beforewemeet-20';

export const AFFILIATE_BY_SLUG: Record<string, AffiliateTool> = Object.fromEntries(
  AFFILIATE_TOOLS.map((t) => [t.slug, t]),
);

export const toolsByCategory = (category: AffiliateCategory): AffiliateTool[] =>
  AFFILIATE_TOOLS.filter((t) => t.category === category);

export const toolsBySlugs = (slugs: string[]): AffiliateTool[] =>
  slugs.map((s) => AFFILIATE_BY_SLUG[s]).filter((t): t is AffiliateTool => Boolean(t));

export const goPathFor = (slug: string): string => `/go/${slug}`;

export const resolveAffiliateDestination = (slug: string): string | null => {
  const tool = AFFILIATE_BY_SLUG[slug];
  if (!tool) return null;
  const raw =
    tool.affiliateUrl && tool.affiliateUrl.trim().length > 0
      ? tool.affiliateUrl.trim()
      : tool.officialUrl;
  try {
    const parsed = new URL(raw);
    if (
      AMAZON_ASSOCIATES_TAG &&
      (parsed.hostname === 'amazon.com' || parsed.hostname.endsWith('.amazon.com')) &&
      !parsed.searchParams.has('tag')
    ) {
      parsed.searchParams.set('tag', AMAZON_ASSOCIATES_TAG);
    }
    return parsed.toString();
  } catch {
    return raw;
  }
};
