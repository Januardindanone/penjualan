import { createRxDatabase } from "rxdb";
import { RxDBMigrationSchemaPlugin } from "rxdb/plugins/migration-schema";
import { addRxPlugin } from "rxdb/plugins/core";
import { getRxStorageDexie } from "rxdb/plugins/storage-dexie";
import { wrappedValidateAjvStorage } from "rxdb/plugins/validate-ajv";

// SEMENTARA NONAKTIFKAN ENCRYPTION
// karena menyebabkan konflik database lama.
// Aktifkan lagi nanti setelah sistem stabil.

// import { wrappedKeyEncryptionCryptoJsStorage } from "rxdb/plugins/encryption-crypto-js";

addRxPlugin(RxDBMigrationSchemaPlugin);

let dbPromise = null;

const barangSchema = {
  title: "barang schema",
  version: 1,
  primaryKey: "id",
  type: "object",

  properties: {
    id: {
      type: "string",
      maxLength: 100,
    },

    nama: {
      type: "string",
    },

    client_id: {
      type: "string",
    },

    harga: {
      type: "number",
    },

    revision: {
      type: "number",
      minimum: 0,
    },

    version: {
      type: "number",
      minimum: 0,
    },

    updated_at: {
      type: "string",
    },

    deleted_at: {
      type: ["string", "null"],
    },

    pending: {
      type: "boolean",
    },
  },

  required: [
    "id",
    "client_id",
    "nama",
    "harga",
    "revision",
    "version",
    "updated_at",
  ],

  indexes: ["revision", "nama", "updated_at"],
};

const syncQueueSchema = {
  title: "sync queue schema",
  version: 1,
  primaryKey: "id",

  type: "object",

  properties: {
    id: {
      type: "string",
      maxLength: 100,
    },

    entity: {
      type: "string",
    },

    action: {
      type: "string",
    },

    target_id: {
      type: "string",
    },

    payload: {
      type: "object",
      additionalProperties: true,
    },

    created_at: {
      type: "number",
    },

    attempt_count: {
      type: "number",
      minimum: 0,
    },

    next_retry_at: {
      type: "number",
      minimum: 0,
    },

    last_error: {
      type: ["string", "null"],
    },
  },

  required: [
    "id",
    "entity",
    "action",
    "target_id",
    "payload",
    "created_at",
    "attempt_count",
    "next_retry_at",
  ],

  indexes: ["entity", "created_at", "next_retry_at"],

  // sementara nonaktifkan encryption queue
  // encrypted: ["payload"],
};

export async function getLocalDb() {
  if (!dbPromise) {
    dbPromise = createRxDatabase({
      name: "pencatatan_penjualan_local",

      storage: wrappedValidateAjvStorage({
        storage: getRxStorageDexie(),
      }),

      // sementara nonaktifkan password
      // untuk menghindari DB1 error
      // password: import.meta.env.VITE_LOCAL_DB_PASSWORD,

      multiInstance: true,
    }).then(async (db) => {
      await db.addCollections({
        barang: {
          schema: barangSchema,

          migrationStrategies: {
            1: (oldDoc) => ({
              ...oldDoc,

              client_id: oldDoc.client_id || oldDoc.id,

              version: oldDoc.version || oldDoc.revision || 0,

              updated_at: oldDoc.updated_at || new Date().toISOString(),

              pending: oldDoc.pending || false,
            }),
          },
        },

        sync_queue: {
          schema: syncQueueSchema,

          migrationStrategies: {
            1: (oldDoc) => ({
              ...oldDoc,

              attempt_count: oldDoc.attempt_count || 0,

              next_retry_at: oldDoc.next_retry_at || 0,

              last_error: oldDoc.last_error || null,
            }),
          },
        },
      });

      return db;
    });
  }

  return dbPromise;
}
