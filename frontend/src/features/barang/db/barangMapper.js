export function toLocalBarang(item = {}) {
  const id = String(item.id ?? item.client_id ?? item.server_id);

  return {
    id,
    client_id: String(item.client_id || id),
    nama: String(item.nama || "").toUpperCase(),
    harga: Number(item.harga || 0),
    revision: Number(item.revision || 0),
    version: Number(item.version || item.revision || 0),
    updated_at: item.updated_at || new Date().toISOString(),
    deleted_at: item.deleted_at || null,
    pending: Boolean(item.pending),
  };
}

export function toRemoteBarang(doc = {}) {
  return {
    id: doc.id,
    nama: doc.nama,
    harga: doc.harga,
    client_id: doc.client_id || doc.id,
    revision: doc.revision || 0,
    version: doc.version || doc.revision || 0,
    updated_at: doc.updated_at || new Date().toISOString(),
    deleted_at: doc.deleted_at || null,
    deleted: Boolean(doc.deleted_at),
  };
}

export function sortBarang(items = []) {
  return [...items].sort((a, b) => {
    const aNumber = Number(a.id);
    const bNumber = Number(b.id);

    if (Number.isFinite(aNumber) && Number.isFinite(bNumber)) {
      return bNumber - aNumber;
    }

    return String(b.updated_at || b.id).localeCompare(
      String(a.updated_at || a.id),
    );
  });
}

export function filterVisibleBarang(items = [], search = "") {
  const keyword = search.trim().toLowerCase().replace(/\s/g, "");

  return items.filter((item) => {
    if (item.deleted_at) {
      return false;
    }

    if (!keyword) {
      return true;
    }

    return item.nama.toLowerCase().replace(/\s/g, "").includes(keyword);
  });
}
