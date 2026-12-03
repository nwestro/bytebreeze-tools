# ByteBreeze Tools — Free Online Tools

A static, mobile-first toolbox. The first release includes 10 working browser-based tools.
Most processing happens locally in the visitor's browser; user text and files are not uploaded.

## Included tools

1. Word Counter
2. Case Converter
3. Duplicate Line Remover
4. JSON Formatter & Validator
5. Base64 Encoder / Decoder (UTF-8 safe)
6. URL Encoder / Decoder
7. Text to Slug
8. Secure Password Generator (Web Crypto API)
9. Percentage Calculator
10. Age Calculator

## Run locally

Open `index.html` in a browser, or run a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Free deployment (Cloudflare Pages)

1. Create a GitHub repository and upload the contents of this folder.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository.
4. Framework preset: **None**.
5. Build command: leave empty.
6. Build output directory: `/` (the repository root).
7. Deploy.

A free `*.pages.dev` address is provided. A custom domain is optional and normally costs money.

## SEO setup

- Each tool has its own crawlable HTML page and unique title/description.
- `sitemap.xml` and `robots.txt` are included.
- After deployment, replace `https://bytebreezes-tools.sms468500.workers.dev
` in `sitemap.xml` and canonical tags with your actual URL.
- Add the deployed site to Google Search Console and submit `/sitemap.xml`.
- Search visibility is not guaranteed and normally takes time.

## Analytics and advertising

No analytics or ads are enabled by default. Add them only after creating your own accounts and reviewing privacy/cookie requirements.
Do not paste an AdSense script until the site is approved. Replace the ad placeholder comments in `index.html` and tool pages only after approval.

## Automated maintenance

`automation/check_site.py` checks local HTML links and missing SEO metadata.
The GitHub Actions workflow runs this check weekly and on every push.
This does not auto-create low-quality pages or copy third-party articles.

## Important launch checklist

- [ ] Choose and verify a final brand/domain before publishing.
- [ ] Replace the placeholder site URL in canonical tags and sitemap.
- [ ] Add a real contact email that you control.
- [ ] Review the Privacy, Terms and About pages; adapt them to the services actually enabled.
- [ ] Test every tool on mobile and desktop.
- [ ] Add Search Console and submit the sitemap.
- [ ] Apply for an ad network only after the site has useful, original content and meets its current requirements.

## Brand note

"ByteBreeze Tools" is a working project name, not a trademark or domain-availability guarantee.
A quick web search found an older Android app using "ByteBreeze"; verify trademarks and domain availability before investing in the brand.
