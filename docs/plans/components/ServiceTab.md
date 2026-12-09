---
kind: component
component: ServiceTab
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/G5QjL9HRPShCKtUooB69dA/SD3781-Airbnb-Redesign_MWK?node-id=2324-473
facts_complete: true
open_questions: 0
---

# ServiceTab 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node `2324:473` ("Service tab")에서 새 부품 `ServiceTab`를 만든다. 아이콘 타일 + 라벨 하나, 상태 1개, 누르면 선택되는 탭 버튼. 학생이 `my-docs/inbox/rare-find.svg`를 `my-assets/`에 넣었고, `node scripts/assets.mjs`가 그 파일을 `my-assets/icons/rare-find.svg`로 정리했다 (2026-12-08).
- 읽은 공통 규칙: `docs/ai/work-card.md` v1 — §0 (student folders), §1 (evidence), §2 (plan→approval), §3 (tokens), §4 (components), §6 (verify), §7 (details only). 읽지 않음: `docs/ai-component-workflow.md`, `docs/ai-design-system-spec.md`, `.claude/rules/*` — work-card §7이 이들을 "details only"로 두었고, 미해결 질문이 없어 원본을 열 필요가 없었다.
- 읽은 스펙: `docs/plans/tokens.md` revision 1 (status approved, 16 roles, palette 16→25 primitives), 학생 페이지 계획 `docs/plans/pages/AirbnbRedesign.md` (Home hero "hero-tabs" 항목 5개: All / Homes / Hotels / Experience / Services).
- Figma 파일·노드·조회 시점·캐시 여부: `G5QjL9HRPShCKtUooB69dA` node `2324:473`, 2026-12-08 prompt-hook 사전 분석(캐시 읽기). `node scripts/figma-tokens.mjs "<link>"` 출력: "2324:473: 2 variables — from the cached read, 0 Figma calls", "Added: none / Changed: none / Kept: 56". 사실 파일: `node_modules/.cache/ds-figma/facts-G5QjL9HRPShCKtUooB69dA-2324-473.md` (Variants 1개, base code 포함). `ctx-*.json`, `.ds/*.json`, 다른 부품 계획은 읽지 않았다.
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` — 2026-12-08 import 후 생성본 (primitive 25 · layout 87 · semantic 16; declared 93 · synthesized 19 · human 16). 기존 부품 중 `src/components/Icon/Icon.tsx`, `src/components/Text/Text.tsx`, `src/components/Tabs/Tabs.tsx`, `src/components/Button/Button.css`만 소스로 확인했다.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma 레이어명 "Service tab", 60×94 세로 스택(아이콘 타일 위, 라벨 아래, gap 12). 페이지 계획 `hero-tabs`가 같은 라벨 5개를 kit `Tabs`로 렌더링하며 `label: "Service tabs"` | 홈 hero의 서비스/카테고리 탭 하나. 아이콘 + 라벨을 세로로 쌓은 선택 가능한 탭 | 확정: "Selectable tab button" (Q-02, chosen in chat) |
| 누를 수 있는 영역 | Figma root가 타일과 라벨을 한 frame에 묶음 (`2324:473`, flex-col gap 12) | 타일과 라벨 전체가 한 영역. 실제 `<button>` 하나가 root | 확정: Q-02 |
| 클릭/선택/열림 동작 | Figma에 패널/이동 근거 없음. 페이지 계획도 모든 Tabs item의 `content`를 `""`로 둠 | 클릭은 소비자가 넘긴 콜백만 호출. 내부 상태 변화·패널 열림·라우팅 없음 | 확정: Q-02, Q-05 |
| 키보드·포커스 범위 | Figma에 focus 시각 없음. kit 관례 `Button.css:49-51` `:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px }` | 네이티브 버튼 = Tab으로 한 번에 들어오고 Space/Enter가 click을 발생. 포커스 링은 버튼 전체를 감싸며 kit 관례를 그대로 쓴다(새 시각 발명 없음) | 확정: Q-05 |
| disabled 동작 | Figma에 disabled 상태 없음 | 네이티브 `disabled` 속성만 사용. 클릭 콜백이 호출되지 않는다. Figma에 없는 상태이므로 별도 시각을 만들지 않고 `--color-text-disabled`도 쓰지 않는다 (work-card §4: native disabled는 specimen 없이도 필수, absent visual story 금지) | 확정: Q-05 (상태는 Figma 것만) |

ARIA 확정 사항: 학생이 처음 고른 문구는 `role="tab"` + `aria-selected`였으나, 단독 `role="tab"`은 부모 `role="tablist"`과 화살표 키 계약 없이는 유효하지 않다(kit `Tabs`는 그 전체를 자체 구현한다). 이 사실을 알린 뒤 학생이 `aria-pressed` 토글 버튼으로 확정했다 (Q-11).

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처:
  - `src/components/Tabs/Tabs.tsx` (starter, page plan에서 `hero-tabs`로 사용) — WAI-ARIA tabs 패턴 + roving tabindex + `role="tabpanel"`까지 구현하지만, `TabItem`은 `{ id, label: string, content: ReactNode, disabled? }`뿐이라 **아이콘 슬롯이 없다**. `ds-tabs__tab` 안에는 `{item.label}` 문자열만 렌더된다. 따라서 이 디자인(아이콘 타일 + 라벨)을 그릴 수 없다.
  - `src/components/Icon/Icon.tsx` (adopted, `source_kind: starter-spec`) — `IconName = "add" | "close" | "search"` 고정 목록이고 `Object.hasOwn(glyphs, name)` 검사로 그 외 이름을 던진다. viewBox는 전부 `0 0 16 16`. **학생 asset(`my-assets/icons/*.svg`)을 받지 못한다.**
  - `src/components/Text/Text.tsx` (adopted) — `TextTone = "default" | "secondary"`만 있고 CSS는 `--color-text`(#222222) / `--color-text-secondary`(#717171). **흰색 라벨 톤이 없다.**
  - `Tag`, `Tile`, `Button`, `IconButton` — 이름·역할이 이 부품(아이콘 위 라벨 아래 선택 탭)과 다르며, Figma 하위 레이어명("Icon item", "Service Icon")과도 일치하지 않는다.
- 기존 props·stories에서 확인한 지원 범위: 위와 같이 `Tabs`(아이콘 슬롯 없음), `Icon`(이름 고정), `Text`(흰 톤 없음)를 소스에서 직접 확인했다.
- 기존 원본 수정 또는 새 부품이 필요한 이유: 세 후보 모두 공개 API로 이 디자인을 만들 수 없다. 공유 부품을 고치는 것(`Tabs`에 아이콘 슬롯 추가, `Text`에 흰 톤 추가)은 모든 사용처에 영향을 주고 각자의 계획·리뷰가 필요하며, 학생이 요청하지 않았다(Q-12에서 "전부 ServiceTab 안에서 그리기" 확정). 따라서 새 부품을 만든다.
- 변경할 파일: `src/components/ServiceTab/ServiceTab.tsx`, `src/components/ServiceTab/ServiceTab.css`, `src/components/ServiceTab/ServiceTab.stories.tsx` (모두 신규). 기존 파일 수정 없음.
- 승인된 변경에서 영향받는 기존 사용처: 없음 (신규 부품, 기존 부품·페이지 코드 미수정). Home 페이지의 `hero-tabs`는 지금도 kit `Tabs`이며 **이 계획은 그것을 바꾸지 않는다**. 페이지를 이 부품으로 바꾸려면 별도 페이지 계획 revision이 필요하다(§11 참고).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| `I2324:473;418:3132` "Icon item" | 사실 파일이 원본 컴포넌트/세트명을 보내지 않음 (id가 인스턴스 하위 레이어임만 보여줌) | 없음 (읽힌 변형 1개, 변형 축 없음) | 2324:473 | none — drawn inside this part as `ds-service-tab__tile` (62×62, 6px padding, radius 12, `--color-surface`) | confirmed |
| `I2324:473;418:3129` "Service Icon" | 사실 파일이 원본 컴포넌트/세트명을 보내지 않음 | 없음 | 2324:473 | none — drawn inside this part as `ds-service-tab__icon` from the student asset `my-assets/icons/rare-find.svg`, exact geometry, rendered 48×48 | confirmed |
| `I2324:473;418:3135` (label `<p>` "All") | 사실 파일이 원본 컴포넌트/세트명을 보내지 않음 | 없음 | 2324:473 | none — drawn inside this part as `ds-service-tab__label` with the imported Figma text style Body Copy 16pt Semibold | confirmed |

- Confirmed absence of nested instances and evidence: kit 부품 import는 없다. 근거 — (a) 사실 파일의 base code에 있는 직접 하위 레이어는 위 세 개뿐이고, 레이어명 "Icon item"/"Service Icon"/텍스트는 어떤 kit 부품명과도 일치하지 않는다 (work-card §4: 외형·크기·아이콘 유무로 매칭 금지). (b) 유일하게 가능성이 있던 두 kit 부품을 소스에서 확인해 배제했다: `Icon.tsx`는 이름이 `add|close|search`로 고정되어 학생 SVG를 받지 못하고, `Text.tsx`는 흰색 톤이 없다. (c) 학생이 Q-12에서 세 행 모두 "ServiceTab 안에서 그리기"를 확정했다. 원본 컴포넌트명이 비어 있는 점은 사실 파일 한계를 그대로 기록한 것이며, 어떤 kit 부품과도 매칭되지 않으므로 매핑 공백이 구현을 막지 않는다.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `2324:473` Service tab 60×94 (base, 유일 변형) | 사실 파일 `facts-G5QjL9HRPShCKtUooB69dA-2324-473.md` — Variants 목록 "2324:473 Service tab · 60×94 · read · base (code below)", hook 사전 분석 "details read" | 지속 상태 없음. 이벤트는 소비자가 붙이는 click 하나 | 부품 전체 (root `<button>`) | 기준 상태 = 이 행 | 있음 — `rare-find.svg` 48×48 (Figma 원본은 raster picture, Q-03으로 대체) | `label` → `.ds-service-tab__label`; `selected` → `aria-pressed`; `onClick` → root button; `disabled` → native disabled | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: root `<button>` 전체(타일 + 라벨). 근거 — Figma에 focus 시각이 없으므로 새 시각을 발명하지 않고 kit 관례 `Button.css:49-51`을 그대로 쓴다(`outline: 2px solid var(--color-primary); outline-offset: 2px`). 분리된 하위 그룹 포커스 없음.
- Figma에 실제로 없는 상태·조합: hover, pressed/active, focus, disabled, selected/unselected 쌍, 두 번째 size, 변형 축 전체. 노드는 Component Set/Component가 아니다(hook: "The node is not a Component Set or Component"). `Gradient 01/02/03`은 Figma가 값을 보내지 않았고("Figma did not send the value") base code에 gradient가 하나도 없으므로 아무것도 만들지 않는다.
- 미조회/실패/잘린 응답과 필요한 추가 조회:
  - 부모 캔버스 미읽기 — 노드 자체에 background가 없어 라벨(흰색)의 실제 배경을 알 수 없음. Q-08으로 스토리 캔버스를 `--color-primary-active`(#000000)로 확정. 추가 조회 불필요.
  - Figma raster 아이콘 `http://localhost:3845/assets/f0fb639d82ceba20ce7d44a2a66b17f65f1c347e.png` (166.67%×150%, offset -31.3%/-23.85% crop)는 내려받지 않았다 — 부품 아이콘 소스는 `my-assets/icons/*.svg`뿐이고(work-card §0), Q-03에서 `rare-find.svg`로 확정.
  - `#C72D65`(border)와 `rgba(241,164,164,0.2)`(inner fill)는 Figma 변수가 아닌 리터럴이라 import로 들어오지 않았다("Added: none"). Q-04로 둘 다 그리지 않기로 확정 → Figma 대비 알려진 차이로 남는다.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 아이콘 타일 배경 (base) | `bg-white`, 변수 Shade 01 `#FFFFFF` (alpha 1) | `shade-01` | `--color-surface` | `rgb(255 255 255)` | 값 일치 · 역할 확정 (Q-10) | 흰색 값 후보 4개(`bg`/`surface`/`surface-raised`/`on-primary`) 중 학생이 `surface` 선택: hero 위에 얹힌 작은 패널이고 그림자가 없어 `surface-raised`(elevation용)도 `bg`(페이지 배경용)도 아님 |
| 라벨 텍스트 (base) | `#FFFFFF`, 변수 Shade 01 (alpha 1) | `shade-01` | `--color-on-primary` | `rgb(255 255 255)` | 값 일치 · 역할 확정 (Q-07) | 흰색 값 후보 4개 중 유일하게 "색깔 있는 면 위의 텍스트" 의미를 가진 역할. `bg`/`surface`/`surface-raised`는 배경 역할이라 텍스트에 쓰지 않음 |
| 아이콘 stroke + fill (base) | 학생 asset `rare-find.svg`: `#FF385C`, fill-opacity `0.15`, stroke-width `2`, stroke-linejoin round | `primary-02` | `--color-primary` | `rgb(255 56 92)` + fill alpha 0.15 유지 | 값 일치 · 역할은 AI 제안(학생 승인 Q-03으로 asset 사용 확정) | 같은 값 후보 3개(`--color-primary`/`--color-danger`/`--color-warning`, 모두 `primary-02`) 중 브랜드 아이콘이므로 `primary`. error/warning 표시가 아니어서 나머지 둘은 역할 부적합. alpha 0.15는 asset 원본 값 그대로 `fill-opacity`로 보존 (color-mix·근사 없음) |
| 아이콘 타일 border (base) | `1.5px solid #C72D65` — Figma 변수 아님 | 없음 | 없음 | 렌더하지 않음 | 해당 없음 | **그리지 않기로 확정 (Q-04).** 토큰에 이 값이 없고(import "Added: none"), 근사색·리터럴·color-mix 금지(work-card §3). 알려진 Figma 차이로 기록 |
| 아이콘 타일 내부 fill (base) | `rgba(241,164,164,0.2)` — Figma 변수 아님 | 없음 | 없음 | 렌더하지 않음 | 해당 없음 | **그리지 않기로 확정 (Q-04).** 위와 같은 사유 |
| focus ring | Figma에 없음 | `primary-02` | `--color-primary` | `outline: 2px solid rgb(255 56 92)`, offset 2px | kit 관례와 일치 | 새 시각이 아니라 `Button.css:49-51`의 기존 kit 패턴 재사용 |
| 스토리 캔버스 배경 | Figma 부모 캔버스 미전달 | `grays-black` | `--color-primary-active` | `rgb(0 0 0)` | 학생 확정 (Q-08) | 미리보기 배경은 토큰으로만. 부품 CSS에 넣지 않고 story decorator에만 쓴다 |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 부품 자체 fill은 타일의 `--color-surface` 하나뿐이다. 라벨 흰색과 `rgba(241,164,164,0.2)`는 부모(hero) 배경 위에서 보이는 값이며, 노드에 부모 배경이 없어 Q-08로 스토리 캔버스를 따로 정했다. 부품 CSS에는 어떤 배경 이미지도 넣지 않는다.
- 같은 값의 후보가 여러 개일 때 선택 근거: 위 표의 "미확정 또는 새 매핑 필요 사유" 열에 후보 목록과 선택 이유를 적었다(흰색 후보 4개 → surface/on-primary, `#FF385C` 후보 3개 → primary).
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: 신규 토큰 없음. `#C72D65`와 `rgba(241,164,164,0.2)`는 새 토큰을 만드는 대신 그리지 않기로 했다(Q-04). 새 primitive는 Figma 변수 선언에서만 오며(work-card §3) 이 두 색은 Figma에서 변수가 아니다.
- 토큰 생성 경로·검증 계획: 토큰 재생성 없음(`.ds/*`, `src/tokens/*` 직접 수정 금지). 검증은 computed style로 위 표의 값·alpha를 대조한다(§10).

Layout 토큰 대응 (kit 관례 `calc(var(--spacing) * N)`, `--spacing: 4px`):

| Figma 값 | CSS | 근거 |
|---|---|---|
| root gap `12px` | `calc(var(--spacing) * 3)` | `--spacing` 4px 기준 kit 관례 (`Accordion.css:17` 동일 패턴) |
| 타일 `62×62` | `calc(var(--spacing) * 15.5)` | 측정값 그대로. kit에 소수 배수 선례 있음 (`Dropdown.css:5` `* 1.5`, `Toggle.css:28` `* 0.75`) |
| 타일 padding `6px` | `calc(var(--spacing) * 1.5)` | 측정값 그대로 |
| 타일 radius `12px` | `var(--radius-corner-medium)` | Figma 선언 이름과 값이 모두 일치. 같은 12px의 `--radius-lg`는 synthesized kit 스케일이므로 출처 추적 가능한 Figma 이름을 쓴다 |
| 아이콘 `48×48` | `calc(var(--spacing) * 12)` | 측정값 그대로 (같은 값의 `--spacing-var-sds-size-space-1200`도 있으나 kit 지배 관례가 `calc`) |
| 라벨 font-family | `var(--font-type-body-copy-16pt-semibold)` | Figma `SF Pro Semibold` = import된 text style Body Copy 16pt Semibold |
| 라벨 font-size `16px` | `var(--text-type-body-copy-16pt-semibold)` | 같은 text style (16px) |
| 라벨 font-weight `590` | `var(--font-weight-type-body-copy-16pt-semibold)` | 같은 text style (590) |
| 라벨 line-height `1.25` | `var(--leading-tight)` | 값 완전 일치 (1.25) |
| 라벨 letter-spacing `0` | `var(--tracking-type-body-copy-16pt-semibold)` | 같은 text style (0px) |
| root 크기 | content-sized (`inline-flex`, 고정 width/height 없음) | Q-09 확정. 측정 root 60×94는 라벨 "All" 기준이며, 타일 62 = 6+48+6=60과 2px 어긋난다. 고정 60은 "Experience" 같은 실제 라벨을 잘라낸다 |

root `<button>`에는 디자인 값이 없고 순수 reset만 들어간다(border 0, background none, padding 0, cursor pointer, inherit font). 모든 디자인 값은 위 토큰에서 온다.

알려진 환경 차이: `node scripts/assets.mjs`가 "SF Pro — no font file yet"를 출력했다. `my-assets/typo/`가 비어 있어 라벨은 fallback(`--font-sans` = system-ui)으로 렌더된다. 값(16px/590/1.25)은 토큰 그대로 적용되며, 폰트 파일 추가와 typography 계획은 이 계획의 범위가 아니다(work-card §3: 요청 없으면 기본값 유지).

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `my-assets/icons/rare-find.svg` (학생 asset, `node scripts/assets.mjs`가 2026-12-08 root에서 이동·검사: "rare-find (1 color #ff385c)") | `<svg width="32" height="32" viewBox="0 0 32 32" fill="none">` + path 2개: (1) `M9.5 6H22.5L28 13L16 27L4 13L9.5 6Z` fill `#FF385C` fill-opacity `0.15` stroke `#FF385C` stroke-width `2` stroke-linejoin round, (2) `M4 13H28M12 6L10 13L16 27L22 13L20 6` stroke `#FF385C` stroke-width `2` stroke-linejoin round | source 32×32 → 렌더 48×48 (Q-06). `viewBox="0 0 32 32"` 유지로 geometry·stroke 비율 보존. 색은 `--color-primary`(값 동일), fill alpha 0.15 보존. 회전 없음 | `2324:473` base (유일 상태) | 없음 — 상태가 하나뿐이라 아이콘이 사라지는 조합이 없다 | 확정 (Q-03, Q-06) |
| Figma `imgServiceIcon` @ `2324:473` | raster PNG `http://localhost:3845/assets/f0fb639d82ceba20ce7d44a2a66b17f65f1c347e.png`, crop `w 166.67% / h 150%`, offset `left -31.3% / top -23.85%` | 48×48 박스를 넘겨 채운 사진 | — | **사용하지 않음**: 부품 아이콘 소스는 `my-assets/icons/*.svg`만 허용(work-card §0). raster이고 `img src` 대체 불가 규칙에도 걸린다. Q-03으로 `rare-find.svg`가 그 자리를 대신한다 | 확정 (Q-03) |

`currentColor` 사용 근거: asset은 단색(#FF385C 1색, assets.mjs 판정)이므로 monochrome 조건을 만족한다. path의 fill/stroke는 `currentColor`로 두고 `.ds-service-tab__icon { color: var(--color-primary) }`로 매핑해, 원본의 두 페인트 층(fill 0.15 + stroke)을 그대로 유지한다. 다색 flattening 없음, placeholder 없음, `img src`에 SVG 문자열 넣기 없음.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `label` | Figma 라벨 "All" (`I2324:473;418:3135`); 페이지 계획 items All/Homes/Hotels/Experience/Services | 필수, `string` | `.ds-service-tab__label` 안 텍스트로 렌더 | 시각 라벨이 곧 접근 가능한 이름 (추가 aria-label 없음) | 확정 (Q-01, Q-02) |
| `selected` | Figma에 상태 쌍이 없음 → 시각 변화 없이 노출만 (Q-05), ARIA 모델은 Q-11 | 선택, `boolean`, 기본 `false` | root에 `aria-pressed="true"` / `"false"`. **시각 변화 없음** (Figma에 두 번째 상태가 없어 발명 금지) | 없음 (상태 노출만) | 확정 (Q-05, Q-11) |
| `onClick` | "클릭은 소비자 콜백" (Q-02); kit 관례 `Tabs`의 `onTabChange`, `Button`의 네이티브 click | 선택, `(event: ReactMouseEvent<HTMLButtonElement>) => void` | 클릭 시 1회 호출. 내부 상태 변경·navigation·패널 open 없음 | 네이티브 `<button>`이므로 Space/Enter가 click 발생. `disabled`면 호출되지 않음 | 확정 (Q-02) |
| `disabled` | work-card §4 (specimen 없이도 native disabled 필수) | 선택, `boolean`, 기본 `false` | root에 네이티브 `disabled` 속성 → 클릭 불가, 콜백 미호출 | Tab 순서에서 빠진다. **시각 변화 없음** — Figma에 disabled 상태가 없어 `--color-text-disabled`도 쓰지 않고 absent visual story도 만들지 않는다 | 확정 (Q-05) |
| `ref` | kit 전체 관례 (`Icon`, `Text`, `Tabs` 모두 `forwardRef`) | `Ref<HTMLButtonElement>` | root 버튼으로 전달 | — | 확정 (kit 관례) |

- root: `data-testid="ds-service-tab"`, `type="button"` (폼 제출 방지; form 사용 근거 없음).
- 클래스: `ds-service-tab`(root), `ds-service-tab__tile`, `ds-service-tab__icon`, `ds-service-tab__label`. 변형 modifier 클래스 없음 — 모양이 하나뿐이다(Q-05).
- 만들지 않는 API (근거 없는 speculative prop 금지): `icon`, `size`, `variant`, `href`, `tone`, `className`, `id`, `panel`/`content`. 아이콘은 asset이 하나뿐이라 고정 렌더이고, 다른 아이콘이 필요하면 학생이 `my-assets/icons/`에 SVG를 추가한 뒤 revision을 올려 다시 계획한다(work-card §0: missing icon → ask the student to export it, never draw one).

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 부품 이름 — 노드가 Component/Component Set가 아니라 이름이 없음 (hook: "Ask for the part name in the plan") | ServiceTab / CategoryTab / ServiceItem | ServiceTab | closed |
| Q-02 | 역할과 클릭 동작 — 상태 1개만 읽혀 선택/비선택을 그림으로 판별 불가 | 선택 탭 버튼(콜백) / 정적 아이콘+라벨 / `<a href>` 링크 | 선택 탭 버튼 | closed |
| Q-03 | 아이콘 소스 — Figma 아이콘은 raster PNG, 부품 아이콘 소스는 `my-assets/icons/*.svg`만 허용 | `rare-find.svg` 사용 / 학생이 Figma에서 SVG export 후 알려줌 / 아이콘 없이 | `rare-find.svg` (geometry 그대로 복사) | closed |
| Q-04 | `#C72D65` border와 `rgba(241,164,164,0.2)` fill에 토큰이 없음 (import "Added: none") | 둘 다 그리지 않음 / 학생이 Figma에서 변수로 bind 후 링크 재전송 / 부품 중단 | 둘 다 그리지 않음 (Figma 대비 알려진 차이로 기록) | closed |
| Q-05 | 선택/비선택 시각 — Figma가 상태 1개만 보냄 | 모양 하나 + aria로만 선택 노출 / 비선택 모양 발명(학생 승인 필요) / 다른 상태 링크 전송 | 모양 하나 + aria로만 노출 | closed |
| Q-06 | 아이콘 렌더 크기 — Figma 슬롯 48×48 vs asset 자체 32×32 | 48×48 / 32×32 | 48×48 | closed |
| Q-07 | 흰 라벨(#FFFFFF)의 역할 — 같은 값 후보 4개 | `--color-on-primary` / `--color-surface` / `--color-bg` | `--color-on-primary` | closed |
| Q-08 | 스토리 캔버스 배경 — 노드에 부모 배경이 없음, 흰 라벨은 어두운 배경 필요 | `--color-primary-active` #000000 / `--color-primary` #FF385C / hero 사진(페이지 계획 Q-02에서 미배정) | `--color-primary-active` #000000 | closed |
| Q-09 | root 크기 — 측정 60×94인데 타일 62×62 + padding 6 + 아이콘 48 = 60으로 2px 어긋남, 실제 라벨은 60px보다 넓음 | content-sized / 고정 60×94 / 타일을 60×60으로 축소 | content-sized | closed |
| Q-10 | 흰 타일 배경(`bg-white`, Shade 01)의 역할 — 같은 값 후보 3개 | `--color-surface` / `--color-surface-raised` / `--color-bg` | `--color-surface` | closed |
| Q-11 | ARIA 모델 — Q-02 답의 `role="tab"`+`aria-selected`는 부모 `role="tablist"`과 화살표 키 계약 없이는 단독으로 유효하지 않음 | `aria-pressed` 토글 버튼 / `role="tab"` 유지 + 소비자가 tablist 제공 / 부품을 tablist 전체로 만들기 | `aria-pressed` 토글 버튼 | closed |
| Q-12 | Nested parts 행 3개 — 사실 파일이 원본 컴포넌트명을 보내지 않았고 kit `Icon`(이름 고정)·`Text`(흰 톤 없음)는 이 디자인을 못 만듦 | 셋 다 ServiceTab 안에서 그리기 / kit `Text` 사용(공유 부품 수정, 별도 계획·리뷰 필요) / 미해결로 두기(승인 불가) | 셋 다 ServiceTab 안에서 그리기 | closed |

Q&A 기록 형식: `Q: … → A: … (chosen in chat)` — Q-01~Q-12 모두 채팅에서 학생이 선택했고, AI가 대신 답하거나 질문을 지운 항목이 없다. Q-03·Q-07·Q-10·Q-12의 역할/구조 매핑은 AI 제안이며 학생이 선택해 확정했다 (AI proposal, chosen in chat). `open_questions: 0`은 모든 행이 closed이기 때문이다.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 라벨 흰색이 `--color-primary-active`(#000000) 캔버스 위에서 실제로 보임. 타일은 `--color-surface` #FFFFFF. 배경은 캔버스 전체(작은 카드 아님) | Storybook iframe 실 렌더 + computed style + 스크린샷 | 미수행 |
| 모든 상태·크기 | 상태 1개(base)만 존재. root는 content-sized라 "All"(≈62 넓이)과 "Experience"(더 넓음) 모두 잘림 없음. 타일 62×62, padding 6, 아이콘 48×48, gap 12, radius 12 | 원본 측정값 대조 + computed style (getBoundingClientRect) | 미수행 |
| 아이콘과 노출 조건 | `rare-find.svg`의 path 2개 geometry가 그대로 DOM에 있음, viewBox `0 0 32 32`, 렌더 48×48, stroke 2(스케일됨), fill alpha 0.15, 색 `--color-primary`. 모든 상태에서 항상 보임 | 원본 asset ↔ DOM path `d` 문자열 대조 + 스크린샷 | 미수행 |
| 클릭·입력·선택 등 기능 | click → `onClick` 1회 호출. `selected`는 `aria-pressed`만 바꾸고 시각은 그대로 | Storybook `play` + `fn()` + `userEvent.click` + 호출 횯수 assertion | 미수행 |
| disabled / Tab / Focus | `disabled`에서 click 콜백 미호출. Tab으로 버튼에 도착. Space/Enter가 click 발생. `:focus-visible` 링은 버튼 전체(2px `--color-primary`, offset 2px) | 실제 키보드(`keyboard.tab`/Space) + 콜백 assertion + 포커스 스크린샷 | 미수행 |
| Nested parts identity | kit 부품을 import하지 않으므로 하위 `data-testid`가 없다. 대신 `ds-service-tab__tile`/`__icon`/`__label`이 root `data-testid="ds-service-tab"` 안에 존재 | `ai:verify` DOM 검사 | 미수행 |
| Nested part → composite callback | kit 하위 부품 없음 → 해당 없음. 클릭은 root 버튼 하나가 직접 받음 | `play`의 click assertion으로 대체 | 미수행 |
| 공통 규칙 및 기존 사용처 | literal 색/spacing/radius/font 없음, primitive 직접 참조 없음, 기존 부품·페이지 미수정 | `pnpm typecheck`, `pnpm ds:guard` (G1–G16) | 미수행 |

필수 명령: `pnpm ai:check ServiceTab`, `pnpm ai:verify ServiceTab`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조를 구분해 기록하고, 수행하지 않은 검사를 통과로 적지 않는다.

환경 기록: 이 세션의 shell PATH에 `pnpm`이 없다(`bash: pnpm: command not found`, `/usr/local/bin`에 node·npm·npx만 존재). 그래서 kit 명령을 동일 대상 스크립트로 직접 실행했다 — `node scripts/assets.mjs`(= `pnpm assets`), `node scripts/figma-tokens.mjs "<link>"`(= `pnpm ds:figma`). 나머지 검사도 같은 방식으로 실행한다: `node scripts/ai-check.mjs check ServiceTab`, `node scripts/verify-story-play.mjs ServiceTab`, `node_modules/.bin/tsc --noEmit`, `node scripts/ds.mjs guard`. 스크립트 수정·우회·검사 생략은 없다.

Storybook 배경 규칙: `--color-primary-active` 캔버스는 `.stories.tsx`의 decorator/parameters로만 적용하고 `ServiceTab.css`에는 어떤 배경도 넣지 않는다(work-card §6: preview 배경에 source 필요, 부품 CSS 금지).

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-12 (§9). Figma에서 그리지 않기로 한 것: 1.5px `#C72D65` border, `rgba(241,164,164,0.2)` 내부 fill, Figma raster 사진 아이콘. 발명하지 않은 것: hover/pressed/focus/disabled/비선택 시각, 두 번째 크기, gradient, 새 토큰, speculative prop.
- 승인한 revision: 미승인 — 이 계획은 `status: review-required`로 시작한다.
- 구현 전에 남은 조건: 학생이 채팅 요약 뒤 "Approve revision 1"을 고르면 AI가 `status:` 한 줄만 `approved`로 바꾼다. 그 전에는 구현 파일을 만들지 않는다.
- 범위 밖(참고): Home 페이지 `hero-tabs`는 지금 kit `Tabs`이며 이 계획은 페이지를 바꾸지 않는다. 페이지에서 이 부품을 쓰려면 별도 페이지 계획 revision과 `pnpm ds:catalog ServiceTab` eligibility가 필요하다. `my-assets/typo/`에 SF Pro 파일이 없어 라벨은 fallback 폰트로 렌더된다(값은 토큰 그대로).
