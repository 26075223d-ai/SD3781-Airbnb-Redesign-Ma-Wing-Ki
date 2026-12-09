# Spec: Airbnb Redesign

WHAT the website does and WHY. Written from `my-docs/inbox/brief.md`, the student's chat answers and the text layers of the three saved Figma screens.

## User stories

### Story 1 — Find a place to stay (Priority: P1)

As a traveller, I want to search and browse stays on the Home page so that I can pick a place worth looking at.

Why P1: it is the first screen of the flow the student chose as must-have.

Acceptance scenarios:

1. Given the Home page, When I look at the "Featured stays" section, Then I see the heading "Featured stays", the line "Handpicked homes with warm hospitality and flexible cancellation." and a list of stay cards.
2. Given the Home page, When I look at "Inspiration for future getaways", Then I see the category tabs "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments" and, under them, destination entries such as "Washington / Apartment rentals" and "Amsterdam / Cabin rentals".
3. Given a stay card on the Home page, When I select it, Then I go to the Listing page.

### Story 2 — Read the details of one stay (Priority: P1)

As a traveller, I want to read what one stay offers so that I can decide whether to book it.

Acceptance scenarios:

1. Given the Listing page, When I read the top of the page, Then I see "Entire home in Gangneung-si, South Korea" and the facts "4 guests", "· 2 bedrooms", "· 2 beds", "· 2 bathrooms".
2. Given the Listing page, When I read the highlights, Then I see "Guest favourite" with "One of the most loved homes on Airbnb, according to guests", the rating "4.98", "487" and "Reviews", and the entries "Top 10% of homes" with "This home is highly ranked based on ratings, reviews and reliability.", "Near Anmok Beach" with "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.", "Roomy home with a full kitchen" with "A roomy private home with a full kitchen gives your group space to cook and settle in.", "Guests praise the cleanliness" with "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.", and "Hosted by 준구" with "Superhost · 6 years hosting". (full sentences from `my-docs/inbox/listing-copy.md`)
3. Given the Listing page, When I read the description area, Then I see "Some info has been automatically translated." with "Show original", and the description text with "Show more".
4. Given the Listing page, When I choose to book, Then I go to the Booking page.

### Story 3 — Confirm and pay (Priority: P1)

As a traveller, I want to choose how I pay and review the reservation so that the booking is confirmed.

Acceptance scenarios:

1. Given the Booking page, When it opens, Then I see the heading "Confirm and pay" and the three steps "1. Choose when to pay", "2. Add a payment method", "3. Review your reservation".
2. Given step 1, When I choose one payment option, Then that option is selected and the other two are not. The three options are "Pay £340.91 now", "Pay £0 now" with "£340.91 charged on 13 Jan 2027. No extra fees.", and "Pay in 3 payments with Klarna" with "3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status.". (full sentence from `my-docs/inbox/listing-copy.md`)
3. Given the Booking page, When I look at the summary, Then I see the stay name "STAY 2572" and the rating "4.98 (487)".

## Edge cases

- A stay card or panel with no picture file shows no picture at all. No placeholder, generated or downloaded picture is used. (from: chat answer, and the kit rule that pictures come only from `my-assets/images`)
- On the Booking page, if no payment option is selected, the confirm action does not run. (from: chat answer)

## Functional requirements

- FR-001: The site MUST have exactly three pages: Home at `/`, Listing at `/listing`, Booking at `/booking`.
- FR-002: Users MUST be able to move Home → Listing → Booking through parts that carry an `href`.
- FR-003: Users MUST be able to select exactly one of the three payment options on the Booking page.
- FR-004: Every stay, price, rating and review shown MUST be demonstration data held in the page's own data slot. There is no real account, no real payment and no real search service. (from: chat answer)
- FR-005: Every color, space, radius and text size MUST come from the imported tokens; no literal values.
- FR-006: Each page MUST have exactly one `h1`, using words from the Figma screen.

## Key entities

- Stay: name ("STAY 2572"), type and location ("Entire home in Gangneung-si, South Korea"), capacity ("4 guests", "2 bedrooms", "2 beds", "2 bathrooms"), rating ("4.98"), review count ("487"), host ("준구", "Superhost · 6 years hosting"), description, price ("£340.91").
- Payment option: label, helper text, whether it is selected.
- Booking: the chosen payment option, the total, the charge date ("13 Jan 2027").

## Success criteria

