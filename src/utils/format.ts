// 55000 → "55 000 UZS"
export function formatUzs(amount: number): string {
  const digits = Math.round(amount).toString();
  // Put a space before every group of three digits from the right.
  const withSpaces = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${withSpaces} UZS`;
}
