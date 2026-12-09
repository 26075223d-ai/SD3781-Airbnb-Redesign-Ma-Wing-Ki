---
kind: tokens
revision: 3
status: approved
source_url: https://www.figma.com/design/G5QjL9HRPShCKtUooB69dA/SD3781-Airbnb-Redesign_MWK?node-id=2325-1696&m=dev
palette_hash: 581499eff16112881c3415638a32042f7c082794dde84429bdf5a9c4fd295d2c
content_hash: 9de34d56f21c1605607b69f3bfa9d89afb98014ff49c5db7517f22cb3690d8a4
open_questions: 0
---
# Student color role proposal

색·글자 계획에는 부품 계획용 `source_kind`·`source_ref`를 추가하지 않는다. 머리말은 이 템플릿의 항목만 쓴다.

학생 Figma 파일/노드·조회 시점:
- `PDTsGVr86a9PUtFcq95Jr4` — Airbnb UI Kit (Community), instructor-provided. Node `232:1522` (Buttons board), read 2026-12-07 through the kit import command.
- `G5QjL9HRPShCKtUooB69dA` — SD3781-Airbnb-Redesign_MWK, student file. Nodes `2302:2223` (Home), `2325:1252` (Listing), `2325:1704` (Booking), read 2026-12-06 and 2026-12-07 through the same command.
- `G5QjL9HRPShCKtUooB69dA` node `2325:1696` (the PriceCard part), read 2026-12-09 through the same command. Its muted strings are bound to the Figma variable Neutral 08 #5E5E5E, which no role carried; revision 2 adds the `text-tertiary` role for it, bringing the mapped roles to 17.
- `G5QjL9HRPShCKtUooB69dA` node `2325:2031` (the dark button behind Button T005), read 2026-12-09 by the kit's prompt hook. Its fill is bound to the Figma variable Shade 02 #222222 and its label to Shade 01 #FFFFFF. Both primitives are already in the palette, so revision 3 imports no new color; it adds the one role that the dark fill needs, bringing the mapped roles to 18. `source_url` stays on the already validated node `2325:1696`, and the new row's node column stays on `2302:2223` — the import node of the primitive `shade-02`, which the `text` row already uses — because node `2325:2031` was read by the prompt hook but was never imported into the palette, and its two colors were already there. No new `pnpm ds:figma` import was needed or run.
- Palette now holds 16 color primitives. The first import removed the kit sample colors. `source_url` above points at the most recently imported node, as the validator requires.

