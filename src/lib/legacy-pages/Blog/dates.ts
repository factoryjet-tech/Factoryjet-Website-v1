// The blog registry stores calendar dates, either as ISO dates or English month names.
export function blogDateISO(value: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return new Date(`${value} UTC`).toISOString().slice(0, 10);
}
