---
kind: component
component: Tabs
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/G5QjL9HRPShCKtUooB69dA/SD3781-Airbnb-Redesign_MWK?node-id=2324-474
facts_complete: true
open_questions: 0
---

# Tabs icon-tile variant 구현 계획 (T003)

## 1. 요청과 적용 규칙

- 요청한 작업: `my-docs/specs/tasks.md` T003 — 공유 starter 부품 `Tabs`에 opt-in 아이콘 타일 룩을 추가한다. 선택/비선택 두 상태를 Figma `2324:473`(선택, "All")과 `2324:474`(비선택, "Homes")에서 가져온다. 기존 `line`/`contained` 변형의 픽셀과 동작은 그대로 둔다. 학생이 2026-12-09 채팅에서 "Tabs icon slot, T003"과 "new variant value tile"을 확정했다.
- 읽은 공통 규칙: `docs/ai/work-card.md` v1 — §1, §2, §3, §4, §5, §6. 읽지 않음: `docs/ai-component-workflow.md`, `docs/ai-design-system-spec.md`, `.claude/rules/*`(work-card §7 details-only, 미해결 질문 없음).
- 읽은 스펙: `my-docs/specs/tasks.md`(T003 줄), 승인된 페이지 계획 `docs/plans/pages/AirbnbRedesign.md` revision 9(hero-tabs·inspiration-tabs가 kit `Tabs` 사용), 승인된 `docs/plans/components/ServiceTab.md` revision 1(같은 타일 시각을 먼저 구현한 기록과 토큰 매핑 근거 재사용).
- Figma 파일·노드·조회 시점·캐시 여부: `G5QjL9HRPShCKtUooB69dA`. `2324:474`는 2026-12-09 prompt-hook 사전 분석(사실 파일 `node_modules/.cache/ds-figma/facts-G5QjL9HRPShCKtUooB69dA-2324-474.md`). `2324:473`은 2026-12-08 같은 세션에서 읽은 사실 파일(`facts-G5QjL9HRPShCKtUooB69dA-2324-473.md`)을 재사용(work-card §1 reuse). `2324:468`(탭 행 프레임)은 **읽지 않음** — hook이 "big frame, do not read child nodes"로 막았고 학생도 그 링크 대신 단일 노드를 보냈다. 따라서 행 간격은 증거 없음 → Q-04로 기존 4px 유지.
- 대상 코드·토큰 기준 버전: `src/components/Tabs/Tabs.tsx`·`Tabs.css`(starter, 오늘 확인), `src/tokens/tokens.css`(primitive 25 · layout 87 · semantic 16), 소비자 `my-website/pages/HomePage.tsx`(hero-tabs, inspiration-tabs — 둘 다 기본 `line`).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | starter `Tabs`: WAI-ARIA tabs 패턴, roving tabindex, arrow keys, 자동 활성화, 패널 렌더(`Tabs.tsx`). 페이지 계획이 hero-tabs·inspiration-tabs로 사용 | 역할은 그대로. 새 `tile` 변형은 **시각만** 추가하고 tablist 계약은 건드리지 않음 | 확정: T003 = Tabs icon slot (2026-12-09) |
| 누를 수 있는 영역 | 기존 `.ds-tabs__tab` 버튼 전체 | tile 변형에서도 버튼 전체(타일+라벨). DOM 중첩 button 없음 | 확정(기존 동작 유지) |
| 클릭/선택/열림 동작 | `select()` → `onTabChange(id)`, 패널 전환 | 변경 없음. tile 변형은 선택 시각만 다름 | 확정 |
| 키보드·포커스 범위 | roving tabindex + Arrow/Home/End(`Tabs.tsx`), `:focus-visible` 링 `Tabs.css`(2px `--color-primary`, offset -2px) | 변경 없음. tile 변형도 같은 링(버튼 전체) | 확정 |
| disabled 동작 | `TabItem.disabled` → native disabled + `--color-text-disabled`(`Tabs.css`) | 변경 없음. Figma에 disabled 타일이 없어 새 시각 발명 없음. 기존 부품 관례만 유지 | 확정 |
| 선택/비선택 시각 (tile) | `2324:473`: 라벨 SF Pro Semibold 590 · `2324:474`: 라벨 SF Pro Regular 400. 둘 다 흰색 16px/1.25. 선택에만 1.5px border + 20% pink fill이 있으나 토큰 없음 | tile 변형의 선택 표시 = 라벨 weight 590 vs 400 + 기존 `aria-selected`. border·fill은 그리지 않음 | 확정: "Still leave both out" (2026-12-09) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `Tabs` 자신(starter). 소비자 = 생성된 페이지 `HomePage.tsx`의 `hero-tabs`(5 items)와 `inspiration-tabs`(8 items), 둘 다 기본 `line`. Storybook 기존 stories.
- 기존 props·stories에서 확인한 지원 범위: `variant: "line" | "contained"`, `size`, `orientation`, `items[{id,label,content,disabled}]`, `defaultTab`, `onTabChange`, `label`, `children`. 아이콘 슬롯 없음(`{item.label}` 문자열만 렌더).
- 기존 원본 수정 또는 새 부품이 필요한 이유: hero 서비스 탭의 시각(흰 타일 + 아이콘 + 라벨)은 `line`/`contained` 어느 쪽으로도 표현 불가. 새 부품을 만들면 tablist 계약을 중복 구현하게 되므로, 공유 부품에 opt-in 변형으로 넣는다(학생 확정 2026-12-09).
- 변경할 파일: `src/components/Tabs/Tabs.tsx`(variant 값 1개 + `TabItem.icon?` + tile 분기 + 학생 아이콘 레지스트리), `src/components/Tabs/Tabs.css`(`.ds-tabs--tile` 스코프만 추가), `src/components/Tabs/Tabs.stories.tsx`(tile stories 추가). 기존 `line`/`contained` CSS 규칙과 비-tile 렌더 경로는 수정하지 않는다(비-tile 출력은 오늘과 동일).
- 승인된 변경에서 영향받는 기존 사용처: 시각적 영향 없음 — `tile`은 opt-in이고 `inspiration-tabs`·`hero-tabs`는 `line` 유지. 단, 공유 부품이므로 카탈로그 자격을 위해 학생의 `pnpm ds:review Tabs`가 필요하다(tasks.md T003, 학생 전용 터미널).
- ServiceTab 관계: `ServiceTab`은 수정하지 않는다. 그 승인 계획 §5의 "selected/unselected 쌍이 Figma에 없음" 기록은 `2324:474` 도착으로 사실이 아니게 되었으므로, 이 계획이 반영된 뒤 ServiceTab 계획 revision 2(기록만 수정: 쌍은 2324:473/474로 존재하되 ServiceTab의 범위는 선택 룩뿐이라는 학생 결정 명시)로 바로잡는다. 시각·코드 변경 없음.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| `I2324:473;418:3132` / `I2324:474;418:3133` "Icon item" | 사실 파일이 원본 컴포넌트/세트명을 보내지 않음 | 없음(노드 둘 다 변형 축 없음) | 2324:473, 2324:474 | none — drawn inside `.ds-tabs--tile` as `ds-tabs__tile` (62×62, 6px padding, radius 12, `--color-surface`) | confirmed |
| `I2324:473;418:3129` / `I2324:474;418:3134` "Service Icon" | 사실 파일이 원본 컴포넌트/세트명을 보내지 않음 | 없음 | 2324:473, 2324:474 | none — drawn inside the tile as `ds-tabs__icon`, student asset geometry at 48×48 | confirmed |
| `I2324:473;418:3135` / `I2324:474;418:3136` (label) | 사실 파일이 원본 컴포넌트/세트명을 보내지 않음 | 없음 | 2324:473, 2324:474 | none — drawn inside the tab button as `ds-tabs__label` with the imported Body Copy 16pt Semibold/Regular styles | confirmed |

