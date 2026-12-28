# Zero Knowledge Security

Zero Knowledge Security provides independent product security consulting for SaaS teams preparing for product releases and enterprise customer reviews. Mithat Gögebakan founded the practice. The official site explains engagement scope and deliverables and publishes buyer guides and an illustrative report.

- Company and founder background. [About Zero Knowledge Security](https://www.zeroknowledges.com/about/)
- Web, API, and AI application security reviews, external attack surface management, and secure development workshops. [Service catalog](https://www.zeroknowledges.com/services/)
- Scoping checklists and reporting examples. [Buyer guides](https://www.zeroknowledges.com/resources/)

Static Astro site deployed from `main` to the `gh-pages` branch. The production URL is `https://www.zeroknowledges.com/`.

The homepage shows static artwork by default and loads the 3D renderer when a visitor selects Play 3D scene. The scene is served from `public/scenes/home.splinecode` in Spline’s exported format. The vendored Draco 1.5.2 decoder and license are in `public/scenes/draco/`. The Astro config points the pinned Spline runtime at these local decoder files and keeps its MessagePack reader on the interpreted path so it works under the site’s Content Security Policy.

## Local development

Use Node.js 24 and Python 3.

```sh
npm ci
npm run dev
```

When offer titles, offer results, guide titles, descriptions, or branding change, run `npm run assets:social` with Playwright Chromium installed. The command rebuilds the homepage, offer, and resource sharing images and the PNG favicon from the site content and brand assets.

The contact page provides an email draft when JavaScript is unavailable or the browser is outside a secure context. Browser tests intercept the same-origin `/api/project-inquiry` endpoint and avoid sending actual inquiries.

## Release verification

```sh
npm ci
npx playwright install chromium
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run build
python3 scripts/check-brand.py
python3 scripts/check-site.py
npm audit
```

The brand gate checks built English/Turkish pages, the official organization identity, buyer-facing service order, disclaimers, source-backed founder research and consistency with public JSON. It runs in validation and deployment workflows; browser and live deployment checks remain separate. The build check verifies the Content Security Policy, canonical URLs, sitemap coverage, unique page metadata, social cards, structured data, internal links, and the initial HTML, JavaScript, and CSS size. It also checks `CNAME` and `.nojekyll`, which GitHub Pages needs for the custom domain and Astro assets. Browser tests use synthetic form values and build in `.playwright-dist`. The normal build writes the release to `dist`.

## Live engagement checks and blank responses

Run the following checks after publishing. Each opens all four homepage offers in both languages and checks the response body, visible heading, description, deliverables and selected service. They stop before sending an inquiry.

```sh
npm run test:e2e -- --config playwright.engagements.config.ts
npm run test:e2e -- --config playwright.engagements.config.ts --browser webkit
```

The Cloudflare Worker `zk-static-recovery` handles public static GETs on `www.zeroknowledges.com/*`. Keep the more specific `www.zeroknowledges.com/api/project-inquiry` route assigned to the contact Worker. The recovery Worker requests fresh HTML even when the browser has validators for a blank document. If Pages returns an empty 200, it requests the public file from the same repository's `gh-pages` branch without forwarding browser headers or query parameters. Restored responses carry `X-ZK-Recovery: backup` and are never cached by the browser. If both copies fail, the Worker returns a non-cacheable 503.

The Pages workflow does not deploy Workers. Publish recovery code changes with `npx wrangler deploy --config workers/static/wrangler.jsonc`. Keep the route in fail-open mode for Worker quota exhaustion. To roll back, restore the previous Worker version or remove only its wildcard route. Verify the form endpoint and run `python3 scripts/check-live.py` against the published build.

## GitHub Pages launch

1. Confirm Pages serves the root of `gh-pages` and lists `www.zeroknowledges.com` as its custom domain. Verify the origin certificate covers the custom domain before enabling origin HTTPS enforcement. If Cloudflare proxies the domain, check that its origin mode supports HTTPS redirects. Verify both HTTP hosts and the HTTPS apex redirect to the HTTPS canonical URL without a downgrade.
   In Cloudflare, **Canonical HTML paths** runs before **Canonical HTTPS website**. These rules send directory and `index.html` aliases to their canonical HTTPS URL and preserve the query string. **Website HTTPS to origin** applies Full TLS to HTTPS requests for `www.zeroknowledges.com`. Full (strict) requires a GitHub Pages origin certificate that covers that name.
2. Deploy the contact Worker with `npx wrangler deploy --config workers/contact/wrangler.jsonc` from an authorized Cloudflare account. The same-origin `/api/project-inquiry` route uses the verified `forms.zeroknowledges.com` sending identity, the fixed company mailbox, and a per-client rate limit. Configure Cloudflare Email Sending for the sending subdomain and verify the destination before exposing the form.
3. Merge the reviewed release branch into `main`. The deployment workflow tests the candidate before building and publishing it.
4. Run `python3 scripts/check-live.py` against the built release. Use `--directory <build path>` when validating a separate build snapshot. The checker verifies secure domain redirects, live robots and sitemap rules, page titles and descriptions, and the 404. Send an authorized test inquiry and confirm receipt and reply routing. Check analytics only after opting in. Verify the CDN preserves the scripts and styles hashed by the Content Security Policy. The Cloudflare rule **Website HTTPS response security** appends `Content-Security-Policy: frame-ancestors 'none'` and sets `X-Content-Type-Options: nosniff` and `Strict-Transport-Security: max-age=86400` for the canonical HTTPS host. The HSTS rule applies to `www` only and has no preload directive. The live checker verifies these headers, including on the 404. The Cloudflare configuration rule **Preserve public website email links** turns off email-address rewriting on the canonical HTTPS host so contact drafts preserve their subject and body, including with JavaScript disabled. The inquiry funnel sends `inquiry_form_start`, `inquiry_email_open`, and `generate_lead` with the selected service category. An email draft click indicates intent and does not confirm delivery.
5. Submit the production sitemap in Search Console. Review indexing and keep a baseline for search traffic and qualified inquiries.

If a release breaks the live site, revert its merge on `main` and verify the resulting deployment. Keep the Cloudflare contact Worker route attached to the canonical Pages domain.

## Brand positioning

Zero Knowledge Security provides independent product security consulting for SaaS teams preparing for releases and enterprise customer reviews. Lead with web, API, and AI application security. Use external exposure management, workshops, and program consulting where the buyer’s scope calls for them.

Describe the decision the work supports, the approved scope, and the deliverables the buyer can use. Explain that fix verification depends on the agreed scope. Use the public sample report to demonstrate reporting and link founder credentials to their original sources. Publish customer names, logos, and outcomes only with approval.

## Organic search plan

The site targets English-speaking product, engineering, and security teams evaluating an independent review. The terms below describe the intended search intent. Use Search Console impressions and queries after launch to validate them.

| Priority | Search intent | Destination | Supporting content |
| --- | --- | --- | --- |
| 1 | Product security consulting for SaaS teams | `/` | `/services/` and `/engagement-process/` |
| 1 | Web application and API security review | `/engagements/application-security-review/` | `/resources/web-api-security-review-scope/`, `/resources/sample-security-review-summary/`, `/resources/customer-security-review-evidence/`, and `/resources/security-fix-verification-checklist/` |
| 1 | External attack surface management and managed monitoring | `/engagements/external-attack-surface-management/` | `/resources/external-attack-surface-management-checklist/` |
| 1 | AI application, RAG, and agent security review | `/engagements/ai-security-review/` | `/resources/ai-application-security-review-checklist/` |
| 2 | Private secure development workshop | `/engagements/secure-development-workshop/` | `/resources/secure-development-workshop-scoping/` |
| 2 | Cloud configuration and identity security review | `/services/cloud-security/` | `/resources/cloud-security-review-checklist/` |
| 2 | Security risk assessment and remediation planning | `/services/security-assessment/` | `/resources/sample-security-review-summary/` |
| 2 | Audit readiness and control evidence | `/services/compliance-audit/` | `/resources/customer-security-review-evidence/` |
| 2 | Internal infrastructure hardening review | `/services/infrastructure-security/` | `/engagement-process/` |
| 2 | Role-based training for staff and technical teams | `/services/security-training/` | `/resources/secure-development-workshop-scoping/` |
| 2 | Incident response planning and readiness review | `/services/incident-response/` | `/engagement-process/` |

1. **Publish and verify.** Complete the launch checklist above, then inspect the home page and the priority engagement and guide URLs in Search Console. Check the HTTP status, rendered page, indexing eligibility, and Google-selected canonical. Submit `https://www.zeroknowledges.com/sitemap.xml` in the verified property.
2. **Establish a baseline.** Track indexed canonical URLs, impressions, clicks, and CTR by landing page and query. Review available mobile Core Web Vitals field data. Track `generate_lead` separately from `inquiry_email_open` and assess inquiry quality from actual submissions.
3. **Review after 28 days of data.** Compare page and query pairs with the preceding period when comparable data exists. Investigate indexing and canonical discrepancies first. Refine snippets on relevant pages with sustained impressions and weak CTR. When queries show unmet needs, improve the corresponding guide with original examples and connect it to the relevant service.
4. **Build evidence over time.** Publish approved, anonymized engagement examples with the scope, decision, and verification outcome. Direct relevant partners and communities to the guides that answer their questions. Keep sample material visibly labeled and check factual claims before publication.

### AI search and retrieval

Public service and guide pages are available as static HTML. The homepage identifies the organization and links its catalog to the structured service pages. The public `/llms.txt` directory is generated from the same service and guide data and points to canonical HTML sources.

The release checks verify that the sitemap and brief directory contain their expected pages, and that robots.txt allows search and retrieval crawlers for OpenAI, Anthropic, Perplexity, Google, and Bing. After deploying, check the edge separately for bot challenges. Search inclusion and recommendations depend on each provider. Treat the text directory as a supplemental source alongside public HTML and sitemap discovery.

In Search Console and Bing Webmaster Tools, check sitemap processing and coverage for the homepage, primary engagements, and buyer guides. Track AI referrals in consented analytics where the referring origin is available. To assess citations, keep a fixed set of branded and unbranded buyer questions, and record the cited URL and the accuracy of the service description alongside the date and platform.

### Local performance comparison

The WebGL loading change was tested with 1,000 Chromium navigations across two builds, 25 URLs and four simulated device and network profiles. On desktop with WebGL disabled, the median homepage transfer from the local origin fell from 565 kB to 15 kB. In the slowest mobile profile, the median homepage LCP was 1.69 s in both builds. The comparison used cold browser contexts, gzip compression, and blocked third-party requests. Use Search Console field data to measure visitor performance after launch.

## Public content and visibility checks

The Astro build uses Python 3 to generate Markdown and JSON from the HTML in the release directory. Change the source pages or structured data, then run `npm run build` and `python3 scripts/check-exports.py`. After deployment, `python3 scripts/check-exports.py --live` compares the files with production. Markdown pages identify their canonical HTML URL. The two example portfolios remain explicitly fictional.

For a repeatable, private visibility panel run `python3 scripts/visibility.py /tmp/visibility.csv --init` with a fresh output name. In each product use the same search settings, language and region in a fresh conversation. Keep the actual observation date and a private record reference in evidence. Enter 1 or 0 for brand mention, a linked citation to zeroknowledges.com, and an explicit provider recommendation. Score factual accuracy against the official company record only if the answer makes a checkable claim. Leave unsupported observations empty. Run `python3 scripts/visibility.py /tmp/visibility.csv` to separate branded questions from unprompted discovery. Keep response records out of the public repository. Crawler counts, AI referral sessions and model recommendations are distinct measures.
