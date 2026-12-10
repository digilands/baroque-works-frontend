export interface FeedFilterValues {
  pricingModel: string;
  minPrice: string;
  maxPrice: string;
  rating: string;
  radius: string;
}

export interface FilterableServiceCard {
  rateType: string;
  priceValue?: number;
  distanceMeters?: number;
  profile: { rating: number };
}

function parseNumber(value: string): number | null {
  if (value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

/** Apply the home feed's client-side price, rating, pricing, and distance filters. */
export function matchesServiceFilters(
  card: FilterableServiceCard,
  filters: FeedFilterValues,
): boolean {
  if (filters.pricingModel && card.rateType !== filters.pricingModel) return false;

  const min = parseNumber(filters.minPrice);
  const max = parseNumber(filters.maxPrice);
  if (min !== null && (card.priceValue ?? 0) < min) return false;
  if (max !== null && (card.priceValue ?? 0) > max) return false;

  const minRating = parseNumber(filters.rating);
  if (minRating !== null && card.profile.rating < minRating) return false;

  const radiusKm = parseNumber(filters.radius);
  if (radiusKm !== null && card.distanceMeters != null) {
    if (card.distanceMeters > radiusKm * 1000) return false;
  }

  return true;
}
