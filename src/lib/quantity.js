// Positive whole numbers only (1 or greater). Returns the integer, or null if invalid.
export function parseQuantity(value) {
  const str = String(value ?? "").trim();
  if (!/^\d+$/.test(str)) return null;
  const n = Number(str);
  return Number.isSafeInteger(n) && n >= 1 ? n : null;
}
