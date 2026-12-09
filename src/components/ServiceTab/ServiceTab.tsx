import { forwardRef } from "react";
import type { MouseEvent } from "react";
import "./ServiceTab.css";

export interface ServiceTabProps {
  /** The visible text under the icon, for example "All". It is also the accessible name. */
  label: string;
  /** Exposed as aria-pressed. Figma 2324:473 has a single state, so selection changes no visual. */
  selected?: boolean;
  /** Runs when the tab is clicked. Native button, so Space and Enter run it too. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Native disabled: no click, out of the Tab order. Figma defines no disabled visual. */
  disabled?: boolean;
}

/**
 * One service tab: an icon tile above its label.
 *
 * Source: Figma node 2324:473 "Service tab" (60×94, single state). The icon geometry is copied
 * from the student asset my-assets/icons/rare-find.svg (32×32, one color) and keeps its viewBox,
 * so the 48px render scales the 2px stroke proportionally. The tile is decorative; the label is
 * the accessible name.
 */
export const ServiceTab = forwardRef<HTMLButtonElement, ServiceTabProps>(function ServiceTab(
  { label, selected = false, onClick, disabled = false },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className="ds-service-tab"
      data-testid="ds-service-tab"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
    >
      <span className="ds-service-tab__tile">
        <svg className="ds-service-tab__icon" viewBox="0 0 32 32" fill="none" focusable="false" aria-hidden="true">
          <path
            d="M9.5 6H22.5L28 13L16 27L4 13L9.5 6Z"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M4 13H28M12 6L10 13L16 27L22 13L20 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="ds-service-tab__label">{label}</span>
    </button>
  );
});
