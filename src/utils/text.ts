export function stripHtml(value?: string | null): string {
  if (!value) return "Açıklama bulunamadı.";

  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function compactText(value: string, maxLength = 140): string {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength).trim()}…`;
}

export function getYear(value?: string | number | null): string | undefined {
  if (!value) return undefined;
  const text = String(value);
  const match = text.match(/\d{4}/);
  return match?.[0];
}
