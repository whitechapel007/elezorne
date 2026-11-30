# Elezorne website conversion audit

## Scope

Reviewed the active visitor journey across Home, Solutions, Services, Training, About, Contact and the discovery-request page, including navigation, calls to action, contact forms, pricing/support copy and page-to-page enquiry paths. The review is based on the source content and interaction code; it is not a measured user study or a production analytics report.

## Main findings

### Critical: enquiries were not reaching Elezorne

Both forms previously logged data to the browser console and displayed a success state. Visitors could reasonably believe they had submitted an enquiry when no one received it.

**Change:** the default form path now opens WhatsApp with a pre-filled message for the visitor to review and send. The Contact page also offers email, phone and direct WhatsApp links. Custom form callbacks can still be supplied if a real form endpoint is added later.

### High: the discovery form implied a live calendar

The form required a date and time, even though the site has no connected scheduling calendar. That added friction and implied an appointment was being reserved.

**Change:** it is now a discovery request. Date/time inputs are removed, the user can submit with name and email only, and the page explains that Elezorne will follow up to agree a time. The confirmation copy does not claim an appointment is booked.

### High: forms requested too much before a conversation

Both forms required multiple identity and company fields. The consultation form was also limited to financial-services industries, despite Elezorne's wider service offer.

**Change:** name and work email are the only required fields. Company, phone, industry, service interest and context are optional. Industry options now cover financial services, manufacturing, distribution, retail, healthcare, energy, construction, professional services, public sector and other.

### High: calls to action were generic or inconsistent

Some buttons used “Book a Demo” language without a booking system, while other paths asked users to “talk through a process” even for training, software or supply needs.

**Change:** primary actions now use “Request a consultation”, “Request a discovery call” or a service-specific enquiry. The main navigation, home page, footer and form language are aligned. Service-specific links preselect the enquiry category on the Contact form.

### Medium: pricing and support could be mistaken for fixed commitments

The reference support plans contain specific hours and response targets, but Elezorne has not supplied its own commercial terms.

**Change:** Elezorne's page frames support tiers as proposal options and explicitly says channels, coverage, allowances, response targets, reviews and fees are agreed in writing. No competitor rates or service-level targets are presented as Elezorne commitments.

### Medium: proof is limited

There are no approved client stories, testimonials, named references, verified outcomes or confirmed partner marks in the available company information. The site previously had unsupported customer-count and accuracy figures; those were removed earlier.

**Change:** the site uses a clear delivery method, system modules, project stages, training approach, Abuja base and Nigerian service area to explain what a buyer can expect. It avoids invented metrics and client claims.

## Additional improvements made

- Reframed the home page around Elezorne's full offer rather than implying it only serves financial institutions.
- Added a more direct WhatsApp action on the Contact page.
- Added service FAQs covering pricing, existing systems, training and what happens after an enquiry.
- Made form controls label-led, keyboard-focusable, responsive and explicit about required versus optional fields.
- Replaced the generic demo request with a discovery conversation that sets clear expectations.
- Removed inactive YouTube and Instagram labels from the footer; the live LinkedIn and WhatsApp links remain.

## Remaining conversion work that needs Elezorne input

- Decide whether to publish starting prices or indicative price bands, and confirm which products/licences are billed separately.
- Confirm support channels, operating hours, included hours, severity definitions, response targets and named-contact availability before publishing service commitments.
- Add approved client references, testimonials, partner logos and measurable outcomes when Elezorne can verify and authorize them.
- Publish a privacy notice that explains how enquiry information is used and retained.
- Add an actual scheduling tool or enquiry-management endpoint if Elezorne wants visitors to book a confirmed time or submit without moving to WhatsApp.
- Configure analytics and conversion events before using funnel rates to judge performance.

## Validation limits

No analytics or session recordings were available, so this audit cannot quantify conversion rates or user drop-off. Changes were reviewed in source, but the app was not run through a full browser/device review during this pass.
