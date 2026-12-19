// Markdown mirrors of every public page, generated from the same datasets
// and copy modules as the HTML pages (agent-readiness: mirrors must not
// drift from the pages). the [...mirror] static endpoint writes
// them into dist/ during the Astro build; worker/index.ts serves them on Accept:
// text/markdown and at the mirror paths.

import {
  behavioralQuestions,
  checklist,
  commonQuestions,
  elevatorPitch,
  generalFaqs,
  prepareGuide,
  questionsToAsk,
  questionsToAskEnd,
  starMethod,
  tellMeAboutYourself,
} from '../data/general';
import { phoneInterview, secondInterview } from '../data/interview-types';
import { fiveYears, whyHireYou } from '../data/per-question';
import { followUpEmail, thankYouEmail } from '../data/post-interview';
import { customerService } from '../data/role-customer-service';
import { manager } from '../data/role-manager';
import { nursing } from '../data/role-nursing';
import { nursingQuestions } from '../data/role-nursing-questions';
import { projectManager } from '../data/role-project-manager';
import { softwareEngineer } from '../data/role-software-engineer';
import { teacher } from '../data/role-teacher';
import { teacherQuestions } from '../data/role-teacher-questions';
import { whatToBring } from '../data/what-to-bring';
import { goPathFor, toolsBySlugs } from '../data/affiliates';
import { COMPARISON_GUIDES, comparisonByPath } from '../data/comparisons';
import { salaryNegotiationGuide } from '../data/salary-negotiation';
import type {
  AskEntry,
  BringGuide,
  EmailGuide,
  FaqEntry,
  InterviewTypeGuide,
  PerQuestionGuide,
  QuestionEntry,
  RoleDataset,
} from '../data/types';
import { INTERVIEW_PREP_TEMPLATE_BODY, LANDING_FAQS, PRIVACY_FAQS } from './copy';
import { PAGES, SITE_ORIGIN, type PageEntry } from './pages';
import { TEMPLATE_CONTENT } from './template-content';

const qList = (qs: QuestionEntry[]) =>
  qs
    .map(
      (q, i) =>
        `### ${i + 1}. ${q.question}\n\n**Why they ask:** ${q.whyAsked}\n\n**How to answer:** ${q.guidance}` +
        (q.example ? `\n\n**Example approach:** ${q.example}` : '') +
        (q.pitfalls ? `\n\n**Watch out:** ${q.pitfalls}` : ''),
    )
    .join('\n\n');

const askList = (items: AskEntry[]) =>
  items.map((a) => `### ${a.question}\n\n${a.why}`).join('\n\n');

const faqList = (faqs: FaqEntry[]) =>
  `## Frequently asked questions\n\n${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}`;

const recommendedToolsBlock = (heading: string, slugs: string[], morePath: string) => {
  const tools = toolsBySlugs(slugs);
  if (tools.length === 0) return '';
  return `## ${heading}\n\n*Affiliate disclosure: Links below are affiliate links; B4WeMeet may earn a commission at no extra cost to you (${SITE_ORIGIN}/terms/#affiliate-disclosure).*\n\n${tools
    .map((t) => `- **${t.name}** (${t.bestFor}) — ${t.summary} ${SITE_ORIGIN}${goPathFor(t.slug)}`)
    .join('\n')}\n\nMore comparisons: ${SITE_ORIGIN}${morePath}`;
};

const header = (page: PageEntry) => `# ${page.title.replace(/ \| B4WeMeet$/, '')}\n\n${page.description}\n\nCanonical: ${SITE_ORIGIN}${page.path}\n`;

function roleMirror(page: PageEntry, r: RoleDataset) {
  const roleToolSlugs =
    r.slug === 'software-engineer'
      ? ['exponent', 'interviewing-io', 'yoodli']
      : r.slug === 'manager' || r.slug === 'project-manager'
        ? ['igotanoffer', 'yoodli', 'topresume']
        : ['big-interview', 'yoodli', 'topresume'];
  const topLinkLine = r.topLink
    ? `${r.topLink.prefix}[${r.topLink.label}](${SITE_ORIGIN}${r.topLink.href})${r.topLink.suffix ?? ''}\n\n`
    : '';
  return `${header(page)}
${topLinkLine}${r.intro.join('\n\n')}

## Questions you will be asked — and how to answer them

${qList(r.questions)}

## Questions to ask them

${askList(r.questionsToAsk)}

${recommendedToolsBlock(`Practice tools for ${r.roleName.toLowerCase()} interviews`, roleToolSlugs, '/tools/best-mock-interview-and-coaching-platforms/')}

${faqList(r.faqs)}

Build a prep pack for this role in the free builder: ${SITE_ORIGIN}/interview-prep/?role=${r.slug}
`;
}

