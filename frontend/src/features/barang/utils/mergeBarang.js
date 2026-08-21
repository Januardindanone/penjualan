export default function mergeBarang(current = [], changes = []) {
  // CLONE MAP
  const map = new Map();

  // DATA LAMA
  current.forEach((item) => {
    map.set(item.id, item);
  });

  // TERAPKAN DELTA
  changes.forEach((item) => {
    // DELETE
    if (item.deleted_at) {
      map.delete(item.id);

      return;
    }

    // INSERT / UPDATE
    map.set(item.id, item);
  });

  // KEMBALIKAN ARRAY
  return Array.from(map.values()).sort((a, b) => b.id - a.id);
}
