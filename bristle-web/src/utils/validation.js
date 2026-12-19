export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
}

export function isIndianPhone(value) {
  return /^[6-9]\d{9}$/.test(String(value || "").replace(/\s+/g, ""));
}

export function isPinCode(value) {
  return /^[1-9]\d{5}$/.test(String(value || "").trim());
}

export function isGstinFormat(value) {
  if (!value) return true;
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(String(value).trim().toUpperCase());
}

export function required(value) {
  return String(value || "").trim().length > 0;
}
