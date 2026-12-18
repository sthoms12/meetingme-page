import type { FaqEntry } from './types';

export interface NegotiationSection {
  heading: string;
  body: string[];
}

export interface NegotiationScript {
  name: string;
  when: string;
  script: string;
}

export const salaryNegotiationGuide = {
  pagePath: '/salary-negotiation-guide/',
  h1: 'Salary Negotiation Guide: How to Counter Without Losing the Offer',
  intro: [
    'Most candidates leave thousands of dollars on the table — not because the employer refuses to move, but because they never ask cleanly. Hiring teams expect a calm, evidence-based counter-offer, and the few minutes you spend preparing before that call often have the highest hourly return of your entire job search.',
    'This evergreen playbook walks through when to negotiate, how to research your real market band, exact word-for-word scripts, and when hiring a negotiation coach pays for itself.',
  ],
  sections: [
    {
      heading: '1. Never negotiate before you have a real offer',
      body: [
        'Your leverage peaks the moment the hiring team decides they want you — after the final round, once the verbal or written offer is on the table. Before that point, if a recruiter asks for salary expectations early, ask for the budgeted range for the role first or share a researched band contingent on the full scope and total compensation package.',
      ],
    },
    {
      heading: '2. Anchor on market data and role impact, never personal expenses',
      body: [
        'Employers adjust compensation based on market benchmarks, internal leveling, and the specific business problem you are hired to solve — not your rent or commute. Gather 2–3 verified market data points for your exact level and city, and pair them with two concrete capabilities you bring from day one.',
      ],
    },
    {
      heading: '3. Negotiate total compensation, not just base salary',
      body: [
        'If base salary hits a rigid band ceiling, recruiters frequently have flexibility on a sign-on bonus, equity/RSUs, annual performance bonus target, start date, remote flexibility, or an accelerated 6-month compensation review tied to clear milestones. Decide your priority order before you get on the call.',
      ],
    },
    {
      heading: '4. Pause, thank them, and ask for 24–48 hours',
      body: [
        'When a verbal offer arrives, express genuine enthusiasm for the team and role, ask for the full details in writing (base, bonus, equity, benefits), and say you will review everything overnight and come back with any questions. Never accept or counter off the cuff in the first two minutes.',
      ],
    },
  ] as NegotiationSection[],
  scripts: [
    {
      name: 'Receiving the verbal offer (buying time)',
      when: 'Use immediately when the recruiter shares numbers on the phone.',
      script:
        'Thank you so much — I am really excited about the team and the role. Could you send over the full compensation and benefits breakdown in writing? I would love to review everything carefully tonight and follow up with you tomorrow afternoon.',
    },
    {
      name: 'Making a calm, data-backed counter-offer',
      when: 'Use on the follow-up call or email once you have your target number.',
      script:
        'I am genuinely excited to join [Company] and help drive [key priority discussed in interviews]. Based on my experience with [specific strength] and market benchmarks for this level, I was hoping to land closer to $[Target] in base salary. If we can get to $[Target], I am ready to sign right away — is there flexibility to get closer to that number?',
    },
    {
      name: 'Pivoting to sign-on bonus or equity when base is capped',
      when: 'Use if the recruiter says the base salary is at the top of the band.',
      script:
        'I completely understand the base band constraint. Since I am excited about the role, could we bridge the gap with a one-time sign-on bonus of $[Amount] or an adjustment to the equity grant so the first-year total package aligns with my target?',
    },
  ] as NegotiationScript[],
  mistakes: [
    'Giving a single low number during the first recruiter screen before you understand the full scope.',
    'Apologizing for negotiating or framing the ask around personal bills instead of market value.',
    'Issuing an ultimatum you are not actually willing to walk away on.',
    'Negotiating piecemeal — asking for base today, then coming back two days later for a sign-on bonus and extra PTO. Bundle your priorities cleanly in one conversation.',
    'Forgetting to get the revised offer in writing before giving notice at your current job.',
  ],
  faqs: [
    {
      q: 'Can an employer rescind an offer just because I negotiated?',
      a: 'Rescinding an offer over a polite, market-grounded counter-offer is very rare. Hiring teams invest weeks selecting a finalist; as long as your tone is collaborative, enthusiastic, and realistic, the worst typical outcome is a polite "no, this is our best offer."',
    },
    {
      q: 'How much above the initial offer should I counter?',
      a: 'For most corporate and tech roles, countering 7% to 15% above the initial base (or targeting the upper half of the posted band) is realistic when supported by market data and strong interview feedback.',
    },
    {
      q: 'Should I negotiate salary by email or over the phone?',
      a: 'A brief phone call is usually best for reading tone and collaborating with the recruiter, followed by a short written summary so the recruiter can share your exact numbers with the compensation team.',
    },
    {
      q: 'When is a paid salary negotiation coach worth it?',
      a: 'When you are negotiating a senior, management, or equity-heavy offer where a 5% to 15% improvement represents $10,000+ in first-year compensation. A single coaching session often pays for itself many times over.',
    },
  ] as FaqEntry[],
};
