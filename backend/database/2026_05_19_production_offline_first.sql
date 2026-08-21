-- Production offline-first support
-- Safe version without stok migration

ALTER TABLE barang
ADD COLUMN client_id VARCHAR(100) NULL AFTER id,
ADD COLUMN version INT NOT NULL DEFAULT 1 AFTER revision;

UPDATE barang
SET client_id = CAST(id AS CHAR)
WHERE client_id IS NULL;

ALTER TABLE barang
MODIFY client_id VARCHAR(100) NOT NULL,
ADD UNIQUE KEY uq_barang_client_id (client_id),
ADD INDEX idx_barang_revision_id (revision, id),
ADD INDEX idx_barang_updated_id (updated_at, id),
ADD INDEX idx_barang_deleted (deleted_at);

ALTER TABLE penjualan
ADD COLUMN client_request_id VARCHAR(100) NULL AFTER id,
ADD UNIQUE KEY uq_penjualan_client_request_id (client_request_id),
ADD INDEX idx_penjualan_created_at (created_at),
ADD INDEX idx_penjualan_pembeli (id_pembeli),
ADD INDEX idx_penjualan_lunas (is_lunas);

ALTER TABLE detail_penjualan
ADD INDEX idx_detail_penjualan_barang (id_barang),
ADD INDEX idx_detail_penjualan_penjualan (id_penjualan);

ALTER TABLE pembayaran_utang
ADD COLUMN client_request_id VARCHAR(100) NULL AFTER id,
ADD UNIQUE KEY uq_pembayaran_client_request_id (client_request_id),
ADD INDEX idx_pembayaran_penjualan (id_penjualan);

CREATE TABLE IF NOT EXISTS refresh_tokens (
id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
user_id BIGINT UNSIGNED NOT NULL,
token_hash CHAR(64) NOT NULL,
device_id VARCHAR(100) NULL,
user_agent VARCHAR(255) NULL,
ip_address VARCHAR(64) NULL,
expires_at DATETIME NOT NULL,
revoked_at DATETIME NULL,
replaced_by_hash CHAR(64) NULL,
created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
UNIQUE KEY uq_refresh_token_hash (token_hash),
INDEX idx_refresh_user (user_id),
INDEX idx_refresh_expiry (expires_at),
INDEX idx_refresh_revoked (revoked_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sync_conflicts (
id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
entity VARCHAR(50) NOT NULL,
client_id VARCHAR(100) NOT NULL,
client_state JSON NULL,
server_state JSON NULL,
resolution VARCHAR(50) NOT NULL,
created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
INDEX idx_sync_conflicts_entity_client (entity, client_id),
INDEX idx_sync_conflicts_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
