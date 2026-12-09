# Constitution

The rules every later step must follow. Written from `my-docs/inbox/brief.md` and the student's chat answers.

## Project

- Name: Airbnb Redesign
- In one sentence: A lodging site where a traveller searches for places to stay, reads the details of one stay, and confirms the booking. (from: chat answers — three screens Home / Listing Detail / Booking Confirmation, and "travellers looking for a place to stay and booking it")

## Audience

- Main users: Travellers who want to find a place to stay and book it. (from: chat answer)
- What they want to do: Search and browse stays, read what one stay offers, then choose a payment option and confirm the reservation. (from: chat answer "the full flow of the three screens")

## Principles

1. Every page serves the search → detail → booking flow. Nothing outside those three screens is built. (from: chat answer, three pages only)
2. Colors, sizes and fonts come only from the imported Figma tokens; nothing is made up or approximated. (from: kit rule and the approved `docs/plans/tokens.md` revision 1)
3. Words on the pages are the exact words on the Figma screens. (from: chat answer, and the saved screens in `my-website/figma/`)
4. Going to another page always uses a part with an `href` (Link, or a clickable Tile), never a Button. (from: kit rule)

## Voice and tone

- Warm and inviting, in short sentences, talking directly to the traveller: "Start Your Trip with Airbnb", "Handpicked homes with warm hospitality and flexible cancellation." (from: Home screen text layers 2324:471 and 2303:2598)

## Look and feel

- Figma file: SD3781-Airbnb-Redesign_MWK, `G5QjL9HRPShCKtUooB69dA` — screens Home `2302:2223`, Listing `2325:1252`, Booking `2325:1704`. Instructor kit: Airbnb UI Kit (Community), `PDTsGVr86a9PUtFcq95Jr4`.
- Mood words: clean, warm, easy to browse (from: chat answer; "warm" also appears in the Home copy "warm hospitality")
- Notes from the documents: main action color #FF385C, text #222222, secondary text #717171, links/info #004CC4, success #008A05, surfaces #FFFFFF, borders #DDDDDD and #D3D3D3 (all from the approved role plan). Corner radius 8px and 12px, spacing 4/8/16/24/32/48, type family "SF Pro" (from: the imported Figma layout values). `primary-hover`, `primary-active` and `warning` are placeholders with no design evidence, recorded in `docs/plans/tokens.md` revision 1.

## Out of scope

- Accounts and login, real payments, and host-side (hosting) features. (from: chat answer)
- The "Login" element that appears in the Booking screen's navigation is drawn as it looks in Figma, but it does not log anyone in. (from: chat answer)
- No real search service: the Home search and filters run only on the page's own demonstration data, if they are built at all. (from: chat answer)

## Kit rules

These come from the starter kit. Don't change them.

- Build pages from the kit's parts: unchanged starter parts, or parts you changed and checked with `pnpm ds:review`.
- Use only design tokens from Figma. No made-up colors, sizes or fonts.
- Never invent facts. If something is missing, ask.
