/** Quotes a CSV cell and neutralizes spreadsheet formula prefixes from user data. */
export function safeCsvCell(value: unknown) {
  const text = String(value ?? "");
  const formulaPrefix = /^[\uFEFF\u0000-\u0020]*[=+\-@]/.test(text);
  const safe = formulaPrefix ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}