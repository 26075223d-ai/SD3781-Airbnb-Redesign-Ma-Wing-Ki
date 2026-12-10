# Tasks

Made from `plan.md`. Keep the order. Ask the AI to tick a box when the step is finished.

## Before you start

- [x] T001 Answer every open question. Ask the AI: "Are there any open questions left?" — done 2026-12-10: all plan questions Q-01..Q-31 answered in chat; every plan reports open_questions: 0. Items left out by decision (T004, T006, rating bars) are recorded choices, not open questions.

## Design system

- [x] T002 Bring in your Figma colors and text styles: done on 2026-12-07. 16 color primitives were imported from the three screens and from the instructor's Buttons board, and all 16 color roles were approved in `docs/plans/tokens.md` revision 1. Text styles were imported but the starter text defaults were kept, so no typography plan is needed.
- [x] T003 Build the Tabs icon slot from the approved component plan, then run `pnpm ds:review Tabs` yourself. (agreed in chat 2026-12-08) — done: icon slot built from Tabs plan revision 1, play-robustness fix in revision 2; student review recorded (approved_scope, Wingki, 2026-12-10); gem visible in all five tile views on the production Storybook.
- [ ] T004 Build the Tile pink variant from the approved component plan, then run `pnpm ds:review Tile` yourself. (agreed in chat 2026-12-08)
- [x] T005 Build the Button dark variant from the approved component plan, then run `pnpm ds:review Button` yourself. (agreed in chat 2026-12-08) — done on 2026-12-09: built from the approved `docs/plans/components/Button.md` revision 1 (`variant="dark"`, Figma node 2325:2031, one new role `--color-surface-inverse` from tokens revision 3); ai:check, ai:verify, typecheck and ds:guard ran with 0 errors, and the student reviewed it with `ds:review Button` (approved_scope, dark variant in scope).
- [ ] T006 Build the Notification pink banner variant from the approved component plan, then run `pnpm ds:review Notification` yourself. (agreed in chat 2026-12-08)

## Website

- [x] T010 Ask the AI to make your website. Answer its choices, read its short summary and choose Approve. — done: page plan approved through revision 20 (Q-01..Q-31 answered in chat).
- [x] T011 After you approve, the AI makes every page and fills it in (choose Yes, allow once). — done: Home/Listing/Booking reconciled to revision 20 with PAGE_SLOT events filled; ai:check-page x3, typecheck, ds:guard and web:build all passed.
- [x] T012 Ask the AI to open your site, then check each page in the browser. — done: pages checked in the browser by the student; production live at https://airbnb-redesign-mwk.vercel.app/ with /, /listing and /booking returning 200 anonymously.
