const firstPublication = '2026-12-09T09:38:04Z';

export const webGuideLanguageAlternates = {
  en: '/resources/web-api-security-review-scope/',
  tr: '/tr/web-api-guvenlik-incelemesi/',
};

export const aiGuideLanguageAlternates = {
  en: '/resources/ai-application-security-review-checklist/',
  tr: '/tr/yapay-zeka-guvenlik-incelemesi/',
};

export const exposureGuideLanguageAlternates = {
  en: '/resources/external-attack-surface-management-checklist/',
  tr: '/tr/dis-saldiri-yuzeyi-kapsam-rehberi/',
};

export const workshopGuideLanguageAlternates = {
  en: '/resources/secure-development-workshop-scoping/',
  tr: '/tr/guvenli-yazilim-atolyesi-kapsam-rehberi/',
};

const editorialUpdate = '2026-12-13T15:38:22Z';

export const turkishResourcePublications = {
  webGuide: { path: webGuideLanguageAlternates.tr, publishedOn: '2026-12-11T13:50:27Z', updatedOn: '2026-12-28T19:21:30Z' },
  aiGuide: { path: aiGuideLanguageAlternates.tr, publishedOn: '2026-12-11T13:57:53Z', updatedOn: editorialUpdate },
  exposureGuide: { path: exposureGuideLanguageAlternates.tr, publishedOn: '2026-12-11T18:00:00Z', updatedOn: editorialUpdate },
  workshopGuide: { path: workshopGuideLanguageAlternates.tr, publishedOn: '2026-12-11T18:01:00Z', updatedOn: editorialUpdate },
  sampleReport: { path: '/tr/ornek-guvenlik-inceleme-raporu/', publishedOn: '2026-12-11T14:32:52Z', updatedOn: editorialUpdate },
} as const;

export const checklistUpdate = '2026-12-28T18:56:00Z';

export const aiGuideReferences = [
  { title: 'NIST Generative Artificial Intelligence Profile', href: 'https://doi.org/10.6028/NIST.AI.600-1' },
  { title: 'OWASP Top 10 for LLM and Generative AI Applications', href: 'https://genai.owasp.org/initiatives/top-10-for-llm-and-genai/' },
] as const;

export const assetReferences = [
  { title: 'NIST Cybersecurity Framework 2.0', href: 'https://www.nist.gov/cyberframework' },
];
export const developmentReferences = [
  { title: 'NIST Secure Software Development Framework (SP 800-218)', href: 'https://csrc.nist.gov/pubs/sp/800/218/final' },
];
export const priceSources = [
  { title: 'CyberShells', href: 'https://cybershells.com/tr/pricing/' },
  { title: 'Nextralix', href: 'https://www.nextralix.com/pricing' },
  { title: 'HackNow', href: 'https://hacknow.com/pricing/' },
];
export const europeanPriceSources = [
  {
    title: 'Europe Cyber-Safe',
    href: 'https://cyber-safe.eu/services/penetration-testing/',
    en: 'From €4,450 plus VAT for a typical small web application or external test, fixed after scoping. The provider describes testing by a vetted partner.',
    tr: 'Tipik küçük web uygulaması veya dış sistem testi için KDV hariç 4.450 € başlangıç fiyatı. Kapsam sonrası sabit teklif; testin değerlendirilen bir iş ortağınca yapıldığı belirtiliyor.',
  },
  {
    title: 'CyberScore',
    href: 'https://cyberscore.nl/en.html',
    en: '€6,500 fixed for one web application with API, about three roles, 75 endpoints and one environment; retest is advertised as included.',
    tr: 'API dahil tek web uygulaması, yaklaşık üç rol, 75 endpoint ve bir ortam için 6.500 € sabit fiyat; tekrar testinin dahil olduğu belirtiliyor.',
  },
  {
    title: 'SafetyBis',
    href: 'https://www.safetybis.com/pentest/saas-penetration-testing/',
    en: 'SaaS testing starts at €3,500 for the core platform; role count, tenant types, API and SSO scope affect the price.',
    tr: 'Temel SaaS platformu için 3.500 € başlangıç fiyatı; rol sayısı, tenant türleri, API ve SSO kapsamı fiyatı etkiliyor.',
  },
] as const;

