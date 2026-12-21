/**
 * MOCK DATA — SAMPLE ARTICLES ONLY.
 * Every article is flagged `isSample: true` and shows a visible "Sample article" notice.
 * Replace via a CMS (see src/services/insights.js). Content is general education,
 * not advice, and must be reviewed by a qualified professional before publishing.
 */
export const insightCategories = ['SR&ED', 'Startup Funding', 'Technology', 'Business Innovation']

const author = { name: '[Author name]', role: '[Role, Vyomaris]' }

export const insights = [
  {
    slug: 'sred-is-not-a-grant',
    title: 'SR&ED is not a grant: why the distinction matters',
    excerpt: 'Tax incentives and grants work very differently, from when you apply to how they affect each other. Here is a plain-language comparison.',
    category: 'SR&ED',
    date: '2026-11-20',
    readingMinutes: 6,
    author,
    isSample: true,
    body: [
      { type: 'p', text: 'One of the most common misunderstandings we hear is that SR&ED is a government grant. It is not. The Scientific Research and Experimental Development (SR&ED) program is a federal tax incentive administered by the Canada Revenue Agency. That difference shapes almost everything about how you approach it.' },
      { type: 'h2', text: 'How SR&ED works' },
      { type: 'p', text: 'SR&ED is claimed through your tax filing for work you have already carried out. If the work and the related expenditures qualify, you may earn investment tax credits, which can reduce taxes payable and, for some claimants, may be refundable. There is no competition for a fixed pool of money: eligibility is determined by the rules.' },
      { type: 'h2', text: 'How grants work' },
      { type: 'p', text: 'Grants and contribution programs are typically applied for before or during a project. They are often competitive, discretionary and subject to intake windows, and successful applicants usually sign an agreement with reporting obligations.' },
      { type: 'blockquote', text: 'SR&ED rewards eligible work you have done. Grants fund work you propose to do.' },
      { type: 'h2', text: 'Why it matters when you use both' },
      { type: 'ul', items: ['Government assistance, including many grants, can reduce the expenditures eligible for SR&ED.', 'Timing differs: grant applications look forward, SR&ED claims look back.', 'Documentation expectations differ, but good project records support both.'] },
      { type: 'p', text: 'Planning both together, rather than in isolation, helps you avoid surprises. Always confirm current rules with the relevant authority or a qualified advisor.' },
    ],
  },
  {
    slug: 'documenting-rd-in-agile-teams',
    title: 'Documenting R&D inside agile software teams',
    excerpt: 'Sprints, tickets and pull requests already hold much of the evidence an SR&ED claim needs. The trick is capturing uncertainty as it happens.',
    category: 'SR&ED',
    date: '2026-10-28',
    readingMinutes: 7,
    author,
    isSample: true,
    body: [
      { type: 'p', text: 'Software teams generate a remarkable trail of evidence: tickets, branches, design notes, benchmarks and post-mortems. What is often missing is the thread that ties that evidence to a technological uncertainty and a systematic investigation.' },
      { type: 'h2', text: 'Capture the uncertainty, not just the task' },
      { type: 'p', text: 'A ticket that reads "implement caching layer" describes a task. A note that explains why standard approaches were expected to fail under your constraints, and what you tried, describes an investigation.' },
      { type: 'ul', items: ['Tag work that involves genuine technical unknowns.', 'Record hypotheses and the experiments used to test them.', 'Keep results, including failures — they are evidence too.', 'Link time records to these projects.'] },
      { type: 'p', text: 'Small, consistent habits during the year are far easier than reconstructing the story months later.' },
    ],
  },
  {
    slug: 'preparing-a-funding-ready-roadmap',
    title: 'Preparing a funding-ready product roadmap',
    excerpt: 'Funding reviewers look for clarity: the problem, the innovation, the plan and the team. A well-structured roadmap answers all four.',
    category: 'Startup Funding',
    date: '2026-10-02',
    readingMinutes: 5,
    author,
    isSample: true,
    body: [
      { type: 'p', text: 'Many funding applications ask similar questions in different words. A roadmap prepared with those questions in mind makes each application faster and more consistent.' },
      { type: 'h2', text: 'Four things to make clear' },
      { type: 'ul', items: ['The problem and who experiences it.', 'What is new or innovative about your approach.', 'Milestones, budget and resourcing.', 'The team’s capacity to deliver.'] },
      { type: 'p', text: 'Program criteria and intake windows change frequently, so always check current program guidelines before applying.' },
    ],
  },
  {
    slug: 'automation-before-ai',
    title: 'Automation before AI: fixing the workflow first',
    excerpt: 'Many organisations reach for AI when their real bottleneck is a manual, fragmented process. Start with the workflow.',
    category: 'Technology',
    date: '2026-09-15',
    readingMinutes: 6,
    author,
    isSample: true,
    body: [
      { type: 'p', text: 'Intelligent tools perform best on top of clean data and well-understood processes. Where workflows are manual and data is scattered, conventional automation and integration usually deliver the first and largest gains.' },
      { type: 'h2', text: 'A practical sequence' },
      { type: 'ul', items: ['Map the current workflow and its hand-offs.', 'Remove duplicate entry through integration.', 'Automate rule-based steps.', 'Then evaluate where AI adds measurable value.'] },
    ],
  },
  {
    slug: 'grant-loan-or-equity',
    title: 'Grant, loan or equity: a decision framework for growing companies',
    excerpt: 'Each type of funding asks for something different in return. A simple framework for deciding which one suits the decision in front of you.',
    category: 'Business Innovation',
    date: '2026-08-21',
    readingMinutes: 8,
    author,
    isSample: true,
    body: [
      { type: 'p', text: 'Funding is rarely free of conditions. Grants come with eligibility rules and reporting, loans with repayment, and equity with shared ownership. The right choice depends on what the money is for and when you need it.' },
      { type: 'h2', text: 'Questions to ask' },
      { type: 'ul', items: ['Is the project something a public program is designed to support?', 'Could the business repay a loan if growth were slower than planned?', 'How much ownership and control are you prepared to share?', 'When does the cash need to arrive, and when would each option realistically pay out?'] },
    ],
  },
  {
    slug: 'what-cra-means-by-technological-uncertainty',
    title: 'What “technological uncertainty” means in practice',
    excerpt: 'Uncertainty sits at the heart of SR&ED eligibility. Here is how to think about it — and what it is not.',
    category: 'SR&ED',
    date: '2026-07-30',
    readingMinutes: 6,
    author,
    isSample: true,
    body: [
      { type: 'p', text: 'In SR&ED terms, a technological uncertainty generally exists when it is not known whether a goal can be achieved, or how, based on the generally available technology or knowledge base.' },
      { type: 'h2', text: 'What it is not' },
      { type: 'ul', items: ['Uncertainty about cost, schedule or market demand.', 'Difficulty that a competent practitioner could resolve with standard practice.', 'Learning a technology that is new to your team but well understood elsewhere.'] },
      { type: 'p', text: 'Refer to current CRA guidance for the authoritative definitions.' },
    ],
  },
]
