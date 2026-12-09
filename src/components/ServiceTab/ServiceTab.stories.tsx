import type { Decorator, Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { ServiceTab } from "./ServiceTab";

const FIGMA_URL =
  "https://www.figma.com/design/G5QjL9HRPShCKtUooB69dA/SD3781-Airbnb-Redesign_MWK?node-id=2324-473";

/* Figma did not send this node's parent canvas, and the label is white, so the story canvas is the
   token --color-primary-active across the whole preview (plan Q-08). Story level only: the part's
   own CSS carries no background. */
const onHeroCanvas: Decorator = (Story) => (
  <div
    style={{
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "calc(var(--spacing) * 6)",
      background: "var(--color-primary-active)",
    }}
  >
    <Story />
  </div>
);

const meta = {
  title: "Components/ServiceTab",
  component: ServiceTab,
  tags: ["autodocs"],
  decorators: [onHeroCanvas],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "One service tab: an icon tile above its label, from Figma node 2324:473 (a single state). " +
          "The whole part is one real button, so a click runs your onClick and Space/Enter work natively. " +
          "`selected` only exposes aria-pressed — Figma defines no second look, so nothing changes visually. " +
          "The icon geometry is copied from my-assets/icons/rare-find.svg.",
      },
    },
  },
  args: { label: "All", selected: false, disabled: false, onClick: fn() },
  argTypes: {
    label: { control: "text" },
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof ServiceTab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "All" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByTestId("ds-service-tab");
    await expect(tab).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(tab);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

/** The same part with selection exposed. aria-pressed changes; the look does not (Figma has one state). */
export const Selected: Story = {
  args: { label: "All", selected: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-service-tab")).toHaveAttribute("aria-pressed", "true");
  },
};

/** A longer real label from the Home hero (page plan items) — the root is content-sized, so nothing clips. */
export const LongLabel: Story = {
  args: { label: "Experience" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByTestId("ds-service-tab");
    const box = tab.getBoundingClientRect();
    const label = canvas.getByText("Experience").getBoundingClientRect();
    await expect(label.width).toBeGreaterThan(60);
    await expect(box.width).toBeGreaterThanOrEqual(label.width);
  },
};

/** Tab reaches the single button and the ring surrounds the whole part (kit convention from Button). */
export const Focus: Story = {
  args: { label: "All" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByTestId("ds-service-tab");
    await userEvent.tab();
    await expect(tab).toHaveFocus();
    const style = globalThis.getComputedStyle(tab);
    await expect(style.outlineStyle).toBe("solid");
    await expect(style.outlineColor).toBe("rgb(255, 56, 92)");
  },
};

export const Disabled: Story = {
  args: { label: "All", disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByTestId("ds-service-tab");
    await expect(tab).toBeDisabled();
    await userEvent.click(tab);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** The five labels the Home hero feeds this part, at source scale, to compare widths and spacing. */
export const LabelSet: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <>
      {["All", "Homes", "Hotels", "Experience", "Services"].map((label) => (
        <ServiceTab key={label} {...args} label={label} onClick={undefined} />
      ))}
    </>
  ),
};
