// Canonical registry of the site's public pages.
//
// This list is the single source of truth consumed by:
//   - src/pages/sitemap.xml.ts (sitemap generation)
//   - src/pages/[...mirror].ts + llms.txt.ts (build-time .md mirrors + llms.txt)
//   - worker/markdown.ts carries its own copy of the path list; tests pin
//     the two lists in sync (tests/markdown-sync.test.ts), and also pin
//     that every path here has a built page and a built mirror in dist/.

export interface PageEntry {
  /** Absolute path with trailing slash, e.g. "/common-interview-questions/". */
  path: string;
  title: string;
  description: string;
}

export const SITE_NAME = 'B4WeMeet';
export const SITE_ORIGIN = 'https://b4wemeet.app';
export const TAGLINE = 'Interview prep that never leaves your device.';

export const PAGES: PageEntry[] = [
  {
    path: '/',
    title: 'B4WeMeet | Interview prep that never leaves your device',
    description:
      'Free interview prep guides, question libraries and a private prep-pack builder that runs entirely in your browser. No account, nothing uploaded — your job search stays on your device.',
  },
  {
    path: '/interview-prep/',
    title: 'Interview Prep Pack Builder | B4WeMeet',
    description:
      'Build a prep pack for your next interview: likely questions, your STAR stories, questions to ask and a morning-of brief. Free, private, and stored only on your device.',
  },
  {
    path: '/how-to-prepare-for-an-interview/',
    title: 'How to Prepare for an Interview: A Practical Guide | B4WeMeet',
    description:
      'A practical, step-by-step guide to preparing for a job interview: research, practice, questions, logistics, the day itself and the follow-up that gets remembered.',
  },
  {
    path: '/interview-prep-checklist/',
    title: 'Interview Prep Checklist | B4WeMeet',
    description:
      'A printable interview preparation checklist: what to do a week before, the day before, the morning of, during the interview and after it.',
  },
  {
    path: '/common-interview-questions/',
    title: 'Common Interview Questions and How to Answer Them | B4WeMeet',
    description:
      'The interview questions almost every candidate gets asked — why interviewers ask them, how to structure a strong answer, examples and the mistakes that weaken one.',
  },
  {
    path: '/behavioral-interview-questions/',
    title: 'Behavioral Interview Questions and STAR Answers | B4WeMeet',
    description:
      'Behavioral interview questions with the STAR structure for answering them: what interviewers are screening for, how to answer, and worked framing for each question.',
  },
  {
    path: '/star-method-interview/',
    title: 'The STAR Method for Interviews, With a Worked Example | B4WeMeet',
    description:
      'How the STAR method works — Situation, Task, Action, Result — with a fully worked example and a free story-bank builder that keeps your stories on your device.',
  },
  {
    path: '/questions-to-ask-in-an-interview/',
    title: 'Questions to Ask in an Interview | B4WeMeet',
    description:
      'Smart questions to ask your interviewer about the role, the team, the manager, growth and next steps — and what each question tells you about the job.',
  },
  {
    path: '/questions-to-ask-at-the-end-of-an-interview/',
    title: 'Questions to Ask at the End of an Interview | B4WeMeet',
    description:
      'The questions to ask when the interviewer says "do you have any questions for us?" — including the one that surfaces concerns while there is still time to answer them.',
  },
  {
    path: '/tell-me-about-yourself/',
    title: 'Tell Me About Yourself Examples & Formula | B4WeMeet',
    description:
      'How to answer the "tell me about yourself" interview question: a simple present, past, future structure, with examples for career changers, graduates and experienced specialists.',
  },
  {
    path: '/elevator-pitch-examples/',
    title: 'Elevator Pitch Examples and a Simple Formula | B4WeMeet',
    description:
      'A four-part elevator pitch formula with examples for job seekers, career changers, graduates and specialists — each under 30 seconds spoken aloud.',
  },
  {
    path: '/questions-to-ask-in-a-nursing-interview/',
    title: 'Questions to Ask in a Nursing Interview (Unit, Staffing, Orientation) | B4WeMeet',
    description:
      'The questions to ask at the end of a nursing interview: nurse-to-patient ratios, orientation length, scheduling, charge support, and how the unit handles a busy shift.',
  },
  {
    path: '/questions-to-ask-in-a-teacher-interview/',
    title: 'Teacher Interview Questions: What You Will Be Asked and What to Ask | B4WeMeet',
    description:
      'Teacher interview questions on classroom management, differentiation and parents — with answer guidance — plus the questions to ask about the school before you accept.',
  },
  {
    path: '/software-engineer-interview-questions-to-ask/',
    title: 'Software Engineer Interview Questions to Ask (and Expect) | B4WeMeet',
    description:
      'The questions software engineers should ask about the team, stack, code review and on-call — plus the questions you will be asked and how to answer them.',
  },
  {
    path: '/customer-service-interview-questions-to-ask/',
    title: 'Customer Service Interview Questions to Ask (and Expect) | B4WeMeet',
    description:
      'Customer service interview questions on de-escalation, difficult customers and juggling queues — with answer guidance — plus what to ask about training, tools and support.',
  },
  {
    path: '/manager-interview-questions-to-ask/',
    title: 'Manager Interview Questions to Ask (and Expect) | B4WeMeet',
    description:
      'Manager interview questions on leadership style, difficult conversations and underperformance — with answer guidance — plus what to ask about the team you would inherit.',
  },
  {
    path: '/teacher-interview-questions/',
    title: 'Teacher Interview Questions and Answers | B4WeMeet',
    description:
      'Teacher interview questions and how to answer them: checking for understanding, parent emails about grades, group work, homework and feedback — with examples and questions to ask about the school.',
  },
  {
    path: '/nursing-interview-questions/',
    title: 'Nursing Interview Questions and Answers (Including New Grads) | B4WeMeet',
    description:
      'Nursing interview questions with answer guidance — including the questions new graduates actually get on building competence, asking for help and residency programs — plus what to ask about the unit.',
  },
  {
    path: '/project-manager-interview-questions/',
    title: 'Project Manager Interview Questions and Answers | B4WeMeet',
    description:
      'Project manager interview questions on scope, schedules, risk, budgets and difficult stakeholders — with answer guidance — plus the questions to ask about the PMO before you accept.',
  },
  {
    path: '/interview-prep-template/',
    title: 'Interview Prep Template (Free, Fill-In) | B4WeMeet',
    description:
      'A free fill-in interview preparation template: research notes, likely questions, your stories, questions to ask and day-of logistics — copy it or build it in the free prep-pack tool.',
  },
  {
    path: '/why-should-we-hire-you/',
    title: 'How to Answer "Why Should We Hire You?" | B4WeMeet',
    description:
      'A framework for the "why should we hire you" interview question: match the posting, prove it with evidence, and close on the gap you fill — with worked examples to adapt.',
  },
  {
    path: '/where-do-you-see-yourself-in-5-years/',
    title: 'How to Answer "Where Do You See Yourself in 5 Years?" | B4WeMeet',
    description:
      'How to answer "where do you see yourself in 5 years": a framework that sounds ambitious without sounding like a flight risk, with examples for different career stages.',
  },
  {
    path: '/phone-interview-questions/',
    title: 'Phone Interview Questions and Tips for Candidates | B4WeMeet',
    description:
      'The questions recruiters actually ask on a phone screen — your story, salary, availability — plus how phone screens are scored and how to prepare for yours.',
  },
  {
    path: '/second-interview-questions/',
    title: 'Second Interview Questions: What Changes in Round Two | B4WeMeet',
    description:
      'Second interview questions go deeper: first-90-days plans, scenario questions, panels and consistency checks — how round two differs from round one and how to prepare.',
  },
  {
    path: '/what-to-bring-to-an-interview/',
    title: 'What to Bring to an Interview: The Complete Checklist | B4WeMeet',
    description:
      'What to bring to a job interview: documents and copies, role-specific extras, day-of logistics, what to leave at home, and the virtual-interview version of the list.',
  },
  {
    path: '/interview-thank-you-email/',
    title: 'Interview Thank You Email Templates & Timing | B4WeMeet',
    description:
      'How to write a thank-you email after an interview: when to send it, subject lines that get opened, and copy-ready templates for hiring managers, panels and phone screens.',
  },
  {
    path: '/how-to-follow-up-after-an-interview/',
    title: 'Interview Follow-Up Email Templates & Timing | B4WeMeet',
    description:
      'When and how to follow up after an interview without nagging: a sane cadence, copy-ready follow-up email templates, and what to do when you hear nothing back.',
  },
  {
    path: '/about/',
    title: 'About B4WeMeet: free, private interview prep | B4WeMeet',
    description:
      'Who publishes B4WeMeet, how the interview guides are written and checked, and why the prep-pack builder keeps everything on your device.',
  },
  {
    path: '/privacy/',
    title: 'Security and Privacy | B4WeMeet',
    description:
      'How B4WeMeet handles your data: everything you prepare is stored only in your browser, on your device. No accounts, no uploads, no tracking of your job search.',
  },
  {
    path: '/terms/',
    title: 'Terms of Use & Affiliate Disclosure | B4WeMeet',
    description:
      'Terms of Use and affiliate disclosure for B4WeMeet: free, independent, reader-supported interview and meeting prep tool provided as is, local data responsibility, and limitation of liability.',
  },
  {
    path: '/salary-negotiation-guide/',
    title: 'Salary Negotiation Guide & Scripts | B4WeMeet',
    description:
      'Evergreen salary negotiation guide: when to negotiate, how to anchor on market benchmarks, word-for-word counter-offer scripts, and when a negotiation coach pays off.',
  },
  {
    path: '/tools/',
    title: 'Recommended Interview & Meeting Prep Tools | B4WeMeet',
    description:
      'Honest, evergreen comparisons of resume builders, mock interview coaches, virtual interview gear, meeting schedulers, and AI note takers.',
  },
  {
    path: '/tools/best-resume-builders-and-review-services/',
    title: 'Best Resume Builders & Review Services | B4WeMeet',
    description:
      'Compare TopResume, Kickresume, Teal, Jobscan, and Enhancv — human resume writing services vs. ATS scanners and DIY builders, with honest trade-offs.',
  },
  {
    path: '/tools/best-mock-interview-and-coaching-platforms/',
    title: 'Best Mock Interview & Coaching Sites | B4WeMeet',
    description:
      'Compare AI mock interview practice (Yoodli, Big Interview) and 1:1 human coaching (Exponent, interviewing.io, IGotAnOffer) to prepare aloud before your interview.',
  },
  {
    path: '/tools/best-ai-meeting-assistants-and-notetakers/',
    title: 'Best AI Meeting Assistants & Note Takers | B4WeMeet',
    description:
      'Compare Fathom, Fireflies.ai, Otter.ai, and Notion AI for automatic meeting summaries, searchable call archives, and pre-meeting agendas.',
  },
  {
    path: '/tools/best-meeting-scheduling-apps/',
    title: 'Best Meeting Scheduling Apps Compared | B4WeMeet',
    description:
      'Compare Calendly, SavvyCal, Cal.com, and Reclaim.ai on free tiers, pre-meeting intake questions, polite booking UX, and automatic prep buffers.',
  },
  {
    path: '/tools/virtual-interview-and-meeting-setup/',
    title: 'Virtual Interview Setup: Best Gear & Checklist | B4WeMeet',
    description:
      'The highest-impact microphone, lighting, webcam, and laptop-stand upgrades for Zoom, Teams, and Google Meet interviews — plus a free 5-minute setup checklist.',
  },
  {
    path: '/templates/',
    title: 'Meeting Templates | B4WeMeet',
    description:
      'Free meeting templates: agendas, one-on-ones, onboarding questionnaires and meeting prep — copy them or download as text files.',
  },
  {
    path: '/templates/meeting-agenda-template/',
    title: 'Meeting Agenda Template (Free Copy and Download) | B4WeMeet',
    description:
      'Free meeting agenda template with a goal, timed topics, owners, decisions and action items. Copy it or download it as a text file.',
  },
  {
    path: '/templates/one-on-one-meeting-template/',
    title: 'One-on-One Meeting Template (Free Copy and Download) | B4WeMeet',
    description:
      'Free one-on-one meeting template covering priorities, blockers, feedback and growth. Copy it or download it as a text file.',
  },
  {
    path: '/templates/client-onboarding-questionnaire/',
    title: 'Client Onboarding Questionnaire (Free Copy and Download) | B4WeMeet',
    description:
      'Free client onboarding questionnaire covering goals, scope, timeline, stakeholders and communication. Copy it or download it as a text file.',
  },
  {
    path: '/templates/pre-meeting-questionnaire/',
    title: 'Pre-Meeting Questionnaire (Free Copy and Download) | B4WeMeet',
    description:
      'Free pre-meeting questionnaire to send before a first meeting so everyone arrives prepared. Copy it or download it as a text file.',
  },
  {
    path: '/templates/meeting-prep-template/',
    title: 'Meeting Prep Template (Free Copy and Download) | B4WeMeet',
    description:
      'Free meeting prep template: purpose, key points, questions and next steps. Copy it or download it as a text file.',
  },
  {
    path: '/templates/interview-preparation-template/',
    title: 'Interview Preparation Template (Free Copy and Download) | B4WeMeet',
    description:
      'Free interview preparation template: the original B4WeMeet template for preparing what to say and ask before an interview. Copy it or download it as a text file.',
  },
  {
    path: '/templates/30-60-90-day-plan-template/',
    title: '30-60-90 Day Plan Template (Free Copy and Download) | B4WeMeet',
    description:
      'Free 30-60-90 day plan template for interviews and new roles: learning goals, early wins, ownership milestones and success metrics. Copy or download as a text file.',
  },
  {
    path: '/templates/salary-negotiation-script/',
    title: 'Salary Negotiation Script and Prep Template (Free Copy and Download) | B4WeMeet',
    description:
      'Free salary negotiation script and prep sheet: target range, walk-away number, total compensation trade-offs and word-for-word scripts for calls and emails.',
  },
  {
    path: '/templates/panel-interview-prep-template/',
    title: 'Panel Interview Prep Template (Free Copy and Download) | B4WeMeet',
    description:
      'Free panel interview prep template: map each panelist, anticipate role-specific questions, match your STAR stories and prepare tailored questions for every seat.',
  },
  {
    path: '/templates/reference-check-prep-template/',
    title: 'Reference Check Prep Template (Free Copy and Download) | B4WeMeet',
    description:
      'Free reference check prep template: pick the right references, brief them with a short context email and confirm timing before the hiring team reaches out.',
  },
];

/** Content pages (everything except the templates library) — used for nav and llms.txt grouping. */
export const CONTENT_PAGES = PAGES.filter((p) => !p.path.startsWith('/templates'));
export const TEMPLATE_PAGES = PAGES.filter((p) => p.path.startsWith('/templates'));

/** Map a page path to its markdown mirror path in dist: "/" -> "/index.md", "/x/" -> "/x.md". */
export const mirrorPathFor = (path: string) =>
  path === '/' ? '/index.md' : `${path.replace(/\/$/, '')}.md`;

export const pageByPath = (path: string) => PAGES.find((p) => p.path === path);
