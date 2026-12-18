import type { FaqEntry } from './types';

export interface AdviceSection {
  heading: string;
  body: string[];
}

export interface ComparisonGuide {
  slug: string;
  pagePath: string;
  h1: string;
  hubBlurb: string;
  intro: string[];
  toolSlugs: string[];
  buyingAdvice: AdviceSection[];
  related: { href: string; label: string }[];
  toolCtaHeading: string;
  faqs: FaqEntry[];
}

export const COMPARISON_GUIDES: ComparisonGuide[] = [
  {
    slug: 'best-resume-builders-and-review-services',
    pagePath: '/tools/best-resume-builders-and-review-services/',
    h1: 'Best Resume Builders and Resume Review Services',
    hubBlurb:
      'Compare human resume writing services, ATS keyword scanners, and fast DIY resume builders so you actually land the interview.',
    intro: [
      'Before you ever step into an interview, your resume has to clear both an applicant tracking system (ATS) and a 15-second recruiter skim. The right tool depends on whether you want a fast, clean layout, a keyword match check against a specific job posting, or a human writer to rebuild your story from scratch.',
      'Below we compare five proven resume builders and review services — along with clear trade-offs and when a plain document is already enough.',
    ],
    toolSlugs: ['topresume', 'kickresume', 'teal', 'jobscan', 'enhancv'],
    buyingAdvice: [
      {
        heading: 'DIY builder vs. professional resume writing service',
        body: [
          'Choose a DIY builder like Teal, Kickresume, or Enhancv if you already know your accomplishments and mainly need clean formatting, faster tailoring, and stronger action verbs. Choose a human review or rewrite service like TopResume if you are making a career pivot, targeting senior leadership, or applying for months with zero callbacks.',
        ],
      },
      {
        heading: 'How to use ATS scanners without sounding robotic',
        body: [
          'Tools like Jobscan and Teal highlight exact skills and job-title phrasing from the job description. Use them to catch genuine omissions (for example, writing "customer support" when the posting asks for "client onboarding" and you did both). Never stuff keywords you cannot defend with a real STAR story in the interview.',
        ],
      },
      {
        heading: 'When you do not need to pay at all',
        body: [
          'If you already have a clean, single-column resume that is getting recruiter screens, save your money and put that energy into preparing your spoken stories and questions to ask using the free B4WeMeet Prep Pack Builder.',
        ],
      },
    ],
    related: [
      { href: '/how-to-prepare-for-an-interview/', label: 'How to prepare for an interview' },
      { href: '/tell-me-about-yourself/', label: 'Tell me about yourself' },
      { href: '/tools/best-mock-interview-and-coaching-platforms/', label: 'Mock interview & coaching platforms' },
    ],
    toolCtaHeading: 'Got the interview? Build your free prep pack next',
    faqs: [
      {
        q: 'Are paid resume writing services worth it?',
        a: 'They are most valuable when you are changing industries, moving into management, or getting no callbacks despite matching the qualifications. If you are already landing phone screens, a free ATS check or DIY tailoring tool is usually enough.',
      },
      {
        q: 'What makes a resume ATS-friendly?',
        a: 'Standard section headings (Experience, Education, Skills), clean text without images or complex tables, clear job titles and dates, and natural alignment with the core skills listed in the job posting.',
      },
      {
        q: 'Should I tailor my resume for every job application?',
        a: 'You do not need to rewrite your entire resume each time. Maintain one master version of your experience and adjust the summary plus 3–5 top bullets to mirror the exact priorities of the role you are applying for.',
      },
      {
        q: 'Can I test my resume for free before paying?',
        a: 'Yes. TopResume offers a free written critique, and both Teal and Jobscan provide free tiers so you can test keyword matching and layout improvements before subscribing.',
      },
    ],
  },
  {
    slug: 'best-mock-interview-and-coaching-platforms',
    pagePath: '/tools/best-mock-interview-and-coaching-platforms/',
    h1: 'Best Mock Interview Sites and Interview Coaching Services',
    hubBlurb:
      'Compare AI speech coaches, structured mock interview studios, and 1:1 human coaching platforms to rehearse under realistic pressure.',
    intro: [
      'Reading sample answers in your head feels productive, but interviews are spoken under time pressure. Practicing aloud — with either an AI speech coach or a live human interviewer — exposes rambling, filler words, and missing impact metrics before the real call.',
      'Here is how the leading mock interview and interview coaching platforms compare across self-serve practice, technical loops, and 1:1 human feedback.',
    ],
    toolSlugs: ['yoodli', 'big-interview', 'exponent', 'interviewing-io', 'igotanoffer'],
    buyingAdvice: [
      {
        heading: 'Start with free prep, then add targeted practice',
        body: [
          'Draft your STAR stories, elevator pitch, and role questions first in the free B4WeMeet Prep Pack Builder. Once your content is solid, use a speech coach like Yoodli to tighten delivery, or book a 1:1 human mock 5–7 days before a final-round loop.',
        ],
      },
      {
        heading: 'AI mock practice vs. live human coaching',
        body: [
          'AI tools (Yoodli, Big Interview) let you run unlimited reps at midnight without embarrassment and give instant metrics on pacing and filler words. Human coaches (IGotAnOffer, interviewing.io, Exponent) cost more per hour, but they catch subtle red flags — like sounding defensive about a past manager or missing an unstated seniority bar.',
        ],
      },
      {
        heading: 'Avoid live "cheating copilot" tools during real interviews',
        body: [
          'Some tools advertise real-time answer overlays during live calls. Most employers treat undisclosed live assistance as grounds for immediate disqualification, and reading off a screen destroys eye contact and natural cadence. Stick to rehearsal tools that make you genuinely sharper before you meet.',
        ],
      },
    ],
    related: [
      { href: '/behavioral-interview-questions/', label: 'Behavioral interview questions' },
      { href: '/star-method-interview/', label: 'The STAR method' },
      { href: '/salary-negotiation-guide/', label: 'Salary negotiation guide' },
    ],
    toolCtaHeading: 'Draft your stories first in the free Prep Pack Builder',
    faqs: [
      {
        q: 'How many mock interviews should I do before a real interview?',
        a: 'Two to three focused mock sessions are usually enough to smooth out your opening pitch, 4–5 core STAR stories, and closing questions without sounding over-rehearsed.',
      },
      {
        q: 'Is an AI mock interview as good as a human coach?',
        a: 'AI practice is excellent for building fluency, cutting filler words, and practicing timing on a budget. A human coach is better for high-stakes final rounds, executive roles, case interviews, or diagnosing why you keep stalling at the same stage.',
      },
      {
        q: 'When should I book a paid interview coach?',
        a: 'Book a session at least 5 to 7 days before your interview so you have time to act on the feedback, rewrite weak stories, and run one more practice pass.',
      },
      {
        q: 'Can I practice mock interviews for free?',
        a: 'Yes. You can build your question set in B4WeMeet and hand it to your own AI assistant for a free text or voice mock, use Yoodli’s free tier for speech feedback, or swap peer mocks on Exponent.',
      },
    ],
  },
  {
    slug: 'best-ai-meeting-assistants-and-notetakers',
    pagePath: '/tools/best-ai-meeting-assistants-and-notetakers/',
    h1: 'Best AI Meeting Assistants and Meeting Note Takers',
    hubBlurb:
      'Compare AI meeting note takers and agenda workspaces that capture decisions, summarize calls, and keep follow-ups moving.',
    intro: [
      'Great meetings start with a clear agenda before you meet and end with unambiguous action items after you hang up. AI meeting assistants remove the scramble to type notes while listening — and give you a searchable memory before your next call with the same client or teammate.',
      'Below we compare the top AI meeting note takers and prep workspaces across solo use, team CRM workflows, and in-person meetings.',
    ],
    toolSlugs: ['fathom', 'fireflies', 'otter', 'notion'],
    buyingAdvice: [
      {
        heading: 'Match the tool to where your meetings happen',
        body: [
          'If you mostly run Zoom, Google Meet, or Teams calls and want clean, free summaries fast, Fathom is hard to beat. If your team needs notes pushed automatically into HubSpot, Salesforce, or Slack, Fireflies.ai wins on integrations. If you take lots of in-person or mobile meetings, Otter.ai has the strongest phone capture.',
        ],
      },
      {
        heading: 'Combine AI capture with a structured pre-meeting agenda',
        body: [
          'An AI summary cannot fix an unfocused meeting. Pair your note taker with a shared agenda workspace like Notion — or start with our free meeting agenda and 1:1 templates — so every participant knows the goal and decisions required before the call starts.',
        ],
      },
      {
        heading: 'Always follow recording etiquette',
        body: [
          'Never drop a recording bot into a job interview, sensitive HR conversation, or confidential client call without explicit permission first. When in doubt, turn the bot off and take brief manual notes.',
        ],
      },
    ],
    related: [
      { href: '/templates/meeting-agenda-template/', label: 'Free meeting agenda template' },
      { href: '/templates/one-on-one-meeting-template/', label: 'Free 1:1 meeting template' },
      { href: '/tools/best-meeting-scheduling-apps/', label: 'Best meeting scheduling apps' },
    ],
    toolCtaHeading: 'Preparing for an interview instead? Use our free Prep Pack Builder',
    faqs: [
      {
        q: 'Which AI meeting note taker has the best free plan?',
        a: 'Fathom offers unlimited recordings and transcriptions for individual users on its free plan, making it the strongest zero-cost starting point for Zoom, Google Meet, and Teams.',
      },
      {
        q: 'Should I use an AI note taker during a job interview?',
        a: 'No — unless the interviewer explicitly invites it. Bringing an unannounced recording bot into a job interview raises immediate privacy and trust concerns. Take brief handwritten or local notes instead.',
      },
      {
        q: 'How do AI meeting assistants help with meeting preparation?',
        a: 'Tools like Fireflies.ai and Notion let you search past transcripts and open action items right before a recurring call so you walk in knowing every commitment from the previous conversation.',
      },
      {
        q: 'What is the difference between a meeting note taker and meeting agenda software?',
        a: 'Note takers (Fathom, Fireflies, Otter) focus on recording and summarizing what was said during the call. Agenda workspaces (Notion) focus on shared pre-reads, structured talking points, and long-term project tracking before and after the call.',
      },
    ],
  },
  {
    slug: 'best-meeting-scheduling-apps',
    pagePath: '/tools/best-meeting-scheduling-apps/',
    h1: 'Best Meeting Scheduling Apps and Calendly Alternatives',
    hubBlurb:
      'Compare Calendly, SavvyCal, Cal.com, and Reclaim.ai on booking UX, pre-meeting intake forms, free tiers, and focus-time protection.',
    intro: [
      'A good meeting scheduler does more than stop the "does Tuesday at 2 work?" email chain — it collects pre-meeting context at booking time, enforces buffer blocks so you actually have time to prepare, and prevents double-booked afternoons.',
      'Whether you want the industry standard, a more polite recipient experience, a generous free tier, or automatic prep buffers, here is how the top scheduling apps compare.',
    ],
    toolSlugs: ['calendly', 'savvycal', 'cal-com', 'reclaim'],
    buyingAdvice: [
      {
        heading: 'Use pre-meeting booking questions to arrive prepared',
        body: [
          'Almost every modern scheduler lets you add 2–3 short intake questions on the booking form (for example: "What is the #1 outcome you want from this call?"). Pair those fields with our free pre-meeting questionnaire template so every booked call starts with shared context.',
        ],
      },
      {
        heading: 'Protect 15 minutes before important calls',
        body: [
          'Always enable a 15-minute before-meeting buffer in Calendly, SavvyCal, or Cal.com — or let Reclaim.ai auto-schedule prep blocks — so you never jump straight from one call into a high-stakes meeting cold.',
        ],
      },
      {
        heading: 'Choosing the best free Calendly alternative',
        body: [
          'Calendly’s free tier limits you to a single active event type. If you need separate 15-minute intro, 30-minute discovery, and 60-minute deep-dive links without paying yet, Cal.com offers unlimited event types on its free individual plan.',
        ],
      },
    ],
    related: [
      { href: '/templates/pre-meeting-questionnaire/', label: 'Pre-meeting questionnaire template' },
      { href: '/templates/meeting-prep-template/', label: 'Meeting prep template' },
      { href: '/tools/best-ai-meeting-assistants-and-notetakers/', label: 'Best AI meeting assistants' },
    ],
    toolCtaHeading: 'Have an interview on the calendar? Build your prep pack free',
    faqs: [
      {
        q: 'What is the best free alternative to Calendly?',
        a: 'Cal.com is the strongest free alternative for individuals because it allows unlimited event types and multiple calendar connections without requiring a paid plan.',
      },
      {
        q: 'How do I share a scheduling link without sounding rude?',
        a: 'Offer two concrete times in your email first, then add "or feel free to grab any slot that works better on my calendar here." Tools like SavvyCal also let recipients overlay their own calendar to make booking effortless.',
      },
      {
        q: 'Which scheduler is best for protecting focus time and prep buffers?',
        a: 'Reclaim.ai specializes in defending focus blocks, automatically inserting prep buffers before meetings, and dynamically moving flexible 1:1s when urgent meetings land.',
      },
      {
        q: 'What questions should I put on a booking form?',
        a: 'Keep it to two or three quick prompts: the main goal of the call, any link or document you should review beforehand, and who else will be joining.',
      },
    ],
  },
  {
    slug: 'virtual-interview-and-meeting-setup',
    pagePath: '/tools/virtual-interview-and-meeting-setup/',
    h1: 'Virtual Interview and Remote Meeting Setup: Best Gear & Checklist',
    hubBlurb:
      'Upgrade your audio, lighting, camera angle, and framing for Zoom, Teams, and Google Meet interviews — without overspending.',
    intro: [
      'On a video interview or client call, your microphone, lighting, and camera angle quietly shape first impressions in the first ten seconds. You do not need a studio budget — fixing audio clarity, eye-level framing, and front-facing light solves 90% of video-call issues.',
      'Below are the highest-impact upgrades in priority order, plus a quick pre-call technical checklist you can run 15 minutes before you join.',
    ],
    toolSlugs: ['shure-mv7-mic', 'elgato-key-light', 'logitech-brio-100', 'laptop-stand'],
    buyingAdvice: [
      {
        heading: 'Upgrade in this exact order: Audio → Framing → Lighting → Camera',
        body: [
          'Interviewers forgive an average 720p webcam far faster than echoey, clipping audio. If you only buy one thing, get a dynamic USB mic (or even wired earbuds with a clean inline mic) and raise your laptop to eye level with a stand.',
        ],
      },
      {
        heading: 'Free 5-minute virtual interview checklist (zero gear required)',
        body: [
          'Face a window instead of sitting with a window behind you; close unused browser tabs and mute desktop notifications; place your B4WeMeet one-page brief at the top of your screen right beneath the camera lens so glancing at notes still looks like eye contact; and run a 10-second test recording to check audio levels.',
        ],
      },
      {
        heading: 'Avoid distracting virtual backgrounds when possible',
        body: [
          'Heavy virtual backgrounds clip around your shoulders and headphones. A tidy real corner or a light background blur looks calmer and more trustworthy on camera.',
        ],
      },
    ],
    related: [
      { href: '/what-to-bring-to-an-interview/', label: 'What to bring to an interview' },
      { href: '/phone-interview-questions/', label: 'Phone interview questions' },
      { href: '/interview-prep-checklist/', label: 'Interview prep checklist' },
    ],
    toolCtaHeading: 'Hardware ready? Build your on-screen interview brief free',
    faqs: [
      {
        q: 'What is the most important upgrade for a Zoom or Teams interview?',
        a: 'Clear audio. A dedicated USB dynamic microphone or clean wired headset eliminates room echo and laptop fan noise, immediately making you sound calmer and easier to follow.',
      },
      {
        q: 'Do I need a ring light for virtual interviews?',
        a: 'No — in fact, ring lights create circular glare if you wear glasses. A diffused LED panel light (or sitting facing a natural window) produces much softer, more natural lighting.',
      },
      {
        q: 'Where should my camera be positioned during a video interview?',
        a: 'At eye level or slightly above, about an arm’s length away, with your head and shoulders framed cleanly. Using a laptop stand prevents the unflattering upward camera angle.',
      },
      {
        q: 'Is it okay to keep notes open during a virtual interview?',
        a: 'Yes, as long as they are brief bullet prompts — not full paragraphs you read verbatim. Place a compact one-page brief near the top of your screen just below the camera lens.',
      },
    ],
  },
];

export const comparisonByPath = (path: string) =>
  COMPARISON_GUIDES.find((g) => g.pagePath === path);
