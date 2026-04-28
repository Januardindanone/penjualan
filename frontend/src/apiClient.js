const API_BASE = 'http://localhost:8000/api';

export const login = async (username, password) => {
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  const result = await res.json();
  if (res.ok && result.success === true) return result;
  throw new Error(result.message || 'Login Gagal');
};

export const getIdUser = async () => {
  const res = await fetch(`${API_BASE}/me`, {
    credentials: 'include',
  });
  const result = await res.json();
  return result.id_user;
};

export const checkSession = async () => {
  const res = await fetch(`${API_BASE}/me`, {
    credentials: 'include',
  });
  const result = await res.json();
  return result.logged_in === true;
};

export const addPembayaranUtang = async (data) => {
  const res = await fetch(`${API_BASE}/bayar-utang`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    credentials: 'include',
  });
  const result = await res.json();
  if (res.ok && result.success === true) return result;
  throw new Error(result.message || 'Gagal menambahkan penjualan');
};

export const getUtang = async () => {
  const res = await fetch(`${API_BASE}/utang`, {credentials: 'include',});
  const result = await res.json();
  if (res.ok && result.success === true) return result.data || [];
  throw new Error(result.message || 'Gagal memuat data utang');
};

export const getPenjualan = async (filter = 'keseluruhan') => {
  const res = await fetch(`${API_BASE}/penjualan?filter=${encodeURIComponent(filter)}`,{credentials: 'include',});
  const result = await res.json();
  if (res.ok && result.success === true) return result.data || [];
  throw new Error(result.message || 'Gagal memuat data penjualan');
};

export const getRingkasan = async (filter = 'keseluruhan') => {
  const res = await fetch(`${API_BASE}/ringkasan?filter=${encodeURIComponent(filter)}`, {credentials: 'include',});
  const result = await res.json();
  if (res.ok && result.success === true) return result.data || [];
  throw new Error(result.message || 'Gagal memuat data ringkasan');
};

export const getPembeli = async () => {
  const res = await fetch(`${API_BASE}/pembeli`, {credentials: 'include',});
  const result = await res.json();
  if (res.ok && result.success === true) return result.data || [];
  throw new Error(result.message || 'Gagal memuat data pembeli');
};


export const addPenjualan = async (data) => {
  const res = await fetch(`${API_BASE}/penjualan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    credentials: 'include',
  });
  const result = await res.json();
  if (res.ok && result.success === true) return result;
  throw new Error(result.message || 'Gagal menambahkan penjualan');
};


export const getHargaSpesial = async (id_barang) => {
  const res = await fetch(`${API_BASE}/harga-spesial/${id_barang}`, {credentials: 'include',});
  const result = await res.json();
  if (res.ok && result.success === true) return result.data || [];
  throw new Error(result.message || 'Gagal memuat data');
};

export const addHargaSpesial = async (id_barang,  data) => {
  const res = await fetch(`${API_BASE}/harga-spesial/${id_barang}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    credentials: 'include',
  });
  const result = await res.json();
  if (res.ok && result.success === true) return result;
  throw new Error(result.message || 'Gagal menambahkan Harga Spesial');
};

export const deleteHargaSpesial = async (id) => {
  const res = await fetch(`${API_BASE}/harga-spesial/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  const result = await res.json();
  if (res.ok && result.success === true) return result;
  throw new Error(result.message || 'Gagal menghapus harga spesial');
};

export const getBarang = async () => {
  // const res = await fetch(`${API_BASE}/barang`);
  const res = await fetch(`${API_BASE}/barang`, {
    credentials: 'include',
  });
  const result = await res.json();
  if (res.ok && result.success === true) return result.data || [];
  throw new Error(result.message || 'Gagal memuat data');
};

export const addBarang = async (data) => {
  const res = await fetch(`${API_BASE}/barang`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    credentials: 'include',
  });
  const result = await res.json();
  if (res.ok && result.success === true) return result;
  throw new Error(result.message || 'Gagal menambahkan barang');
};

export const updateBarang = async (id, data) => {
  const res = await fetch(`${API_BASE}/barang/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    credentials: 'include',
  });

  const result = await res.json();
  if (res.ok && result.success === true) return result;
  throw new Error(result.message || 'Gagal mengupdate barang');
};

export const deleteBarang = async (id) => {
  const res = await fetch(`${API_BASE}/barang/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  const result = await res.json();
  if (res.ok && result.success === true) return result;
  throw new Error(result.message || 'Gagal menghapus barang');
};

// export const importCSV = async (formData) => {
//   const res = await fetch(`${API_BASE}/barang/import`, {
//     method: 'POST',
//     body: formData, // penting! tanpa Content-Type agar browser set multipart otomatis
//   });

//   const result = await res.json();
//   if (res.ok && result.success === true) return result;
//   throw new Error(result.message || 'Gagal mengimpor CSV');
// };
