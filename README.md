# REGENOR website starter

A responsive, premium-style static website starter for REGENOR, built with plain HTML, CSS and vanilla JavaScript. The existing forest-green, ivory, sage and earth-tone colour palette is preserved.

## Files
- `index.html` — homepage, mission, first $5,000 fundraising milestone and giving information.
- `land-legacy.html` — land contribution programme and expression-of-interest form.
- `assets/css/style.css` — responsive visual styling.
- `assets/js/app.js` — mobile navigation, Cashfree redirect buttons, demo progress display and email-based land enquiry form.
- `assets/js/config.js` — public Cashfree Payment Page URL configuration.

## Run locally
Open `index.html` in a browser, or serve the folder with any static web server. Example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before production
1. Confirm trademark clearance in relevant markets before making formal brand claims. The website does not use a registered-trademark symbol.
2. Configure and verify `hello@regenor.org` with your email hosting provider before publishing contact links; owning the domain does not automatically create this mailbox.
3. The fundraising total is deliberately a demo value (`demoRaisedUsd = 0`). Connect a backend endpoint and show only reconciled, verified payments. Never accept a total supplied by the browser as authoritative.
4. **Connect Cashfree hosted Payment Page:** create a Payment Page in your Cashfree dashboard, configure the amount (allow the donor to enter a custom amount if desired), collect donor name/email/phone, set the success/return destination if available, and copy its public URL. The REGENOR Cashfree Payment Page URL is already configured in `assets/js/config.js` as `https://payments.cashfree.com/forms?code=rg-01`. All Donate buttons will redirect to that page. The form and payment fields are hosted by Cashfree; this site does not collect or store card/UPI details.
5. Never put Cashfree App ID / client ID or secret credentials in frontend JavaScript. A public Payment Page URL is okay to expose. For API-based order creation later, keep credentials on a secure backend and verify payments server-side.
6. Before enabling live payments, confirm the legal receiving entity, domestic donation eligibility, foreign contribution/FCRA requirements, tax representations and Cashfree approval. Cashfree's international payment capability must be enabled for the account and the organisation must be legally eligible to receive those contributions. Keep overseas giving disabled until confirmed.
7. The land form currently prepares an email; it does not store submissions. For production, use a secure API, consent/privacy notice, spam protection, access controls and encrypted document handling. Do not collect title deeds or identity documents until the review process and secure storage are ready.
8. Obtain legal and ecological due diligence before accepting or publicising any land contribution. The form is an expression of interest only and does not transfer rights.
9. Add real, licensed photography and a privacy policy, terms, refund policy, contact details and accessibility review.

## Suggested production architecture
Static frontend (HTML/CSS/JS) served via S3 + CloudFront; API backend (e.g. FastAPI) behind API Gateway or an application load balancer; PostgreSQL for projects, donors, payments and land proposals; S3 private buckets for approved uploads; payment webhooks verified server-side; audit logs and role-based admin access.


## Cashfree setup (hosted redirect)
1. Log in to Cashfree Payments and complete merchant onboarding.
2. Open Payment Pages / Payment Forms and create a page for REGENOR contributions.
3. Set a custom/variable amount if you want donors to choose their own contribution; add donor name, email and phone fields.
4. Configure the page's branding and return/thank-you behaviour in Cashfree.
5. Copy the hosted page URL into `assets/js/config.js`:

```js
window.REGENOR_CONFIG = {
  cashfreePaymentUrl: 'https://payments.cashfree.com/forms?code=rg-01'
};
```

6. Upload the updated website. Clicking any Donate button will open the Cashfree page in the same tab.
7. Reconcile successful payments using Cashfree's dashboard/reports before updating the public fundraising counter. A redirect back to the site is not proof of payment.

Cashfree reference: https://www.cashfree.com/payment-pages/


## Domain launch checklist
- Point `regenor.org` DNS to your chosen hosting provider using the exact records supplied by that provider.
- Enable HTTPS/SSL and choose whether `www.regenor.org` redirects to the root domain or vice versa.
- Configure the `hello@regenor.org` mailbox (or update the contact address) before launch.
- Add the live Cashfree Payment Page URL only after merchant, legal-recipient and applicable FCRA checks are complete.


## Cashfree success and failure return pages
Two static return pages are included:
- `https://regenor.org/payment-success.html` — thank-you page after a successful payment return.
- `https://regenor.org/payment-failed.html` — payment-not-completed page, with a link back to the Cashfree donation form.

**Important:** uploading these files does not configure the Cashfree redirect. In your Cashfree dashboard, open the Payment Page / Payment Form for `rg-01` and configure its post-payment redirect/return behaviour to use the matching success and failure URLs (if the dashboard offers separate success and failure destinations). Save/publish the Payment Page settings, then test both outcomes using Cashfree's supported test mode or test payment method. If Cashfree offers only one return URL for this Payment Page, use its documented status parameter/redirect mechanism or ask Cashfree support how to configure distinct success and failure destinations; do not assume both outcomes can be routed separately by the website alone.

The success page is a customer-facing return page, not payment verification. A redirect or query-string value can be forged and must not be used to mark a donation as paid or increase the public fundraising total. For that, implement server-side Cashfree payment verification and/or verified webhooks, reconcile the payment ID/order status, and update the counter only from the backend.


## Search appearance and favicon setup
- `favicon.svg` is the REGENOR tree favicon; it is linked from every page.
- `site.webmanifest` supplies browser/app theme metadata.
- Homepage and Land Legacy have unique titles, descriptions, canonical URLs and social-sharing metadata.
- `robots.txt` and `sitemap.xml` are included. Payment result pages are marked `noindex` and excluded from the sitemap.
- The homepage includes basic Schema.org Organization structured data. It describes the initiative as an organisation and does not claim charity registration or tax-exempt status.

### Help search engines discover the website
1. Deploy the site to the live HTTPS domain `https://regenor.org/`.
2. Confirm `https://regenor.org/robots.txt` and `https://regenor.org/sitemap.xml` load publicly.
3. Set up Google Search Console for the domain and verify ownership using the DNS TXT record Google provides. Do not share that verification token publicly.
4. Submit `https://regenor.org/sitemap.xml` in Search Console.
5. Use URL Inspection to request indexing of the homepage and `/land-legacy.html`.
6. Set up Bing Webmaster Tools and submit the same sitemap if desired.
7. Keep the site useful and updated; earn relevant links from credible partners and publish verifiable project updates.

**Ranking note:** metadata, favicon and sitemap improve discoverability and how the site may appear in results, but they cannot guarantee that REGENOR ranks first or appears immediately. Search ranking depends on indexing, competition, content quality, site performance, trust and relevant links. Avoid keyword stuffing or paying anyone promising guaranteed #1 placement.