- SC-001: Each of the three pages can be put side by side with its Figma screen in `var/compare/<Page>/index.html`, and the student judges the match with their own eyes (the kit gives no score and no "identical" verdict). (from: chat answer)
- SC-002: A traveller can go Home → Listing → Booking, and on the Booking page exactly one of the three payment options can be selected. (from: chat answer)

## Clarifications

### Session 2026-12-07

- Q: What is the website name? → A: Airbnb Redesign (chosen in chat)
- Q: Who uses the website? → A: Travellers who want to find a place to stay and book it (chosen in chat)
- Q: Which pages does the website have? → A: Three pages, Home / Listing / Booking, one per Figma screen (chosen in chat)
- Q: What must the website be able to do? → A: The full flow of the three screens: search and browse, read the listing details, confirm the booking (chosen in chat)
- Q: Where do the colors come from? → A: The Figma variables imported from the three screens and from the instructor's Buttons board; the 16 roles were approved in `docs/plans/tokens.md` revision 1 (chosen in chat)
- Q: Which three mood words describe the look of the site? → A: clean, warm, easy to browse (chosen in chat)
- Q: What is not part of this website? → A: Accounts and login, real payments and host-side features are all out of scope; the "Login" element is drawn but does not log anyone in (chosen in chat)
- Q: What happens when something goes wrong or is empty? → A: No picture file means no picture is shown, and on the Booking page the confirm action does not run unless a payment option is selected (chosen in chat)
- Q: Is all data demonstration data? → A: Yes — all stays, prices, ratings, reviews and dates are demo data, with no real account, payment or search service (chosen in chat)
- Q: How will you know the website works? → A: Each page can be compared side by side with its Figma screen in the compare page, and the flow Home → Listing → Booking works with one selectable payment option (chosen in chat)
- Q: Should a Breadcrumb be built? → A: No — no trail of links appears in the three screens, so it is left out (chosen in chat)
- Q: What do "Show more", "Show original" and "More info" do? → A: Nothing — they are static text, because an action without a real outcome must not be built as a button (chosen in chat)
- Q: Where do the page pictures come from? → A: The student exports them from their own Figma file into `my-assets/`; the AI sorts them with `node scripts/assets.mjs` and the page plan then uses the exact file names. The page plan waits for those files, and until they exist no page shows a picture. (chosen in chat)

### Session 2026-12-08

- Q: Which picture files are the hero background and the Booking summary photo? → A: `start-your-trip-with-airbnb` (1440×426) is the Home hero background and `10` (103×103) is the Booking summary thumbnail. (chosen in chat)
- Q: How do the multicolour Figma glyphs reach the pages, when the kit Icon part is single-colour SVG only? → A: The student exports each glyph as a PNG picture into `my-assets/`; the AI sorts them and places them as pictures. (chosen in chat)
- Q: How do the five Home category tabs show their icons, when the kit Tabs part takes text labels only? → A: A component plan gives Tabs an icon slot; the student then runs `pnpm ds:review Tabs`. (chosen in chat)
- Q: How are the pink Reserve control, the dark Next button and the light-pink rare-find bar built, when no kit part has those looks? → A: One component plan adds the looks to the shared parts: a pink visual variant on the clickable Tile (so Reserve keeps its `href`), a dark variant on Button for Next, and a pink banner variant on Notification; the student then runs `pnpm ds:review` for the changed parts. (chosen in chat)
- Q: What does the Booking Next button do? → A: It opens step 2 "Add a payment method" and stays disabled until one of the three payment options is selected. (chosen in chat)
- Q: What happens to the two Change buttons on Booking? → A: They are left out: no dates or guests editor exists in this demo site, so a button would have no real outcome. (chosen in chat)
- Q: Where do the six cut strings and the long description come from? → A: The six sentences were pasted verbatim into `my-docs/inbox/listing-copy.md` on 2026-12-08; the description block was read from Figma node 2325:1665 the same day through the kit's facts read. (chosen in chat)
- Q: In which order are the pictures and the plans done? → A: The student drops the picture files first, the AI sorts them, and only then is the page plan written; the component plan comes before the page plan because the page uses the changed parts. (chosen in chat)

### Session 2026-12-09

- Q: The Listing compare shows three things the Figma screen has and the site does not draw — the "리스팅 신고하기" report line under the price card, and two floating overlay instances in the right column (a tooltip card and a reviews panel): add them in a later revision or leave them out? → A: Leave them out (chosen in chat)
