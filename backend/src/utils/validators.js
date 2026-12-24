export function isNumber(value) {
  if (
    value === undefined ||
    value === null ||
    typeof value === "boolean" ||
    typeof value === "object"
  ) {
    return false;
  }

  const num = typeof value === "number" ? value : Number(String(value).trim());
  return Number.isFinite(num);
}