# Red Sea Keepsakes by Paula Attalla

A no-build static storefront for Egyptian-inspired souvenirs in Hurghada, with all 56 excursions available in category pages. Excursion category links open a separate tab, and each program has a fare-free detail page with itinerary and practical notes; selected local preview photos are included without external media links. Visitors send an inquiry through WhatsApp or email; there is no booking backend or online payment.

## Run locally

Serve the folder with a static file server so the site uses the same HTTP origin and Content Security Policy as production. For example:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Browser checks

Open `http://localhost:8000/tests/smoke.html`. It checks the souvenir-first storefront, excursion category navigation and filtered listings, detail routes, inquiry form, contact links, security policy and cash-only wording.

## Update before launch

- `app.js` contains the six requested souvenir collections, the full excursion catalogue, inquiry flow and Paula’s contact details. Souvenir prices are not invented; the page asks Paula to confirm current prices, designs and sizes.
- `excursions.js` contains all 56 programs transcribed from the supplied 2026 English worksheet, including itinerary, schedule, transfer, guest/safety and cancellation notes. Fare data and Google Drive links are omitted. Each program opens `trip.html?id=<program-id>`. Some workbook schedule or policy details are unclear and must be reconfirmed with the supplier before booking.
- The site title is **Red Sea Keepsakes by Paula Attalla**. Paula’s supplied logo appears as a compact brand mark in the header/footer; the large hero-logo panel has been removed so the first screen is about shopping.
- Souvenir product photos are intentionally not displayed. Paula’s six reference images were used only to identify product types; add approved professional product photos when they are ready.
- All excursion options are grouped under their workbook categories on the dedicated `excursions.html` catalogue. Category buttons open a separate tab containing programs for that category; trip cards link to individual detail pages. The public build includes locally hosted photos selected from Paula’s supplied trip-media folders; pages without a suitable preview show a neutral placeholder. Confirm that the supplier has authorized public use of the selected images before promoting them.
- The shopping section uses decorative Egyptian hieroglyph symbols instead of the previous Arabic watermark. The symbols are ornamental, not a translation of the section heading.

## Research and accuracy

- The current souvenir assortment follows Paula’s latest list: papyrus bookmarks and papyrus in different sizes, linen totes and bags, Egyptian keychains, and pharaonic mugs and coffee cups. The earlier speculative stock ideas and EGP ranges have been removed.
- [Egypt Day Trips’ Orange Bay guide](https://www.egyptdaytrips.com/blog/red-sea-attraction/orange-bay) describes an island boat day as a particularly popular Hurghada sea excursion. Paula’s workbook references Orange Bay on one program; confirm the exact location and inclusions before promoting it as Orange Bay or Giftun Island.
- Confirm material/fabric claims, sizes, availability and final prices before accepting orders.
- No customer reviews were provided or verified, so no testimonials, names or ratings are shown. Add genuine guest feedback only with permission and a link to its original public source where possible.

Before accepting orders, verify current stock, supplier costs, final prices, collection/delivery arrangements and inquiry handling. The form creates a draft for the visitor to review and send; it does not automatically send, reserve, or store requests.

## Public hosting and security

- The GitHub Pages workflow publishes the storefront, detail-page template, and selected `assets/trips/` photos with Paula’s logo. It excludes the smoke tests, repository notes and the separate, unreviewed `assets/excursions/` folder.
- GitHub Pages provides HTTPS; enable HTTPS enforcement after the first successful deployment. The page also uses a restrictive Content Security Policy, disables referrer sharing, loads scripts/styles/images only from its own origin, makes no background network requests, and does not submit forms to a server.
- The inquiry is prepared in the visitor’s browser. It is not stored or sent by this site; choosing WhatsApp or email passes the details to that service. Do not enter payment-card details: the site has no online checkout.
- These controls reduce risk but are not a guarantee or a substitute for keeping the repository and deployment workflow secure. GitHub Pages does not allow arbitrary response security headers; the CSP is delivered as an HTML meta policy.
