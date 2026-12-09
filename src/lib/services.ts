interface Service {
  slug: string;
  title: string;
  description: string;
  timing: string;
  scope: string;
  deliverables: string[];
  brief: string[];
  relatedOffers: string[];
  guideSlug?: string;
  inquiryLabel?: string;
}

export const threatServices: Service[] = [
  {
    slug: 'cyber-threat-intelligence',
    title: 'Cyber Threat Intelligence',
    description: 'Get decision-ready intelligence on threats relevant to your industry, technology, and business priorities.',
    timing: 'When security leaders need to prioritize defensive work, brief stakeholders, or assess a developing threat.',
    scope: 'Agree on the decisions the intelligence should support. Review public and client-approved sources, document confidence and evidence gaps, and translate relevant findings into defensive priorities. Scope a one-time briefing or an agreed reporting cadence.',
    deliverables: ['Intelligence brief with source context and confidence levels', 'Prioritized defensive actions and suggested owners', 'Questions to track in future reporting'],
    brief: ['Share your industry, regions, and technologies in scope.', 'Name the decisions and deadlines the intelligence should support.', 'Tell us whether you need a one-time brief or recurring reporting.'],
    relatedOffers: ['external-attack-surface-management'],
  },
  {
    slug: 'digital-risk-monitoring',
    title: 'Digital Risk Monitoring',
    description: 'Review public signs of brand impersonation and possible exposure tied to your organization, with clear priorities for follow-up.',
    timing: 'When your brand launches a new product, expands into new markets, or needs a clearer process for escalating impersonation reports.',
    scope: 'Agree on the brands, domains, and public sources in scope. Review signals such as lookalike domains, impersonation reports, and public exposure notifications. Set review intervals and escalation contacts if recurring coverage is needed.',
    deliverables: ['Prioritized register of relevant signals and supporting evidence', 'Escalation contacts and recommended next actions', 'A baseline report or recurring updates at the agreed cadence'],
    brief: ['Share the brands and domains your team owns.', 'Identify the types of public exposure that matter to your organization.', 'Name the teams that handle brand abuse, communications, and incident escalation.'],
    relatedOffers: ['external-attack-surface-management'],
  },
  {
    slug: 'detection-readiness-review',
    title: 'Detection Readiness Review',
    description: 'Assess whether your logging, alerts, and escalation procedures cover the threats that matter to your organization.',
    timing: 'When you are onboarding new systems, updating monitoring priorities, or preparing for an incident response exercise.',
    scope: 'Review approved telemetry, existing alerts, and handoff procedures with your security team. Map coverage to agreed threat scenarios and recommend changes to logging, triage, and ownership.',
    deliverables: ['Coverage map for agreed threat scenarios', 'Prioritized logging and alert coverage gaps', 'Recommendations for triage ownership and follow-up validation'],
    brief: ['Identify the systems and log sources in scope.', 'Share the monitoring workflows and teams responsible for triage.', 'Tell us which threats or business impacts should drive the review.'],
    relatedOffers: [],
  },
];

