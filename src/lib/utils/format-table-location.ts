type AddressLike = {
  province?: unknown;
  city?: unknown;
  municipality?: unknown;
};

export const toText = (value: unknown) =>
  typeof value === 'string' ? value.trim() : '';

export function formatTableLocation(address?: AddressLike | null) {
  if (!address) return null;

  const parts = [address.municipality, address.city, address.province]
    .map(toText)
    .filter(Boolean);

  return [...new Set(parts)].join(', ') || null;
}
