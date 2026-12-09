---
kind: component
component: PriceCard
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/G5QjL9HRPShCKtUooB69dA/SD3781-Airbnb-Redesign_MWK?node-id=2325-1696&m=dev
facts_complete: true
open_questions: 0
---

# PriceCard 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node `2325:1696`("Card", 373×532)에서 새 부품 `PriceCard`를 만든다. 예약 가격 요약 카드: 취소선 원래가 + 할인가/night, 별점 행, CHECK-IN/CHECKOUT/GUESTS 박스, gradient "Reserve" 버튼, 안내 문구, 수수료 4행, 구분선, 총액. 상태 1개.
- revision 2 요청(2026-12-09 채팅): Listing 페이지가 이 부품의 Reserve bar로 `/booking`으로 이동해야 한다(kit 페이지 규칙: 페이지 간 이동은 href를 가진 부품만). `href?: string` prop을 추가하고, href가 있으면 Reserve bar를 `<a>`로 렌더(같은 클래스·시각·포커스 링·testid), 없으면 revision 1의 `<button>`+`onReserve` 동작을 그대로 유지. 시각·토큰·SVG·배치 변경 없음.
- 읽은 공통 규칙: `docs/ai/work-card.md` v1 — §1, §2, §3, §4, §6, §7. 읽지 않음: `docs/ai-component-workflow.md`, `docs/ai-design-system-spec.md`, `.claude/rules/*`(work-card §7 details-only, 미해결 질문 없음).
- 읽은 스펙: 승인된 `docs/plans/tokens.md` revision 2(2026-12-09 승인·적용, `--color-text-tertiary` 추가), `src/tokens/tokens.css`(primitive 25 · layout 88 · semantic 17, `--gradient-card-1` 포함).
- Figma 파일·노드·조회 시점·캐시 여부: `G5QjL9HRPShCKtUooB69dA` node `2325:1696`, 2026-12-09 prompt-hook 사전 분석. 사실 파일 `node_modules/.cache/ds-figma/facts-G5QjL9HRPShCKtUooB69dA-2325-1696.md` + 잘린 나머지 `facts-…-2325-1696-2325-1696.tsx`(사실 파일이 지정한 continuation). SVG 5개는 사실 파일 지시대로 실행 중인 Figma desktop에서 curl로 받아 `.qwen/tmp/card-svg/`에 보관(구현 후 삭제). `node scripts/figma-tokens.mjs "<link&sublayer>"` 실행 결과: Added none · Changed none · Kept 44, `Gradient converted: --gradient-card-1 ← Card`. `ctx-*.json`, `.ds/*.json`, 다른 부품 계획은 읽지 않음.
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css`(2026-12-09 apply 후), starter 부품 `Button.css`(focus 링 관례), `Card.tsx` 존재 확인(starter 이름 "Card" 선점 → 새 이름 PriceCard).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma 레이어명 "Card"(kit starter `Card`와 충돌), 내용 = 예약 가격 요약 + Reserve 컨트롤 | 예약 흐름의 가격 요약 카드. 데이터(가격·날짜·행)를 prop으로 받는 데이터 카드 | 확정: 이름 PriceCard (2026-12-09) |
| 누를 수 있는 영역 | gradient 레이어 `I2325:1696;238:2418`(325×56, radius 8, "Reserve" 라벨) | 그 bar만 실제 `<button type="button">`. 나머지 패널은 클릭 불가 | 확정: button + callback |
| 클릭/선택/열림 동작 | Figma에 이동·패널 근거 없음 | 클릭은 소비자의 `onReserve` 콜백만 호출. navigation·내부 상태 없음 | 확정 |
| 페이지 이동(href) | Figma에 이동 근거 없음. kit 페이지 규칙만 존재(href 부품만 이동) | revision 2: `href` prop이 있으면 Reserve bar는 `<a href>`(browser 기본 navigation), `onReserve`·`reserveDisabled`는 무시. 시각·링 동일 | 확정: href prop (2026-12-09, Q-09) |
| 키보드·포커스 범위 | Figma에 focus 시각 없음. kit 관례 `Button.css:49-51` | Reserve 버튼이 단일 포커스 스톱. 링 = kit 관례(2px `--color-primary`, offset 2). Space/Enter 네이티브 | 확정(관례 재사용) |
| disabled 동작 | Figma에 disabled 없음 | 네이티브 `reserveDisabled` prop → native disabled, 콜백 미호출, 시각 변화 없음(work-card §4) | 확정(관례) |
| 내부 배치 | 사실 파일이 전부 absolute 좌표(373×532 패널 위 top/left) | absolute 배치를 그대로 유지(측정값 보존·검증 용이). flow 재구성은 드리프트 위험 | AI 해석(승인 절차로 확정) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: starter `Card`(일반 컨테이너, 가격 요약·Reserve 없음), `Tile`(선택 가능 패널, 버튼 내장 없음). 둘 다 이 디자인(수수료 행 + gradient reserve + 취소선 가격)을 표현 못 함. 페이지에서는 아직 어느 쪽도 이 영역을 쓰지 않는다(Booking summary는 starter 부품 조합).
- 기존 props·stories에서 확인한 지원 범위: `Card`/`Tile` 소스 확인 결과 아이콘·gradient·행 데이터 API 없음.
- 기존 원본 수정 또는 새 부품이 필요한 이유: 공유 부품을 고치면 모든 사용처에 영향 + 각자의 계획·리뷰가 필요하고 학생이 요청하지 않음. 새 부품으로 만든다.
- 변경할 파일: revision 1에서 `src/components/PriceCard/PriceCard.tsx`, `PriceCard.css`, `PriceCard.stories.tsx` 신규. revision 2에서 같은 세 파일 수정(href prop·anchor 렌더·`text-decoration: none`·WithHref story). 다른 기존 파일 수정 없음.
- 승인된 변경에서 영향받는 기존 사용처: 없음(신규 부품). revision 2도 현재 소비자가 없어(페이지 미사용) 영향 없음.
- 이름 근거: starter `Card` 선점 → `PriceCard`(학생 확정). 클래스 `ds-price-card*`, testid `ds-pricecard`.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| 없음 (하위 레이어는 모두 plain frame/text/gradient) | — | 없음(변형 축 없음, 상태 1개) | 2325:1696 | none — 패널·박스·gradient bar·행 전부 이 부품 안에서 그림 | confirmed |

- Confirmed absence of nested instances and evidence: 사실 파일의 "Inner layers (drawn inside this part, not nested parts): gradient (I2325:1696;238:2418)" 명시 + base code의 하위 레이어가 전부 div/p/img(=복사할 SVG)이고 어떤 kit 부품명과도 일치하지 않음. SVG 5개는 kit `Icon`(이름 고정)으로 못 그리므로 이 부품 안에서 Figma SVG 그대로 그림(work-card §4 기록 방식).

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `2325:1696` Card 373×532 (base, 유일) | 사실 파일 + continuation tsx | 지속 상태 없음. 이벤트는 Reserve click 하나 | 부품 전체 | 기준 상태 = 이 행 | SVG 5개(line16, star1, ellipse16, rectangle2, line17) | 아래 §6/§8 | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: Reserve `<button>` 전체(325×56 bar). kit 관례 재사용, 새 링 없음.
- Figma에 실제로 없는 상태·조합: hover, pressed, focus, disabled, 선택/열림, 두 번째 size, 변형 축, gradient 01/02/03 값(Figma 미전송 — card gradient만 토큰화됨).
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음. 사실 파일 잘린 부분은 kit가 지정한 continuation tsx로 완독. SVG 5개 curl 성공(248/900/230/480/238 bytes).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 패널 배경 | `bg-white`, 변수 Shade 01 | `shade-01` | `--color-surface-raised` | `rgb(255 255 255)` | 값 일치 · 역할 확정 | 그림자+테두리를 가진 떠 있는 패널 = token 계획의 surface-raised 역할(학생 확정) |
| 패널 테두리 | `#DDDDDD`, 변수 Neutral 03 | `neutral-03` | `--color-border` | `rgb(221 221 221)` | 값 일치 · 역할 일치 | — |
| Reserve 라벨 | `#FFFFFF`, 변수 Shade 01 | `shade-01` | `--color-on-primary` | `rgb(255 255 255)` | 값 일치 · 역할 확정 | gradient 면 위 텍스트 = on-primary(학생 확정) |
| Reserve 배경 | gradient (Figma 값 그대로) | — | `--gradient-card-1` | `background-image: var(--gradient-card-1)` | 값 일치 | kit가 변환한 토큰만 사용, 직접 gradient·color-mix 금지 |
| 본문·가격 텍스트 | `#222222`, 변수 Shade 02 | `shade-02` | `--color-text` | `rgb(34 34 34)` | 값 일치 · 역할 일치 | 같은 값 후보 2개 중 ink 역할 |
| 별·구분 dot fill | `#222222` (SVG fill) | `shade-02` | `--color-text` | `rgb(34 34 34)` | 값 일치 · 역할 확정 | 정적 글리프 = ink. `--color-primary-hover`는 hover 배경 역할이라 부적합(학생 확정) |
| muted 텍스트 5곳 | `#5E5E5E`, 변수 Neutral 08 | `neutral-08` | `--color-text-tertiary` | `rgb(94 94 94)` | 값 일치 · 역할 확정 | token 계획 revision 2로 신설(학생 승인 2026-12-09) |
| 취소선 가격 텍스트 | `#717171`, 변수 Neutral 07 | `neutral-07` | `--color-text-secondary` | `rgb(113 113 113)` | 값 일치 · 역할 확정 | — |
| 박스 outline·취소선 stroke | `#717171` (SVG stroke / border) | `neutral-07` | `--color-text-secondary` | `rgb(113 113 113)` | 값 일치 · 역할은 학생 승인 예외 | 텍스트 역할인 토큰을 outline에 쓰는 one-off 매핑을 학생이 승인(2026-12-09). 새 토큰 없음 |
| 할인액 `-$300` | `#008A05`, 변수 Discounts | `discounts` | `--color-success` | `rgb(0 138 5)` | 값 일치 · 역할 일치 | — |
| 구분선 line17 stroke | `#DDDDDD` (SVG stroke) | `neutral-03` | `--color-border` | `rgb(221 221 221)` | 값 일치 · 역할 일치 | — |
| 패널 그림자 | Elevation 03 = 0 6 16 `#0000001F` | — | `--shadow-elevation-03` | `0px 6px 16px 0px rgba(0 0 0 / 0.12)` | 값 일치 · 학생 확정 | MCP의 다른 읽기(0 6 8, 12%)는 토큰이 없어 사용하지 않음(학생 확정) |