export const services: Service[] = [
  ...threatServices,
  {
    slug: 'cybersecurity-recruitment',
    title: 'Cybersecurity Recruitment Support',
    description: 'Hire cybersecurity talent with support from Zero Knowledge Security. We match your open role against our existing candidate pool and introduce suitable candidates when available.',
    timing: 'When you have an open cybersecurity role and want help finding candidates with relevant technical experience.',
    scope: 'We start with the role requirements and look for potential matches in our candidate pool. You lead interviews and make the hiring decision.',
    deliverables: ['An agreed role brief with technical priorities', 'A shortlist when suitable candidates are available', 'Introductions to available candidates who are interested in the role'],
    brief: ['Share the role title, seniority, and essential technical skills.', 'Tell us the work location or remote policy and the employment type.', 'Include your target start date and compensation range if available.'],
    relatedOffers: [],
    inquiryLabel: 'Discuss your hiring needs',
  },
  {
    slug: 'security-assessment',
    timing: 'Before committing remediation budget, after a material change to the environment, or when leadership needs a clearer view of relevant risks.',
    brief: ['Name the business decision the assessment should support.', 'List the teams or systems that own the controls in scope.', 'Share which existing evidence or previous findings can inform the review.'],
    relatedOffers: ['application-security-review', 'ai-security-review'],
    guideSlug: 'sample-security-review-summary',
    title: 'Security Risk Assessment',
    description: 'Assess agreed security controls across your applications, infrastructure, or program and prioritize remediation by business impact.',
    scope: 'Select the systems and controls that affect the decision. Agree what evidence is available and which teams can confirm ownership before reviewing gaps and prioritizing changes.',
    deliverables: ['Executive summary of material risks', 'Findings with impact and remediation guidance', 'Prioritized remediation roadmap'],
  },
  {
    slug: 'cloud-security',
    timing: 'When moving workloads, inheriting a new tenant, or preparing cloud controls and evidence for a customer or audit review.',
    brief: ['List the accounts or subscriptions you own and the priority workloads.', 'Identify platform and workload owners who can confirm boundaries.', 'Tell us if the engagement needs to use a documented baseline or particular reporting format.'],
    relatedOffers: ['external-attack-surface-management', 'ai-security-review'],
    guideSlug: 'cloud-security-review-checklist',
    title: 'Cloud Security Review',
    description: 'Review cloud identity, configuration, network boundaries, and logging. Get prioritized hardening guidance for the workloads in scope.',
    scope: 'Confirm the accounts and workloads in scope. Agree how configuration evidence will be shared or which time-limited, read-only access is required to review identity, network boundaries, data protection, and logging.',
    deliverables: ['Cloud control and configuration findings', 'Prioritized hardening recommendations', 'Recommended owners and verification criteria for priority changes'],
  },
  {
    slug: 'compliance-audit',
    timing: 'When an upcoming customer due-diligence review or audit creates a deadline for control improvements and documentation.',
    brief: ['Identify the framework or customer requirements and the audit window.', 'List the controls with known evidence gaps and who owns them.', 'Share what the assessor expects to see, where that is known.'],
    relatedOffers: ['application-security-review', 'ai-security-review'],
    guideSlug: 'customer-security-review-evidence',
    title: 'Compliance & Audit Readiness',
    description: 'Prepare for a customer review or audit with a control gap assessment, an evidence checklist, and remediation priorities tied to your deadline.',
    scope: 'Agree on the requirements and evidence the assessor expects. Review where documentation or control implementation needs attention and assign owners to prepare the next evidence update.',
    deliverables: ['Control gap assessment', 'Evidence checklist and ownership recommendations', 'Remediation roadmap aligned to your audit timeline'],
  },
  {
    slug: 'infrastructure-security',
    timing: 'Following network changes or consolidation, or when a team needs to review administrative access and monitoring across critical systems.',
    brief: ['Identify the infrastructure components approved for review.', 'Name the owners of identity, network, and operations controls.', 'Share constraints on access, change windows, and availability.'],
    relatedOffers: ['external-attack-surface-management'],
    title: 'Infrastructure Security Review',
    description: 'Review privileged access, network segmentation, and monitoring across critical systems to prioritize infrastructure hardening.',
    scope: 'Agree on the systems, network boundaries and administrative access paths to review. Confirm the configuration evidence your team can share and any change windows that affect follow-up verification.',
    deliverables: ['Infrastructure risk findings', 'Hardening and segmentation recommendations', 'Priorities for remediation and follow-up'],
  },
  {
    slug: 'security-training',
    timing: 'When software or security teams need a shared baseline, or when employee roles require different security learning goals.',
    brief: ['Identify the attendee groups and starting skill levels.', 'Describe recurring decisions or mistakes the training should address.', 'Share the preferred delivery format and how you want to measure completion.'],
    relatedOffers: ['secure-development-workshop'],
    guideSlug: 'secure-development-workshop-scoping',
    title: 'Role-Based Security Training',
    description: 'Build practical security skills through role-based training for employees and technical teams, with materials to reinforce key practices.',
    scope: 'Agree on the roles, decisions, and systems the training should cover. Use realistic examples from an approved training environment and give each audience a checklist for the decisions they own.',
    deliverables: ['Role-based learning objectives', 'Training sessions scoped to your audience', 'Materials for reinforcing key practices'],
  },
  {
    slug: 'incident-response',
    timing: 'When your team is preparing for an exercise, updating escalation procedures, or acting on lessons from a previous incident.',
    brief: ['Name the decision-makers, technical leads, and communications owners.', 'List the plans or exercise scenarios you want reviewed.', 'Share how you route urgent incidents through your established response channels.'],
    relatedOffers: ['external-attack-surface-management'],
    title: 'Incident Response Readiness',
    description: 'Review incident response roles, escalation procedures, and recovery priorities before an exercise or after a change to your environment.',
    scope: 'Review how your team would recognize an incident, hand it to the incident lead, make containment decisions, and coordinate recovery. Use an agreed exercise scenario or lessons from a previous incident to identify changes to the playbook.',
    deliverables: ['Review of response roles and escalation paths', 'Recommendations for response playbooks', 'Priorities for containment and recovery planning'],
  },
];
