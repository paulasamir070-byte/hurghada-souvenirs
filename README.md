# Red Sea Keepsakes by Paula Attalla

A no-build static storefront for Egyptian-inspired souvenirs in Hurghada, with one featured island-day excursion and the remaining experiences kept as secondary suggestions. Visitors send an inquiry through WhatsApp or email; there is no booking backend or online payment.

## Run locally

Serve the folder with a static file server so the site uses the same HTTP origin and Content Security Policy as production. For example:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Browser checks

Open `http://localhost:8000/tests/smoke.html`. It checks the souvenir-first storefront, category switching, the featured excursion and secondary suggestions, inquiry form, contact links, security policy and cash-only wording.

## Update before launch

- `app.js` contains the six requested souvenir collections, the featured excursion choice, inquiry flow and Paula’s contact details. Souvenir prices are not invented; the page asks Paula to confirm current prices, designs and sizes.
- `excursions.js` contains 49 activity descriptions from the supplied 2026 English worksheet. Fare data has been removed. Only the island-and-snorkelling option is featured; the other activities appear in a collapsed suggestions list. Verify the exact island, itinerary, operator, schedule, inclusions and price with the supplier before promoting it.
- The site title is **Red Sea Keepsakes by Paula Attalla**. Paula’s supplied logo appears as a compact brand mark in the header/footer; the large hero-logo panel has been removed so the first screen is about shopping.
- Product photos are intentionally not displayed. Paula’s six reference images were used only to identify product types; add approved professional product photos when they are ready.
- Excursion cards are text-only in the public build. Local illustrative stock photos are not deployed until their licenses and attribution requirements are verified.
- The shopping section uses decorative Egyptian hieroglyph symbols instead of the previous Arabic watermark. The symbols are ornamental, not a translation of the section heading.

## Research and accuracy

- The current souvenir assortment follows Paula’s latest list: papyrus bookmarks and papyrus in different sizes, linen totes and bags, Egyptian keychains, and pharaonic mugs and coffee cups. The earlier speculative stock ideas and EGP ranges have been removed.
- [Egypt Day Trips’ Orange Bay guide](https://www.egyptdaytrips.com/blog/red-sea-attraction/orange-bay) describes an island boat day as a particularly popular Hurghada sea excursion. Paula’s worksheet calls its closest matching option “Orange Island with snacks”; the site does not claim that it is the same beach or itinerary. Confirm the exact location and inclusions before describing it as Orange Bay or Giftun Island.
- Confirm material/fabric claims, sizes, availability and final prices before accepting orders.
- No customer reviews were provided or verified, so no testimonials, names or ratings are shown. Add genuine guest feedback only with permission and a link to its original public source where possible.

Before accepting orders, verify current stock, supplier costs, final prices, collection/delivery arrangements and inquiry handling. The form creates a draft for the visitor to review and send; it does not automatically send, reserve, or store requests.

## Public hosting and security

- The GitHub Pages workflow publishes only the storefront files and Paula’s logo. It excludes the smoke tests, repository notes and unverified excursion images.
- GitHub Pages provides HTTPS; enable HTTPS enforcement after the first successful deployment. The page also uses a restrictive Content Security Policy, disables referrer sharing, loads scripts/styles/images only from its own origin, makes no background network requests, and does not submit forms to a server.
- The inquiry is prepared in the visitor’s browser. It is not stored or sent by this site; choosing WhatsApp or email passes the details to that service. Do not enter payment-card details: the site has no online checkout.
- These controls reduce risk but are not a guarantee or a substitute for keeping the repository and deployment workflow secure. GitHub Pages does not allow arbitrary response security headers; the CSP is delivered as an HTML meta policy.
