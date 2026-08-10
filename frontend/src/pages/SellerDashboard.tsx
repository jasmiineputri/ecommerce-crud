import { useEffect, useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { formatRupiah } from '../utils/formatters';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  images: string[];
  description: string;
  stock: number;
  sizeChart?: string;
}

interface Store {
  id: number;
  name: string;
  slug: string;
  description?: string;
  logoUrl?: string;
  _count?: { products: number };
  seller?: { id: number; name: string; email: string };
}

const SellerDashboard = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  
  // Filter State
  const [searchTerm, setSearchTerm] = useState(''); 
  const [activeCategory, setActiveCategory] = useState('');
  
  // Modal State
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // STATE BARU: Untuk mengontrol tampilan dropdown "Akun Saya"
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  
  // STATE BARU: Modal Profil
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [sellerProfile, setSellerProfile] = useState({ name: '', phone: '', email: '' });
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [loadingProfile, setLoadingProfile] = useState(false);
  
  // STATE: Unread email count
  const [unreadCount, setUnreadCount] = useState(0);
  
  const navigate = useNavigate();

  // FETCH DATA TOKO MILIK SELLER (bukan semua toko)
  const fetchStores = async () => {
    try {
      const response = await api.get('/stores/my');
      // Backend mengembalikan single object, bukan array
      setStores([response.data]);
    } catch (error) {
      console.error("Gagal ambil data toko", error);
      setStores([]);
    }
  };

  // FETCH DATA PRODUK DARI TOKO
  const fetchStoreProducts = async (storeId: number) => {
    try {
      const response = await api.get(`/stores/${storeId}/products`);
      // Backend returns { data: products[], meta: {...}, store: {...} }
      setProducts(response.data.data || []);
      setSelectedStore(response.data.store || response.data);
    } catch (error) {
      console.error("Gagal ambil data produk", error);
    }
  };

  const handleBackToStores = () => {
    setSelectedStore(null);
    setProducts([]);
    setSearchTerm('');
    setActiveCategory('');
  };

  const fetchProducts = async () => {
    if (!selectedStore) return;
    fetchStoreProducts(selectedStore.id);
  };

  const handleDeleteProduct = async (productId: number, productName: string) => {
    if (confirm(`Yakin ingin menghapus "${productName}" selamanya?`)) {
      try {
        await api.delete(`/products/${productId}`);
        fetchProducts();
      } catch (err) { alert('Gagal hapus'); }
    }
  };

  const handleEditClick = (product: Product) => {
      setEditingProduct(product);
      setShowForm(true);
  };
  
  const handleFormFinish = () => {
    setShowForm(false);
    setEditingProduct(null);
    fetchProducts();
  };

  // Fetch unread email count
  const fetchUnreadCount = async () => {
    try {
      const response = await api.get('/notifications/unread/count');
      setUnreadCount(response.data.count);
    } catch (error) {
      console.error('Failed to fetch unread count', error);
    }
  };

  // FUNGSI LOGOUT YANG SUDAH ADA
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };
  
  // FUNGSI BARU: Untuk menampilkan modal Profil Akun
  const handleProfileClick = async () => {
    setIsAccountDropdownOpen(false);
    setLoadingProfile(true);
    try {
      const response = await api.get('/auth/me');
      setSellerProfile(response.data);
      setEditName(response.data.name);
      setEditPhone(response.data.phone);
      setShowProfileModal(true);
    } catch (error) {
      alert("Gagal mengambil data profil");
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleSaveProfile = async () => {
    setLoadingProfile(true);
    try {
      const response = await api.patch('/auth/me', {
        name: editName,
        phone: editPhone
      });
      setSellerProfile(response.data);
      alert("Profil berhasil diperbarui!");
      setShowProfileModal(false);
    } catch (error: any) {
      alert("Gagal memperbarui profil: " + (error.response?.data?.message || 'Error'));
    } finally {
      setLoadingProfile(false);
    }
  };
  
  // FUNGSI BARU: Untuk Hapus Akun
  const handleDeleteAccount = async () => {
      setIsAccountDropdownOpen(false);
      const isConfirmed = confirm("PERINGATAN! Anda yakin ingin menghapus akun penjual Anda? Aksi ini tidak dapat dibatalkan.");
      if (isConfirmed) {
          try {
              // Gunakan endpoint /auth/me yang sama seperti customer
              await api.delete('/auth/me'); 
              alert("Akun Anda berhasil dihapus.");
              handleLogout(); // Logout setelah akun dihapus
          } catch (error) {
              alert("Gagal menghapus akun. Mohon coba lagi.");
              console.error(error);
          }
      }
  };

  useEffect(() => {
    if (!selectedStore) {
      fetchStores();
    }
    fetchUnreadCount();
    
    // Poll for new emails every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, [selectedStore]);

  // Filter produk di frontend
  const filteredProducts = products.filter(product => {
    const matchSearch = !searchTerm || product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = !activeCategory || product.category === activeCategory;
    return matchSearch && matchCategory;
  });

  // Gaya (styling) tambahan untuk dropdown
  const dropdownStyle: React.CSSProperties = {
    position: 'absolute',
    top: '100%', // Muncul di bawah tombol
    right: 0,
    background: '#333',
    border: '1px solid #555',
    borderRadius: '5px',
    padding: '5px 0',
    minWidth: '150px',
    zIndex: 20, // Pastikan di atas elemen lain
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 4px 10px rgba(0,0,0,0.5)'
  };

  const dropdownItemStyle: React.CSSProperties = {
      padding: '10px 15px',
      cursor: 'pointer',
      textAlign: 'left',
      background: 'none',
      border: 'none',
      color: 'white',
      width: '100%'
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', width: '100%', boxSizing: 'border-box', background: '#121212', minHeight: '100vh', color: 'white' }}>
      
      {/* HEADER SELLER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid #333', paddingBottom: '20px' }}>
        <div>
            <h1 style={{ margin: 0 }}>
              {selectedStore ? selectedStore.name : 'Dashboard Penjual'}
            </h1>
            <p style={{ color: '#aaa', marginTop: '5px' }}>
              {selectedStore ? 'Kelola produk toko Anda' : 'Pilih toko untuk kelola produk'}
            </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {selectedStore && (
            <>
              <button onClick={handleBackToStores} style={{ background: '#555', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', marginRight: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
                ← Kembali ke Toko
              </button>
              <button onClick={() => { setEditingProduct(null); setShowForm(true); }} style={{ background: '#007bff', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', marginRight: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
                + Tambah Produk
              </button>
            </>
          )}
          <button onClick={() => navigate('/orders')} style={{ background: '#28a745', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', marginRight: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
            Kelola Pesanan
          </button>
          <button onClick={() => navigate('/admin')} style={{ background: '#6f42c1', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', marginRight: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
            Laporan Penjualan
          </button>
          <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', marginRight: '10px' }}>
            <button onClick={() => navigate('/inbox')} style={{ background: '#17a2b8', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', display: 'block' }}>
              Inbox
            </button>
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-10px',
                right: '-10px',
                background: '#dc3545',
                color: 'white',
                borderRadius: '50%',
                width: '22px',
                height: '22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 'bold',
                border: '2px solid #0d0d0d',
                pointerEvents: 'none'
              }}>
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </div>
          
          {/* BAGIAN DROPDOWN AKUN SAYA YANG BARU */}
          <div style={{ position: 'relative', marginLeft: '10px' }}>
              <button 
                  onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)} 
                  style={{ 
                      background: '#555', 
                      color: 'white', 
                      border: 'none', 
                      padding: '10px 20px', 
                      borderRadius: '5px', 
                      fontWeight: 'bold', 
                      cursor: 'pointer' 
                  }}
              >
                  Akun Saya ▼
              </button>
              
              {isAccountDropdownOpen && (
                  <div style={dropdownStyle}>
                      <button 
                          onClick={handleProfileClick} 
                          style={{...dropdownItemStyle}} // GANTI: Hapus styling hover yang error
                      >
                          Profil Akun
                      </button>
                      <button 
                          onClick={handleLogout} 
                          style={{...dropdownItemStyle}} // GANTI: Hapus styling hover yang error
                      >
                          Logout
                      </button>
                      <button 
                          onClick={handleDeleteAccount} 
                          style={{...dropdownItemStyle, color: '#ff6b6b'}} // GANTI: Hapus styling hover yang error
                      >
                          Hapus Akun
                      </button>
                  </div>
              )}
          </div>
          {/* AKHIR BAGIAN DROPDOWN */}
          
        </div>
      </div>

      {/* TAMPILAN DAFTAR TOKO */}
      {!selectedStore && (
        <div>
          <h2 style={{ marginBottom: '20px' }}>Toko Saya</h2>
          {stores.length === 0 && (
            <div style={{ textAlign: 'center', padding: '50px', background: '#1e1e1e', borderRadius: '8px', border: '1px solid #333' }}>
              <h3>Belum ada toko</h3>
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
            {stores.map((store) => (
              <div 
                key={store.id}
                onClick={() => fetchStoreProducts(store.id)}
                style={{
                  background: '#1e1e1e',
                  border: '1px solid #333',
                  borderRadius: '10px',
                  padding: '20px',
                  cursor: 'pointer',
                  transition: 'transform 0.2s, border-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.borderColor = '#007bff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#333';
                }}
              >
                {store.logoUrl && (
                  <img src={store.logoUrl} alt={store.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px', marginBottom: '15px' }} />
                )}
                <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>{store.name}</h3>
                {store.description && (
                  <p style={{ color: '#aaa', fontSize: '14px', margin: '0 0 10px 0' }}>{store.description}</p>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #333' }}>
                  <span style={{ color: '#888', fontSize: '12px' }}>
                    {store._count?.products || 0} Produk
                  </span>
                  <button 
                    style={{ background: '#007bff', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', fontSize: '12px', fontWeight: 'bold' }}
                  >
                    Kelola Toko →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FORM MODAL - Tampil hanya saat toko dipilih */}
      {showForm && selectedStore && (
        <ProductForm 
          existingProduct={editingProduct}
          onFinish={handleFormFinish} 
          onCancel={() => { setShowForm(false); setEditingProduct(null); }} 
        />
      )}
      
      {/* SEARCH & FILTER - Tampil hanya saat toko dipilih */}
      {selectedStore && (
      <>
      <div style={{ marginBottom: '30px', display: 'flex', gap: '10px', alignItems: 'center', background: '#1e1e1e', padding: '15px', borderRadius: '8px', border: '1px solid #333' }}>
        <input placeholder="Cari produk Anda..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={inputStyle} />
        <select value={activeCategory} onChange={e => setActiveCategory(e.target.value)} style={inputStyle}>
          <option value="">Semua Kategori</option>
          <option value="Elektronik">Elektronik</option>
          <option value="Fashion">Fashion</option>
          <option value="Olahraga">Olahraga</option>
          <option value="Perlengkapan Belajar">Perlengkapan Belajar</option>
        </select>
      </div>
      
      {/* GRID PRODUK SELLER */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '25px' }}>
        {filteredProducts.map((product) => (
          <div key={product.id} style={{ background: '#1e1e1e', border: '1px solid #333', padding: '15px', borderRadius: '10px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            
            {/* Indikator Stok Habis */}
            {product.stock === 0 && (
                <div style={{position: 'absolute', top: 10, left: 10, background: 'red', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold', zIndex: 10}}>
                    STOK HABIS
                </div>
            )}

            <div style={{ marginBottom: '15px', borderRadius: '8px', overflow: 'hidden', height: '180px', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {product.images.length > 0 ? (
                <img src={`http://localhost:3000/uploads/${product.images[0]}`} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: product.stock === 0 ? 0.5 : 1 }} />
              ) : <span style={{color:'#555'}}>No Image</span>}
            </div>
            
            <h3 style={{ margin: '0 0 5px 0', fontSize: '16px', color: '#fff' }}>{product.name}</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '14px' }}>
                <span style={{color: '#aaa'}}>{product.category}</span>
                <span style={{color: '#0f0'}}>{formatRupiah(product.price)}</span>
            </div>

            <div style={{ background: '#2a2a2a', padding: '8px', borderRadius: '5px', marginBottom: '15px', textAlign: 'center' }}>
                <span style={{ color: product.stock < 5 ? '#ff6b6b' : 'white', fontWeight: 'bold' }}>
                    Sisa Stok: {product.stock}
                </span>
            </div>

            {/* ACTION BUTTONS */}
            <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                <button 
                    onClick={() => handleEditClick(product)}
                    style={{ flex: 1, padding: '10px', background: '#ffc107', color: 'black', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                    Edit / Restock
                </button>
                <button 
                    onClick={() => handleDeleteProduct(product.id, product.name)}
                    style={{ flex: 1, padding: '10px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                    Hapus
                </button>
            </div>
          </div>
        ))}
      </div>
      </>
      )}

      {/* MODAL PROFIL */}
      {showProfileModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#1e1e1e',
            border: '1px solid #444',
            borderRadius: '10px',
            padding: '30px',
            width: '100%',
            maxWidth: '400px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.8)'
          }}>
            <h2 style={{ marginTop: 0, marginBottom: '20px' }}>Profil Akun Penjual</h2>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#aaa' }}>Email</label>
              <input 
                type="email" 
                value={sellerProfile.email} 
                disabled 
                style={{...inputStyle, width: '100%', boxSizing: 'border-box', cursor: 'not-allowed', background: '#333'}} 
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#aaa' }}>Nama Toko</label>
              <input 
                type="text" 
                value={editName} 
                onChange={(e) => setEditName(e.target.value)}
                style={{...inputStyle, width: '100%', boxSizing: 'border-box'}}
                placeholder="Masukkan nama toko Anda"
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#aaa' }}>Nomor Telepon</label>
              <input 
                type="tel" 
                value={editPhone} 
                onChange={(e) => setEditPhone(e.target.value)}
                style={{...inputStyle, width: '100%', boxSizing: 'border-box'}}
                placeholder="Masukkan nomor telepon Anda"
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button 
                onClick={() => setShowProfileModal(false)}
                disabled={loadingProfile}
                style={{
                  padding: '10px 20px',
                  background: '#555',
                  border: 'none',
                  borderRadius: '5px',
                  color: 'white',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Batal
              </button>
              <button 
                onClick={handleSaveProfile}
                disabled={loadingProfile}
                style={{
                  padding: '10px 20px',
                  background: '#007bff',
                  border: 'none',
                  borderRadius: '5px',
                  color: 'white',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  opacity: loadingProfile ? 0.6 : 1
                }}
              >
                {loadingProfile ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const inputStyle = { flex: 1, padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#2a2a2a', color: 'white' };

export default SellerDashboard;