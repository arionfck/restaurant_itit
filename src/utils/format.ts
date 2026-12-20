export function formatUzs(amount: number): string {
  const digits = Math.round(amount).toString();
  const withSpaces = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${withSpaces} UZS`;
}
