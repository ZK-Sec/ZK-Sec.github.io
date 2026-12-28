Canonical: https://www.zeroknowledges.com/resources/sample-security-review-summary/
Language: en

# Sample security review executive summary

A fictional SaaS release is on hold. Follow two open findings from the initial observations to the decision record. Download the full review or a separate one-page customer summary.

[Zero Knowledge Security](https://www.zeroknowledges.com/about/) December 9, 2026 Updated December 28, 2026

## Cybersecurity executive summary example

“We recommend delaying the customer pilot. Product engineering has a proposed fix for workspace access, but the reviewer still needs to confirm it in the release build. Operations must assign an owner for administrative alerts before wider rollout.”

This fictional example separates the immediate release decision from later work. For a customer request, [confirm what evidence the recipient needs](https://www.zeroknowledges.com/resources/customer-security-review-evidence/) before sharing a report.

ZKS / WS-26-12 · v1.0

## Security review and sample deliverables

15 pages · Fictional data · 13 December 2026

[Download full report (PDF)](https://www.zeroknowledges.com/sample-report-en.pdf)

[](https://www.zeroknowledges.com/sample-report-en.pdf)

[Customer summary · 1 page (PDF)](https://www.zeroknowledges.com/customer-summary-en.pdf) [Editable action register (CSV)](https://www.zeroknowledges.com/action-register-en.csv)

## Read the report by section

The first nine sections follow one release decision. The remaining examples illustrate separate assignments and procurement.

### p. 2 Hold the limited rollout

01 / EXECUTIVE SUMMARY

The staging application and its API disagree about who may approve a workspace change. Engineering has prepared a fix. An independent reviewer has yet to confirm the result.

| Decision | Required evidence | Accountable role |
| --- | --- | --- |
| Limited rollout | APP-01 verified on RC 2.4.1 and deployed version matched | Release owner |
| Wider rollout | Limited release conditions plus OPS-02 ownership confirmed | Product director |
| Customer update | Approved summary with scope and current status | Customer assurance lead |

### What the business risks

A workspace member could approve a change reserved for a manager. That would weaken the customer’s approval process. The sample contains no evidence of a production incident or access across customers.

### What is working

The web view reflects the role policy in the two workspaces reviewed. The manager’s expected approval is represented in both channels. The inconsistency concerns the member role.

### Next decision meeting

On 16 December, the release owner reviews the independent result, confirms the build and records a decision. A missed review date leaves the hold in place.

### 02 ITEMS / 01 HIGH / 01 MODERATE

Neither item is closed. APP-01 affects the pilot. OPS-02 concerns operational readiness for wider adoption.

[Open PDF page 2 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=2)

### p. 3 Scope and document control

02 / ENGAGEMENT RECORD

WS-26-12 covers one fictional SaaS workspace release. The product owner requested a decision on a limited rollout. The assessment window ran from 7 to 11 December 2026.

| Record | Agreed boundary |
| --- | --- |
| Product | Workspace change approval in the web application and associated API, RC 2.4 |
| Environment | Isolated staging copy with two synthetic workspaces, A and B |
| Roles | Member, manager and support observer in each workspace |
| Inputs | Role policy RP-03, decision log DL-09 and operating procedure OP-12 |
| Excluded | Production, payments, external providers, infrastructure, source code and load testing |
| Follow-up | RC 2.4.1 listed as ready on 12 December. No independent result yet. |

### Revision history

11 Dec · v0.9 · Review lead recorded the initial observations. 13 Dec · v1.0 · Quality reviewer checked scope, identifiers and release language. Engineering’s update changed the action record only.

### Distribution model

For a real engagement, engineering would retain the detailed record. The release owner would approve any customer extract. Agree recipients, access expiry and deletion dates before exchanging evidence.

### PUBLIC SAMPLE

All dates, identifiers, observations and decisions are illustrative. No individual or organization has signed or endorsed the simulated results.

[Open PDF page 3 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=3)

### p. 4 Method and priority rules

03 / REVIEW DESIGN

The reviewer compared the agreed role policy with a fixed set of recorded decisions. The aim was to explain the release impact of a discrepancy, not to estimate the frequency of incidents.

| Stage | Input | Decision or output |
| --- | --- | --- |
| Define | RP-03 and release scope | Expected decision for each role agreed with product |
| Compare | DL-09 decision records | 12 observations matched to role, workspace and channel |
| Reconcile | Engineering review | Separate observed differences from unconfirmed causes |
| Prioritize | Business owner feedback | Assign impact and a release milestone |
| Recheck | New build and evidence | Keep the original record and append a separate result |

### Severity rationale

Critical means immediate, widespread harm requiring containment. High means a core customer control can fail. Moderate means a material operational gap with a working alternative. Low denotes a limited issue with little direct impact.

### Confidence and limits

A recorded difference supports a finding. Missing information alone remains an open question. Severity describes impact under the stated conditions. This qualitative scheme does not produce a CVSS score.

### INTERPRETATION

A match describes only the sampled decision. No certification, regulatory opinion, exhaustive penetration test or guarantee of future performance is implied.

[Open PDF page 4 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=4)

### p. 5 Coverage and observed outcomes

04 / EVIDENCE INDEX

Two workspaces × three roles × two channels gave 12 observations for a single approval decision. Each row summarizes two observations, one per workspace.

| Role | Channel | Expected | Observed A / B |
| --- | --- | --- | --- |
| Member | Web | Denied | Denied / denied |
| Member | API | Denied | Allowed / allowed |
| Manager | Web | Allowed | Allowed / allowed |
| Manager | API | Allowed | Allowed / allowed |
| Support | Web | Denied | Denied / denied |
| Support | API | Denied | Denied / denied |

### Reading the result

Ten observations matched. Two differed on the same role and channel. They form one finding, APP-01. The count is not a security score. Administrative monitoring was assessed separately through a document review.

### Evidence references

E-01 · Approved RP-03 role matrix, 7 Dec. E-02 · Redacted RC 2.4 outcomes from DL-09, 9 Dec. E-03 · OP-12 handoff notes, 10 Dec. E-04 · Engineering change notice, 12 Dec.

### KNOWN LIMIT

The matrix covers one business decision. Other actions, real customer records, cross-workspace behavior and production settings were not evaluated.

[Open PDF page 5 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=5)

### p. 6 Inconsistent approval permissions

05 / APP-01 / HIGH

A member must not authorize a workspace change. The recorded web decision respected that rule. The API decision for the same role differed in both synthetic workspaces.

| Evidence field | Record |
| --- | --- |
| Reference | E-01 and E-02 · 9 Dec · staging RC 2.4 |
| Expected decision | Only a manager can approve the change under policy RP-03. |
| Observed difference | Member approval recorded as allowed through the API in A and B |
| Business consequence | A decision could bypass the customer’s internal separation of responsibilities. |
| Owner and target | Product Engineering · before limited release · target 15 Dec |

### Engineering response

Use the same approved authorization policy for both channels. Assign one owner for policy changes and include the approved role matrix in release checks. The precise implementation cause remains unconfirmed.

### Acceptance criteria

On RC 2.4.1, the independent reviewer must confirm all 12 results agree with RP-03, including the manager’s intended access. Retain the build reference, reviewer, date and any unexplained difference.

### PENDING INDEPENDENT VERIFICATION

E-04 records implementation readiness only. A partial result, a different build or an unresolved mismatch keeps APP-01 open.

[Open PDF page 6 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=6)

### p. 7 No owner for after-hours review

06 / OPS-02 / MODERATE

The administrative event register exists, but the operating procedure does not identify who reviews a workspace approval outside normal support hours.

| Evidence field | Record |
| --- | --- |
| Reference | E-03 · OP-12 · operations handoff on 10 Dec |
| Expected | A named primary role, a deputy and an escalation route for each approved event |
| Observed | Daytime duty manager listed. Weekend coverage has no assigned deputy. |
| Consequence | A questionable administrative change may remain unreviewed until the next business day. |
| Owner and target | Platform Operations · before wider release · target 18 Dec |

### Interim arrangement

Keep the pilot within staffed hours if APP-01 is cleared. The duty manager reviews the daily approval digest and records the handoff. This temporary measure expires at the wider release decision.

### What closes this item

Update OP-12, record acknowledgement from both duty roles and complete a simulated out-of-hours handoff. Retain the timestamp, acknowledgement and escalation decision. The operations lead reviews the result.

### OPEN / ACTION REQUIRED

A published rota alone is insufficient. If coverage is unavailable, the product director should defer wider rollout.

[Open PDF page 7 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=7)

### p. 8 Action register and timeline

07 / DELIVERY MANAGEMENT

The dates below are planning targets in December 2026. A target date does not establish that the work took place. Keep evidence of implementation separate from evidence of closure.

| Date | Action | Owner | State |
| --- | --- | --- | --- |
| 11 Dec | Record APP-01 and OPS-02 | Review lead | Recorded |
| 12 Dec | Prepare RC 2.4.1 | Engineering | Reported ready |
| 15 Dec | Recheck APP-01 | Independent reviewer | Pending |
| 16 Dec | Decide limited rollout | Release owner | On hold |
| 18 Dec | Review OPS-02 handoff | Operations lead | Open |
| 21 Dec | Decide wider rollout | Product director | On hold |

### Dependencies

The release owner should reserve a review slot and confirm RC 2.4.1 matches the intended deployment. If the build changes, mark the comparison incomplete and agree what evidence must be refreshed.

### Exception path

Record the business rationale, affected customers, remaining impact, temporary controls, decision owner and expiry. Risk acceptance must remain visible as a separate outcome. No exception has been approved here.

### HANDOFF

Use WS-26-12 as the parent reference. Update the linked action register after each review and retain the prior version for comparison.

[Open PDF page 8 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=8)

### p. 9 Independent verification record

08 / FOLLOW-UP

This is the follow-up worksheet as of 13 December. The original observation remains valid until a separate assessment documents the changed behavior.

| Field | APP-01 | OPS-02 |
| --- | --- | --- |
| Change | RC 2.4.1 ready in staging | OP-12 revision requested |
| Evidence held | E-04 change notice | E-03 original procedure |
| Evidence due | New decision matrix and build identity | Updated rota and handoff record |
| Responsible | Independent reviewer | Operations lead |
| Result | Pending | Open |
| Review date | Not yet performed | Not yet performed |

### Closure vocabulary

Verified means every agreed criterion was met on the identified version. Partial means an agreed portion is still missing. Unresolved means the issue persists. Deferred means the check was postponed and needs another review date.

### Decision record

For each item, append the reviewer’s role, date, evidence references, actual outcome and residual limitations. The release owner separately records the production version and release decision.

### NO SIGN-OFF

No independent closure, production deployment or risk acceptance is recorded. Do not use this sample as proof of a completed engagement.

[Open PDF page 9 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=9)

### p. 10 Customer review summary

09 / EXTERNAL COMMUNICATION

Illustrative response to a procurement request for evidence of an independent security review. This page intentionally omits engineering details and internal evidence identifiers.

### What was covered

The 7–11 December review covered the change approval workflow in the workspace application and associated API in staging. It used synthetic data. Production infrastructure, payment systems and third-party services were excluded.

### Current status on 13 December

The product team has prepared an access-control change. Independent verification remains outstanding. The release owner is holding the limited rollout while that evidence is pending.

### What happens next

The customer assurance lead will provide an updated status after the follow-up review. Operational ownership also needs confirmation before broader release.

| Before sharing | Required decision |
| --- | --- |
| Recipient | Confirm the recipient and whether a summary satisfies the request. |
| Authorization | Obtain approval from the release owner and agree a secure delivery channel. |
| Validity | Refresh the summary when scope, version or verification status changes. |

### EXAMPLE ONLY

This page describes a fictional product. It cannot be used as an attestation, a compliance letter or evidence that a supplier has passed an assessment.

[Open PDF page 10 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=10)

### p. 11 Support assistant pilot

AI / SEPARATE EXAMPLE

AI-26-04 · Hold the customer pilot. A document assistant summarizes workspace material and drafts support tickets. Two acceptance decisions lack complete evidence.

| Data flow | Boundary | Evidence required |
| --- | --- | --- |
| 1 Request | User to workspace | Identity and approved workspace context |
| 2 Retrieval | Workspace to document index | Document permissions for each role |
| 3 Answer | Authorized text to model and interface | Approved sources across answers, citations and previews |
| 4 Draft | Assistant to ticket queue | Draft version and originating user |
| 5 Submit | Human approval to ticket service | Matching approver, draft identifier and submission record |

### Scope and assumptions

The example covers the application integration with synthetic documents and a non-production ticket queue. The model provider’s infrastructure, training process and production retention settings were not assessed.

### Data handling decision

The privacy owner must confirm permitted data categories and retention terms before customer content enters the pilot. Use synthetic material until that decision is recorded.

### PILOT ON HOLD

The product owner must review both items on the next page. Missing evidence does not establish that unauthorized access or submission occurred.

[Open PDF page 11 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=11)

### p. 12 Two decisions before launch

AI / ACCEPTANCE RECORD

The pilot owner needs evidence of document permissions and human approval. A complete answer alone does not establish that citations or previews respect the same boundary.

| Item | Evidence available | Outstanding work |
| --- | --- | --- |
| AI-01 | A synthetic answer sample for one member role | No complete role matrix for citations and previews |
| AI-02 | Draft history from the test queue | Approval and submission records not yet reconciled |

### AI-01 / Application team

A customer could receive information intended for another audience if source permissions are inconsistent. Compare authorized source lists with the displayed answer, citations and previews for each agreed workspace and role. Record every discrepancy.

### AI-02 / Integration team

A ticket could commit an action the reviewer never approved. Require an authorized reviewer to approve the exact draft version. Preserve the approval and submission references together. A revised draft requires fresh approval.

### Restart criteria

Both items remain pending. Record the approved configuration, source list, reviewer and date. Revisit affected checks after changes to model version, document connectors, role definitions or write permissions.

### DECISION OWNER / PRODUCT

Stop the pilot if evidence becomes incomplete. Record the issue owner and customer communication decision before resuming.

[Open PDF page 12 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=12)

### p. 13 Migration exposure register

EASM / SEPARATE EXAMPLE

EXT-26-03 · A customer status portal has moved. The immediate decision is whether the legacy service still needs a public audience. The records below are fictional inventory entries.

| Asset | Business purpose | Owner | Disposition |
| --- | --- | --- | --- |
| EXT-01 | New status portal | Platform Operations | Retain |
| EXT-02 | Previous status portal | Unconfirmed | Decision due |
| EXT-03 | Support knowledge base | Customer Support | Retain |

### Baseline / 8 December

Two of the three supplied records have confirmed owners. The register is based on the migration plan and service catalog. It does not claim complete discovery of public systems or confirm current network exposure.

### Priority action / EXT-02

The former portal could display outdated incident information. Platform Operations should confirm dependencies with Support by 15 December, identify the accountable owner and document whether to retain or retire the service.

### Verification and cadence

For retirement, retain the approved change record and confirmation that customers use the replacement. For retention, document the purpose, owner and review date. Reconcile weekly during migration and escalate any unowned change to the migration lead.

### REVIEW STATUS

The old portal remains unresolved. The migration lead should keep the handoff open until a named owner records the decision.

[Open PDF page 13 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=13)

### p. 14 Engineering decision workshop

WORKSHOP / SEPARATE EXAMPLE

EDU-26-02 · A 90-minute session for engineers, reviewers and product owners. The team will turn an ambiguous role requirement into a reviewable release decision.

| Minutes | Activity | Expected output |
| --- | --- | --- |
| 00–15 | Read a fictional request for a workspace change | Name the decision and the person who owns it. |
| 15–40 | Compare member, manager and support responsibilities | Agree who may request and approve a change. |
| 40–65 | Write acceptance criteria in pairs | A short role matrix and evidence required for review |
| 65–80 | Discuss a missing result | A documented hold or an approved exception with expiry |
| 80–90 | Agree follow-up | Owner and next release to review |

### Take-home checklist

Does the change name the permitted role and affected workspace? Are web and API expectations consistent? Who verifies the changed behavior? Which evidence links the result to the release version?

### Measure adoption

At the next release, the engineering lead samples five relevant changes and counts those with a role decision, linked verification and named approver. Report the numerator and denominator. No adoption result is assumed here.

### FACILITATOR NOTE

Use fictional records only. If two reviewers reach different decisions, clarify the acceptance criterion before marking the exercise complete.

[Open PDF page 14 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=14)

### p. 15 Request and evaluate a proposal

BUYER GUIDE / PROCUREMENT

Use this page to specify deliverables before work begins. Ask every provider to respond to the same scope and list assumptions that could change the price or delivery date.

| Proposal item | What the buyer specifies | What the provider confirms |
| --- | --- | --- |
| Decision | Release, customer request or migration | Named reviewer, dates and scope limits |
| Coverage | Product version, roles and approved environment | Included workflows, exclusions and dependencies |
| Deliverables | Engineering record and customer summary | Formats, language, review meeting and sharing rights |
| Verification | Required fixes and decision deadline | Review window, fees, evidence and limits |
| Closure | Recipient and retention needs | Delivery channel, access expiry and deletion owner |

### Illustrative request

“We need a decision on a limited workspace release. Please quote the web application and API together. Show the cost of one follow-up review separately. Include a customer summary and confirm when engineering would receive the first report.”

### Before kickoff

Agree written authorization, schedule, escalation contacts and evidence handling. Do not include production credentials, customer records or incident details in an initial inquiry.

### ZERO KNOWLEDGE SECURITY

Zero Knowledge Teknoloji Anonim Şirketi / Istanbul, Türkiye. Prepare your brief at www.zeroknowledges.com/tools/ or contact contact@zeroknowledges.com.

[Open PDF page 15 →](https://www.zeroknowledges.com/sample-report-en.pdf#page=15)

## Request a summary for your stakeholders

Use the [scoping checklist](https://www.zeroknowledges.com/resources/web-api-security-review-scope/) to identify the audience, decision, and reporting requirements before kickoff.

For a follow-up review, use the [security fix verification checklist](https://www.zeroknowledges.com/resources/security-fix-verification-checklist/) to prepare finding IDs, evidence, and closure criteria.

[Request a scoped quote](https://www.zeroknowledges.com/contact/?engagement=application-security-review) [See an example customer handoff](https://www.zeroknowledges.com/resources/customer-security-review-evidence/)
