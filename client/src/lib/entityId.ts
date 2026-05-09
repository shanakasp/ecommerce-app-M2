/** Prisma uses `id`; legacy Mongo/localStorage used `_id`. */
export function entityId(obj: { id?: string; _id?: string } | null | undefined): string {
  if (!obj) return '';
  const v = obj.id ?? obj._id;
  return typeof v === 'string' ? v.trim() : '';
}
