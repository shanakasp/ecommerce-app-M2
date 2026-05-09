import type { Address } from '../types';

/** API may return Prisma flat fields or a legacy nested shipping object. */
export type OrderShippingSource = {
  shippingFullName?: string | null;
  shippingEmail?: string | null;
  shippingAddress?: unknown;
  shippingCity?: string | null;
  shippingPostalCode?: string | null;
  shippingCountry?: string | null;
};

export type NormalizedOrderShipping = {
  fullName: string;
  email?: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
};

function isNestedShipping(v: unknown): v is Address & { email?: string } {
  return (
    v != null &&
    typeof v === 'object' &&
    !Array.isArray(v) &&
    'address' in (v as object) &&
    typeof (v as { address?: unknown }).address === 'string'
  );
}

/** Safe for Prisma orders (flat strings) and legacy nested `shippingAddress`. */
export function getNormalizedOrderShipping(order: OrderShippingSource): NormalizedOrderShipping | null {
  const nested = isNestedShipping(order.shippingAddress) ? order.shippingAddress : null;
  const street =
    typeof order.shippingAddress === 'string'
      ? order.shippingAddress.trim()
      : nested?.address?.trim() ?? '';

  const fullName =
    (typeof order.shippingFullName === 'string' && order.shippingFullName.trim()) ||
    nested?.fullName?.trim() ||
    '';
  const emailRaw = order.shippingEmail ?? nested?.email;
  const email =
    typeof emailRaw === 'string' && emailRaw.trim() ? emailRaw.trim() : undefined;
  const city =
    (typeof order.shippingCity === 'string' && order.shippingCity.trim()) ||
    nested?.city?.trim() ||
    '';
  const postalCode =
    (typeof order.shippingPostalCode === 'string' && order.shippingPostalCode.trim()) ||
    nested?.postalCode?.trim() ||
    '';
  const country =
    (typeof order.shippingCountry === 'string' && order.shippingCountry.trim()) ||
    nested?.country?.trim() ||
    '';

  if (!fullName && !street && !city && !email) return null;
  return { fullName, email, address: street, city, postalCode, country };
}