역할 선택의 근거와 학생이 결정할 질문:
- Neither Figma file declares any semantic role, so every row below is an AI proposal that the student approved in chat.
- Neutral roles follow the kit's own lightness convention: bg = lightest neutral, border near 0.85, border-strong near 0.72, text-secondary near 0.45, text-disabled near 0.65.
- Status roles follow the kit's hue convention: danger 340-20 degrees, success 90-160 degrees, warning 30-65 degrees, info 190-255 degrees.
- Two rows have direct Figma evidence: `on-primary` (the label variable of Primary Buttons 238:2807 is Shade 01 #FFFFFF) and `info` (the imported variable named Link, #004CC4).
- Three rows have NO design evidence and are placeholders the student accepted: `primary-hover`, `primary-active`, `warning`.
- Three imported primitives are deliberately left unmapped: the fills quaternary #F7F7F7 and the fills tertiary #F2F2F2, which are light grays that could serve as a page background if the student later prefers gray over white, and `shade-02-5`, which arrived without its alpha value and so is not usable as an overlay. Primitive names in the table use the sanitized form the validator prints, for example `grays-black` for the Figma variable Grays/Black.
- Revision 3 adds exactly one role, `surface-inverse`, for the dark Button variant of node 2325:2031. Figma declares no semantic role there, only the primitive Shade 02, so the row is an AI proposal that the student chose in chat. No existing role means "a dark fill": `text` is a body-copy role, and `primary-hover` is the placeholder recorded above, so borrowing either would tie this button to an unrelated role and would silently change it if that role is ever corrected.
- The contrast table below checks text roles on `bg`, `surface` and `surface-raised` only, so `surface-inverse` adds no row and changes none. The label that sits on it is `on-primary` #FFFFFF, which measures 15.91:1 on #222222 — the very pair the table already lists as on-primary over primary-hover.

Figma에 이미 선언된 semantic 역할은 아래 표에 중복 지정하지 않는다.表의 primitive 이름과 값은 학생 토큰 계산 결과(`src/tokens/tokens.css`)에서 가져왔다. 같은 primitive를 여러 역할에 쓰는 경우 각각 근거를 적었다. 노드 칸에는 가져온 Figma 노드 번호를 적었고, 변수 id는 적지 않았다.

<!-- token-mappings:start -->
| Role | Student primitive | Imported Figma node | Raw value | Basis |
|---|---|---|---|---|
| bg | shade-01 | 2302:2223 | #FFFFFF | AI proposal, student approved: lightest neutral in the palette, per the kit convention for bg. No Figma semantic declaration exists. |
| surface | shade-01 | 2302:2223 | #FFFFFF | AI proposal, student approved: cards and panels sit on white; the palette has no second surface level. |
| surface-raised | shade-01 | 2302:2223 | #FFFFFF | AI proposal, student approved: no neutral is lighter than bg, so raised equals bg and elevation comes from --shadow-md and --shadow-lg. |
| surface-inverse | shade-02 | 2302:2223 | #222222 | AI proposal, student approved 2026-12-09 in revision 3: the dark Button variant of node 2325:2031 fills with the Figma variable Shade 02 #222222 and no existing role means a dark fill, so it gets its own role instead of borrowing text or the primary-hover placeholder. The node column is the import node of the primitive shade-02, the same one the text row uses; the design evidence is node 2325:2031. The primitive already exists, so no new color is imported. One use: the background of the dark Button variant. |
| border | neutral-03 | 2302:2223 | #DDDDDD | AI proposal, student approved: lightness 0.867, the closest available value to the convention 0.85. |
| border-strong | neutral-04 | 2302:2223 | #D3D3D3 | AI proposal, student approved: lightness 0.827, the closest available value to the convention 0.72; the next step #717171 is far too dark for a border. |
| text | shade-02 | 2302:2223 | #222222 | AI proposal, student approved: darkest non-pure-black neutral for body copy; grays-black is deliberately left unmapped. |
| text-secondary | neutral-07 | 2302:2223 | #717171 | AI proposal, student approved: lightness 0.443, which matches the convention 0.45. |
| text-tertiary | neutral-08 | 2325:1696 | #5E5E5E | AI proposal, student approved 2026-12-09: the muted strings of node 2325:1696 ("You won't be charged yet", 2/6/2023, 2/11/2023, "1 guest", "337 reviews") are bound to the Figma variable Neutral 08 #5E5E5E. Lightness 0.365 sits between text (0.133) and text-secondary (0.443), so it gets its own role instead of borrowing one; added in revision 2. |
| text-disabled | neutral-04 | 2302:2223 | #D3D3D3 | AI proposal, student approved: lightness 0.827, the closest available value to the convention 0.65; disabled text is exempt from contrast. |
| primary | primary-02 | 2302:2223 | #FF385C | The Figma variable is named Primary 02 and is the brand color of the redesign. |
| primary-hover | shade-02 | 2302:2223 | #222222 | PLACEHOLDER with no design evidence: in Figma the Primary Button hover fill is the gradient token --gradient-primary-buttons-1, and the palette holds no darker pink. The student accepted this placeholder in chat. |
| primary-active | grays-black | 2325:1704 | #000000 | PLACEHOLDER with no design evidence: the pressed fill is also a gradient in Figma. The student accepted this placeholder in chat. |
| on-primary | shade-01 | 2302:2223 | #FFFFFF | Figma evidence: the only color variable on Primary Buttons 238:2807 is Shade 01 #FFFFFF and it is the button label. Contrast is about 3.9:1 and stays as designed, because colors are never adjusted automatically. |
| danger | primary-02 | 2302:2223 | #FF385C | AI proposal, student approved: hue about 350 degrees, inside the kit danger range 340-20; the palette has no other red. Shares the primitive with primary, which is why both reasons are written out. |
| success | discounts | 2325:1252 | #008A05 | AI proposal, student approved: the only green in the palette, hue about 121 degrees, inside the success range 90-160. |
| warning | primary-02 | 2302:2223 | #FF385C | PLACEHOLDER with no design evidence: the palette has no yellow or orange, so nothing falls in the kit warning range 30-65 and warning shares the danger color. The student accepted this in chat. |
| info | link | 232:1522 | #004CC4 | Figma evidence: imported variable named Link, the only blue in the palette, hue about 216 degrees, inside the info range 190-255. |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-tertiary | bg | 6.48:1 | pass |
| text-tertiary | surface | 6.48:1 | pass |
| text-tertiary | surface-raised | 6.48:1 | pass |
| text-disabled | bg | 1.50:1 | disabled (exempt) |
| text-disabled | surface | 1.50:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.50:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 15.91:1 | pass |
| on-primary | primary-active | 21.00:1 | pass |
| danger | bg | 3.52:1 | warning |
| danger | surface | 3.52:1 | warning |
| warning | bg | 3.52:1 | warning |
| warning | surface | 3.52:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 7.42:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## 학생 검토

- 질문에 대한 학생 결정과 선택 이유:
- Q: The palette has no exact color for primary-hover, primary-active, warning and info — where should those four roles get their color? → A: The student first sent the instructor Airbnb UI Kit Buttons board (232:1522). That import supplied the variable Link #004CC4 for info and showed that the Primary Button hover and pressed fills are gradients rather than solid colors. The student then chose to fill every remaining role from the already imported palette instead of staying blocked. (chosen in chat)
- Q: Use these 16 roles, or change some? → A: "Use these roles" — all 16 rows exactly as proposed, including the three placeholders primary-hover #222222, primary-active #000000 and warning #FF385C. (AI proposal, chosen in chat)
- Q (revision 2, 2026-12-09): The muted strings of node 2325:1696 are #5E5E5E = primitive neutral-08 and no role carries that value — add a new role, borrow --color-text-secondary (a design change), or leave the strings out? → A: add the new role --color-text-tertiary mapped to neutral-08, through this revision 2. (AI proposal, chosen in chat)
- Q (revision 3, 2026-12-09): The dark Button fill of node 2325:2031 is #222222 = primitive shade-02 and no role means a dark fill — add a new role, borrow --color-primary-hover, borrow --color-text, or add a strictly paired second role for the label? → A: add the new role --color-surface-inverse mapped to shade-02 and keep the existing --color-on-primary for the label, through this revision 3. (AI proposal, chosen in chat)
- Revision 3 is a prerequisite for the Button dark variant: `docs/plans/components/Button.md` may reference --color-surface-inverse only after this plan is approved and applied, because guard G13 fails on a variable that `src/tokens/tokens.css` does not define.
- Consequences the student accepted, recorded so they stay visible: primary button hover and pressed will not look like the Figma gradients, so the compare step will show a difference on primary buttons; warning and danger are the same color, so any warning UI reads like an error; on-primary on primary measures about 3.9:1 and is left as designed.
- `pnpm ds:apply-token-plan --prepare`로 대비표와 해시를 고정한다. 이 명령은 승인하지 않는다.
- 학생이 승인을 고른 뒤에만 AI가 `status: approved` 한 줄을 쓰고 `pnpm ds:apply-token-plan`을 실행한다. AI는 스스로 승인하지 않는다.
- open_questions is 0 because the student answered every row in chat. Nothing here was self-approved, and no question was removed without an answer.
