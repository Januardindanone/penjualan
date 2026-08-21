import assert from "node:assert/strict";
import {
  filterVisibleBarang,
  sortBarang,
  toLocalBarang,
  toRemoteBarang,
} from "../src/features/barang/db/barangMapper.js";

const remote = {
  id: "barang-device-1",
  client_id: "barang-device-1",
  server_id: 10,
  nama: "beras",
  harga: "12000",
  stok: "5",
  revision: "7",
  version: "3",
  updated_at: "2026-05-19 10:00:00",
};

const local = toLocalBarang(remote);

assert.equal(local.id, "barang-device-1");
assert.equal(local.server_id, 10);
assert.equal(local.nama, "BERAS");
assert.equal(local.harga, 12000);
assert.equal(local.stok, 5);
assert.equal(local.revision, 7);
assert.equal(local.version, 3);

const pushed = toRemoteBarang(local);
assert.equal(pushed.id, "barang-device-1");
assert.equal(pushed.server_id, 10);
assert.equal(pushed.deleted, false);

assert.deepEqual(filterVisibleBarang([local, { ...local, id: "x", deleted_at: "now" }]), [local]);
assert.equal(sortBarang([{ id: "a", updated_at: "2026-01-01" }, { id: "b", updated_at: "2026-02-01" }])[0].id, "b");

console.log("critical frontend sync tests passed");
