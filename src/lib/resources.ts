export const guides = [
  {
    slug: 'external-attack-surface-management-checklist',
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
    ],
  },
  {
    slug: 'ai-application-security-review-checklist',
    seoTitle: 'AI Application Security Launch Checklist',
    engagement: 'ai-security-review',
    title: 'AI application security checklist before launch',
    description: 'Scope a security review for one AI feature by documenting data flows, tool permissions, and release decisions.',
    example: {
      title: 'Example release decision for an AI workflow',
      terms: [
        { label: 'Feature', detail: 'A knowledge assistant searches internal support documentation (illustrative).' },
        { label: 'Control question', detail: 'Can users access only the documents that their organizational role already permits?' },
        { label: 'Verification', detail: 'The release owner agrees on representative roles and records how the permissions are verified.' },
        { label: 'Ownership', detail: 'Assign someone to review exceptions and decide if the launch should remain limited.' },
      ],
    },
    brief: ['The application or workflow and the release decision it supports', 'User roles, data categories and connected tools', 'Production target date and review owner', 'Controls that must be verified before release'],
    references: [{ title: 'NIST Generative Artificial Intelligence Profile', href: 'https://doi.org/10.6028/NIST.AI.600-1' }],
    sections: [
      { title: 'Draw the boundaries of one feature', text: 'Identify the users, model provider, data stores, and connected tools for the feature you plan to release. Mark where customer or employee data moves between systems.' },
      { title: 'Document what the application may access and do', text: 'List which data each user role may retrieve and which actions the application can take. Identify consequential actions that require explicit human approval and who can grant it.' },
      { title: 'Review providers and production changes', text: 'Record which providers receive prompts, files, or outputs and what your team has agreed about retention. Assign an owner to review changes to model versions, connected tools, or data sources before rollout.' },
      { title: 'Decide who owns release readiness', text: 'Agree on who approves the release, which controls require verification, and how to escalate unexpected data exposure or actions. Record accepted exceptions and their owners before launch.' },
    ],
  },
  {
    slug: 'cloud-security-review-checklist',
    seoTitle: 'Cloud Security Review Checklist',
    engagement: 'cloud-security',
    title: 'What to prepare for a cloud security review',
    description: 'Define cloud ownership, workload boundaries, evidence access, and remediation priorities before commissioning a cloud security review.',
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
  engagement: 'application-security-review',
  title: 'How to scope a web application and API security review',
  description: 'What to prepare for a web application or API security review, from application scope and test access to reporting and fix verification.',
};

export const customerEvidenceGuide = {
  slug: 'customer-security-review-evidence',
  seoTitle: 'Customer Security Review Evidence Checklist',
  engagement: 'application-security-review',
  title: 'What to share in a customer security review',
  description: 'Plan which assessment evidence a customer needs, what your team can share, and who should approve the handoff.',
  brief: ['Exact customer question and requested evidence format', 'Application release or environment covered', 'Customer deadline and authorized recipients', 'Internal owners for the summary, approvals, and remediation updates'],
  references: [{ title: 'OWASP Web Security Testing Guide reporting guidance', href: 'https://wstg.owasp.org/latest/18-Reporting/01-Reporting_Structure/' }],
  sections: [
    { title: 'Confirm the evidence the customer expects', text: 'Ask which product, environment, review date, and scope the customer needs covered. If they use the term penetration test report, clarify whether they need a full report, an executive summary, or a separate statement of scope.' },
    { title: 'Agree on two audiences up front', text: 'Engineering needs details to verify and fix findings. A customer reviewer typically needs to understand when the assessment took place, what it covered, and the status of relevant remediation. Include the intended recipients and format in the written scope.' },
    { title: 'Record known limitations and outstanding work', text: 'Explain what was in scope and what was excluded. Distinguish planned remediation from fixes that have been independently verified. Ask the owner of the release decision to approve how open items are described.' },
    { title: 'Control the handoff', text: 'Review the customer-facing version with the parties authorized to approve it. Agree on the approved recipients and secure delivery channel before sharing anything beyond the initial brief.' },
  ],
} as const;

export const sampleReport = {
  slug: 'sample-security-review-summary',
  title: 'Sample security review executive summary',
  description: 'See how a fictional SaaS release review communicates scope, remediation priorities, and verification to leadership.',
};

export const scopingGuides = [webGuide, ...guides];
export const resources = [...scopingGuides, customerEvidenceGuide, sampleReport];