- Confirmed absence of nested instances and evidence: kit 부품 import 없음. 근거 — (a) 두 사실 파일의 직접 하위 레이어는 위 세 쌍뿐이고 레이어명("Icon item"/"Service Icon"/label)은 어떤 kit 부품명과도 일치하지 않는다(외형 매칭 금지). (b) kit `Icon`은 학생 SVG를 받지 못하므로(이름 고정 `add|close|search`) 레지스트리는 `Tabs` 자신이 소유한다(학생 확정 Q-01). (c) 학생이 2026-12-09에 세 행 모두 "Tabs 안에서 그리기"를 승인 절차로 확정한다.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `2324:473` Service tab 60×94 ("All") | `facts-…-2324-473.md`(2026-12-08 읽음, 재사용) | 지속 상태: 선택 | `.ds-tabs--tile .ds-tabs__tab[aria-selected="true"]` | 라벨 weight 590. (border 1.5px·20% fill은 토큰 없어 미렌더 — §6) | 있음(학생 asset) | `variant="tile"` + `aria-selected` → `--font-weight-type-body-copy-16pt-semibold` | 확정 |
| `2324:474` Service tab 60×94 ("Homes") | `facts-…-2324-474.md`(2026-12-09 hook 읽기) | 지속 상태: 비선택 | `.ds-tabs--tile .ds-tabs__tab` | 라벨 weight 400. 타일·아이콘 슬롯은 선택과 동일 | 있음(학생 asset) | `aria-selected="false"` → `--font-weight-type-body-copy-16pt-regular` | 확정 |

