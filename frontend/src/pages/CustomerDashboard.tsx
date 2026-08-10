// File: src/pages/CustomerDashboard.tsx (FINAL FIX TS1484)

import { useEffect, useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
//import { formatRupiah } from '../utils/formatters'; 

// *******************************************************************
// PERBAIKAN 1: Import Product Detail Modal (tetap impor normal)
import ProductDetailModal from '../components/ProductDetailModal';

// PERBAIKAN 2: Gunakan 'type' untuk mengimpor interface Product
// SISA: Import komponen ProductCardCustomer (default export)
import ProductCardCustomer, { type Product } from '../components/ProductCardCustomer'; 
// *******************************************************************

// HAPUS: interface Product {} DARI SINI

interface Store {
  id: number;
  name: string;
  slug: string;
  description?: string;
  logoUrl?: string;
  _count?: { products: number };
  seller?: { id: number; name: string; email: string };
}

const CustomerDashboard = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  
  // STATE FILTER
  const [searchTerm, setSearchTerm] = useState(''); 
  const [activeCategory, setActiveCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('newest'); 
  const [inStock, setInStock] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const limit = 20;

  // STATE DROPDOWN MENU
  const [showDropdown, setShowDropdown] = useState(false);
  
  // STATE MODAL PROFIL
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [userProfile, setUserProfile] = useState({ name: '', phone: '', email: '' });
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [loadingProfile, setLoadingProfile] = useState(false);

  // STATE MODAL DETAIL PRODUK
  const [showProductDetail, setShowProductDetail] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // STATE: Unread email count
  const [unreadCount, setUnreadCount] = useState(0);
  
  const navigate = useNavigate();

  // FETCH DATA TOKO
  const fetchStores = async () => {
    try {
      const response = await api.get('/stores');
      setStores(response.data);
    } catch (error) {
      console.error("Gagal ambil data toko", error);
    }
  };

  // FETCH DATA PRODUK DARI TOKO
  const fetchStoreProducts = async (storeId: number, resetPage = false) => {
    try {
      if (resetPage) setPage(1);
      const currentPage = resetPage ? 1 : page;
      
      // Build query params
      const params = new URLSearchParams();
      params.append('page', currentPage.toString());
      params.append('limit', limit.toString());
      if (searchTerm) params.append('search', searchTerm);
      if (activeCategory) params.append('category', activeCategory);
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);
      if (inStock) params.append('inStock', 'true');
      params.append('sortBy', sortBy);
      
      const response = await api.get(`/stores/${storeId}/products?${params.toString()}`);
      
      // Backend returns { data: products[], meta: { total, page, limit, totalPages }, store: {...} }
      setProducts(response.data.data || []);
      setTotalProducts(response.data.meta?.total || 0);
      setTotalPages(response.data.meta?.totalPages || 1);
      setSelectedStore(response.data.store || null);
    } catch (error) {
      console.error("Gagal ambil data produk", error);
    }
  };

  const handleBackToStores = () => {
    setSelectedStore(null);
    setProducts([]);
    setSearchTerm('');
    setActiveCategory('');
    setMinPrice('');
    setMaxPrice('');
  };

  const handleAddToCart = async (productId: number) => {
    try {
      await api.post('/carts', { productId, quantity: 1 });
      alert('Berhasil masuk keranjang!');
      navigate('/cart');
    } catch (error: any) {
      alert('Gagal: ' + (error.response?.data?.message || 'Stok habis / Error'));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleDeleteAccount = async () => {
    const confirmDelete = confirm("PERINGATAN: Akun akan dihapus permanen beserta riwayat pesanan.\n\nAnda yakin?");
    if (!confirmDelete) return;

    const confirmAgain = confirm("Yakin 100%? Data tidak bisa kembali.");
    if (!confirmAgain) return;

    try {
        await api.delete('/auth/me');
        alert("Akun berhasil dihapus. Sampai jumpa!");
        localStorage.clear();
        navigate('/login');
    } catch (error) {
        alert("Gagal menghapus akun.");
    }
  };

  const handleProfile = async () => {
    setShowDropdown(false);
    setLoadingProfile(true);
    try {
      const response = await api.get('/auth/me');
      setUserProfile(response.data);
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
      await api.patch('/auth/me', {
        name: editName,
        phone: editPhone
      });
      const updatedProfileResponse = await api.get('/auth/me');
      setUserProfile(updatedProfileResponse.data);
      alert("Profil berhasil diperbarui!");
      setShowProfileModal(false);
    } catch (error: any) {
      alert("Gagal memperbarui profil: " + (error.response?.data?.message || 'Error'));
    } finally {
      setLoadingProfile(false);
    }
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

  const handleShowProductDetail = (product: Product) => {
    setSelectedProduct(product);
    setShowProductDetail(true);
  };
  
  const handleCloseDetailModal = () => {
    setSelectedProduct(null);
    setShowProductDetail(false);
  };

  useEffect(() => {
    if (!selectedStore) {
      fetchStores();
    }
    fetchUnreadCount();
    
    // Poll for new emails every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedStore]);

  // Refetch when filters or page change
  useEffect(() => {
    if (selectedStore) {
      fetchStoreProducts(selectedStore.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, searchTerm, activeCategory, minPrice, maxPrice, inStock, sortBy]);

  return (
    <div 
      onClick={() => setShowDropdown(false)} 
      style={{ padding: '30px', fontFamily: 'Arial, sans-serif', width: '100%', boxSizing: 'border-box', color: 'white', background: '#121212', minHeight: '100vh' }}
    >
      
      {/* HEADER CUSTOMER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid #333', paddingBottom: '20px' }}>
        <h1 style={{ margin: 0 }}>
          {selectedStore ? selectedStore.name : 'Pilih Toko'}
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          
          {selectedStore && (
            <button onClick={handleBackToStores} style={{ background: '#555', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', marginRight: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
              ← Kembali ke Toko
            </button>
          )}

          <button onClick={() => navigate('/orders')} style={{ background: '#e0a800', color: 'black', border: 'none', padding: '10px 20px', borderRadius: '5px', marginRight: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
            Pesanan Saya
          </button>
          
          <div style={{ position: 'relative', marginRight: '10px' }}>
            <button onClick={() => navigate('/inbox')} style={{ background: '#17a2b8', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>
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
          
          <button onClick={() => navigate('/cart')} style={{ background: '#28a745', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', marginRight: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
            Keranjang
          </button>

          {/* DROPDOWN AKUN */}
          <div style={{ position: 'relative' }} onClick={(e) => e.stopPropagation()}>
            <button 
                onClick={() => setShowDropdown(!showDropdown)} 
                style={{ background: '#333', color: 'white', border: '1px solid #555', padding: '10px 15px', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
            >
                Akun Saya ▾
            </button>

            {/* ISI MENU DROPDOWN */}
            {showDropdown && (
                <div style={{
                    position: 'absolute',
                    top: '110%',
                    right: 0,
                    background: '#222',
                    border: '1px solid #444',
                    borderRadius: '8px',
                    width: '250px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
                    zIndex: 100,
                    overflow: 'hidden'
                }}>
                    <div onClick={handleProfile} style={{...dropdownItemStyle, borderBottom: '1px solid #444', padding: '15px'}}>
                        <div style={{fontWeight: 'bold', marginBottom: '5px', color: '#fff'}}>Profil Akun</div>
                        {userProfile.name && <div style={{fontSize: '12px', color: '#aaa'}}>Nama: {userProfile.name}</div>}
                        {userProfile.phone && <div style={{fontSize: '12px', color: '#aaa'}}>Telepon: {userProfile.phone}</div>}
                        {!userProfile.name && !userProfile.phone && <div style={{fontSize: '12px', color: '#888'}}>Klik untuk lengkapi profil</div>}
                    </div>
                    {/* Tombol Hapus Akun */}
                    <div onClick={handleDeleteAccount} style={{...dropdownItemStyle, color: '#ff6b6b'}}>
                        Hapus Akun
                    </div>
                    <div style={{ borderTop: '1px solid #444' }}></div>
                    <div onClick={handleLogout} style={dropdownItemStyle}>
                        Logout
                    </div>
                </div>
            )}
          </div>

        </div>
      </div>

      {/* TAMPILAN DAFTAR TOKO */}
      {!selectedStore && (
        <div>
          <h2 style={{ marginBottom: '20px' }}>Daftar Toko</h2>
          {stores.length === 0 && (
            <div style={{ textAlign: 'center', padding: '50px', background: '#1e1e1e', borderRadius: '8px', border: '1px solid #333' }}>
              <h3>Belum ada toko terdaftar</h3>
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
                  transition: 'transform 0.2s, border-color 0.2s',
                  ':hover': { transform: 'translateY(-5px)', borderColor: '#007bff' }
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
                    Lihat Toko →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FILTER BAR - Tampil hanya saat toko dipilih */}
      {selectedStore && (
      <div style={{ background: '#1e1e1e', padding: '20px', borderRadius: '10px', marginBottom: '30px', border: '1px solid #333' }}>
        <h4 style={{marginTop: 0, marginBottom: '15px', color: '#aaa'}}>Filter & Pencarian</h4>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'center' }}>
          
          {/* Search */}
          <div style={{ flex: 1, minWidth: '200px' }}>
            <input placeholder="Cari nama barang..." value={searchTerm} onChange={e => { setSearchTerm(e.target.value); setPage(1); }} style={inputStyle} />
          </div>

          {/* Kategori */}
          <select value={activeCategory} onChange={e => { setActiveCategory(e.target.value); setPage(1); }} style={inputStyle}>
            <option value="">Semua Kategori</option>
            <option value="Elektronik">Elektronik</option>
            <option value="Fashion">Fashion</option>
            <option value="Olahraga">Olahraga</option>
            <option value="Perlengkapan Belajar">Perlengkapan Belajar</option>
          </select>

          {/* Sorting */}
          <select value={sortBy} onChange={e => { setSortBy(e.target.value); setPage(1); }} style={inputStyle}>
            <option value="newest">Terbaru</option>
            <option value="price_asc">Harga Terendah</option>
            <option value="price_desc">Harga Tertinggi</option>
            <option value="popularity">Terpopuler</option>
          </select>
        </div>

        {/* Range Harga & Stock Filter */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{color: '#aaa', fontSize: '14px'}}>Range Harga:</span>
          <input type="number" placeholder="Min" value={minPrice} onChange={e => { setMinPrice(e.target.value); setPage(1); }} style={{...inputStyle, width: '100px'}} />
          <span>-</span>
          <input type="number" placeholder="Max" value={maxPrice} onChange={e => { setMaxPrice(e.target.value); setPage(1); }} style={{...inputStyle, width: '100px'}} />
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '20px', color: '#aaa', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={inStock} 
              onChange={e => { setInStock(e.target.checked); setPage(1); }}
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span>Tersedia saja</span>
          </label>
        </div>
        
        {/* Products count */}
        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #333', color: '#aaa', fontSize: '14px' }}>
          Menampilkan {products.length} dari {totalProducts} produk
        </div>
      </div>
      )}

      {/* PRODUCT GRID MENGGUNAKAN KOMPONEN BARU */}
      {selectedStore && products.length === 0 && (
          <div style={{ textAlign: 'center', padding: '50px', background: '#1e1e1e', borderRadius: '8px', border: '1px solid #333' }}>
              <h3>Produk tidak ditemukan</h3>
              <p style={{color: '#aaa'}}>Coba ubah filter pencarian atau kategori.</p>
          </div>
      )}

      {selectedStore && products.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '25px' }}>
            {products.map((product) => (
              <ProductCardCustomer 
                  key={product.id}
                  product={product} 
                  onViewDetails={handleShowProductDetail} 
                  onAddToCart={handleAddToCart} 
              />
            ))}
          </div>
      )}

      {/* Pagination Controls */}
      {selectedStore && totalProducts > 0 && (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          gap: '20px', 
          marginTop: '40px',
          padding: '20px',
          background: '#1e1e1e',
          borderRadius: '10px',
          border: '1px solid #333'
        }}>
          <button 
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            style={{
              padding: '12px 24px',
              background: page === 1 ? '#333' : '#007bff',
              color: page === 1 ? '#666' : 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: page === 1 ? 'not-allowed' : 'pointer',
              fontWeight: 'bold',
              transition: 'background 0.2s'
            }}
          >
            ← Previous
          </button>
          
          <div style={{ color: '#aaa', fontSize: '14px' }}>
            <span style={{ fontWeight: 'bold', color: 'white' }}>Page {page}</span>
            {' of '}
            <span style={{ fontWeight: 'bold', color: 'white' }}>
              {totalPages}
            </span>
          </div>
          
          <button 
            onClick={() => setPage(p => p + 1)}
            disabled={page >= totalPages}
            style={{
              padding: '12px 24px',
              background: page >= totalPages ? '#333' : '#007bff',
              color: page >= totalPages ? '#666' : 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: page >= totalPages ? 'not-allowed' : 'pointer',
              fontWeight: 'bold',
              transition: 'background 0.2s'
            }}
          >
            Next →
          </button>
        </div>
      )}

      {/* MODAL DETAIL PRODUK */}
      {showProductDetail && selectedProduct && (
          <ProductDetailModal 
              product={selectedProduct} 
              onClose={handleCloseDetailModal}
          />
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
            <h2 style={{ marginTop: 0, marginBottom: '20px' }}>Profil Akun</h2>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#aaa' }}>Email</label>
              <input 
                type="email" 
                value={userProfile.email} 
                disabled 
                style={{...inputStyle, width: '100%', boxSizing: 'border-box', cursor: 'not-allowed', background: '#333'}} 
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#aaa' }}>Nama</label>
              <input 
                type="text" 
                value={editName} 
                onChange={(e) => setEditName(e.target.value)}
                style={{...inputStyle, width: '100%', boxSizing: 'border-box'}}
                placeholder="Masukkan nama Anda"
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
// Helper Functions & Styles
const inputStyle = { padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#2a2a2a', color: 'white' };
const pageBtnStyle = { padding: '10px 20px', background: '#333', border: '1px solid #555', color: 'white', borderRadius: '5px', cursor: 'pointer' };
const dropdownItemStyle = { padding: '12px 15px', cursor: 'pointer', fontSize: '14px', color: '#ddd', transition: 'background 0.2s', whiteSpace: 'nowrap' };

export default CustomerDashboard;