Layout 토큰 대응: 모든 크기·오프셋은 측정 px ÷ 4 = `calc(var(--spacing) * N)`. 주요 값: 패널 373×532 → `*93.25`/`*133`, radius 12 → `--radius-corner-medium`, 테두리 `--border-width-thin`, Reserve bar 325×56 → `*81.25`/`*14` · radius 8 → `--radius-var-sds-size-radius-200` · padding 24/16 → `*6`/`*4`, 날짜 박스 162.5/163×56 → `*40.625`/`*40.75`/`*14`, guests 박스 325×56 → `*81.25`/`*14`, 행 top 317/352/387/422 → `*79.25`/`*88`/`*96.75`/`*105.5`, 구분선 top 465 → `*116.25`, 총액 top 489 → `*122.25`, 좌측 여백 24/36 → `*6`/`*9`. 나머지 left/top도 같은 규칙으로 CSS에 나열하고 §10 측정으로 전수 대조한다. SVG 5개는 자기 width/height attribute와 viewBox를 그대로 유지(geometry 보존).

Text style 대응(사실 파일 Text styles → import된 토큰): 22px/590 → `--font-type-header-22pt-semibold` + `--text-type-header-22pt-semibold` + `--font-weight-type-header-22pt-semibold` + `--tracking-type-header-22pt-semibold`. 16px/400 → `…-body-copy-16pt-regular` 계열. 16px/590 → `…-16pt-semibold` 계열. 14px/400 → `…-14pt-regular` 계열. 10px/590 → `…-mirco-text-10pt-semibold` 계열. line-height는 사실 파일 base code의 `leading-[normal]`을 따라 `--leading-normal`(style 메타데이터의 lineHeight 100과 충돌 시 emitted code 우선 — ServiceTab과 같은 규칙). 수수료 행 밑줄 = `text-decoration-line: underline`(사실 파일 underline 클래스).

