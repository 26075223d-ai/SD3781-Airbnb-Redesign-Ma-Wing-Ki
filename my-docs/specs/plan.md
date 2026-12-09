# Plan

HOW we build it: the Storybook design system and the website pages. The Website part below is the source for `docs/plans/pages/AirbnbRedesign.md`.

## Design system (Storybook)

### Brand

- Figma file: SD3781-Airbnb-Redesign_MWK (`G5QjL9HRPShCKtUooB69dA`), screens Home `2302:2223`, Listing `2325:1252`, Booking `2325:1704`; instructor kit Airbnb UI Kit (Community) (`PDTsGVr86a9PUtFcq95Jr4`).
- Mood words: clean, warm, easy to browse (from: chat answer)

### Token intent

- Main action: `primary` #FF385C with `on-primary` #FFFFFF, one primary action per screen.
- Text: `text` #222222 for body, `text-secondary` #717171 for supporting lines, `text-disabled` #D3D3D3, all on `bg` / `surface` / `surface-raised` #FFFFFF.
- Structure: `border` #DDDDDD, `border-strong` #D3D3D3; status `success` #008A05, `info` #004CC4, `danger` and `warning` #FF385C.
- Notes from the documents: `primary-hover`, `primary-active` and `warning` are placeholders with no design evidence (the Figma Primary Button hover and pressed fills are gradients, and the palette has no yellow or orange). Recorded in `docs/plans/tokens.md` revision 1. The gradient itself, `--gradient-primary-buttons-1`, is not imported yet; it belongs to a Button part plan, not to a color role.

### Parts

Kit parts, all `starter` status, so all are eligible without a `pnpm ds:review` scope. Only the parts the Sections tables use are listed.

| Part | Used for | Stories / FR |
|---|---|---|
| Text | Every heading, body line, label and price | S1 S2 S3 / FR-005 FR-006 |
| Link | Moving between pages, "Show more", "Show original", footer links | S1 S2 / FR-002 |
| Tile | The stay cards on Home, the Booking summary card and the Listing Reserve control (pink variant from the component plan), clickable to the next page | S1 S2 S3 / FR-002 |
| Button | The one main action per screen and the small in-page actions; the dark variant from the component plan for the Booking Next action | S2 S3 / FR-003 |
| Notification | The pink banner variant from the component plan for the Booking rare-find bar | S3 |
| IconButton | Share and save on the Listing page | S2 |
| Icon | Icons inside kit parts only; the multicolour Figma glyphs are pictures, not kit icons (chat 2026-12-08) | S1 S2 S3 |
| Search | The search bar on Home | S1 |
| Tabs | The five Home category tabs with their glyph pictures through the icon slot from the component plan, and the "Inspiration for future getaways" category tabs | S1 |
| Tag | Category and filter labels on Home | S1 |
| RadioButton | The three payment options on Booking | S3 / FR-003 |
| Card | The "Guest favourite" panel and the Listing highlight rows | S2 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Start Your Trip with Airbnb | Search and browse stays | S1 / FR-001 FR-006 |
| Listing | /listing | Entire home in Gangneung-si, South Korea | Read the details of one stay | S2 / FR-001 FR-006 |
| Booking | /booking | Confirm and pay | Choose a payment option and confirm | S3 / FR-001 FR-003 FR-006 |

Titles are the exact heading texts of the screens: Home `2324:471`, Listing `2325:1569`, Booking `2325:1988`.

### Sections and copy

Copy below is the exact text of the saved Figma screens (`my-website/figma/*.layers.xml`). Long strings are cut off in that structure file, so they are marked and will be taken from the Figma read at page-plan time.

Pictures: `my-assets/images/` now holds the student's exports, sorted with `node scripts/assets.mjs` on 2026-12-08. Confirmed assignments (chat 2026-12-08): Home hero background `start-your-trip-with-airbnb` (1440×426); Booking summary thumbnail `10` (103×103); category glyphs `service-icon` (All), `service-home-icon` (Homes), `33icon` (Hotels), `44icon` (Experience), `55icon` (Services); guest-favourite laurels `18` (left) and `19` (right); highlight glyphs `13` (Top 10% of homes), `14` (Near Anmok Beach), `15` (full kitchen), `16` (cleanliness); host avatar `17`; bedroom photos `11` (Bedroom 1) and `12` (Bedroom 2). The rare-find gem export arrived as a solid black square, so the gem waits for the student's re-export and the page plan names it only once the re-exported file is sorted. The AI may not invent, generate, download, link to or substitute a picture, and a saved screen picture is never a page picture. (from: chat answer and the sorted files)

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Navigation | Text, Link, IconButton | (the Navigation instance; its labels are not in the saved structure) |
| Hero | Text, Tabs, pictures | "Start Your Trip with Airbnb"; hero background picture `start-your-trip-with-airbnb`; five category tabs "All", "Homes", "Hotels", "Experience", "Services", each with its glyph picture through the Tabs icon slot (component plan) |
| Search bar and category navigation | Search, Tag | (section `2303:2517`; its labels are not in the saved structure) |
| Featured stays | Text, Tile ×8 | "Featured stays"; "Handpicked homes with warm hospitality and flexible cancellation."; one more short text at `2303:2599` |
| Inspiration for future getaways | Text, Tabs, Link | "Inspiration for future getaways"; tabs "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"; destination pairs such as "Washington" / "Apartment rentals", "West Palm Beach" / "Cottage rentals", "Amsterdam" / "Cabin rentals", "Osaka" / "House rentals"; "Show more" |
| Footer | Text, Link | "Support", "Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern", "Hosting", "Airbnb your home" |

