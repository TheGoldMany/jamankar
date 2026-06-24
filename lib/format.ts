export function formatPrice(huf: number): string {
  return new Intl.NumberFormat("hu-HU", {
    style: "currency",
    currency: "HUF",
    maximumFractionDigits: 0,
  }).format(huf);
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("hu-HU").format(n);
}

export function formatMileage(km: number): string {
  return `${formatNumber(km)} km`;
}