export const guides = [
  {
    slug: 'external-attack-surface-management-checklist',
    references: assetReferences,
    publishedOn: firstPublication,
    seoTitle: 'External Attack Surface Review Checklist',
    engagement: 'external-attack-surface-management',
    title: 'What to prepare for an external attack surface review',
    description: 'Prepare an ownership baseline, escalation rules, and monitoring requirements before scoping external attack surface management.',
    example: {
      title: 'What an exposure-register entry can show',
      terms: [
        { label: 'Asset', detail: 'Customer status portal (illustrative)' },
        { label: 'Change', detail: 'The service moved to a new platform during a migration.' },
        { label: 'Owner and next step', detail: 'Platform operations confirms who owns the new endpoint and whether the previous endpoint should remain public.' },
        { label: 'Verification', detail: 'Record which owner confirmed the decision and when the agreed change was reviewed.' },
      ],
    },
    brief: ['Business units or owned domains in scope', 'Change prompting the review, such as an acquisition or migration', 'Baseline or recurring monitoring and the desired review cadence', 'Who should confirm asset ownership and receive priority findings'],
    sections: [
      { title: 'Start with known ownership', text: 'List company domains, business units, and public-facing services that you know about. Record who can confirm ownership and flag acquisitions or migrations where ownership is still being transferred.' },
      { title: 'Decide what counts as a material change', text: 'Agree on which newly public services, ownership gaps, or changes to business-critical assets should trigger review. Assign an owner to decide when a change is expected and when remediation is needed.' },
      { title: 'Separate the baseline from ongoing monitoring', text: 'Ask for an initial inventory, a prioritized exposure register, and a short review meeting. If you need recurring coverage, agree separately on review frequency, escalation contacts, and how closure will be tracked.' },
      { title: 'Agree on a handoff for ownership gaps', text: 'Give each unresolved asset a person responsible for investigating ownership and a date for review. In a migration, record which team can retire the previous service and which team can confirm that replacement traffic is working. Carry unresolved records into the next review so they have an owner between reporting periods.' },
    ],
  },
  {
    slug: 'ai-application-security-review-checklist',
    publishedOn: firstPublication,
    seoTitle: 'AI Application Security Launch Checklist',
    engagement: 'ai-security-review',
    title: 'AI application security checklist before launch',
    description: 'Scope a security review for one AI feature by documenting data flows, tool permissions, and release decisions.',
    brief: ['The application or workflow and the release decision it supports', 'User roles, data categories and connected tools', 'Production target date and review owner', 'Controls that must be verified before release'],
    references: aiGuideReferences,
    sections: [
      { title: 'Draw the boundaries of one feature', text: 'Identify the users, model provider, data stores, and connected tools for the feature you plan to release. Mark where customer or employee data moves between systems.' },
      { title: 'Document what the application may access and do', text: 'List which data each user role may retrieve and which actions the application can take. Identify consequential actions that require explicit human approval and who can grant it.' },
      { title: 'Review providers and production changes', text: 'Record which providers receive prompts, files, or outputs and what your team has agreed about retention. Assign an owner to review changes to model versions, connected tools, or data sources before rollout.' },
      { title: 'Decide who owns release readiness', text: 'Agree on who approves the release, which controls require verification, and how to escalate unexpected data exposure or actions. Record accepted exceptions and their owners before launch.' },
      { title: 'Define what would trigger another review', text: 'Tie the launch decision to the version of the workflow, its data access rules, and the tools it can use. Ask the release owner to revisit the decision if the app gets a new tool, starts handling a new data category, or moves from internal users to customers.' },
    ],
  },
  {
    slug: 'cloud-security-review-checklist',
    publishedOn: firstPublication,
    seoTitle: 'Cloud Security Review Checklist',
    engagement: 'cloud-security',
    title: 'Cloud security assessment checklist for SaaS teams',
    description: 'Prepare for an AWS, Azure or Google Cloud security review. Assign owners, define workload boundaries and agree on evidence and remediation priorities.',
    example: {
      title: 'Example cloud review handoff',
      terms: [
        {label: 'Decision', detail: 'Can the team retire the previous hosting environment after a migration?'},
        {label: 'Evidence', detail: 'The application owner maps active workloads to the approved inventory. The platform lead confirms backup ownership and the recovery exercise date.'},
        {label: 'Open item', detail: 'One shared reporting job has no confirmed owner. Keep its dependency in scope until the migration lead records an owner and an agreed retirement date.'},
      ],
    },
    brief: ['Cloud platforms and business units in scope', 'Priority workloads and the decision driving the review', 'Who owns platform security, workload security, and remediation', 'Target date and evidence or reporting requirements'],
    references: [
      { title: 'AWS Well-Architected security design principles', href: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/sec-design-principles.html' },
      { title: 'Azure Well-Architected security design checklist', href: 'https://learn.microsoft.com/en-us/azure/well-architected/security/checklist' },
      { title: 'Google Cloud enterprise foundations blueprint', href: 'https://docs.cloud.google.com/architecture/blueprints/security-foundations?hl=en' },
    ],
    sections: [
      { title: 'Write down what the review covers', text: 'Start with the accounts, subscriptions, or projects owned by your organization. Identify the critical workloads and shared identity, network, and logging services that affect them. Assign a contact who can confirm what belongs in scope.' },
      { title: 'Choose the controls that matter to the decision', text: 'For a migration, prioritize ownership and the boundaries between old and new environments. For an upcoming audit, distinguish the evidence that needs collecting from the control changes that need time to implement. For workload hardening, agree who will own each proposed change.' },
      { title: 'Agree on evidence and read access', text: 'Identify what configuration evidence can be supplied and which review activities require a time-limited, read-only role. Agree on a secure channel before supplying tenant information or logs.' },
      { title: 'Decide what the handoff should contain', text: 'Ask for priorities tied to the workloads affected, recommended owners, and a way to verify changes. Consider a separate leadership summary when multiple teams share remediation work.' },
    ],
  },
  {
    slug: 'secure-development-workshop-scoping',
    references: developmentReferences,
    publishedOn: firstPublication,
    seoTitle: 'Secure Development Workshop Checklist',
    engagement: 'secure-development-workshop',
    title: 'How to scope a secure development workshop',
    description: 'Choose the audience, practical learning goals, and follow-up checks for a private secure development workshop.',
    brief: ['Attendee roles, approximate headcount, and experience level', 'Decisions or recurring issues the workshop should address', 'Technology stack and preferred delivery format', 'Who will own follow-up actions and how progress will be reviewed'],
    example: {
      title: 'Example agenda for a product team',
      terms: [
        { label: 'Review a design together', detail: 'Use a sanitized feature proposal to map who can take sensitive actions, which systems those actions affect, and where approvals belong.' },
        { label: 'Write acceptance criteria', detail: 'Have engineers and reviewers agree which checks belong in the pull request, test environment, and release sign-off.' },
        { label: 'Leave with an owner and review date', detail: 'Record which checklist items the team will adopt, who will update them, and which upcoming release will be used to see whether they helped.' },
      ],
    },
    sections: [
      { title: 'Choose the people who make the decision', text: 'Start with the engineers, reviewers, or product owners who can change the relevant workflow. If groups have different responsibilities or experience, decide whether to run separate sessions.' },
      { title: 'Turn repeated issues into a learning goal', text: 'Share sanitized themes from reviews or incidents, without client data or credentials. Agree on the concrete decision participants should be able to make after the session, such as which checks to include before a release.' },
      { title: 'Plan for practice and follow-up', text: 'Use examples in an agreed training environment. Assign one owner to keep the workshop checklist current and agree when the team will review whether it helped.' },
    ],
  },
] as const;

export const webGuide = {
  slug: 'web-api-security-review-scope',
  references: [{ title: 'OWASP Application Security Verification Standard', href: 'https://asvs.owasp.org/' },
    { title: 'OWASP API Security Top 10', href: 'https://owasp.org/API-Security/' },
    { title: 'NIST SP 800-115', href: 'https://csrc.nist.gov/pubs/sp/800/115/final' },
    ...priceSources, ...europeanPriceSources],
  publishedOn: firstPublication,
  updatedOn: '2026-12-28T19:21:30Z',
  seoTitle: 'Web & API Security Review Scope and Quote Comparison',
  engagement: 'application-security-review',
  title: 'How to scope a web application and API security review',
  description: 'Compare two web and API security quotes with a calculator, check retest and reporting fees, and copy a scope template for your SaaS product.',
};

export const customerEvidenceGuide = {
  slug: 'customer-security-review-evidence',
  publishedOn: firstPublication,
  seoTitle: 'Customer Security Review Evidence Checklist',
  engagement: 'application-security-review',
  title: 'What to share in a customer security review',
  description: 'Plan which assessment evidence a customer needs, what your team can share, and who should approve the handoff.',
  brief: ['Exact customer question and requested evidence format', 'Application release or environment covered', 'Customer deadline and authorized recipients', 'Internal owners for the summary, approvals, and remediation updates'],
  references: [{ title: 'OWASP Web Security Testing Guide reporting guidance', href: 'https://wstg.owasp.org/latest/18-Reporting/01-Reporting_Structure/' }],
  example: {
    title: 'Illustrative summary for a customer reviewer',
    terms: [
      { label: 'Customer request', detail: 'Independent security review coverage for the upcoming customer workspace release.' },
      { label: 'Reviewed scope', detail: 'The workspace application and its API in an approved test environment. The review excluded production infrastructure, payment systems, and third-party services.' },
      { label: 'Current status', detail: 'Engineering has made an access-control change in staging. Independent verification is pending. The release owner will review that evidence before approving a limited rollout.' },
      { label: 'Next update', detail: 'The review owner updates the customer when follow-up status is confirmed. Engineering findings stay in the internal report unless their release is approved.' },
    ],
  },
  sections: [
    { title: 'Confirm the evidence the customer expects', text: 'Ask which product, environment, review date, and scope the customer needs covered. If they use the term penetration test report, clarify whether they need a full report, an executive summary, or a separate statement of scope.' },
    { title: 'Agree on two audiences up front', text: 'Engineering needs details to verify and fix findings. A customer reviewer typically needs to understand when the assessment took place, what it covered, and the status of relevant remediation. Include the intended recipients and format in the written scope.' },
    { title: 'Record known limitations and outstanding work', text: 'Explain what was in scope and what was excluded. Distinguish planned remediation from fixes that have been independently verified. Ask the owner of the release decision to approve how open items are described.' },
    { title: 'Control the handoff', text: 'Review the customer-facing version with the parties authorized to approve it. Agree on the approved recipients and secure delivery channel before sharing anything beyond the initial brief.' },
  ],
} as const;

export const verificationGuide = {
  slug: 'security-fix-verification-checklist',
  references: developmentReferences,
  publishedOn: firstPublication,
  seoTitle: 'Security Fix Verification Checklist',
  engagement: 'application-security-review',
  title: 'How to verify security fixes before release',
  description: 'Plan a security retest, link fixes to original findings, and record what the evidence supports before approving a release.',
  brief: [
    'Finding IDs and owners for the changes you want reviewed',
    'Release version, approved environment, and retest window',
    'Agreed acceptance criteria and evidence available for each fix',
    'Release decision date and owner for any remaining risks',
  ],
  sections: [
    { title: 'Pick the findings that affect the release', text: 'Start with the remediation register. Link each item to its original finding, affected component, and owner. Flag issues that must be resolved before rollout and identify who can accept any remaining risk.' },
    { title: 'Record which change is ready for verification', text: 'Capture the release or deployment identifier and the approved environment. Ask engineering to describe the change and any affected workflows. If verification uses a staging environment, document material differences from the intended release.' },
    { title: 'Agree on evidence for closure', text: 'Write down what the reviewer must be able to confirm, what evidence they can access, and which original conditions the verification covers. Record follow-up work when the evidence covers only part of the change or the approved environment is unavailable.' },
    { title: 'Keep implementation, verification, and risk decisions separate', text: 'Record the result as verified, still open, or pending verification. Link to evidence retained in the agreed location. When the release owner accepts an exception, record their decision, any temporary controls, and a date or condition for review.' },
  ],
  example: {
    title: 'Example verification record for a SaaS release',
    terms: [
      { label: 'Finding and change', detail: 'APP-01 · Product Engineering reports the approval change ready in staging on RC 2.4.1.' },
      { label: 'Scope and evidence', detail: 'E-04 records readiness. The independent reviewer still needs to compare 12 decisions with RP-03.' },
      { label: 'Result', detail: 'Pending independent verification. The limited rollout remains on hold.' },
      { label: 'Follow-up owner', detail: 'Product engineering records the deployment identifier. The release owner decides whether to proceed with broader rollout.' },
    ],
  },
} as const;

export const sampleReport = {
  slug: 'sample-security-review-summary',
  updatedOn: checklistUpdate,
  publishedOn: firstPublication,
  seoTitle: 'Sample Security Review Executive Summary',
  title: 'Sample security review executive summary',
  description: 'Read a 15-page SaaS security review with findings, verification criteria, a customer summary and an editable action register. All examples are fictional.',
};

export const scopingGuides = [webGuide, ...guides];
export const reportingGuides = [sampleReport, customerEvidenceGuide, verificationGuide];
export const resources = [...scopingGuides, ...reportingGuides];

export function resourceSocialImage({ slug, seoTitle }: { slug: string; seoTitle: string }) {
  return { src: `/social/${slug}.jpg`, alt: seoTitle };
}
