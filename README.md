# Zero Knowledge Security

Static Astro site deployed from `main` to the `gh-pages` branch. The production URL is `https://www.zeroknowledges.com/`.

## Local development

Use Node.js 24 and Python 3.

```sh
npm ci
npm run dev
```

When offer titles or results change, run `npm run assets:social` with Playwright Chromium installed. The command rebuilds the four offer sharing images from the shared offer data.

Without EmailJS values the contact page offers an email draft. For local form testing, copy `.env.example` to `.env` and use test identifiers. Browser tests intercept EmailJS and avoid sending actual inquiries.

## Release verification

```sh
npm ci
npx playwright install chromium
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run build
python3 scripts/check-site.py
npm audit
```

The build check verifies canonical URLs, sitemap coverage, unique page metadata, internal links, and the initial HTML, JavaScript, and CSS size. It also checks `CNAME` and `.nojekyll`, which GitHub Pages needs for the custom domain and Astro assets. Browser tests use synthetic form values and build in `.playwright-dist`. The normal build writes the release to `dist`.

## GitHub Pages launch

1. Confirm Pages uses the root of `gh-pages` and the custom domain is `www.zeroknowledges.com`. Enable **Enforce HTTPS** and verify HTTP plus the apex domain resolve to the HTTPS canonical origin.
2. Confirm `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, and `VITE_EMAILJS_TEMPLATE_ID` are set in GitHub Actions. Check the EmailJS origin allowlist and receiving inbox. These identifiers are embedded in the contact page bundle.
3. Merge the reviewed release branch into `main`. The deployment workflow tests the candidate before building it with the GitHub identifiers and publishing.
4. Run `python3 scripts/check-live.py` against the built release to verify domain redirects, the live sitemap, and candidate URLs. Send an authorized test inquiry and confirm receipt and reply routing. Check analytics only after opting in. The inquiry funnel sends `inquiry_form_start`, `inquiry_email_open`, and `generate_lead` with the selected service category. An email draft click indicates intent and does not confirm delivery.
5. Submit the production sitemap in Search Console. Review indexing and keep a baseline for search traffic and qualified inquiries.

If a release breaks the live site, revert its merge on `main` and verify the resulting deployment. Keep the Pages domain and EmailJS settings associated with the production site.
