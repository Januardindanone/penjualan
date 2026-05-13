export default function mergeBarang(prev, next) {
  const map = new Map();

  for (const item of [...prev, ...next]) {
    map.set(item.id, item);
  }

  return Array.from(map.values());
}