- 컴포넌트 fill과 Figma 부모 배경 구분: 패널 `--color-surface-raised`와 Reserve bar의 gradient 토큰이 부품 fill 전부. 부모(Booking 화면) 배경은 노드에 없어 Storybook 캔버스는 기본(밝은) 캔버스를 쓴다 — 패널이 밝은 색이라 어두운 캔버스가 필요 없음.
- 신규 token: `--color-text-tertiary`(token 계획 revision 2, 승인·적용 완료)와 `--gradient-card-1`(kit 변환). 그 외 신규 없음.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `line16` | localhost `e6574d04…svg`, `.qwen/tmp/card-svg/line16.svg` | 57×2, `<line y1=1 x2=57 y2=1>` stroke-width 2, stroke `#717171` → `--color-text-secondary` | base 유일 | 없음(상태 1개) | 확정 |
| `star1` | `3d8240b0…svg` | 13.9913×13.3556, star path fill `#222222` → `--color-text` | base | 없음 | 확정 |
| `ellipse16` | `2203da41…svg` | 2×2, circle r1 fill `#222222` → `--color-text` | base | 없음 | 확정 |
| `rectangle2` | `f06615db…svg` | 325×56, mask + path stroke-width 2 stroke `#717171` → `--color-text-secondary`(학생 승인 매핑) | base | 없음 | 확정 |
| `line17` | `285ec6ec…svg` | 325×1, line stroke `#DDDDDD` → `--color-border` | base | 없음 | 확정 |