공통 측정값(두 노드 동일): root flex-col gap 12 · items-center, 타일 62×62 / padding 6 / radius 12 / bg white, 아이콘 슬롯 48×48, 라벨 16px · line-height 1.25 · tracking 0 · 흰색 · center · nowrap.

- Focus 링이 감싸는 정확한 범위와 근거: 기존 `.ds-tabs__tab:focus-visible`(버튼 전체, 2px `--color-primary`, offset -2px). tile 변형도 동일 — 새 링 발명 없음.
- Figma에 실제로 없는 상태·조합: hover/pressed 타일, disabled 타일, 행 간격(2324:468 미읽기), `tile`+`vertical`, `tile`+`contained`, 패널 내용, 두 번째 size. gradient 없음(두 노드 코드에 gradient 없음).
- 미조회/실패/잘린 응답과 필요한 추가 조회: `2324:468` 행 프레임은 hook 정책상 읽지 않음 → 행 간격은 Q-04(기존 4px 유지)로 처리. 학생 아이콘 4개(Homes/Hotels/Experience/Services)는 미수출 → 레지스트리는 `rare-find`만으로 시작하고, 수출이 도착하면 같은 계획 범위 안에서 엔트리를 추가한다(§7).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 타일 배경 (두 상태) | `bg-white`, 변수 Shade 01 `#FFFFFF` | `shade-01` | `--color-surface` | `rgb(255 255 255)` | 값 일치 · 역할 확정 | ServiceTab Q-10과 같은 결정 재사용: hero 위 작은 패널, 그림자 없음 → `surface-raised`/`bg` 부적합 |
| 라벨 색 (두 상태) | `#FFFFFF`, 변수 Shade 01 | `shade-01` | `--color-on-primary` | `rgb(255 255 255)` | 값 일치 · 역할 확정 | ServiceTab Q-07과 같은 결정 재사용: 색상 있는 면 위 텍스트 역할 |
| 아이콘 stroke+fill | 학생 asset `#FF385C`, fill-opacity 0.15, stroke 2 | `primary-02` | `--color-primary` | `rgb(255 56 92)` + alpha 0.15 보존 | 값 일치 · 역할 확정 | 같은 값 후보 3개 중 브랜드 아이콘이라 `primary`(ServiceTab §6 근거 재사용) |
| 선택 border 1.5px | `#C72D65` — 변수 아님 | 없음 | 없음 | 렌더하지 않음 | 해당 없음 | 확정: 그리지 않음 (2026-12-09). 토큰 없음, 근사·리터럴·color-mix 금지 |
| 선택 내부 fill | `rgba(241,164,164,0.2)` — 변수 아님 | 없음 | 없음 | 렌더하지 않음 | 해당 없음 | 확정: 그리지 않음 (2026-12-09) |
| 라벨 weight 선택 | SF Pro Semibold 590 | — | `--font-weight-type-body-copy-16pt-semibold` | 590 | 값 일치 | import된 text style 그대로 |
| 라벨 weight 비선택 | SF Pro Regular 400 | — | `--font-weight-type-body-copy-16pt-regular` | 400 | 값 일치 | import된 text style 그대로 |

