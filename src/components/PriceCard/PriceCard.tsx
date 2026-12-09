import { forwardRef } from "react";
import type { MouseEvent } from "react";
import "./PriceCard.css";

export interface PriceCardLine {
  id: string;
  label: string;
  amount: string;
  /** Renders the amount in --color-success, as Figma does for the discount row. */
  discount?: boolean;
}

export interface PriceCardProps {
  /** Struck-through original nightly rate, for example "$500". */
  originalRate: string;
  /** Discounted nightly rate, for example "$440". */
  rate: string;
  /** Unit after the rate, for example "night". */
  rateUnit: string;
  rating: string;
  reviewCount: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  lines: PriceCardLine[];
  note: string;
  totalLabel: string;
  totalAmount: string;
  reserveLabel: string;
  /** Runs when the gradient Reserve bar is clicked. No navigation, no internal state. */
  onReserve?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Native disabled on the Reserve bar. Figma defines no disabled visual. */
  reserveDisabled?: boolean;
  /** Renders the Reserve bar as a link so a page can move through an href part. Ignores onReserve and reserveDisabled. */
  href?: string;
}

/**
 * Booking price summary from Figma node 2325:1696 (373×532, single state).
 * Layout keeps Figma's absolute coordinates; every offset is a --spacing multiple of the measured
 * pixels. The five decorative vectors are copied from the Figma SVG sources with geometry intact.
 */
export const PriceCard = forwardRef<HTMLDivElement, PriceCardProps>(function PriceCard(
  {
    originalRate,
    rate,
    rateUnit,
    rating,
    reviewCount,
    checkIn,
    checkOut,
    guests,
    lines,
    note,
    totalLabel,
    totalAmount,
    reserveLabel,
    onReserve,
    reserveDisabled = false,
    href,
  },
  ref,
) {
  return (
    <div ref={ref} className="ds-price-card" data-testid="ds-pricecard">
      <div className="ds-price-card__panel" />

      <div className="ds-price-card__rate-original">
        <span className="ds-price-card__rate-original-text">{originalRate}</span>
        <svg className="ds-price-card__strike" width="57" height="2" viewBox="0 0 57 2" fill="none" focusable="false" aria-hidden="true">
          <line y1="1" x2="57" y2="1" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="ds-price-card__rate">
        <span className="ds-price-card__rate-value">{rate}</span>
        <span className="ds-price-card__rate-unit">{rateUnit}</span>
      </div>

      <div className="ds-price-card__rating">
        <svg className="ds-price-card__star" width="13.9913" height="13.3556" viewBox="0 0 13.9913 13.3556" fill="none" focusable="false" aria-hidden="true">
          <path
            d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z"
            fill="currentColor"
          />
        </svg>
        <span className="ds-price-card__rating-value">{rating}</span>
        <svg className="ds-price-card__dot" width="2" height="2" viewBox="0 0 2 2" fill="none" focusable="false" aria-hidden="true">
          <circle cx="1" cy="1" r="1" fill="currentColor" />
        </svg>
        <span className="ds-price-card__rating-count">{reviewCount}</span>
      </div>

      <div className="ds-price-card__box ds-price-card__box--in" />
      <div className="ds-price-card__box ds-price-card__box--out" />
      <span className="ds-price-card__box-label ds-price-card__label-in">CHECK-IN</span>
      <span className="ds-price-card__box-value ds-price-card__value-in">{checkIn}</span>
      <span className="ds-price-card__box-label ds-price-card__label-out">CHECKOUT</span>
      <span className="ds-price-card__box-value ds-price-card__value-out">{checkOut}</span>

      <div className="ds-price-card__box-guests">
        <svg className="ds-price-card__box-guests-outline" width="325" height="56" viewBox="0 0 325 56" fill="none" preserveAspectRatio="none" focusable="false" aria-hidden="true">
          <mask id="ds-pricecard-guests-mask" fill="white">
            <path d="M0 0H325V44C325 50.6274 319.627 56 313 56H12C5.37257 56 0 50.6274 0 44V0Z" />
          </mask>
          <path d="M0 0H325V44C325 50.6274 319.627 56 313 56H12C5.37257 56 0 50.6274 0 44V0Z" stroke="currentColor" strokeWidth="2" mask="url(#ds-pricecard-guests-mask)" />
        </svg>
      </div>
      <span className="ds-price-card__box-label ds-price-card__label-guests">GUESTS</span>
      <span className="ds-price-card__box-value ds-price-card__value-guests">{guests}</span>

      {href ? (
        <a className="ds-price-card__reserve" data-testid="ds-pricecard-reserve" href={href}>
          <span className="ds-price-card__reserve-label">{reserveLabel}</span>
        </a>
      ) : (
        <button
          type="button"
          className="ds-price-card__reserve"
          data-testid="ds-pricecard-reserve"
          disabled={reserveDisabled}
          onClick={onReserve}
        >
          <span className="ds-price-card__reserve-label">{reserveLabel}</span>
        </button>
      )}

      <span className="ds-price-card__note">{note}</span>

      <div className="ds-price-card__lines">
        {lines.map((line) => (
          <div className="ds-price-card__line" key={line.id}>
            <span className="ds-price-card__line-label">{line.label}</span>
            <span className={line.discount ? "ds-price-card__line-amount ds-price-card__line-amount--discount" : "ds-price-card__line-amount"}>
              {line.amount}
            </span>
          </div>
        ))}
      </div>

      <svg className="ds-price-card__divider" width="325" height="1" viewBox="0 0 325 1" fill="none" preserveAspectRatio="none" focusable="false" aria-hidden="true">
        <line y1="0.5" x2="325" y2="0.5" stroke="currentColor" />
      </svg>

      <div className="ds-price-card__total">
        <span className="ds-price-card__total-label">{totalLabel}</span>
        <span className="ds-price-card__total-amount">{totalAmount}</span>
      </div>
    </div>
  );
});
