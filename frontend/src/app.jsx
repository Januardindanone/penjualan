import { useState, useEffect } from 'preact/hooks';
import TambahPenjualan from './pages/TambahPenjualan';
import Penjualan from './pages/Penjualan';
import Utang from './pages/Utang';
import Barang from './pages/Barang';
import Login from './pages/Login';
import TabItem from './components/TabItem';
import { checkSession } from './api';


export function App() {
  const [tab, setTab] = useState('tambahPenjualan');
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  useEffect(() => {
    // Panggil fungsi checkSession dari api.js
    checkSession()
      .then(loggedIn => setIsLoggedIn(loggedIn))
      .catch(err => {
        console.error('Gagal cek session:', err);
        setIsLoggedIn(false);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div class="p-4">Loading...</div>;
  }

  if (!isLoggedIn) {
    return <Login onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <div class="h-screen flex flex-col">
      <div class="flex-1 p-4 overflow-y-auto">
        <div className={tab === 'tambahPenjualan' ? 'block' : 'hidden'}>
          <TambahPenjualan />
        </div>
        {tab === 'penjualan' && <Penjualan />}
        {tab === 'utang' && <Utang />}
        {tab === 'barang' && <Barang />}
      </div>

      <div class="grid grid-cols-4 border-t bg-white">
        <TabItem icon="➕" label="Tambah" active={tab === 'tambahPenjualan'} onClick={() => setTab('tambahPenjualan')} />
        <TabItem icon="📊" label="Penjualan" active={tab === 'penjualan'} onClick={() => setTab('penjualan')} />
        <TabItem icon="💳" label="Utang" active={tab === 'utang'} onClick={() => setTab('utang')} />
        <TabItem icon="📦" label="Barang" active={tab === 'barang'} onClick={() => setTab('barang')} />
      </div>
    </div>
  );
}
