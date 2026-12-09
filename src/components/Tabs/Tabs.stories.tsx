/* @ds-generated 7f8139407268b086 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Tabs (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Decorator, Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";
import { Tabs } from "./Tabs";

/* tile 라벨은 흰색이라 어두운 캔버스가 필요하다. Figma가 행의 부모 배경을 보내지 않아
   ServiceTab과 같은 토큰(--color-primary-active)을 story 수준에서만 쓴다(계획 §6). */
const onDarkCanvas: Decorator = (Story) => (
  <div
    style={{
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--color-primary-active)",
    }}
  >
    <Story />
  </div>
);

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { items: [{"id":"overview","label":"Overview","content":"One panel per tab. Use the arrow keys to move between tabs.","icon":"rare-find"},{"id":"tokens","label":"Tokens","content":"References semantic tokens only."},{"id":"policy","label":"Policy","content":"Guards G1–G16 check this."}], variant: "line", size: "md", orientation: "horizontal" },
  argTypes: {
    variant: { control: "inline-radio", options: ["line", "contained", "tile"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {
  args: { variant: "line" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
  },
};

export const Contained: Story = {
  args: { variant: "contained" },
};

/** Every Figma variant side by side, to compare with Figma — Variant × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["line","contained"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["sm","md"] as const).map((size) => (
            <Tabs key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/** tile 변형: 선택(590)과 비선택(400)이 나란히. Figma 2324:473·2324:474. */
export const Tile: Story = {
  decorators: [onDarkCanvas],
  parameters: { layout: "fullscreen" },
  args: {
    variant: "tile",
    defaultTab: "all",
    onTabChange: fn(),
    items: [
      { id: "all", label: "All", content: "", icon: "rare-find" },
      { id: "homes", label: "Homes", content: "" },
      { id: "hotels", label: "Hotels", content: "" },
    ],
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");
    await expect(tabs[0]!).toHaveAttribute("aria-selected", "true");
    const labelWeight = (tab: HTMLElement) => getComputedStyle(tab.querySelector(".ds-tabs__label")!).fontWeight;
    await expect(labelWeight(tabs[0]!)).toBe("590");
    await expect(labelWeight(tabs[1]!)).toBe("400");
    await userEvent.click(tabs[1]!);
    await expect(args.onTabChange).toHaveBeenCalledWith("homes");
  },
};

/** hero 라벨 5개. 아이콘 파일이 도착하지 않은 탭은 타일+라벨만 렌더한다(계획 §7). */
export const TileSet: Story = {
  decorators: [onDarkCanvas],
  parameters: { layout: "fullscreen", controls: { disable: true } },
  args: {
    variant: "tile",
    defaultTab: "all",
    items: [
      { id: "all", label: "All", content: "", icon: "rare-find" },
      { id: "homes", label: "Homes", content: "" },
      { id: "hotels", label: "Hotels", content: "" },
      { id: "experience", label: "Experience", content: "" },
      { id: "services", label: "Services", content: "" },
    ],
  },
};

export const TileDisabled: Story = {
  decorators: [onDarkCanvas],
  parameters: { layout: "fullscreen" },
  args: {
    variant: "tile",
    onTabChange: fn(),
    items: [
      { id: "all", label: "All", content: "", icon: "rare-find" },
      { id: "homes", label: "Homes", content: "", disabled: true },
    ],
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");
    await expect(tabs[1]!).toBeDisabled();
    await userEvent.click(tabs[1]!);
    await expect(args.onTabChange).not.toHaveBeenCalled();
  },
};

export const TileFocus: Story = {
  decorators: [onDarkCanvas],
  parameters: { layout: "fullscreen" },
  args: {
    variant: "tile",
    items: [
      { id: "all", label: "All", content: "", icon: "rare-find" },
      { id: "homes", label: "Homes", content: "" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getAllByRole("tab")[0]!;
    await userEvent.tab();
    await expect(first).toHaveFocus();
    // 정적 빌드에서는 Tabs CSS 청크가 늦게 적용될 수 있어 outline 단언은 재시도한다(계획 Q-07).
    await waitFor(
      () => {
        const style = getComputedStyle(first);
        expect(style.outlineStyle).toBe("solid");
        expect(style.outlineColor).toBe("rgb(255, 56, 92)");
      },
      { timeout: 5000 },
    );
  },
};

/* Figma 의 State variant(hover, focus, selected)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