Layout 토큰 대응 (`--spacing: 4px`, kit 관례 `calc(var(--spacing) * N)`):

| Figma 값 | CSS | 근거 |
|---|---|---|
| tab 버튼 내부 gap 12 | `calc(var(--spacing) * 3)` | 두 노드 측정 |
| 타일 62×62 | `calc(var(--spacing) * 15.5)` | 두 노드 측정 |
| 타일 padding 6 | `calc(var(--spacing) * 1.5)` | 두 노드 측정 |
| 타일 radius 12 | `var(--radius-corner-medium)` | Figma 선언 이름·값 일치 |
| 아이콘 48×48 | `calc(var(--spacing) * 12)` | 두 노드 측정 |
| 라벨 16px / 1.25 / 0 | `--text-type-body-copy-16pt-{semibold,regular}` / `--leading-tight` / `--tracking-type-body-copy-16pt-{semibold,regular}` | import된 text style, 값 일치 |
| 행 간격 | `calc(var(--spacing) * 1)` (기존 `.ds-tabs__list` gap 유지) | 증거 없음 → Q-04로 기존값 유지 확정 |

tile 변형이 기존 규칙을 덮어쓰는 목록(발명 아님 — 상속된 값이 tile의 출처와 충돌해서 필요):
- `.ds-tabs__tab` 기본 `color: --color-text-secondary`·`font-size: --text-body-2`·`font-weight: --font-weight-medium` → tile에서 라벨 토큰으로 대체.
- `.ds-tabs__tab:hover:not(:disabled) { color: --color-text }` → tile에서 색상 변화 없음. 근거: Figma에 tile hover가 없고, 어두운 hero 위 흰 라벨이 `--color-text`(#222222)로 바뀌면 보이지 않게 된다.
- `.ds-tabs__tab[aria-selected="true"] { color: --color-primary }` → tile에서 두 상태 모두 `--color-on-primary`.
- `.ds-tabs__tab:disabled`의 `--color-text-disabled`는 tile에서도 유지(기존 부품 관례, 새 발명 없음).
- `line`의 `::after` 밑줄과 `contained`의 채움은 변형 스코프라 tile에 닿지 않는다.

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 타일 `--color-surface`가 부품 유일 fill. 라벨 흰색의 실제 부모(hero 사진)는 노드에 없어 Storybook tile stories의 캔버스는 ServiceTab과 동일하게 `--color-primary-active`(학생 확정 재사용)를 story decorator로만 쓴다.
- 신규 token 없음. 토큰 재생성 없음.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `my-assets/icons/rare-find.svg` | `viewBox 0 0 32 32`, path 2개 (gem outline + inner lines), 1색 `#FF385C`, fill-opacity 0.15, stroke 2, linejoin round | 렌더 48×48, viewBox 유지로 stroke 비율 보존 | tile 변형의 선택·비선택 둘 다 | `line`/`contained` 변형 | 확정 (Q-01, Q-02) |
| 학생 수출 예정 4개 (Homes/Hotels/Experience/Services) | 아직 없음 — `my-assets/icons/`에 파일 없음 | 미정(수출본 그대로 복사) | 도착 후 tile 변형 | 지금 | 확정: 학생이 수출 (Q-02). 도착 전까지 해당 탭은 아이콘 없이 렌더 |
| Figma raster `imgServiceIcon` ×2 (`f0fb639d…`, `336951fb…`) | localhost PNG, crop 166.67%×150% | — | — | **사용하지 않음**: 부품 아이콘 소스는 `my-assets/icons/*.svg`만 허용(work-card §0) | 확정 (ServiceTab Q-03 근거 재사용) |

레지스트리 계약: `TabIconName`은 `my-assets/icons/`에 존재하고 이 계획이 등록한 학생 SVG 이름 집합. 지금은 `"rare-find"` 하나. 엔트리 추가는 학생 수출 파일이 `node scripts/assets.mjs`로 정리된 뒤 같은 계획 범위 안에서 이루어지며, 각 엔트리는 해당 파일의 geometry를 그대로 복사한다(그리기·변형 금지). `icon`이 없거나 미등록이면 tile 탭은 아이콘 없이 타일+라벨만 렌더(빈 slot 발명 없음).

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant` | 기존 축 + 학생 확정 Q-03 | `"line" \| "contained" \| "tile"`, 기본 `"line"` | `tile`이면 탭 버튼이 타일+아이콘+라벨 열 구조로 렌더. 나머지는 오늘과 동일 | 변형과 무관하게 동일 키보드 계약 | 확정 |
| `TabItem.icon` | T003 아이콘 슬롯, 학생 확정 Q-01 | 선택, `TabIconName` | tile 변형에서 타일 안 48×48로 학생 asset geometry 렌더. 비-tile에서는 무시(문서화) | 장식 아이콘이므로 `aria-hidden`, 접근 이름은 라벨 | 확정 |
| `items` / `defaultTab` / `onTabChange` / `label` / `orientation` / `size` / `children` | 기존 공개 API | 변경 없음 | 변경 없음 (roving tabindex, arrow/Home/End, 자동 활성화, 패널) | 기존 그대로 | 확정(기존 유지) |
| `TabItem.disabled` | 기존 | 변경 없음 | native disabled, 콜백 없음 | 기존 그대로 | 확정 |

- 새 testid 없음: root `data-testid="ds-tabs"` 유지. tile 내부 요소는 클래스(`ds-tabs__tile`, `ds-tabs__icon`, `ds-tabs__label`)로만 식별.
- 만들지 않는 API: `iconSize`, `tileSize`, `selectedVisual` 등 근거 없는 prop 금지. border·fill 토글 prop도 금지(그리지 않기로 확정).

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 (2026-12-09) | 이 시각을 어느 부품이 소유하나 — 2324:474 도착으로 패턴이 2상태임이 밝혀짐 | Tabs icon slot(T003) / ServiceTab revision 2 / 474 배제 | Tabs icon slot, T003 | closed |
| Q-02 (2026-12-09) | 선택 표시(border·20% fill)를 그릴 것인가 — 이제 선택 indicator임 | 계속 미렌더 / 학생이 Figma에서 변수 bind 후 링크 재전송 | 계속 미렌더 | closed |
| Q-03 (2026-12-09) | 아이콘 슬롯의 아이콘 공급 방식 | Tabs 소유 학생 아이콘 레지스트리 / 채택 Icon 부품 확장 / `icon?: ReactNode` | Tabs 소유 레지스트리 | closed |
| Q-04 (2026-12-09) | hero 5개 탭의 아이콘 — asset 1개만 존재 | 학생이 4개 수출 후 빌드 / 전부 rare-find / 슬롯만 빌드하고 hero는 대기 | 학생이 4개 수출 | closed |
| Q-05 (2026-12-09) | tile 룩 opt-in 방식 | 새 variant 값 `"tile"` / boolean `iconTile` | 새 variant 값 `"tile"` | closed |
| Q-06 (2026-12-09) | tile 행 간격 — 증거 없음(2324:468 미읽기) | 기존 4px 유지 / 학생이 Figma inspect 값 입력 | 기존 4px 유지 | closed |
| Q-07 (2026-12-10) | Tile Focus 플레이 단언이 정적(배포) 빌드에서만 실패 — Tabs CSS가 지연 청크로 도착해 단언 시점 outline이 none, dev에서는 통과 | 단언을 waitFor 재시도로 감쌈(시각·디자인 변경 없음) / CSS를 preview 전역으로 이동(레이어 위반) / 단언 삭제(검증 약화) | waitFor 재시도 (chosen in chat 2026-12-10, revision 2 승인 선택) | closed |

모든 답은 채팅에서 학생이 선택 (`chosen in chat`). Q-03·Q-05의 구조 매핑은 AI 제안 후 학생 선택. `open_questions: 0`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| tile 기본/선택/비선택 | 타일 62×62·padding 6·radius 12·`--color-surface`, 아이콘 48×48 `--color-primary`(alpha 0.15 보존), gap 12, 라벨 16px 흰색 weight 590/400, 행 간격 4px | Storybook iframe computed style + getBoundingClientRect 대조 | 미수행 |
| 기존 변형 회귀 | `line`/`contained`의 색·밑줄·채움·hover·focus가 오늘과 동일 | 기존 stories 전체 `ai:verify` + computed style 대조 | 미수행 |
| 아이콘 geometry | 레지스트리 path `d` 문자열이 `rare-find.svg`와 동일, viewBox `0 0 32 32` | DOM 대조 + 스크린샷 | 미수행 |
| 동작 | click → `onTabChange` 1회, arrow key 이동, roving tabindex, tile에서도 패널 전환 동일 | `play` + `fn()` + `userEvent` | 미수행 |
| disabled / Tab / Focus | tile disabled에서 콜백 없음, Tab 1회 진입, 링 2px `--color-primary` offset -2px | 실제 키보드 + assertion | 미수행 |
| Nested parts identity | kit 하위 부품 없음 → `ds-tabs__tile/__icon/__label`이 root `ds-tabs` 안에 존재 | `ai:verify` DOM | 미수행 |
| 공통 규칙 | literal 없음, primitive 직접 참조 없음, 소비자 시각 변경 없음 | `typecheck`, `ds:guard` | 미수행 |

필수 명령: `node scripts/ai-check.mjs check Tabs`(= `pnpm ai:check Tabs`), `node scripts/verify-story-play.mjs Tabs`(= `pnpm ai:verify Tabs`), `node_modules/.bin/tsc --noEmit`, `node scripts/ds.mjs guard`. 이 세션 shell에 `pnpm`이 없어 동일 대상 스크립트로 실행한다(ServiceTab 때와 동일). 구현 후 학생이 `pnpm ds:review Tabs`를 자기 터미널에서 실행해야 페이지가 이 부품을 쓸 수 있다(tasks.md T003).

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: §9 Q-01~Q-06. 그리지 않기로 한 것: 선택 border·20% fill, tile hover 색 변화, disabled 새 시각, 행 간격 새 값. 발명하지 않은 것: tile+vertical/contained 조합, 패널 내용, 새 prop.
- 승인한 revision: 미승인 — `status: review-required`.
- 구현 전에 남은 조건: 학생이 "Approve revision 1"을 고르면 AI가 `status:` 한 줄만 `approved`로 변경. 이후 구현 → 검사 → 학생 `pnpm ds:review Tabs` → (학생 아이콘 4개 수출 도착 후) 페이지 계획 revision 10에서 hero-tabs를 `variant="tile"` + icon 이름으로 갱신.
- 범위 밖: ServiceTab 코드·시각 변경 없음(기록 정정은 별도 revision 2), `inspiration-tabs` 변경 없음, 토큰 재생성 없음.
- Revision 2 (2026-12-10): 변경은 이야기 파일의 플레이 단언 한 곳뿐 — `Tile Focus`의 outline 두 단언을 `waitFor` 재시도로 감싼다(Q-07). CSS·시각·prop·범위·토큰 변경 없음. 이유: 정적 빌드에서 Tabs CSS 청크가 지연 적용되어 단언이 outline none을 읽음; dev와 kit 러너에서는 통과. 승인 후 `pnpm ai:verify Tabs` 재실행과 학생의 `pnpm ds:review Tabs` 재검수가 필요함.
