export const guides = [
  {
    slug: 'external-attack-surface-management-checklist',
    offer: 'external-attack-surface-management',
    title: 'What to prepare for an external attack surface review',
    description: 'Prepare an ownership baseline, escalation rules, and monitoring requirements before scoping external attack surface management.',
    brief: ['Business units or owned domains in scope', 'Change prompting the review, such as an acquisition or migration', 'Baseline or recurring monitoring and the desired review cadence', 'Who should confirm asset ownership and receive priority findings'],
    sections: [
      { title: 'Start with known ownership', text: 'List company domains, business units, and public-facing services that you know about. Record who can confirm ownership and flag acquisitions or migrations where ownership is still being transferred.' },
      { title: 'Decide what counts as a material change', text: 'Agree on which newly public services, ownership gaps, or changes to business-critical assets should trigger review. Assign an owner to decide when a change is expected and when remediation is needed.' },
      { title: 'Separate the baseline from ongoing monitoring', text: 'Ask for an initial inventory, a prioritized exposure register, and a short review meeting. If you need recurring coverage, agree separately on review frequency, escalation contacts, and how closure will be tracked.' },
    ],
  },
  {
    slug: 'ai-application-security-review-checklist',
    offer: 'ai-security-review',
    title: 'AI application security checklist before launch',
    description: 'Scope a security review for one AI feature by documenting data flows, tool permissions, and release decisions.',
    brief: ['The application or workflow and the release decision it supports', 'User roles, data categories and connected tools', 'Production target date and review owner', 'Controls that must be verified before release'],
    references: [{ title: 'NIST Generative Artificial Intelligence Profile', href: 'https://doi.org/10.6028/NIST.AI.600-1' }],
    sections: [
      { title: 'Draw the boundaries of one feature', text: 'Identify the users, model provider, data stores, and connected tools for the feature you plan to release. Mark where customer or employee data moves between systems.' },
      { title: 'Document what the application may access and do', text: 'List which data each user role may retrieve and which actions the application can take. Identify consequential actions that require explicit human approval and who can grant it.' },
      { title: 'Decide who owns release readiness', text: 'Agree on who approves the release, which controls require verification, and how to escalate unexpected data exposure or actions. Record accepted exceptions and their owners before launch.' },
    ],
  },
] as const;

export const webGuide = {
  slug: 'web-api-security-review-scope',
  offer: 'application-security-review',
  title: 'How to scope a web application and API security review',
  description: 'What to prepare for a web application or API security review, from application scope and test access to reporting and fix verification.',
};

export const resources = [webGuide, ...guides];
