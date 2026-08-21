import { makeLocalId } from "@/shared/utils/id";
import {
  filterVisibleBarang,
  sortBarang,
  toLocalBarang,
} from "../db/barangMapper";
import {
  ensureBarangReplication,
  waitForInitialBarangPull,
} from "../sync/barangReplication";

export async function getBarang(search = "") {
  await waitForInitialBarangPull();

  const { db } = await ensureBarangReplication();
  const rows = await db.barang.find().exec();
  const items = rows.map((row) => toLocalBarang(row.toJSON()));

  return sortBarang(filterVisibleBarang(items, search));
}

export async function subscribeBarang(onChange) {
  await ensureBarangReplication();

  const { db } = await ensureBarangReplication();
  const subscription = db.barang.find().$.subscribe((rows) => {
    const items = rows.map((row) => toLocalBarang(row.toJSON()));

    onChange(sortBarang(filterVisibleBarang(items)));
  });

  return () => subscription.unsubscribe();
}

export async function addBarang(data) {
  const { db } = await ensureBarangReplication();

  // 1. Validasi & normalisasi nama barang (wajib kapital & tanpa spasi berlebih)
  const namaKapital = data?.nama?.trim().toUpperCase();
  if (!namaKapital) {
    throw new Error("Nama barang tidak boleh kosong");
  }

  // 2. Validasi & parsing harga
  const hargaNumber = Number(data?.harga);
  if (isNaN(hargaNumber) || hargaNumber < 0) {
    throw new Error(
      "Harga barang harus berupa angka valid dan tidak boleh negatif",
    );
  }

  // 3. Pengecekan duplikasi nama di database RxDB
  const existingItem = await db.barang
    .findOne({
      selector: { nama: namaKapital },
    })
    .exec();

  if (existingItem) {
    throw new Error(`Barang dengan nama "${namaKapital}" sudah terdaftar`);
  }

  // 4. Inisialisasi ID dan pembentukan data lokal
  const id = makeLocalId("barang");
  const item = toLocalBarang({
    id,
    client_id: id,
    nama: namaKapital,
    harga: hargaNumber,
    revision: 0,
    version: 0,
    updated_at: new Date().toISOString(),
    pending: true,
  });

  // 5. Simpan ke database
  await db.barang.insert(item);

  return {
    status: "success",
    item,
  };
}

export async function updateBarang(id, data) {
  const { db } = await ensureBarangReplication();
  const targetId = String(id);
  const existing = await db.barang.findOne(targetId).exec();
  const item = toLocalBarang({
    ...(existing?.toJSON() || {}),
    id: targetId,
    client_id: existing?.toJSON().client_id || targetId,
    nama: data.nama,
    harga: data.harga,
    updated_at: new Date().toISOString(),
    pending: true,
  });

  await db.barang.incrementalUpsert(item);

  return {
    status: "success",
    item,
  };
}

export async function deleteBarang(id) {
  const { db } = await ensureBarangReplication();
  const targetId = String(id);
  const existing = await db.barang.findOne(targetId).exec();
  const deletedAt = new Date().toISOString();

  if (existing) {
    await existing.remove();
  }

  return {
    status: "success",
    item: {
      id: targetId,
      deleted_at: deletedAt,
      revision: existing?.toJSON().revision || 0,
    },
  };
}