#### Listing (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Navigation | Text, Link, IconButton | (the Navigation instance) |
| Top actions | Button, IconButton | Two small buttons at the top right, one of them the wishlist button (labels not in the saved structure) |
| Photo area | Button | A photo block with one button (label not in the saved structure) |
| Title and facts | Text | "Entire home in Gangneung-si, South Korea"; "4 guests", "· 2 bedrooms", "· 2 beds", "· 2 bathrooms" |
| Guest favourite | Card, Text, pictures | "Guest favourite" between the laurel pictures `18` (left) and `19` (right); "One of the most loved homes on Airbnb, according to guests"; "4.98"; "487"; "Reviews" |
| Highlights | Card, Text, pictures | "Top 10% of homes" + picture `13` + "This home is highly ranked based on ratings, reviews and reliability."; "Near Anmok Beach" + picture `14` + "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing."; "Roomy home with a full kitchen" + picture `15` + "A roomy private home with a full kitchen gives your group space to cook and settle in."; "Guests praise the cleanliness" + picture `16` + "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home."; "Hosted by 준구" + avatar picture `17` + "Superhost · 6 years hosting"; "Learn more about summaries" |
| Translation notice | Text, Button | "Some info has been automatically translated."; "Show original" |
| Description | Text, Link | The full description read from Figma node 2325:1665 on 2026-12-08: 40 lines from "Inbyulgram \| @stay_2572" through "Licence Number: 제2022-15호", kept verbatim including the blank lines and the "[Check-in and check-out time]", "[Guest spaces/facilities]", "The space", "Guest access", "Other things to note" and "Registration details" headings; "Show more" |
| Where you'll sleep | Text, pictures | "Where you'll sleep"; "Bedroom 1" + "1 queen bed" with picture `11`; "Bedroom 2" + "1 queen bed" with picture `12` |
| Booking panel (right column) | Card, Text, Tile | The price card; the Reserve control is a clickable Tile with `href` "/booking" wearing the pink variant from the component plan, because page-to-page movement must keep an `href` part (kit rule, chat 2026-12-08) |
| Footer | Text, Link | Same footer as Home |

#### Booking (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Navigation | Text, Link | Logo and a "Login" element (labels not in the saved structure) |
| Page heading | Text | "Confirm and pay" |
| 1. Choose when to pay | Text, RadioButton ×3, Button | "1. Choose when to pay"; "Pay £340.91 now"; "Pay £0 now" + "£340.91 charged on 13 Jan 2027. No extra fees." + "More info"; "Pay in 3 payments with Klarna" + "3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status." + "More info"; the dark "Next" button (78×48) opens step 2 and is disabled until a payment option is selected (chat 2026-12-08) |
| 2. Add a payment method | Text | "2. Add a payment method" (the fields under it are not in the saved structure) |
| 3. Review your reservation | Text | "3. Review your reservation" (the rows under it are not in the saved structure) |
| Summary card | Tile, Text, picture | Thumbnail picture `10`; "STAY 2572"; "4.98 (487)"; "Guest favourite" |
| Rare find bar | Notification, picture | "Rare find! This place is usually booked" on the pink banner variant from the component plan, with the gem picture once the student's re-export is sorted (chat 2026-12-08) |
| Footer | Text, Link | Same footer as Home |

### Data and actions

- All stays, prices, ratings, reviews and dates are demonstration data written in each page's own data slot. No real account, no real payment and no real search service. (from: chat answer)
- Choosing a payment option selects that radio button and unselects the other two. No payment is taken.
- Home stay card → Listing page, and Listing booking action → Booking page, both through parts with an `href`.
- The Booking "Next" button opens step 2 "Add a payment method" and is disabled until one of the three payment options is selected; the two "Change" buttons are left out because no dates or guests editor exists to give them a real outcome. (from: chat answer 2026-12-08)
- The Reserve control keeps an `href` part (a clickable Tile wearing the pink variant); a Button never navigates. (from: kit rule and chat answer 2026-12-08)
- "Show more", "Show original" and "More info" are static text with no interaction. The kit rule is that an action needs a real outcome, so none of the three is built as a button or a link. (from: chat answer)
