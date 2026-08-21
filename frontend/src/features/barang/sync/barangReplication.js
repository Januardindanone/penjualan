import { replicateRxCollection } from "rxdb/plugins/replication";

import { getLocalDb } from "@/shared/db/rxdb";
import { setSyncStatus } from "@/shared/sync/syncStatus";
import { pullBarangChanges, pushBarangChanges } from "../api/barangApi";
import { toLocalBarang, toRemoteBarang } from "../db/barangMapper";

let replicationState = null;

function sanitizeBarang(doc) {
  return {
    id: String(doc.client_id || doc.id),

    nama: doc.nama || "",

    harga: Number(doc.harga || 0),

    client_id: String(doc.client_id || doc.id),

    revision: Number(doc.revision || 0),

    version: Number(doc.version || 1),

    updated_at: doc.updated_at || new Date().toISOString(),

    deleted_at: doc.deleted_at || null,

    pending: false,

    _deleted: Boolean(doc.deleted_at),
  };
}

export async function ensureBarangReplication() {
  const db = await getLocalDb();

  if (!replicationState) {
    replicationState = replicateRxCollection({
      collection: db.barang,

      replicationIdentifier: "barang-rest-replication-v2",

      deletedField: "deleted_at",

      live: true,

      retryTime: 5000,

      push: {
        batchSize: 50,

        async handler(changeRows) {
          const conflicts = await pushBarangChanges(
            changeRows.map((row) => ({
              newDocumentState: toRemoteBarang(
                sanitizeBarang(row.newDocumentState),
              ),

              assumedMasterState: row.assumedMasterState
                ? toRemoteBarang(sanitizeBarang(row.assumedMasterState))
                : null,
            })),
          );

          return (conflicts || []).map((item) => sanitizeBarang(item));
        },
      },

      pull: {
        batchSize: 100,

        async handler(checkpointOrNull, batchSize) {
          const res = await pullBarangChanges(checkpointOrNull, batchSize);

          const documents = (res.documents || []).map((item) =>
            sanitizeBarang(item),
          );

          return {
            documents,

            checkpoint: res.checkpoint ||
              checkpointOrNull || {
                revision: 0,
              },
          };
        },
      },
    });

    replicationState.error$.subscribe((err) => {
      console.error("BARANG REPLICATION ERROR:", err);

      setSyncStatus({
        error: err?.message || "Sync gagal",

        active: false,
      });
    });

    replicationState.active$.subscribe((active) => {
      setSyncStatus({
        active,

        error: active ? null : undefined,

        lastSyncedAt: active ? undefined : new Date().toISOString(),
      });
    });
  }

  return {
    db,
    replicationState,
  };
}

export async function waitForInitialBarangPull() {
  const { replicationState: state } = await ensureBarangReplication();

  await Promise.race([
    state.awaitInitialReplication(),

    new Promise((resolve) => setTimeout(resolve, 1200)),
  ]);
}
