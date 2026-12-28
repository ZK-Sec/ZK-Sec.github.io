Canonical: https://www.zeroknowledges.com/resources/cloud-security-review-checklist/
Language: en

# Cloud security assessment checklist for SaaS teams

Prepare for an AWS, Azure or Google Cloud security review. Assign owners, define workload boundaries and agree on evidence and remediation priorities.

[Zero Knowledge Security](https://www.zeroknowledges.com/about/) December 9, 2026 Updated December 28, 2026

[Jump to the project brief](https://www.zeroknowledges.com/resources/cloud-security-review-checklist/#project-brief)

## Cloud security audit checklist for one workload

Use one row per control in your evidence register. Record the workload, reviewer, evidence date and decision. A policy alone cannot establish what happened in a particular environment.

- Inventory. Match the AWS account, Azure subscription or Google Cloud project to an owner and a data classification. Flag shared services that the application depends on.

- Access. Ask the identity owner for a dated review of administrator roles, service identities and expiring exceptions. Record the next review date.

- Data handling. Have the data owner confirm approved storage locations, retention periods and who manages the encryption keys for backups.

- Monitoring. Ask operations to show a redacted record of a routine change, the team that received the notification and its acknowledgement.

- Recovery. Compare the latest restore exercise with the agreed recovery time and acceptable data loss. Record any gap and a date for the next exercise.

For example, if the team has a four-hour recovery target and the last restore took six hours, record a two-hour gap. Keep the item open until the service owner reviews the next exercise or explicitly accepts the exception. Use the [fix verification checklist](https://www.zeroknowledges.com/resources/security-fix-verification-checklist/) to document the outcome.

## Write down what the review covers

Start with the accounts, subscriptions, or projects owned by your organization. Identify the critical workloads and shared identity, network, and logging services that affect them. Assign a contact who can confirm what belongs in scope.

## Choose the controls that matter to the decision

For a migration, prioritize ownership and the boundaries between old and new environments. For an upcoming audit, distinguish the evidence that needs collecting from the control changes that need time to implement. For workload hardening, agree who will own each proposed change.

## Agree on evidence and read access

Identify what configuration evidence can be supplied and which review activities require a time-limited, read-only role. Agree on a secure channel before supplying tenant information or logs.

## Decide what the handoff should contain

Ask for priorities tied to the workloads affected, recommended owners, and a way to verify changes. Consider a separate leadership summary when multiple teams share remediation work.

## Example cloud review handoff

Decision

Can the team retire the previous hosting environment after a migration?

Evidence

The application owner maps active workloads to the approved inventory. The platform lead confirms backup ownership and the recovery exercise date.

Open item

One shared reporting job has no confirmed owner. Keep its dependency in scope until the migration lead records an owner and an agreed retirement date.

## Further reading

- [AWS Well-Architected security design principles](https://docs.aws.amazon.com/wellarchitected/latest/framework/sec-design-principles.html)

- [Azure Well-Architected security design checklist](https://learn.microsoft.com/en-us/azure/well-architected/security/checklist)

- [Google Cloud enterprise foundations blueprint](https://docs.cloud.google.com/architecture/blueprints/security-foundations?hl=en)

[Read the 15-page sample portfolio and download the action register →](https://www.zeroknowledges.com/resources/sample-security-review-summary/#portfolio)

Explore the scope and deliverables for [Cloud Security Review](https://www.zeroknowledges.com/services/cloud-security/) .

## Prepare a short brief

- Cloud platforms and business units in scope

- Priority workloads and the decision driving the review

- Who owns platform security, workload security, and remediation

- Target date and evidence or reporting requirements

[Request a scoped quote](https://www.zeroknowledges.com/contact/?engagement=cloud-security)
