export const FREE_STORAGE_BYTES = 1_000_000_000;
export const MAX_PRODUCT_BYTES = 50 * 1024 * 1024;
export const MAX_PREVIEW_BYTES = 10 * 1024 * 1024;

export function usageLevel(bytes: number) {
  if (bytes >= FREE_STORAGE_BYTES) return "full";
  if (bytes >= FREE_STORAGE_BYTES * 0.95) return "critical";
  if (bytes >= FREE_STORAGE_BYTES * 0.8) return "warning";
  return "normal";
}
