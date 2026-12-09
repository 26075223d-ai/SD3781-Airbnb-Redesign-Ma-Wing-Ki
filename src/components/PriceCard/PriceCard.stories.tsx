import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { PriceCard } from "./PriceCard";

const meta = {
  title: "Components/PriceCard",
  component: PriceCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/G5QjL9HRPShCKtUooB69dA/SD3781-Airbnb-Redesign_MWK?node-id=2325-1696&m=dev",
    },
    docs: {
      description: {
        component:
          "Booking price summary from Figma node 2325:1696: struck-through original rate, discounted rate per night, " +
          "rating row, check-in/checkout/guest boxes, a gradient Reserve button, four fee rows, a divider and the total. " +
          "The card is a fixed 373×532 panel; all data arrives through props and the Reserve bar calls your onReserve, " +
          "or becomes a link when you pass href so a page can move through an href part.",
      },
    },
  },
  args: {
    originalRate: "$500",
    rate: "$440",
    rateUnit: "night",
    rating: "4.99",
    reviewCount: "337 reviews",
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: "1 guest",
    lines: [
      { id: "nights", label: "500 x 5 nights", amount: "$2,500" },
      { id: "discount", label: "Long stay discount", amount: "-$300", discount: true },
      { id: "cleaning", label: "Cleaning fee", amount: "$200" },
      { id: "service", label: "Service fee", amount: "$0" },
    ],
    note: "You won’t be charged yet",
    totalLabel: "Total before taxes",
    totalAmount: "$2,400",
    reserveLabel: "Reserve",
    onReserve: fn(),
  },
} satisfies Meta<typeof PriceCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const reserve = canvas.getByTestId("ds-pricecard-reserve");
    await expect(reserve).toHaveTextContent("Reserve");
    const discount = canvasElement.querySelector(".ds-price-card__line-amount--discount");
    await expect(discount).not.toBeNull();
    await expect(getComputedStyle(discount!).color).toBe("rgb(0, 138, 5)");
    await userEvent.click(reserve);
    await expect(args.onReserve).toHaveBeenCalledTimes(1);
  },
};

export const Disabled: Story = {
  args: { reserveDisabled: true, onReserve: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const reserve = canvas.getByTestId("ds-pricecard-reserve");
    await expect(reserve).toBeDisabled();
    await userEvent.click(reserve);
    await expect(args.onReserve).not.toHaveBeenCalled();
  },
};

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const reserve = canvas.getByTestId("ds-pricecard-reserve");
    await userEvent.tab();
    await expect(reserve).toHaveFocus();
    const style = getComputedStyle(reserve);
    await expect(style.outlineStyle).toBe("solid");
    await expect(style.outlineColor).toBe("rgb(255, 56, 92)");
  },
};

export const WithHref: Story = {
  args: { href: "/booking", onReserve: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const reserve = canvas.getByTestId("ds-pricecard-reserve");
    await expect(reserve.tagName).toBe("A");
    await expect(reserve.getAttribute("href")).toBe("/booking");
    await expect(getComputedStyle(reserve).textDecorationLine).toBe("none");
    await userEvent.tab();
    await expect(reserve).toHaveFocus();
    const style = getComputedStyle(reserve);
    await expect(style.outlineStyle).toBe("solid");
    await expect(style.outlineColor).toBe("rgb(255, 56, 92)");
    await expect(args.onReserve).not.toHaveBeenCalled();
  },
};
