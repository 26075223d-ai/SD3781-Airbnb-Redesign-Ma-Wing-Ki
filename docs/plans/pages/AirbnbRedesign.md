---
kind: page
site: AirbnbRedesign
revision: 20
status: approved
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md; my-website/figma/Home.png (Figma 2302:2223); my-website/figma/Listing.png (Figma 2325:1252); my-website/figma/Booking.png (Figma 2325:1704); my-website/figma/Home.layers.xml; my-website/figma/Listing.layers.xml; my-website/figma/Booking.layers.xml; my-assets/images (1, 2, 3, 4, 5, airbnb-logo-belo-2, gemini-generated-image-z4hyomz4hyomz4hy8 and -1..-7); src/components/PriceCard via catalog (reviewed 2026-12-09, scope Default/Disabled/Focus/WithHref, Figma 2325:1696)
facts_complete: true
open_questions: 0
---

# Website assembly plan

Three pages, one React app, routes written by `pnpm ds:page`. Copy is the exact text of the three saved Figma screen pictures; where the saved 1x picture is unreadable or the layer file cuts a string mid-sentence, the string is left out per the student answers below (never invented). Icons the kit does not have are left out: the kit `Icon` part only ships add/close/search and `my-assets/icons/` holds no SVG, so no icon-only control and no drawn icon appears anywhere.

Sourced facts: screens Home 2302:2223 / Listing 2325:1252 / Booking 2325:1704 saved as `my-website/figma/<Page>.png` + `.layers.xml`; sections, routes, titles and behavior from `my-docs/specs/plan.md` and `spec.md`; part APIs and hashes from `node scripts/catalog-cli.mjs` (all parts `Status: starter`, full public API); layout values only from `src/tokens/tokens.css` spacing/radius variables.