const ROLES: Record<string, RoleDataset> = {
  '/questions-to-ask-in-a-nursing-interview/': nursing,
  '/questions-to-ask-in-a-teacher-interview/': teacher,
  '/software-engineer-interview-questions-to-ask/': softwareEngineer,
  '/customer-service-interview-questions-to-ask/': customerService,
  '/manager-interview-questions-to-ask/': manager,
  '/teacher-interview-questions/': teacherQuestions,
  '/nursing-interview-questions/': nursingQuestions,
  '/project-manager-interview-questions/': projectManager,
};

function emailGuideMirror(page: PageEntry, g: EmailGuide) {
  const reviewed = g.lastReviewedDisplay ? `Last reviewed: ${g.lastReviewedDisplay}\n\n` : '';
  const quickAnswer = g.quickAnswer
    ? `> **Quick answer:** ${g.quickAnswer.text}${
        g.quickAnswer.sources.length > 0
          ? ` Sources: ${g.quickAnswer.sources.map((s) => `${s.name}, [${s.title}](${s.url})`).join('; ')}.`
          : ''
      }\n\n`
    : '';
  return `${header(page)}
${reviewed}${quickAnswer}${g.intro.join('\n\n')}

${g.sections.map((s) => `## ${s.heading}\n\n${s.body.join('\n\n')}`).join('\n\n')}

## Templates you can copy

${g.templates.map((t) => `### ${t.name}\n\n${t.when}\n\nSubject: ${t.subject}\n\n${t.body.join('\n\n')}`).join('\n\n')}

## Mistakes that weaken the email

${g.mistakes.map((m) => `- ${m}`).join('\n')}

${recommendedToolsBlock('Preparing for the next round — or an offer?', ['levels-fyi', 'igotanoffer'], '/salary-negotiation-guide/')}

${faqList(g.faqs)}
`;
}

function perQuestionMirror(page: PageEntry, g: PerQuestionGuide) {
  return `${header(page)}
${g.intro.join('\n\n')}

## The framework

${g.framework.map((s, i) => `### ${i + 1}. ${s.step}\n\n${s.detail}`).join('\n\n')}

## Example answers

${g.examples.map((e) => `### ${e.context}\n\n${e.text}`).join('\n\n')}

## The same question, other phrasings

${g.variations.map((v) => `### ${v.question}\n\n${v.note}`).join('\n\n')}

## What weakens an answer

${g.pitfalls.map((p) => `- ${p}`).join('\n')}

${faqList(g.faqs)}
`;
}

function interviewTypeMirror(page: PageEntry, g: InterviewTypeGuide) {
  return `${header(page)}
${g.intro.join('\n\n')}

${g.sections.map((s) => `## ${s.heading}\n\n${s.body.join('\n\n')}`).join('\n\n')}

## The questions

${qList(g.questions)}

${faqList(g.faqs)}
`;
}

function bringMirror(page: PageEntry, g: BringGuide) {
  return `${header(page)}
${g.intro.join('\n\n')}

${g.categories.map((c) => `## ${c.name}\n\n${c.note ? `${c.note}\n\n` : ''}${c.items.map((i) => `### ${i.item}\n\n${i.why}`).join('\n\n')}`).join('\n\n')}

## Leave these at home

${g.notToBring.map((n) => `- ${n}`).join('\n')}

## If your interview is on video

${g.virtual.map((v) => `- ${v}`).join('\n')}

${recommendedToolsBlock('Top gear upgrades for virtual interviews', ['shure-mv7-mic', 'elgato-key-light', 'logitech-brio-100'], '/tools/virtual-interview-and-meeting-setup/')}

${faqList(g.faqs)}
`;
}

export function buildMirrorMarkdown(page: PageEntry): string {
  const role = ROLES[page.path];
  if (role) return roleMirror(page, role);

  switch (page.path) {
    case '/':
      return `${header(page)}
Interview prep that never leaves your device. Prepare with free guides and question libraries, then build a prep pack with your stories, answers and questions to ask — all in your browser. No account, nothing uploaded.

## How it works

1. **Learn the questions** — each guide explains why interviewers ask what they ask, how to structure a strong answer, and the mistakes that weaken one.
2. **Build your prep pack** — pick your role and the builder pre-fills the likely questions. Add STAR stories once, attach them to questions, draft your pitch, paste in research.
3. **Walk in ready** — export a one-page brief, print the checklist, add the interview to your calendar, and optionally hand the pack to your own AI for a mock interview.

${faqList(LANDING_FAQS)}
`;
    case '/interview-prep/':
      return `${header(page)}
The Prep Pack builder runs entirely in your browser. One pack per interview: likely questions pre-filled from your role's question set, a reusable STAR story bank, a present-past-future pitch builder, questions to ask, paste-in research notes, a debrief section, and exports — a Markdown or printable brief, a printable checklist, and a calendar file built from the date you enter.

AI handoff: the builder can copy your pack to your clipboard and open ChatGPT or Claude with a short coaching prompt (mock prep, story polish, gap check). B4WeMeet runs no AI itself.

Privacy: everything is stored only in your browser's local storage (IndexedDB). There are no accounts and nothing is uploaded. Export a JSON backup from the tool and keep it somewhere private.
`;
    case '/how-to-prepare-for-an-interview/':
      return `${header(page)}
${prepareGuide.sections.map((s) => `## ${s.heading}\n\n${s.body.join('\n\n')}`).join('\n\n')}

${faqList(prepareGuide.faqs)}
`;
    case '/interview-prep-checklist/':
      return `${header(page)}
${checklist.map((phase) => `## ${phase.phase}\n\n${phase.items.map((i) => `- [ ] ${i}`).join('\n')}`).join('\n\n')}

${faqList(prepareGuide.faqs.slice(0, 3))}
`;
    case '/common-interview-questions/':
      return `${header(page)}
${qList(commonQuestions)}

${faqList(generalFaqs.common)}
`;
    case '/behavioral-interview-questions/':
      return `${header(page)}
Behavioral questions rest on a simple idea: how you handled something before is the best evidence of how you will handle it again. Answer them with the STAR structure — Situation, Task, Action, Result.

${qList(behavioralQuestions)}

${faqList(generalFaqs.behavioral)}
`;
    case '/star-method-interview/':
      return `${header(page)}
${starMethod.steps.map((s) => `## ${s.letter} — ${s.name}\n\n${s.detail}`).join('\n\n')}

## A fully worked example

**${starMethod.workedExample.title}**

- **Situation:** ${starMethod.workedExample.situation}
- **Task:** ${starMethod.workedExample.task}
- **Action:** ${starMethod.workedExample.action}
- **Result:** ${starMethod.workedExample.result}

${faqList(starMethod.faqs)}
`;
    case '/questions-to-ask-in-an-interview/':
      return `${header(page)}
${questionsToAsk.map((c) => `## ${c.category}\n\n${askList(c.items)}`).join('\n\n')}

${faqList(generalFaqs.questionsToAsk)}
`;
    case '/questions-to-ask-at-the-end-of-an-interview/':
      return `${header(page)}
${askList(questionsToAskEnd)}

${faqList(generalFaqs.questionsToAsk)}
`;
    case '/tell-me-about-yourself/':
      return `${header(page)}
${tellMeAboutYourself.structure.map((s) => `## ${s.step}\n\n${s.detail}`).join('\n\n')}

## Examples

${tellMeAboutYourself.examples.map((e) => `### ${e.context}\n\n${e.text}`).join('\n\n')}

${faqList(tellMeAboutYourself.faqs)}
`;
    case '/elevator-pitch-examples/':
      return `${header(page)}
## The formula

${elevatorPitch.formula.map((s) => `### ${s.step}\n\n${s.detail}`).join('\n\n')}

## Examples

${elevatorPitch.examples.map((e) => `### ${e.context}\n\n${e.text}`).join('\n\n')}

${recommendedToolsBlock('Rehearse your pitch aloud & tighten your resume', ['yoodli', 'kickresume', 'topresume'], '/tools/best-mock-interview-and-coaching-platforms/')}

${faqList(elevatorPitch.faqs)}
`;
    case '/interview-prep-template/':
      return `${header(page)}
\`\`\`
${INTERVIEW_PREP_TEMPLATE_BODY}
\`\`\`
`;
    case '/interview-thank-you-email/':
      return emailGuideMirror(page, thankYouEmail);
    case '/how-to-follow-up-after-an-interview/':
      return emailGuideMirror(page, followUpEmail);
    case '/why-should-we-hire-you/':
      return perQuestionMirror(page, whyHireYou);
    case '/where-do-you-see-yourself-in-5-years/':
      return perQuestionMirror(page, fiveYears);
    case '/phone-interview-questions/':
      return interviewTypeMirror(page, phoneInterview);
    case '/second-interview-questions/':
      return interviewTypeMirror(page, secondInterview);
    case '/what-to-bring-to-an-interview/':
      return bringMirror(page, whatToBring);
    case '/about/':
      return `${header(page)}
B4WeMeet is a free interview-prep site. It publishes plain-English guides and question libraries, plus a prep-pack builder that runs entirely in your browser. There are no accounts, no ads and no uploads: what you prepare stays on your device.

## How the guides are written

Every guide starts from the questions candidates actually search for, then gives a direct answer, a worked example and the common mistakes. Where a guide states a norm (for example, sending a thank-you note within 24 hours), it links to the hiring or career-center source it comes from. Guides show the date they were last reviewed and are re-checked when hiring practice changes.

## What B4WeMeet is not

It is not a recruiter, a job board or a coaching service, and it does not sell your data. It has none to sell.

## Privacy

The builder stores prep packs in your browser (IndexedDB). Our servers never see them. Analytics are cookieless page counts (see ${SITE_ORIGIN}/privacy/).
`;
    case '/privacy/':
      return `${header(page)}
Effective / last updated: November 23, 2026

## Your prep stays on your device

Everything you create in the Prep Pack builder is stored in your browser's local storage (IndexedDB) on the device you are using. There is no B4WeMeet server database for user content, no account system, and no sync. Clearing this site's browser data erases your prep, so export a backup and keep it somewhere private.

## AI is bring-your-own

The handoff copies your pack to your clipboard and opens ChatGPT or Claude with a short coaching prompt. You paste the pack yourself, into your own AI account, under that third-party service's terms and privacy policy. B4WeMeet holds no AI keys and sends nothing to any AI service.

## Downloads are files, not links

Briefs, checklists, calendar files and backups are generated in your browser and downloaded as files. Nothing you create is published at a b4wemeet.app address.

## Site analytics

This site uses Dataflare, a cookieless analytics tool self-hosted in our own Cloudflare account. It sets no cookies and stores nothing on your device. It records pageviews, the referring site, basic device and browser information, and any anonymous site events — never your prep content. Analytics data is kept for 90 days and is never sold or shared.

## Hosting logs

B4WeMeet is hosted on Cloudflare. Standard hosting and network request logs (such as IP address, requested URL, timestamp, and user-agent) are processed by Cloudflare to serve the site and protect against abuse.

## What changed in November 2026

Hosted intro pages were retired in November 2026 when B4WeMeet became a private, on-device tool. The previous system — stored profiles, photos and all — has been shut down and its data deleted.

See also our Terms of Use: ${SITE_ORIGIN}/terms/

${faqList(PRIVACY_FAQS)}
`;
    case '/terms/':
      return `${header(page)}
Effective / last updated: December 17, 2026

B4WeMeet is operated as a free, independent, reader-supported project provided "as is" and "as available", with no commercial support or SLA.

## Affiliate links and editorial independence

B4WeMeet is free to use and supported in part by affiliate links (routed via /go/… and marked rel="sponsored"). If you sign up or purchase through an affiliate link, B4WeMeet may earn a commission at no additional cost to you. As an Amazon Associate, B4WeMeet may earn from qualifying purchases.

## General interview guidance only

The guides, example answers, templates, and Prep Pack Builder are general informational guidance only. They are not employment, career, HR, or legal advice. Every employer runs interviews differently, and B4WeMeet makes no guarantee about any employer's process, questions, or hiring outcomes.

## Local browser storage responsibility

Everything you create in the Prep Pack Builder is stored locally in your browser (IndexedDB). You are responsible for securing access to your device, exporting and storing your own backup files safely, and understanding that clearing site data in your browser will erase your locally stored prep.

## Bring-your-own AI (BYO-AI)

Optional handoff actions copy your pack to your clipboard and open third-party AI services such as ChatGPT or Claude in a new tab. Those third-party services are governed by their own terms and privacy policies, and you are solely responsible for any content you choose to paste into them.

## Independence and trademarks

B4WeMeet is an independent project and is not affiliated with, endorsed by, or sponsored by OpenAI, Anthropic, or any named employers or organizations (beyond disclosed affiliate referral programs). All third-party product names and trademarks belong to their respective owners.

## Permitted and prohibited use

B4WeMeet is free for personal or workplace use at your own risk. You agree not to abuse or disrupt the site or its hosting infrastructure, and not to engage in wholesale commercial republishing or reselling of the site's content or templates.

## No warranties and limitation of liability

B4WeMeet is provided "as is" and "as available" without warranties of any kind, express or implied. To the fullest extent permitted by law, B4WeMeet is not liable for any direct, indirect, incidental, consequential, or special damages arising from your use of the site, loss of locally stored data, use of third-party AI services, or employment or hiring outcomes.

See also our Security and Privacy page: ${SITE_ORIGIN}/privacy/
`;
    case '/salary-negotiation-guide/':
      return `${header(page)}
${salaryNegotiationGuide.intro.join('\n\n')}

${salaryNegotiationGuide.sections.map((s) => `## ${s.heading}\n\n${s.body.join('\n\n')}`).join('\n\n')}

## Word-for-word negotiation scripts

${salaryNegotiationGuide.scripts.map((s) => `### ${s.name}\n\n${s.when}\n\n> ${s.script}`).join('\n\n')}

## Common mistakes

${salaryNegotiationGuide.mistakes.map((m) => `- ${m}`).join('\n')}

${recommendedToolsBlock('Salary benchmarks & 1:1 negotiation coaching', ['levels-fyi', 'igotanoffer'], '/tools/best-mock-interview-and-coaching-platforms/')}

${faqList(salaryNegotiationGuide.faqs)}
`;
    case '/tools/':
      return `${header(page)}
Honest, evergreen comparisons of the tools that help before an interview or meeting. Some links are affiliate links (see ${SITE_ORIGIN}/terms/#affiliate-disclosure).

## Buying guides

${COMPARISON_GUIDES.map((g) => `### ${g.h1}\n\n${g.hubBlurb}\n\n${SITE_ORIGIN}${g.pagePath}`).join('\n\n')}

### Salary Negotiation Guide & Coaching

How to benchmark an offer, counter calmly with scripts, and decide when a negotiation coach pays off.

${SITE_ORIGIN}/salary-negotiation-guide/
`;
    case '/templates/':
      return `${header(page)}
${TEMPLATE_CONTENT.map((t) => `## ${t.h1}\n\n${t.hubBlurb}\n\n${SITE_ORIGIN}/templates/${t.id}/`).join('\n\n')}
`;
    default: {
      const comparison = comparisonByPath(page.path);
      if (comparison) {
        const tools = toolsBySlugs(comparison.toolSlugs);
        return `${header(page)}
*Disclosure: Reader-supported — some outbound links below are affiliate links (${SITE_ORIGIN}/terms/#affiliate-disclosure).*

${comparison.intro.join('\n\n')}

## Compared tools

${tools
  .map(
    (t, i) =>
      `### ${i + 1}. ${t.name} — ${t.bestFor}\n\n${t.summary}\n\n- **Pricing:** ${t.pricing}\n- **Trade-off:** ${t.tradeoff}\n- **Link:** ${SITE_ORIGIN}${goPathFor(t.slug)}`,
  )
  .join('\n\n')}

## How to choose

${comparison.buyingAdvice.map((s) => `### ${s.heading}\n\n${s.body.join('\n\n')}`).join('\n\n')}

${faqList(comparison.faqs)}
`;
      }
      const template = TEMPLATE_CONTENT.find((t) => page.path === `/templates/${t.id}/`);
      if (template) {
        const careerIds = new Set([
          'interview-preparation-template',
          '30-60-90-day-plan-template',
          'salary-negotiation-script',
          'panel-interview-prep-template',
          'reference-check-prep-template',
        ]);
        const recBlock =
          template.id === 'salary-negotiation-script'
            ? recommendedToolsBlock('Benchmark your offer before you counter', ['levels-fyi', 'igotanoffer'], '/salary-negotiation-guide/')
            : careerIds.has(template.id)
              ? recommendedToolsBlock('Practice aloud before the real interview', ['yoodli', 'big-interview'], '/tools/best-mock-interview-and-coaching-platforms/')
              : recommendedToolsBlock('Automate your meeting prep, scheduling & notes', ['fathom', 'notion', 'calendly'], '/tools/best-ai-meeting-assistants-and-notetakers/');
        return `${header(page)}
${template.summary}

\`\`\`
${template.body}
\`\`\`

## How to use it

${template.howTo.map((s, i) => `${i + 1}. ${s}`).join('\n')}

${recBlock}

${faqList(template.faqs)}
`;
      }
      return `${header(page)}\n`;
    }
  }
}

export function buildLlmsTxt(): string {
  const lines = [
    '# B4WeMeet',
    '',
    '> Interview prep that never leaves your device. Free interview guides, question libraries and a prep-pack builder that runs entirely in the visitor\u2019s browser — no accounts, nothing uploaded. Every page below also has a Markdown mirror (append .md to the path, or request it with Accept: text/markdown).',
    '',
    '## Pages',
    '',
    ...PAGES.map((p) => `- [${p.title.replace(/ \| B4WeMeet$/, '')}](${SITE_ORIGIN}${p.path}): ${p.description}`),
    '',
  ];
  return lines.join('\n');
}