모두 Figma 벡터 그대로 inline SVG로 복사(viewBox·stroke·mask 보존, 색만 currentColor + 클래스 색으로 치환). 학생 asset 아님 → `my-assets/icons/` 이동 없음. multicolor flattening·placeholder·`img src` SVG 문자열 없음.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `originalRate`, `rate`, `rateUnit` | 취소선 $500 / $440 / "night" | 필수 string | rate 블록 렌더 | — | 확정(사실) |
| `rating`, `reviewCount` | 4.99 / "337 reviews" | 필수 string | 별점 행 렌더 | — | 확정(사실) |
| `checkIn`, `checkOut`, `guests` | 2/6/2023 · 2/11/2023 · "1 guest" | 필수 string | 날짜·guests 박스 렌더 | — | 확정(사실) |
| `lines` | 수수료 4행(라벨+금액, 할인 행 tone) | 필수 `{ id, label, amount, discount?: boolean }[]` | 행 렌더. `discount` 행 금액만 `--color-success` | — | 확정(사실) |
| `note` | "You won't be charged yet" | 필수 string | 안내 문구 | — | 확정(사실) |
| `totalLabel`, `totalAmount` | "Total before taxes" / "$2,400" | 필수 string | 총액 행 | — | 확정(사실) |
| `reserveLabel` | "Reserve" | 필수 string | 버튼 라벨(접근 이름) | — | 확정(사실) |
| `onReserve` | Reserve 클릭 | 선택 `(e: MouseEvent<HTMLButtonElement>) => void` | 클릭 1회 호출. navigation·상태 없음 | Space/Enter 네이티브 | 확정 |
| `reserveDisabled` | work-card §4 | 선택 boolean 기본 false | native disabled, 콜백 미호출, 시각 변화 없음 | Tab 순서 제외 | 확정(관례) |
| `href` | kit 페이지 규칙(이동은 href 부품) + 학생 결정 2026-12-09 | 선택 string 기본 없음 | 있으면 Reserve bar를 `<a class="ds-price-card__reserve" href>`로 렌더(같은 testid·시각·링), browser 기본 navigation. `onReserve` 미호출, `reserveDisabled` 무시 | Tab 1회 진입, Space/Enter 네이티브 | 확정(Q-09) |
| `ref` | kit 관례 | `Ref<HTMLDivElement>` | root로 전달 | — | 확정(관례) |