AI interpretation: the four-segment search pill is drawn as one kit `Search` field plus three static label pairs, because the kit has no segmented pill; "Reserve" is a `Tile` with `variant: clickable` and `href: "/booking"` because page-to-page movement must use an `href` part, never a `Button`; the two payment helper sentences sit as `Text` lines directly under the radio group because `RadioButtonOption` has no helper slot; every `Tabs` item gets empty content because the screens show no tab panels and inventing panel copy is forbidden; destination pairs, footer entries and "Show more"/"Show original"/"More info"/"Full policy"/"Price breakdown" are `Text` because they lead to no page of this site (student answer Q-04) and the spec already calls the last three static text. Revision 3 keeps the same copy, pictures and parts but fixes the container structure the generator revealed: a grid or flex section may only hold the cells of that grid, so the Featured heading moves to its own section, the eight stay cards keep the 4-column grid, each destination pair and each footer column becomes a `Card` cell, the footer bottom line becomes its own section, and every text line inside a `Tile` uses `as: "p"` because a Tile does not stack inline spans. Revision 4 gives the Booking summary photo a token-based width so it reads as a thumbnail, drops the radio group legend that repeated the step title, and keeps the bordered Cards for destination pairs and footer columns because the kit has no borderless grouping surface (student answer 2026-12-07). Revision 5 changes only the Listing page: the photo gallery becomes the Figma mosaic (photo 1 big on the left spanning both rows, photo 5 above photo 4 in column 3, photo 2 above photo 3 in column 4, token row heights and an 8px gap), and the page container gets 80px side padding, a 1280px content width and auto side margins so nothing touches the screen edges (student request 2026-12-07). Revision 6 keeps the same mosaic but gives every gallery image an explicit width and height of 100% because a replaced img with auto size ignores the stretched spanned grid area and kept its intrinsic size, and widens the page container to a 1440px outer box so the content column is the Figma 1280px once the kit global border-box counts the 80px side padding (student request 2026-12-07). Revision 7 changes layout only, no copy, parts or pictures change: Listing gets the Figma two-column body (title, favourite, highlights, translation and description in the left column, the booking Card in a 368px right column starting level with the title), the favourite Card becomes the Figma horizontal row (label and line left, 4.98 and 487 Reviews as two right-hand stacks), the topbar keeps share and save together at the right edge, the translation line keeps "Show original" beside it with a real gap, and the description stacks its two lines; Booking gets the Figma centred 1000px body with the three step Cards in the left column and the summary Tile in a 384px right column, and the summary Tile gets the Figma header row (photo left, name and rating right) with the price and total values right-aligned against their labels; measured off my-website/figma/Listing.png and Booking.png (student request 2026-12-07). Revision 8 keeps exactly the revision 7 layout but writes it only with root, section and image keys because the page generator rejects layout keys for text or part items: the Listing topbar becomes a 1fr-auto-auto grid so 공유하기 and 저장 sit together at the right edge, the favourite Card and the summary Tile keep their own component stacking inside (page CSS may not reach into a part), and the summary photo floats left with a token margin so the STAY 2572 and rating lines read beside it as in Figma (student request 2026-12-07). Revision 9 drops the float and the margin-right from the summary photo because the page generator's layout whitelist accepts only the listed layout properties on root, section and image keys; the photo therefore stays a 104px token-sized thumbnail at the top of the summary Tile as in revision 6, and every other revision 8 layout rule is unchanged (student request 2026-12-08). Revision 10 changes no rendered markup: it refreshes the Tabs catalog hashes to the student-reviewed version (ds:review Tabs on 2026-12-09, scope includes variant tile, size md, horizontal) because the part changed after revision 9 was approved, and it records the 2026-12-09 decisions about the service-tab tile look. The live hero keeps the line variant: the tile label is white --color-on-primary while the page generator cannot give the hero any background (its CSS whitelist has no background, z-index or object-fit, which is also why the hero photo was left out in Q-02), so a tile hero would render white on white (Q-10). The reviewed tile variant stays available in Storybook and may reach the page only once a hero background mechanism exists. The four service pictures exported on 2026-12-09 are photos wrapped in SVG (one embedded raster each, zero vector paths), so they stay in my-assets/images unused: a part may only copy vector geometry from my-assets/icons and pictures reach pages solely as {id, image, alt} items (Q-09). Every page, section, part, copy and picture is otherwise identical to revision 9. Revision 11 changes only the Listing booking panel: the revision 10 Card with four Text lines and the clickable Tile Reserve is replaced by one reviewed `PriceCard` (Figma 2325:1696) carrying `href: "/booking"`, because the student's reviewed PriceCard revision 2 renders its Reserve bar as a link when href is set and the kit allows page-to-page movement only through href parts (Q-11). Its required strings are copied verbatim from the part's reviewed Storybook args — the saved 410px Listing picture cannot prove the dates, guests line, fee rows or total and the layer file collapses the card instance (Q-12) — so the panel now reads $500 struck / $440 night, 4.99 · 337 reviews, 2/6/2023, 2/11/2023, 1 guest, 500 x 5 nights $2,500, Long stay discount -$300, Cleaning fee $200, Service fee $0, You won’t be charged yet, Total before taxes $2,400 and Reserve. The Listing root grid's second track changes from 368px to auto so the part's own 373px width fits without overflow; every other page, section, part, copy, picture and layout rule is identical to revision 10. Revision 12 puts the Booking dark Next button back in (it was left out in Q-07): one reviewed `Button` with `variant: "dark"` and the source copy "Next" as the last child of the step-1 Card, `disabled` until the RadioButton group has a selection (new `selected` + `onSelectedChange` bindings on the group) and, on click, collapsing step 1 to a title-only Card while step 2's title-only Card becomes the open step (Q-15) — the collapse is two sections sharing grid row 3, one hidden at a time with the native `hidden` attribute, because the generator emits static sections and no document or screen gives step 2 any content. The button stacks at the Card's left because part items take no layout keys, so its Figma bottom-right alignment is a recorded compare difference, not a silent fix (Q-16). The link sent for this revision (node 2325:2122) turned out to be a 40×16 frame named "Container:margin", not the Booking screen, so `my-website/figma/Booking.png` (2325:1704) stays the evidence and compare source and the three stray ContainerMargin files the kit saved from it were deleted (Q-14). `Button` enters the plan catalog with the hashes of the student-reviewed part (ds:review 2026-12-09, reviewed scope includes variant dark); every other page, section, part, copy, picture and layout rule is identical to revision 11. Revision 13 supersedes the collapse half of revision 12, which `pnpm ds:page` proved unbuildable: the generator accepts state bindings only on form sections (onSubmit/onReset), page CSS is generated from layout keys only, and Card, RadioButton and Button each set `display` in their own CSS so the native `hidden` attribute cannot hide them — step 1 therefore cannot collapse. Per Q-17 the click now locks the confirmed choice instead: the RadioButton group takes a `disabled` binding and the Next button's `disabled` binding also covers the locked state, so after the click the group and the button are visibly disabled while the three step cards keep exactly the Figma screen's look; plan.md's "opens step 2" is replaced by this student decision. The step1-closed section, its layout entry and both section bindings are removed, and every remaining binding carries the `purpose` the generator requires. Every other page, section, part, copy, picture and layout rule is identical to revision 12. Revision 14 aligns the Booking summary and payment options with the Listing page's reviewed PriceCard data, because the student saw the two pages disagree in the browser (chat 2026-12-09): the summary thumbnail becomes the Listing page's primary photo (my-assets image `1`, the same file and alt as Listing's big mosaic photo) in place of the placeholder `gemini-generated-image-z4hyomz4hyomz4hy8`; the name line becomes Listing's exact string plus the parenthetical in one line (Q-20); the rating becomes "4.99 (337 reviews)"; Dates "2/6/2023 – 2/11/2023 (5 nights)"; Guests "1 guest"; the price block becomes "$500 x 5 nights" / "$2,500" plus three new rows Long stay discount -$300, Cleaning fee $200 and Service fee $0, and Total "$2,400" (Q-21); the three payment option labels and their two helper lines move to the same $ amounts with the sentence tails verbatim from listing-copy.md (Q-18); the cancellation lines stay exactly as the Figma screen shows them, so their January date visibly disagrees with the 2023 stay dates and that stays recorded (Q-19). No part, prop, binding, section, layout rule or other picture assignment changes anywhere else; the reviewed dark Next button and its gate/lock behavior are untouched. Revision 15 answers the student's 2026-12-10 clarification that the hero must show the four category tabs with their icons: the hero's line `Tabs` is replaced by a page-level row (`hero-cats`) of the five assigned glyph pictures from my-assets/images (service-icon, service-home-icon, 33icon, 44icon, 55icon) with five `Text` labels under them in the default text colour, laid out as a five-column grid with the images in the first row and the labels in the second (Q-24, Q-25). The glyphs are raster pictures, so no part icon slot can carry them (Q-09), and the live hero cannot hold a background (Q-02/Q-10), so the labels use the readable default text role instead of Figma's white-on-photo, a recorded deviation. The Inspiration `Tabs` stays, so the part remains in use on Home; no component, prop, token or other page changes. Revision 16 is revision 15 verbatim with one JSON syntax repair (a trailing comma left in the hero items array by the revision-15 edit, which made the page spec unparseable and blocked the page check); no section, item, copy, picture or layout value changes. Revision 17 drops the "All" glyph and label from the hero row so exactly the four category tabs the student named (Homes, Hotels, Experience, Services) render, and the grid becomes four columns (Q-26); every other revision-16 value is unchanged. Revision 18 restores, on the student's 2026-12-10 instruction, two blocks the references contain and earlier revisions left out: Listing gains `sleep-head` + `sleep` (the two bedroom photos from my-assets images 11 and 12 at token size 320x212, each with its own "Bedroom 1"/"Bedroom 2" line and a separate "1 queen bed" line, in a two-column grid, per Listing.layers.xml 2325:1682-1693), and both Listing and Booking gain the Inspiration block (title, line Tabs with the eight categories, the eighteen destination pairs and "Show more") copied verbatim from the Home block the three references share. Every other section, copy string, picture, part and layout rule is unchanged, and the recorded differences (Q-01, Q-07, Q-16, Q-19, the reservation strip, the rare-find banner) stay exactly as they were (Q-27). Revision 19 corrects the lower-section layout on all three pages to match the references without touching content: the Inspiration destination pairs lose their Card wrappers and flow as plain Text pairs in a six-column, column-major grid (three pairs per column, exactly as the references show), with "Show more" moved to its own right-aligned section; and each footer's three Card columns become three plain sections placed in the page grid — columns 1-3 on Home and Listing through a three-column root grid in which every other section spans 1 / -1, columns 2-4 on Booking's existing five-column body grid. Layout keys only: no copy string, picture, part, prop or binding changes; the revision-18 bedroom and Inspiration blocks stay as approved (Q-28). Revision 19 states the bedroom block explicitly, as the student required on 2026-12-10: `sleep` places image `11` in grid column 1 and image `12` in grid column 2 — the two original bedroom photographs in their intended left/right positions from Listing.layers.xml 2325:1682 and 2325:1689 — and renders the room information as four separate Text items ("Bedroom 1", "Bedroom 2", "1 queen bed", "1 queen bed"), each pinned to its photo's column, never as one continuous text block. Revision 20 adds the Booking summary's two "Change" controls as `Button` with `variant: "secondary"`, `size: "s"` and a `disabled` binding that is always true, because no dates or guests editor exists on this site to give them an outcome (P08, student choice 2026-12-10); they sit after the Dates row and after the Guests row as in the reference, and like every child of the summary Tile they stretch to the Tile's width, so they read as full-width disabled bars rather than the reference's small right-hand pills — a recorded deviation in the same family as Q-16. The Listing rating-breakdown bars and the pink Rare-find banner stay out: the reference gives no legible strings for the bars and no node link exists for the banner (Q-29, Q-31).

Student decisions: Q-01..Q-07 in the table below, all chosen in chat on 2026-12-07; Q-08..Q-10 chosen in chat on 2026-12-09; Q-11..Q-13 chosen in chat on 2026-12-09 (revision 11 chat); Q-14..Q-16 chosen in chat on 2026-12-09 (revision 12 chat); Q-17 chosen in chat on 2026-12-09 (revision 13 chat); Q-18..Q-21 chosen in chat on 2026-12-09 (revision 14 chat); Q-24..Q-31 chosen in chat on 2026-12-10 (revision 15-20 chat).

Left out on purpose: Home reservation strip, Listing "Where you'll sleep", the Inspiration block and pink banner on Listing/Booking, the nav globe/menu/avatar and every social icon, the Listing photo-grid "Show all photos" control, the two "Change" buttons (Q-07; the dark Next button they sat beside is back in from revision 12), all icon-only controls (Q-01), the hero background photo (no picture file was assigned to it in Q-02), and every string the saved picture cannot prove (Q-03, Q-05, Q-06). Revision 10 adds: the hero tab icons — the four exports of 2026-12-09 are photos wrapped in SVG with no vector paths, so they stay in my-assets/images unused until vector exports arrive (Q-09) — and the tile look on the live hero, whose white label needs a hero background the page generator cannot set, so the hero keeps line Tabs until such a mechanism exists (Q-10). Revision 11 adds the rare-find gem: its re-export `rare-find.svg` arrived in my-docs/inbox, which the AI may not move, and page pictures come only from my-assets/images, so the gem stays out until the student drops it into my-assets and the kit sorts it (Q-13).

```page-spec
{
  "title": "Airbnb Redesign",
  "locale": "en",
  "catalog": {
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c5cdc1f67416e01b4e142086f671a2b5f8246bc77411bacbd6f552a600eef3e8"
    },
    "Tile": {
      "codeHash": "e24b336b4990f4656b9fedfa1383c65fbcc844a9fb4b6c9576c814876150ec51",
      "cssHash": "8f1cc36dcd38fcae79b9245961b46325495f46df43e1f0fd7792fb79f8e33140",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c5cdc1f67416e01b4e142086f671a2b5f8246bc77411bacbd6f552a600eef3e8"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "c5cdc1f67416e01b4e142086f671a2b5f8246bc77411bacbd6f552a600eef3e8"
    },
    "Tabs": {
      "codeHash": "8909b843b3bb8f1ed5d710e8fd3a6a7512790a69c29e9a031fadb62d9eb27a97",
      "cssHash": "a979dda6392d83e27f6d7930b8c88ec6b52227dd4514ad964adcc1e7bd695d7c",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "e6f48b3e340af00f1e60913bff8ec4a441b7ce80924a32922fe1ea5054d4cb2a"
    },
    "Button": {
      "codeHash": "d57daf6d7997c314cced0b1b4273e22c0ac12fa60be850e5f1932f887b2f81e0",
      "cssHash": "3c887ef84e7416f9a778c580484c93b015c56e2041b9ebf10f37bf9391a33def",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "86f04e7d4ff8b2551802b9e94731aa24b88dafc525dfeaf1b51aeb8a1b552cd9"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "c5cdc1f67416e01b4e142086f671a2b5f8246bc77411bacbd6f552a600eef3e8"
    },
    "RadioButton": {
      "codeHash": "ee5ee3f7c7df2dc195275c28ed8dd3362d881e0b747ef648a32e658f8560b53b",
      "cssHash": "c90a941dc80141a4087e87014e83aff99869ce726e870b0f5cd5592cbdff3fec",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c5cdc1f67416e01b4e142086f671a2b5f8246bc77411bacbd6f552a600eef3e8"
    },
    "Card": {
      "codeHash": "b6afb317afa6409944b9d912c0c8bd012619c0225ba66d04d2605593e1223676",
      "cssHash": "4622b6439ee7ace70d3b7e59094db2302975d8bf1de951f810a8c22feabf1c36",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c5cdc1f67416e01b4e142086f671a2b5f8246bc77411bacbd6f552a600eef3e8"
    },
    "PriceCard": {
      "codeHash": "7b288c241dccce22f077974f30bfc83ca28cac8f477a6905c3e76a4df6d6283b",
      "cssHash": "6e39d69f83ebac6bbe951263c461ef2a85a6ee2959fcd8677fc4607f49ce011e",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "532ba003a5707ec3302362d84d061666b3ffbd4f670eca8ba61e62137d040f0a"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Start Your Trip with Airbnb",
      "evidence": "my-website/figma/Home.png (Figma 2302:2223, saved desktop 1440) and Home.layers.xml; copy read off the saved picture; nav/hero/search/featured/inspiration/footer sections per my-docs/specs/plan.md Home table",
      "responsive": "Source is one 1440-wide desktop frame; the documents define no breakpoint, so the page is built at desktop width and compared at 1440",
      "sections": [
        {
          "id": "nav",
          "items": [
            {
              "id": "nav-logo",
              "image": "airbnb-logo-belo-2",
              "alt": "Airbnb"
            },
            {
              "id": "nav-host",
              "component": "Text",
              "props": {},
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title"
              },
              "children": [
                "Start Your Trip with Airbnb"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "hero-cats",
          "items": [
            {
              "id": "hero-cat-homes",
              "image": "service-home-icon",
              "alt": ""
            },
            {
              "id": "hero-cat-hotels",
              "image": "33icon",
              "alt": ""
            },
            {
              "id": "hero-cat-experience",
              "image": "44icon",
              "alt": ""
            },
            {
              "id": "hero-cat-services",
              "image": "55icon",
              "alt": ""
            },
            {
              "id": "hero-cat-homes-label",
              "component": "Text",
              "props": {},
              "children": [
                "Homes"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hero-cat-hotels-label",
              "component": "Text",
              "props": {},
              "children": [
                "Hotels"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hero-cat-experience-label",
              "component": "Text",
              "props": {},
              "children": [
                "Experience"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hero-cat-services-label",
              "component": "Text",
              "props": {},
              "children": [
                "Services"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "searchbar",
          "items": [
            {
              "id": "search-where",
              "component": "Search",
              "props": {
                "label": "Where",
                "placeholder": "Search destinations"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "search-checkin-label",
              "component": "Text",
              "props": {},
              "children": [
                "Check-in"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "search-checkin-value",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Add dates"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "search-checkout-label",
              "component": "Text",
              "props": {},
              "children": [
                "Check-out"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "search-checkout-value",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Add dates"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "search-who-label",
              "component": "Text",
              "props": {},
              "children": [
                "Who"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "search-who-value",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Add guests"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "featured-head",
          "items": [
            {
              "id": "featured-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Featured stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "featured-sub",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Handpicked homes with warm hospitality and flexible cancellation."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "featured-count",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Showing 8 stays"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "featured-grid",
          "items": [
            {
              "id": "stay-1",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-1-image",
                  "image": "gemini-generated-image-z4hyomz4hyomz4hy8",
                  "alt": "Cedar Ridge Glasshouse, Big Sur, California"
                },
                {
                  "id": "stay-1-tag",
                  "component": "Tag",
                  "props": {},
                  "children": [
                    "Guest favorite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-1-name",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Cedar Ridge Glasshouse"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-1-place",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Big Sur, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-1-price",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$245 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-1-rating",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "4.94"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-2",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-2-image",
                  "image": "gemini-generated-image-z4hyomz4hyomz4hy8-1",
                  "alt": "Kyoto Machiya Courtyard, Higashiyama, Kyoto"
                },
                {
                  "id": "stay-2-tag",
                  "component": "Tag",
                  "props": {},
                  "children": [
                    "Guest favorite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-2-name",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Kyoto Machiya Courtyard"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-2-place",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Higashiyama, Kyoto"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-2-price",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$198 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-2-rating",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-3",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-3-image",
                  "image": "gemini-generated-image-z4hyomz4hyomz4hy8-2",
                  "alt": "Nordic Fjord Cabin, Aurland, Norway"
                },
                {
                  "id": "stay-3-tag",
                  "component": "Tag",
                  "props": {},
                  "children": [
                    "Guest favorite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-3-name",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Nordic Fjord Cabin"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-3-place",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Aurland, Norway"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-3-price",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$280 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-3-rating",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "4.96"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-4",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-4-image",
                  "image": "gemini-generated-image-z4hyomz4hyomz4hy8-3",
                  "alt": "Oaxaca Adobe Casita, Santiago, Oaxaca"
                },
                {
                  "id": "stay-4-tag",
                  "component": "Tag",
                  "props": {},
                  "children": [
                    "Guest favorite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-4-name",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Oaxaca Adobe Casita"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-4-place",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Santiago, Oaxaca"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-4-price",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$142 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-4-rating",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "4.88"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-5",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-5-image",
                  "image": "gemini-generated-image-z4hyomz4hyomz4hy8-4",
                  "alt": "Amalfi Cliffside Terrace, Ravello, Italy"
                },
                {
                  "id": "stay-5-tag",
                  "component": "Tag",
                  "props": {},
                  "children": [
                    "Guest favorite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-5-name",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Amalfi Cliffside Terrace"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-5-place",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Ravello, Italy"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-5-price",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$315 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-5-rating",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "4.87"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-6",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-6-image",
                  "image": "gemini-generated-image-z4hyomz4hyomz4hy8-5",
                  "alt": "Highland Stone Bothy, Isle of Skye, Scotland"
                },
                {
                  "id": "stay-6-tag",
                  "component": "Tag",
                  "props": {},
                  "children": [
                    "Guest favorite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-6-name",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Highland Stone Bothy"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-6-place",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Isle of Skye, Scotland"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-6-price",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$176 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-6-rating",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "4.89"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-7",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-7-image",
                  "image": "gemini-generated-image-z4hyomz4hyomz4hy8-6",
                  "alt": "Byron Bay Surf Pavilion, Byron Bay, Australia"
                },
                {
                  "id": "stay-7-tag",
                  "component": "Tag",
                  "props": {},
                  "children": [
                    "Guest favorite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-7-name",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Byron Bay Surf Pavilion"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-7-place",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Byron Bay, Australia"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-7-price",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$264 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-7-rating",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "4.90"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-8",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-8-image",
                  "image": "gemini-generated-image-z4hyomz4hyomz4hy8-7",
                  "alt": "Entire home, Gangneung-si, South Korea"
                },
                {
                  "id": "stay-8-tag",
                  "component": "Tag",
                  "props": {},
                  "children": [
                    "Guest favorite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-8-name",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Entire home"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-8-place",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Gangneung-si, South Korea"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-8-price",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$440 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-8-rating",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "4.87"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-head",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "label": "Inspiration categories",
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": ""
                  },
                  {
                    "id": "arts-culture",
                    "label": "Arts & culture",
                    "content": ""
                  },
                  {
                    "id": "beach",
                    "label": "Beach",
                    "content": ""
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": ""
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": ""
                  },
                  {
                    "id": "things-to-do",
                    "label": "Things to do",
                    "content": ""
                  },
                  {
                    "id": "travel-tips",
                    "label": "Travel tips & inspiration",
                    "content": ""
                  },
                  {
                    "id": "airbnb-friendly",
                    "label": "Airbnb-friendly apartments",
                    "content": ""
                  }
                ]
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-list",
          "items": [
            {
              "id": "dest-1-city",
              "component": "Text",
              "props": {},
              "children": [
                "Washington"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-1-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-7-city",
              "component": "Text",
              "props": {},
              "children": [
                "Amsterdam"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-7-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Cabin rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-13-city",
              "component": "Text",
              "props": {},
              "children": [
                "Sacramento"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-13-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-2-city",
              "component": "Text",
              "props": {},
              "children": [
                "West Palm Beach"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-2-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Cottage rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-8-city",
              "component": "Text",
              "props": {},
              "children": [
                "St. Petersburg"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-8-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Vacation rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-14-city",
              "component": "Text",
              "props": {},
              "children": [
                "Jersey City"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-14-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-3-city",
              "component": "Text",
              "props": {},
              "children": [
                "Savannah"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-3-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Villa rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-9-city",
              "component": "Text",
              "props": {},
              "children": [
                "Las Vegas"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-9-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-15-city",
              "component": "Text",
              "props": {},
              "children": [
                "Broken Bow"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-15-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Cottage rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-4-city",
              "component": "Text",
              "props": {},
              "children": [
                "Manhattan"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-4-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Vacation rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-10-city",
              "component": "Text",
              "props": {},
              "children": [
                "Cartagena"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-10-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Villa rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-16-city",
              "component": "Text",
              "props": {},
              "children": [
                "Osaka"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-16-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-5-city",
              "component": "Text",
              "props": {},
              "children": [
                "Kansas City"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-5-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-11-city",
              "component": "Text",
              "props": {},
              "children": [
                "Milan"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-11-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Condo rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-17-city",
              "component": "Text",
              "props": {},
              "children": [
                "Sarasota"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-17-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-6-city",
              "component": "Text",
              "props": {},
              "children": [
                "Destin"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-6-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-12-city",
              "component": "Text",
              "props": {},
              "children": [
                "Pocono Mountains"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-12-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Monthly Rentals"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-more",
          "items": [
            {
              "id": "dest-show-more",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-support-h",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-1",
              "component": "Text",
              "props": {},
              "children": [
                "Help Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-2",
              "component": "Text",
              "props": {},
              "children": [
                "Get help with a safety issue"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-3",
              "component": "Text",
              "props": {},
              "children": [
                "AirCover"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-4",
              "component": "Text",
              "props": {},
              "children": [
                "Travel insurance"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-5",
              "component": "Text",
              "props": {},
              "children": [
                "Anti-discrimination"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-6",
              "component": "Text",
              "props": {},
              "children": [
                "Disability support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-7",
              "component": "Text",
              "props": {},
              "children": [
                "Cancellation options"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-8",
              "component": "Text",
              "props": {},
              "children": [
                "Report neighborhood concern"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-9",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-10",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-11",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-12",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-13",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-h",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-1",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your home"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-2",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your hotel"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-3",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your experience"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-4",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your service"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-5",
              "component": "Text",
              "props": {},
              "children": [
                "AirCover for Hosts"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-6",
              "component": "Text",
              "props": {},
              "children": [
                "Earnings Protection"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-7",
              "component": "Text",
              "props": {},
              "children": [
                "Hosting resources"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-8",
              "component": "Text",
              "props": {},
              "children": [
                "Community Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-9",
              "component": "Text",
              "props": {},
              "children": [
                "Hosting responsibly"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-10",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb-friendly apartments"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-11",
              "component": "Text",
              "props": {},
              "children": [
                "Join a free hosting class"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-12",
              "component": "Text",
              "props": {},
              "children": [
                "Find a co-host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-13",
              "component": "Text",
              "props": {},
              "children": [
                "Refer a host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-h",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-1",
              "component": "Text",
              "props": {},
              "children": [
                "2026 Summer Release"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-2",
              "component": "Text",
              "props": {},
              "children": [
                "Newsroom"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-3",
              "component": "Text",
              "props": {},
              "children": [
                "Careers"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-4",
              "component": "Text",
              "props": {},
              "children": [
                "Investors"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-5",
              "component": "Text",
              "props": {},
              "children": [
                "Gift cards"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-6",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb.org emergency stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-7",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-8",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-9",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-10",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-11",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-12",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-13",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-bar",
          "items": [
            {
              "id": "footer-legal",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-locale",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "English (US)"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-currency",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "₩ KRW"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 8)"
        },
        "nav": {
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "gap": "calc(var(--spacing) * 4)"
        },
        "hero": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 6)"
        },
        "hero-cats": {
          "display": "grid",
          "grid-template-columns": "repeat(4, minmax(0, 1fr))",
          "column-gap": "calc(var(--spacing) * 4)",
          "row-gap": "calc(var(--spacing) * 3)",
          "justify-items": "center",
          "grid-column": "1 / -1"
        },
        "hero-cat-homes": {
          "width": "calc(var(--spacing) * 12)",
          "height": "calc(var(--spacing) * 12)"
        },
        "hero-cat-hotels": {
          "width": "calc(var(--spacing) * 12)",
          "height": "calc(var(--spacing) * 12)"
        },
        "hero-cat-experience": {
          "width": "calc(var(--spacing) * 12)",
          "height": "calc(var(--spacing) * 12)"
        },
        "hero-cat-services": {
          "width": "calc(var(--spacing) * 12)",
          "height": "calc(var(--spacing) * 12)"
        },
        "searchbar": {
          "display": "flex",
          "align-items": "center",
          "gap": "calc(var(--spacing) * 6)"
        },
        "featured-head": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 2)"
        },
        "featured-grid": {
          "display": "grid",
          "grid-template-columns": "repeat(4, minmax(0, 1fr))",
          "gap": "calc(var(--spacing) * 6)"
        },
        "inspiration-head": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 4)",
          "grid-column": "1 / -1"
        },
        "inspiration-list": {
          "display": "grid",
          "grid-template-columns": "repeat(6, minmax(0, 1fr))",
          "grid-template-rows": "repeat(6, auto)",
          "grid-auto-flow": "column",
          "column-gap": "calc(var(--spacing) * 6)",
          "row-gap": "calc(var(--spacing) * 2)",
          "grid-column": "1 / -1"
        },
        "footer": {
          "display": "grid",
          "grid-template-columns": "repeat(3, minmax(0, 1fr))",
          "grid-template-rows": "repeat(14, auto)",
          "grid-auto-flow": "column",
          "column-gap": "calc(var(--spacing) * 6)",
          "row-gap": "calc(var(--spacing) * 2)",
          "grid-column": "1 / -1"
        },
        "footer-bar": {
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "gap": "calc(var(--spacing) * 4)"
        },
        "inspiration-more": {
          "display": "flex",
          "justify-content": "flex-end",
          "grid-column": "1 / -1"
        }
      },
      "media": []
    },
    {
      "name": "Listing",
      "path": "/listing",
      "title": "Entire home in Gangneung-si, South Korea",
      "evidence": "my-website/figma/Listing.png (Figma 2325:1252, saved desktop 1440) and Listing.layers.xml; copy read off the saved picture and the layer file; sections per my-docs/specs/plan.md Listing table; booking panel strings copied verbatim from the reviewed PriceCard Storybook args (Figma 2325:1696, Q-12)",
      "responsive": "Source is one 1440-wide desktop frame; the documents define no breakpoint, so the page is built at desktop width and compared at 1440",
      "sections": [
        {
          "id": "nav",
          "items": [
            {
              "id": "nav-logo",
              "image": "airbnb-logo-belo-2",
              "alt": "Airbnb"
            },
            {
              "id": "nav-host",
              "component": "Text",
              "props": {},
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "topbar",
          "items": [
            {
              "id": "topbar-title",
              "component": "Text",
              "props": {},
              "children": [
                "Kalani’s guesthouse TAHAA"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "topbar-share",
              "component": "Text",
              "props": {},
              "children": [
                "공유하기"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "topbar-save",
              "component": "Text",
              "props": {},
              "children": [
                "저장"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "photos",
          "items": [
            {
              "id": "photo-1",
              "image": "1",
              "alt": "Interior photo 1 of the Gangneung-si home"
            },
            {
              "id": "photo-2",
              "image": "2",
              "alt": "Interior photo 2 of the Gangneung-si home"
            },
            {
              "id": "photo-3",
              "image": "3",
              "alt": "Interior photo 3 of the Gangneung-si home"
            },
            {
              "id": "photo-4",
              "image": "4",
              "alt": "Interior photo 4 of the Gangneung-si home"
            },
            {
              "id": "photo-5",
              "image": "5",
              "alt": "Interior photo 5 of the Gangneung-si home"
            }
          ]
        },
        {
          "id": "title",
          "items": [
            {
              "id": "listing-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title"
              },
              "children": [
                "Entire home in Gangneung-si, South Korea"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-facts",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "4 guests · 2 bedrooms · 2 beds · 2 bathrooms"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "favourite",
          "items": [
            {
              "id": "favourite-card",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "favourite-label",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "Guest favourite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "favourite-line",
                  "component": "Text",
                  "props": {
                    "tone": "secondary"
                  },
                  "children": [
                    "One of the most loved homes on Airbnb, according to guests"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "favourite-rating",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "4.98"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "favourite-count",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "487"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "favourite-reviews",
                  "component": "Text",
                  "props": {
                    "tone": "secondary"
                  },
                  "children": [
                    "Reviews"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "highlights",
          "items": [
            {
              "id": "highlights-card",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "highlight-1",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "Top 10% of homes"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "highlight-2",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "Near Anmok Beach"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "highlight-3",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "Roomy home with a full kitchen"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "highlight-4",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "Guests praise the cleanliness"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "highlight-5",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "Hosted by 준구"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "highlight-5-sub",
                  "component": "Text",
                  "props": {
                    "tone": "secondary"
                  },
                  "children": [
                    "Superhost · 6 years hosting"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "highlight-learn",
                  "component": "Text",
                  "props": {
                    "tone": "secondary"
                  },
                  "children": [
                    "Learn more about summaries"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "translation",
          "items": [
            {
              "id": "translation-line",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Some info has been automatically translated."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "translation-show-original",
              "component": "Text",
              "props": {},
              "children": [
                "Show original"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "description",
          "items": [
            {
              "id": "description-first",
              "component": "Text",
              "props": {},
              "children": [
                "Inbyulgram | @stay_2572"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "description-show-more",
              "component": "Text",
              "props": {},
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "booking",
          "items": [
            {
              "id": "booking-price-card",
              "component": "PriceCard",
              "props": {
                "originalRate": "$500",
                "rate": "$440",
                "rateUnit": "night",
                "rating": "4.99",
                "reviewCount": "337 reviews",
                "checkIn": "2/6/2023",
                "checkOut": "2/11/2023",
                "guests": "1 guest",
                "lines": [
                  {
                    "id": "nights",
                    "label": "500 x 5 nights",
                    "amount": "$2,500"
                  },
                  {
                    "id": "discount",
                    "label": "Long stay discount",
                    "amount": "-$300",
                    "discount": true
                  },
                  {
                    "id": "cleaning",
                    "label": "Cleaning fee",
                    "amount": "$200"
                  },
                  {
                    "id": "service",
                    "label": "Service fee",
                    "amount": "$0"
                  }
                ],
                "note": "You won’t be charged yet",
                "totalLabel": "Total before taxes",
                "totalAmount": "$2,400",
                "reserveLabel": "Reserve",
                "href": "/booking"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "sleep-head",
          "items": [
            {
              "id": "sleep-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Where you'll sleep"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "sleep",
          "items": [
            {
              "id": "sleep-bed-1",
              "image": "11",
              "alt": "Bedroom 1 of the Gangneung-si home"
            },
            {
              "id": "sleep-bed-2",
              "image": "12",
              "alt": "Bedroom 2 of the Gangneung-si home"
            },
            {
              "id": "sleep-bed-1-name",
              "component": "Text",
              "props": {},
              "children": [
                "Bedroom 1"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "sleep-bed-2-name",
              "component": "Text",
              "props": {},
              "children": [
                "Bedroom 2"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "sleep-bed-1-info",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "1 queen bed"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "sleep-bed-2-info",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "1 queen bed"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-head",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "label": "Inspiration categories",
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": ""
                  },
                  {
                    "id": "arts-culture",
                    "label": "Arts & culture",
                    "content": ""
                  },
                  {
                    "id": "beach",
                    "label": "Beach",
                    "content": ""
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": ""
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": ""
                  },
                  {
                    "id": "things-to-do",
                    "label": "Things to do",
                    "content": ""
                  },
                  {
                    "id": "travel-tips",
                    "label": "Travel tips & inspiration",
                    "content": ""
                  },
                  {
                    "id": "airbnb-friendly",
                    "label": "Airbnb-friendly apartments",
                    "content": ""
                  }
                ]
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-list",
          "items": [
            {
              "id": "dest-1-city",
              "component": "Text",
              "props": {},
              "children": [
                "Washington"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-1-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-7-city",
              "component": "Text",
              "props": {},
              "children": [
                "Amsterdam"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-7-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Cabin rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-13-city",
              "component": "Text",
              "props": {},
              "children": [
                "Sacramento"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-13-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-2-city",
              "component": "Text",
              "props": {},
              "children": [
                "West Palm Beach"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-2-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Cottage rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-8-city",
              "component": "Text",
              "props": {},
              "children": [
                "St. Petersburg"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-8-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Vacation rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-14-city",
              "component": "Text",
              "props": {},
              "children": [
                "Jersey City"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-14-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-3-city",
              "component": "Text",
              "props": {},
              "children": [
                "Savannah"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-3-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Villa rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-9-city",
              "component": "Text",
              "props": {},
              "children": [
                "Las Vegas"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-9-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-15-city",
              "component": "Text",
              "props": {},
              "children": [
                "Broken Bow"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-15-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Cottage rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-4-city",
              "component": "Text",
              "props": {},
              "children": [
                "Manhattan"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-4-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Vacation rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-10-city",
              "component": "Text",
              "props": {},
              "children": [
                "Cartagena"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-10-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Villa rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-16-city",
              "component": "Text",
              "props": {},
              "children": [
                "Osaka"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-16-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-5-city",
              "component": "Text",
              "props": {},
              "children": [
                "Kansas City"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-5-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-11-city",
              "component": "Text",
              "props": {},
              "children": [
                "Milan"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-11-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Condo rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-17-city",
              "component": "Text",
              "props": {},
              "children": [
                "Sarasota"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-17-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-6-city",
              "component": "Text",
              "props": {},
              "children": [
                "Destin"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-6-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-12-city",
              "component": "Text",
              "props": {},
              "children": [
                "Pocono Mountains"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-12-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Monthly Rentals"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-more",
          "items": [
            {
              "id": "dest-show-more",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-support-h",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-1",
              "component": "Text",
              "props": {},
              "children": [
                "Help Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-2",
              "component": "Text",
              "props": {},
              "children": [
                "Get help with a safety issue"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-3",
              "component": "Text",
              "props": {},
              "children": [
                "AirCover"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-4",
              "component": "Text",
              "props": {},
              "children": [
                "Travel insurance"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-5",
              "component": "Text",
              "props": {},
              "children": [
                "Anti-discrimination"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-6",
              "component": "Text",
              "props": {},
              "children": [
                "Disability support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-7",
              "component": "Text",
              "props": {},
              "children": [
                "Cancellation options"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-8",
              "component": "Text",
              "props": {},
              "children": [
                "Report neighborhood concern"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-9",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-10",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-11",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-12",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-13",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-h",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-1",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your home"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-2",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your hotel"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-3",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your experience"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-4",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your service"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-5",
              "component": "Text",
              "props": {},
              "children": [
                "AirCover for Hosts"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-6",
              "component": "Text",
              "props": {},
              "children": [
                "Earnings Protection"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-7",
              "component": "Text",
              "props": {},
              "children": [
                "Hosting resources"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-8",
              "component": "Text",
              "props": {},
              "children": [
                "Community Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-9",
              "component": "Text",
              "props": {},
              "children": [
                "Hosting responsibly"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-10",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb-friendly apartments"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-11",
              "component": "Text",
              "props": {},
              "children": [
                "Join a free hosting class"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-12",
              "component": "Text",
              "props": {},
              "children": [
                "Find a co-host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-13",
              "component": "Text",
              "props": {},
              "children": [
                "Refer a host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-h",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-1",
              "component": "Text",
              "props": {},
              "children": [
                "2026 Summer Release"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-2",
              "component": "Text",
              "props": {},
              "children": [
                "Newsroom"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-3",
              "component": "Text",
              "props": {},
              "children": [
                "Careers"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-4",
              "component": "Text",
              "props": {},
              "children": [
                "Investors"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-5",
              "component": "Text",
              "props": {},
              "children": [
                "Gift cards"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-6",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb.org emergency stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-7",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-8",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-9",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-10",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-11",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-12",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-13",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-bar",
          "items": [
            {
              "id": "footer-legal",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-locale",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "English (US)"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-currency",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "₩ KRW"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "grid-template-columns": "minmax(0, 1fr) auto",
          "column-gap": "calc(var(--spacing) * 16)",
          "row-gap": "calc(var(--spacing) * 6)",
          "padding-inline": "calc(var(--spacing) * 20)",
          "margin-inline": "auto",
          "max-width": "calc(var(--spacing) * 360)"
        },
        "nav": {
          "grid-column": "1 / -1",
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "gap": "calc(var(--spacing) * 4)"
        },
        "topbar": {
          "grid-column": "1 / -1",
          "display": "grid",
          "grid-template-columns": "minmax(0, 1fr) auto auto",
          "column-gap": "calc(var(--spacing) * 4)",
          "align-items": "center"
        },
        "photos": {
          "grid-column": "1 / -1",
          "display": "grid",
          "grid-template-columns": "repeat(4, minmax(0, 1fr))",
          "grid-template-rows": "repeat(2, calc(var(--spacing) * 62))",
          "gap": "calc(var(--spacing) * 2)"
        },
        "photo-1": {
          "grid-column": "1 / span 2",
          "grid-row": "1 / span 2",
          "width": "100%",
          "height": "100%"
        },
        "photo-5": {
          "grid-column": "3",
          "grid-row": "1",
          "width": "100%",
          "height": "100%"
        },
        "photo-2": {
          "grid-column": "4",
          "grid-row": "1",
          "width": "100%",
          "height": "100%"
        },
        "photo-4": {
          "grid-column": "3",
          "grid-row": "2",
          "width": "100%",
          "height": "100%"
        },
        "photo-3": {
          "grid-column": "4",
          "grid-row": "2",
          "width": "100%",
          "height": "100%"
        },
        "title": {
          "grid-column": "1",
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 2)"
        },
        "favourite": {
          "grid-column": "1"
        },
        "highlights": {
          "grid-column": "1"
        },
        "translation": {
          "grid-column": "1",
          "display": "flex",
          "align-items": "center",
          "gap": "calc(var(--spacing) * 2)"
        },
        "description": {
          "grid-column": "1",
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 2)"
        },
        "booking": {
          "grid-column": "2",
          "grid-row": "4 / span 5",
          "align-self": "start"
        },
        "footer": {
          "display": "grid",
          "grid-template-columns": "repeat(3, minmax(0, 1fr))",
          "grid-template-rows": "repeat(14, auto)",
          "grid-auto-flow": "column",
          "column-gap": "calc(var(--spacing) * 6)",
          "row-gap": "calc(var(--spacing) * 2)",
          "grid-column": "1 / -1"
        },
        "footer-bar": {
          "grid-column": "1 / -1",
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "gap": "calc(var(--spacing) * 4)"
        },
        "sleep-head": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 4)",
          "grid-column": "1 / -1"
        },
        "sleep": {
          "display": "grid",
          "grid-template-columns": "repeat(2, minmax(0, 1fr))",
          "column-gap": "calc(var(--spacing) * 6)",
          "row-gap": "calc(var(--spacing) * 4)",
          "grid-column": "1 / -1"
        },
        "sleep-bed-1": {
          "width": "calc(var(--spacing) * 80)",
          "height": "calc(var(--spacing) * 53)",
          "grid-column": "1"
        },
        "sleep-bed-2": {
          "width": "calc(var(--spacing) * 80)",
          "height": "calc(var(--spacing) * 53)",
          "grid-column": "2"
        },
        "inspiration-head": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 4)",
          "grid-column": "1 / -1"
        },
        "inspiration-list": {
          "display": "grid",
          "grid-template-columns": "repeat(6, minmax(0, 1fr))",
          "grid-template-rows": "repeat(6, auto)",
          "grid-auto-flow": "column",
          "column-gap": "calc(var(--spacing) * 6)",
          "row-gap": "calc(var(--spacing) * 2)",
          "grid-column": "1 / -1"
        },
        "inspiration-more": {
          "display": "flex",
          "justify-content": "flex-end",
          "grid-column": "1 / -1"
        }
      },
      "media": []
    },
    {
      "name": "Booking",
      "path": "/booking",
      "title": "Confirm and pay",
      "evidence": "my-website/figma/Booking.png (Figma 2325:1704, saved desktop 1440) and Booking.layers.xml; copy read off the saved picture; sections per my-docs/specs/plan.md Booking table",
      "responsive": "Source is one 1440-wide desktop frame; the documents define no breakpoint, so the page is built at desktop width and compared at 1440",
      "sections": [
        {
          "id": "nav",
          "items": [
            {
              "id": "nav-logo",
              "image": "airbnb-logo-belo-2",
              "alt": "Airbnb"
            },
            {
              "id": "nav-host",
              "component": "Text",
              "props": {},
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "heading",
          "items": [
            {
              "id": "booking-h1",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title"
              },
              "children": [
                "Confirm and pay"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "step1",
          "items": [
            {
              "id": "step1-card",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "step1-title",
                  "component": "Text",
                  "props": {
                    "as": "h2"
                  },
                  "children": [
                    "1. Choose when to pay"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "step1-options",
                  "component": "RadioButton",
                  "bindings": {
                    "selected": {
                      "name": "paymentChoice",
                      "purpose": "the value of the payment option the traveller chose"
                    },
                    "onSelectedChange": {
                      "name": "handlePaymentChange",
                      "purpose": "stores the chosen payment option in page state"
                    },
                    "disabled": {
                      "name": "choiceLocked",
                      "purpose": "locks the group once Next has confirmed the choice"
                    }
                  },
                  "props": {
                    "orientation": "vertical",
                    "items": [
                      {
                        "value": "pay-now",
                        "label": "Pay $2,400 now"
                      },
                      {
                        "value": "pay-later",
                        "label": "Pay $0 now"
                      },
                      {
                        "value": "klarna",
                        "label": "Pay in 3 payments with Klarna"
                      }
                    ]
                  },
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "step1-helper-2",
                  "component": "Text",
                  "props": {
                    "tone": "secondary"
                  },
                  "children": [
                    "$2,400 charged on 13 Jan 2027. No extra fees."
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "step1-more-2",
                  "component": "Text",
                  "props": {
                    "tone": "secondary"
                  },
                  "children": [
                    "More info"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "step1-helper-3",
                  "component": "Text",
                  "props": {
                    "tone": "secondary"
                  },
                  "children": [
                    "3 payments of $800 each (0% APR). 18+, T&C apply. Credit subject to status."
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "step1-more-3",
                  "component": "Text",
                  "props": {
                    "tone": "secondary"
                  },
                  "children": [
                    "More info"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "step1-next",
                  "component": "Button",
                  "props": {
                    "variant": "dark"
                  },
                  "bindings": {
                    "disabled": {
                      "name": "nextDisabled",
                      "purpose": "no Next until one payment option is selected, and none after the choice is locked"
                    },
                    "onClick": {
                      "name": "handleNext",
                      "purpose": "confirms the selected payment option and locks the group"
                    }
                  },
                  "children": [
                    "Next"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "step2",
          "items": [
            {
              "id": "step2-card",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "step2-title",
                  "component": "Text",
                  "props": {
                    "as": "h2"
                  },
                  "children": [
                    "2. Add a payment method"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "step3",
          "items": [
            {
              "id": "step3-card",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "step3-title",
                  "component": "Text",
                  "props": {
                    "as": "h2"
                  },
                  "children": [
                    "3. Review your reservation"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "summary",
          "items": [
            {
              "id": "summary-tile",
              "component": "Tile",
              "props": {},
              "children": [
                {
                  "id": "summary-image",
                  "image": "1",
                  "alt": "Interior photo 1 of the Gangneung-si home"
                },
                {
                  "id": "summary-name",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "as": "p"
                  },
                  "children": [
                    "Kalani’s guesthouse TAHAA (Entire home in Gangneung-si, South Korea)"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-rating",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "4.99 (337 reviews)"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-favourite",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Guest favourite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-cancel-title",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Free cancellation"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-cancel-line",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Cancel before 21 January for a full refund."
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-policy",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Full policy"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-dates-label",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Dates"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-dates",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "2/6/2023 – 2/11/2023 (5 nights)"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-dates-change",
                  "component": "Button",
                  "props": {
                    "variant": "secondary",
                    "size": "s"
                  },
                  "bindings": {
                    "disabled": {
                      "name": "changeDisabled",
                      "purpose": "no dates or guests editor exists on this site, so Change stays disabled"
                    }
                  },
                  "children": [
                    "Change"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-guests-label",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Guests"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-guests",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "1 guest"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-guests-change",
                  "component": "Button",
                  "props": {
                    "variant": "secondary",
                    "size": "s"
                  },
                  "bindings": {
                    "disabled": {
                      "name": "changeDisabled",
                      "purpose": "no dates or guests editor exists on this site, so Change stays disabled"
                    }
                  },
                  "children": [
                    "Change"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-price-label",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Price details"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-price-line",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "$500 x 5 nights"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-price",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$2,500"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-discount-line",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Long stay discount"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-discount",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "-$300"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-cleaning-line",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Cleaning fee"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-cleaning",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$200"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-service-line",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Service fee"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-service",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$0"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-total",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "Total"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-total-price",
                  "component": "Text",
                  "props": {
                    "as": "p"
                  },
                  "children": [
                    "$2,400"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "summary-breakdown",
                  "component": "Text",
                  "props": {
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Price breakdown"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-head",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "label": "Inspiration categories",
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": ""
                  },
                  {
                    "id": "arts-culture",
                    "label": "Arts & culture",
                    "content": ""
                  },
                  {
                    "id": "beach",
                    "label": "Beach",
                    "content": ""
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": ""
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": ""
                  },
                  {
                    "id": "things-to-do",
                    "label": "Things to do",
                    "content": ""
                  },
                  {
                    "id": "travel-tips",
                    "label": "Travel tips & inspiration",
                    "content": ""
                  },
                  {
                    "id": "airbnb-friendly",
                    "label": "Airbnb-friendly apartments",
                    "content": ""
                  }
                ]
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-list",
          "items": [
            {
              "id": "dest-1-city",
              "component": "Text",
              "props": {},
              "children": [
                "Washington"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-1-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-7-city",
              "component": "Text",
              "props": {},
              "children": [
                "Amsterdam"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-7-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Cabin rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-13-city",
              "component": "Text",
              "props": {},
              "children": [
                "Sacramento"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-13-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-2-city",
              "component": "Text",
              "props": {},
              "children": [
                "West Palm Beach"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-2-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Cottage rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-8-city",
              "component": "Text",
              "props": {},
              "children": [
                "St. Petersburg"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-8-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Vacation rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-14-city",
              "component": "Text",
              "props": {},
              "children": [
                "Jersey City"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-14-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-3-city",
              "component": "Text",
              "props": {},
              "children": [
                "Savannah"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-3-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Villa rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-9-city",
              "component": "Text",
              "props": {},
              "children": [
                "Las Vegas"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-9-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-15-city",
              "component": "Text",
              "props": {},
              "children": [
                "Broken Bow"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-15-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Cottage rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-4-city",
              "component": "Text",
              "props": {},
              "children": [
                "Manhattan"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-4-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Vacation rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-10-city",
              "component": "Text",
              "props": {},
              "children": [
                "Cartagena"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-10-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Villa rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-16-city",
              "component": "Text",
              "props": {},
              "children": [
                "Osaka"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-16-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-5-city",
              "component": "Text",
              "props": {},
              "children": [
                "Kansas City"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-5-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-11-city",
              "component": "Text",
              "props": {},
              "children": [
                "Milan"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-11-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Condo rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-17-city",
              "component": "Text",
              "props": {},
              "children": [
                "Sarasota"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-17-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-6-city",
              "component": "Text",
              "props": {},
              "children": [
                "Destin"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-6-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "House rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-12-city",
              "component": "Text",
              "props": {},
              "children": [
                "Pocono Mountains"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-12-kind",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Monthly Rentals"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-more",
          "items": [
            {
              "id": "dest-show-more",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-support-h",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-1",
              "component": "Text",
              "props": {},
              "children": [
                "Help Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-2",
              "component": "Text",
              "props": {},
              "children": [
                "Get help with a safety issue"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-3",
              "component": "Text",
              "props": {},
              "children": [
                "AirCover"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-4",
              "component": "Text",
              "props": {},
              "children": [
                "Travel insurance"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-5",
              "component": "Text",
              "props": {},
              "children": [
                "Anti-discrimination"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-6",
              "component": "Text",
              "props": {},
              "children": [
                "Disability support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-7",
              "component": "Text",
              "props": {},
              "children": [
                "Cancellation options"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-8",
              "component": "Text",
              "props": {},
              "children": [
                "Report neighborhood concern"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-9",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-10",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-11",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-12",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-pad-13",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-h",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-1",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your home"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-2",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your hotel"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-3",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your experience"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-4",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb your service"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-5",
              "component": "Text",
              "props": {},
              "children": [
                "AirCover for Hosts"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-6",
              "component": "Text",
              "props": {},
              "children": [
                "Earnings Protection"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-7",
              "component": "Text",
              "props": {},
              "children": [
                "Hosting resources"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-8",
              "component": "Text",
              "props": {},
              "children": [
                "Community Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-9",
              "component": "Text",
              "props": {},
              "children": [
                "Hosting responsibly"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-10",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb-friendly apartments"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-11",
              "component": "Text",
              "props": {},
              "children": [
                "Join a free hosting class"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-12",
              "component": "Text",
              "props": {},
              "children": [
                "Find a co-host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-13",
              "component": "Text",
              "props": {},
              "children": [
                "Refer a host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-h",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-1",
              "component": "Text",
              "props": {},
              "children": [
                "2026 Summer Release"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-2",
              "component": "Text",
              "props": {},
              "children": [
                "Newsroom"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-3",
              "component": "Text",
              "props": {},
              "children": [
                "Careers"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-4",
              "component": "Text",
              "props": {},
              "children": [
                "Investors"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-5",
              "component": "Text",
              "props": {},
              "children": [
                "Gift cards"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-6",
              "component": "Text",
              "props": {},
              "children": [
                "Airbnb.org emergency stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-7",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-8",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-9",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-10",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-11",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-12",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-pad-13",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                ""
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-bar",
          "items": [
            {
              "id": "footer-legal",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-locale",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "English (US)"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-currency",
              "component": "Text",
              "props": {
                "tone": "secondary"
              },
              "children": [
                "₩ KRW"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "grid-template-columns": "minmax(0, 1fr) calc(var(--spacing) * 134) calc(var(--spacing) * 20) calc(var(--spacing) * 96) minmax(0, 1fr)",
          "row-gap": "calc(var(--spacing) * 6)",
          "padding-inline": "calc(var(--spacing) * 20)",
          "margin-inline": "auto",
          "max-width": "calc(var(--spacing) * 360)"
        },
        "nav": {
          "grid-column": "1 / -1",
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "gap": "calc(var(--spacing) * 4)"
        },
        "heading": {
          "grid-column": "2 / 5"
        },
        "step1": {
          "grid-column": "2",
          "grid-row": "3",
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 4)"
        },
        "step2": {
          "grid-column": "2",
          "grid-row": "4"
        },
        "step3": {
          "grid-column": "2",
          "grid-row": "5"
        },
        "summary": {
          "grid-column": "4",
          "grid-row": "3 / span 3",
          "align-self": "start"
        },
        "summary-image": {
          "width": "calc(var(--spacing) * 26)",
          "height": "calc(var(--spacing) * 26)"
        },
        "footer": {
          "display": "grid",
          "grid-template-columns": "repeat(3, minmax(0, 1fr))",
          "grid-template-rows": "repeat(14, auto)",
          "grid-auto-flow": "column",
          "column-gap": "calc(var(--spacing) * 6)",
          "row-gap": "calc(var(--spacing) * 2)",
          "grid-column": "1 / -1"
        },
        "footer-bar": {
          "grid-column": "1 / -1",
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "gap": "calc(var(--spacing) * 4)"
        },
        "inspiration-head": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 4)",
          "grid-column": "1 / -1"
        },
        "inspiration-list": {
          "display": "grid",
          "grid-template-columns": "repeat(6, minmax(0, 1fr))",
          "grid-template-rows": "repeat(6, auto)",
          "grid-auto-flow": "column",
          "column-gap": "calc(var(--spacing) * 6)",
          "row-gap": "calc(var(--spacing) * 2)",
          "grid-column": "1 / -1"
        },
        "inspiration-more": {
          "display": "flex",
          "justify-content": "flex-end",
          "grid-column": "1 / -1"
        }
      },
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | Three saved screens + layer files; sections/copy tables in my-docs/specs/plan.md; pictures 1–5, airbnb-logo-belo-2 and the eight gemini files in my-assets/images | One Search field stands in for the four-segment pill; tab panels empty; destination pairs and footer entries are Text | Q-02 picture mapping; Q-05 highlight titles only; Q-06 description first line only |
| Parts, public props, eligible scope and versions | catalog-cli: Text, Tile, Search, Tabs, Tag, RadioButton, Card all Status starter, full public API, hashes copied above; PriceCard Status approved_scope, reviewed 2026-12-09 (Default/Disabled/Focus/WithHref), hashes copied above | Reserve is Tile clickable (href rule) on the Home stay cards; the Listing booking panel's Reserve is the reviewed PriceCard's href link (Q-11); helper sentences as Text under the radio group; no Button/Link/Icon/IconButton used because every candidate had no outcome or no icon source | Q-01 leave missing icons out; Q-07 leave dead buttons out; Q-11 PriceCard href |
| Routes, events, and real/demo outcomes | spec FR-001/002/003/004: /, /listing, /booking; Home card → Listing, Reserve → Booking via href; radio group selects one; all data demo | Radio selection uses the native uncontrolled group, so no bindings are declared | Q-03 booking panel shows only legible lines; Q-04 dead links are plain Text |
| Layout tokens, viewports and responsive behavior | Source frames are 1440-wide desktop; tokens.css spacing variables only | Grid/flex layout with token gaps; no media queries because no breakpoint is defined in the documents | none needed |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | Icons the kit lacks (share, save, globe, menu, star, medal, social): leave out / export SVGs first / use add-close-search only. Impact: icon-only controls disappear or the plan waits for files | Leave the missing icons out (chosen in chat) | answered |
| Q-02 | Which my-assets pictures go where: gemini=8 Home cards + 1–5=Listing photos + one gemini=Booking summary + logo=nav / no pictures / logo only. Impact: which pages show pictures | gemini = 8 Home cards, 1–5 = Listing photos (chosen in chat) | answered |
| Q-03 | Listing booking panel numbers unreadable in the saved picture: legible lines only / student types numbers / labels without values. Impact: panel content | Only the legible lines (chosen in chat) | answered |
| Q-04 | Words that lead to no page (footer, Full policy, Price breakdown, Show more): plain Text / disabled Links / leave out. Impact: whether they look clickable | Plain Text (chosen in chat) | answered |
| Q-05 | Highlight description sentences unreadable: titles only / student types them / cut-off prefixes. Impact: highlight row content | Titles only (chosen in chat) | answered |
| Q-06 | Description paragraph unreadable: first line only / student types it / leave section out. Impact: description section content | First line only (chosen in chat) | answered |
| Q-07 | Buttons with no real outcome (Next, Change, Show all photos): leave out / keep with demo line / keep disabled. Impact: whether dead controls appear | Leave them out (chosen in chat) | answered |
| Q-08 | Hero service tabs look: keep text-only line Tabs / use the reviewed Tabs tile variant / replace with five ServiceTab parts (loses the tablist contract). Impact: hero appearance and keyboard behavior | Tile variant on kit Tabs (chosen in chat 2026-12-09) | answered |
| Q-09 | The four service exports of 2026-12-09 are photos wrapped in SVG (no vector paths): embed them in Tabs anyway (kit-forbidden) / tile look now and icons when vector exports arrive / wait for vector exports before this revision. Impact: whether the hero shows icons | Tile look now, icons later (chosen in chat 2026-12-09) | answered |
| Q-10 | The tile label is white but the live hero has no background and the page generator cannot set one (no background/z-index/object-fit in its CSS whitelist): hero stays line Tabs until a background mechanism exists / tile with dark labels via a Tabs revision 2 and a second ds:review / ship white-on-white. Impact: whether the live hero tab row is readable | Hero stays line Tabs for now (chosen in chat 2026-12-09) | answered |
| Q-11 | PriceCard's Reserve bar is a button with onReserve and no href, but page movement needs an href part and spec FR-002 needs Listing → Booking: give PriceCard an href prop (component revision 2 + a second ds:review) / keep revision 10's Card panel / PriceCard plus a duplicate Tile Reserve. Impact: which control moves to /booking | Give PriceCard an href (chosen in chat 2026-12-09) | answered |
| Q-12 | The saved 410px Listing picture cannot prove the price card's dates, guests line, fee rows and total, and the layer file collapses the card instance: copy the reviewed Storybook strings / student pastes them into my-docs/inbox / student types them in chat. Impact: PriceCard's required strings on the page | Storybook strings (chosen in chat 2026-12-09) | answered |
| Q-13 | rare-find.svg (the re-exported gem) sits in my-docs/inbox, which the AI may not move, and page pictures come only from my-assets/images: student drops it into my-assets and the kit sorts it / leave it in the inbox unused. Impact: whether the Booking rare-find bar gets its gem | Drop it in my-assets, sort later (chosen in chat 2026-12-09) | answered |
| Q-14 | The link sent for revision 12 (node 2325:2122) is a 40×16 frame named "Container:margin", not the Booking screen: keep Booking.png (2325:1704) as the evidence and compare source and delete the three stray files / re-save Booking.png from a new Booking link / keep both pictures. Impact: which picture the revision and the compare use | Keep Booking.png, drop the stray files (chosen in chat 2026-12-09) | answered |
| Q-15 | plan.md and spec.md say Next "opens step 2", but no document or screen gives step 2 any content and the page generator emits static sections: step 1 collapses to a title-only Card and step 2's title-only Card becomes the open step / nothing moves on screen, which replaces the old "opens step 2" decision / the student sends step 2's words or an open-step-2 screen for this revision. Impact: what the click shows | Step 1 collapses after Next (chosen in chat 2026-12-09) | answered |
| Q-16 | Figma shows Next at the bottom-right inside the step-1 Card, but part items take no layout keys: inside the Card at its left, recorded as a compare difference / its own section under the Card, right-aligned outside the Card's border. Impact: where the button sits | Inside the Card, left-aligned (chosen in chat 2026-12-09) | answered |
| Q-17 | The kit cannot hide the step-1 card's radio group and button (the generator accepts state bindings only on form sections, page CSS is layout-only, and Card/RadioButton/Button set display so `hidden` loses), and a Button may not navigate: lock the confirmed choice on Next (group and button become disabled) / gate only with no visible change / leave Next out again until the kit can show or hide sections / show the instructor. Impact: what revision 13 builds instead of the collapse | Lock the choice on Next (chosen in chat 2026-12-09) | answered |
| Q-18 | The three payment option labels and their two helper lines still carry £ amounts tied to the old total: $ amounts with the sentence tails verbatim from listing-copy.md ("Pay $2,400 now", "Pay $0 now", "Pay in 3 payments with Klarna", "$2,400 charged on 13 Jan 2027. No extra fees.", "3 payments of $800 each (0% APR). 18+, T&C apply, Credit subject to status.") / the student's three labels with both helper lines dropped / keep the £ lines. Impact: what the step-1 card says | $ amounts, keep the sentence tails (chosen in chat 2026-12-09) | answered |
| Q-19 | The summary's cancellation lines ("Cancel before 21 January for a full refund.") contradict the new 2023 dates: keep them exactly as the Figma screen shows / drop the three lines / the student gives new words. Impact: the cancellation block of the summary | Keep the screen copy (chosen in chat 2026-12-09) | answered |
| Q-20 | How the summary shows the aligned title: one line exactly as the student wrote it with the parentheses / two lines as Listing shows them / the name line only. Impact: the summary name line | One line with the parentheses (chosen in chat 2026-12-09) | answered |
| Q-21 | How the summary price block maps the aligned numbers: the full row mapping (Dates value with "(5 nights)", "$500 x 5 nights" / "$2,500", three new fee rows, Total "$2,400") / no new fee rows / the student pastes the final line list. Impact: the summary price rows | Full row mapping (chosen in chat 2026-12-09) | answered |
| Q-24 | The hero must show the four category tabs with their icons, but the glyphs are raster pictures (no part icon slot can carry them, Q-09) and the live hero cannot hold a background (Q-02/Q-10): page-level row of the five assigned glyph pictures plus five Text labels replacing the hero line Tabs / Tabs gains a picture-icon prop (component revision plus a new review) / keep the approved line Tabs / show the instructor. Impact: how the hero categories render on the live Home page | Page-level icon row (chosen in chat 2026-12-10) | answered |
| Q-25 | The label colour of the new hero icon row on the white hero: default text role, readable, recorded as a deviation from Figma's white-on-photo / keep Figma white, invisible until a hero background mechanism exists. Impact: whether the four labels are readable on the live page | Default text colour (chosen in chat 2026-12-10) | answered |
| Q-26 | How many tiles the hero row shows: the five Figma shows including All / only the four the student named (Homes, Hotels, Experience, Services). Impact: the hero row columns | Four tiles, drop All (chosen in chat 2026-12-10) | answered |
| Q-27 | The references contain Listing's "Where you'll sleep" block and the Inspiration block on Listing and Booking, which earlier revisions left out on purpose: restore them now (bedroom photos 11/12 with separate name and bed-info lines, and the Inspiration block copied verbatim from Home) / keep them left out. Impact: the lower sections of Listing and Booking | Restore them (chosen in chat 2026-12-10) | answered |
| Q-28 | The references show the Inspiration destination pairs and the three footer columns as plain text columns, while the pages wrap each in a bordered Card (revision 3-4 decision, made because the kit had no borderless grouping surface): drop the Card wrappers and lay the pairs out as a six-column column-major grid and the footer as three plain sections in the page grid / keep the bordered Cards. Impact: the lower-section look of all three pages | Drop the Card wrappers, plain columns (chosen in chat 2026-12-10) | answered |
| Q-29 | The Listing rating-breakdown strings are not legible in the saved reference and absent from the layer file: student pastes the exact lines / student sends the node link for the kit to read / leave the block out. Impact: whether Listing gets the rating bars | Leave it out (chosen in chat 2026-12-10) | answered |
| Q-30 | The Booking Change buttons have no possible outcome on this site: render them disabled / student defines an outcome / keep them out. Impact: the summary rows | Render disabled (chosen in chat 2026-12-10) | answered |
| Q-31 | The pink Rare-find banner has no approved plan and no node link: send the link / leave out / show the instructor. Impact: the Booking summary area | Leave it out (chosen in chat 2026-12-10) | answered |