- root: `<div class="ds-price-card" data-testid="ds-pricecard">`. Reserve만 `<button class="ds-price-card__reserve" data-testid="ds-pricecard-reserve">`.
- 만들지 않는 API: `variant`, `size`, `tone`, `className`, 행 추가/삭제 시각 prop 등 근거 없는 prop 금지. `href`는 revision 1에서는 근거 없어 금지였으나, revision 2에서 학생 결정(Q-09)으로 추가.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 부품 이름 — Figma "Card"는 starter 선점 | PriceCard / ReserveCard / BookingSummary | PriceCard | closed |
| Q-02 | Reserve 클릭 동작 | button+callback / `<a href>` / 정적 | button+callback | closed |
| Q-03 | #5E5E5E muted 텍스트 역할 — 같은 값 역할 없음 | 새 역할 --color-text-tertiary(token 계획 rev2) / --color-text-secondary(디자인 변경) / 문자열 배제 | 새 역할 | closed |
| Q-04 | #717171 outline 역할 — 같은 값 후보가 텍스트 역할뿐 | --color-text-secondary one-off 승인 / 새 border 역할(token 계획) / outline 미렌더 | one-off 승인 | closed |
| Q-05 | 패널 흰 배경 역할 — 같은 값 후보 3개 | surface-raised / surface / bg | surface-raised | closed |
| Q-06 | 그림자 — 읽기 2개(토큰 있는 Elevation 03 vs 토큰 없는 8px) | --shadow-elevation-03 / 그림자 없음 | --shadow-elevation-03 | closed |
| Q-07 | Reserve 라벨 흰색 역할 — 같은 값 후보 3개 | on-primary / surface / bg | on-primary | closed |
| Q-08 | 별·dot #222222 fill 역할 — 같은 값 후보 2개 | --color-text / --color-primary-hover | --color-text | closed |
| Q-09 | Reserve bar로 페이지 이동 — revision 1의 Q-02(button+callback)와 kit 페이지 규칙(href 부품만 이동) 충돌 | `href` prop 추가(anchor) / button+callback 유지 / 페이지에 Tile 중복 | `href` prop 추가(anchor) | closed(2026-12-09 채팅, Q-02 결정 대체) |

모두 채팅에서 학생 선택(2026-12-09). Q-03은 token 계획 revision 2로 이행 완료. Q-09는 2026-12-09 페이지 계획 채팅에서 선택(revision 2 사유). `open_questions: 0`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 패널· Reserve bar·박스 치수 | 373×532 / 325×56 / 162.5·163×56 / 325×56, radius 12·8, 테두리 1px | computed style + getBoundingClientRect 전수 대조 | 미수행 |
| 색·alpha | §6 표의 해석 값 그대로(gradient는 background-image가 var 해결됨) | computed style 대조 | 미수행 |
| SVG geometry | path/line/circle·stroke-width·mask가 원본 SVG와 문자열 동일 | DOM 대조 | 미수행 |
| 텍스트 | 22/16/14/10px · weight 590/400 · 밑줄 행 · muted 5곳 color | computed style 대조 | 미수행 |
| Reserve 기능 | click → onReserve 1회, disabled 미호출, Tab 1회 진입, 링 2px primary offset 2 | play + fn() + keyboard | 미수행 |
| href 모드 | href 있으면 Reserve bar tagName `A` + href 속성 일치, click 시 onReserve 미호출, Tab 1회 진입 + 링 동일, 밑줄 없음 | play(WithHref story) | 미수행 |
| Nested parts identity | kit 하위 부품 없음 → 클래스 구조만 존재 | ai:verify DOM | 미수행 |
| 공통 규칙 | literal 없음, primitive 직접 참조 없음, gradient 직접 작성 없음 | typecheck, ds:guard | 미수행 |

필수 명령: `node scripts/ai-check.mjs check PriceCard`, `node scripts/verify-story-play.mjs PriceCard`, `node_modules/.bin/tsc --noEmit`, `node scripts/ds.mjs guard`(이 세션 shell에 pnpm 없음). 구현 후 측정 스크린샷으로 눈 확인.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: §9 Q-01~Q-08. 그리지 않기로 한 것: 토큰 없는 8px 그림자 읽기, hover/pressed/disabled 시각, flow 재구성. 발명하지 않은 것: 변형·size·tone, 페이지 연결.
- 승인한 revision: revision 1 approved(2026-12-09, 학생 `pnpm ds:review PriceCard` 완료). revision 2 미승인 — `status: review-required`.
- 구현 전에 남은 조건: 학생이 "Approve revision 2"를 고르면 AI가 `status:` 한 줄만 approved로 변경 후 구현.
- 범위 밖: 페이지에 이 부품을 넣는 것은 별도 페이지 계획 revision(Listing booking panel, revision 11 예정) + 학생의 `pnpm ds:review PriceCard`(revision 2 범위: Default·Disabled·Focus·WithHref) 이후. token 계획 추가 변경 없음.
