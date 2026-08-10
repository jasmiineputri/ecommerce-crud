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
  stock: number;
  description: string;
  sizeChart?: string;

}

const Dashboard = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState(''); 
  const [submittedSearchTerm, setSubmittedSearchTerm] = useState(''); 
  const [activeCategory, setActiveCategory] = useState('');
  
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null); // State untuk produk yang sedang diedit
  
  const navigate = useNavigate();

  const fetchProducts = async () => {
    const params = {
      search: submittedSearchTerm || undefined,      
      category: activeCategory || undefined, 
    };
    try {
      const response = await api.get('/products', { params });
      setProducts(response.data);
    } catch (error) {
      console.error("Gagal ambil data", error);
    }
  };

  const handleSearchClick = () => {
    setSubmittedSearchTerm(searchTerm);
  };
  
  const handleAddToCart = async (productId: number) => {
    try {
      await api.post('/carts', { productId, quantity: 1 });
      alert('Produk berhasil ditambahkan ke keranjang!');
    } catch (error: any) {
      alert('Gagal: ' + (error.response?.data?.message || 'Server error'));
    }
  };

  const handleDeleteProduct = async (productId: number, productName: string) => {
    if (confirm(`Hapus "${productName}"?`)) {
      try {
        await api.delete(`/products/${productId}`);
        fetchProducts();
      } catch (err) { alert('Gagal hapus'); }
    }
  };

  // Handler Tombol Edit
  const handleEditClick = (product: Product) => {
      setEditingProduct(product); // Isi data produk ke state
      setShowForm(true); // Tampilkan form
  };
  
  const handleFormFinish = () => {
    setShowForm(false);
    setEditingProduct(null); // Reset edit state
    fetchProducts();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  useEffect(() => {
    fetchProducts();
  }, [submittedSearchTerm, activeCategory]); 

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', width: '100%', boxSizing: 'border-box' }}>
      
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ margin: 0, fontSize: '28px' }}>Dashboard Produk</h1>
        <div>
          <button onClick={() => navigate('/admin')} style={{ background: '#6f42c1', color: 'white', border: 'none', padding: '12px 20px', cursor: 'pointer', borderRadius: '5px', marginRight: '10px', fontWeight: 'bold' }}>Stats</button>
          <button onClick={() => navigate('/orders')} style={{ background: '#e0a800', color: 'black', border: 'none', padding: '12px 20px', cursor: 'pointer', borderRadius: '5px', marginRight: '10px', fontWeight: 'bold' }}>Pesanan</button>
          
          {/* Tombol Tambah Baru */}
          <button onClick={() => { setEditingProduct(null); setShowForm(true); }} style={{ background: '#007bff', color: 'white', border: 'none', padding: '12px 20px', cursor: 'pointer', borderRadius: '5px', marginRight: '10px', fontWeight: 'bold' }}>+ Tambah</button>
          
          <button onClick={() => navigate('/cart')} style={{ background: '#28a745', color: 'white', border: 'none', padding: '12px 20px', cursor: 'pointer', borderRadius: '5px', marginRight: '10px', fontWeight: 'bold' }}>Cart</button>
          <button onClick={handleLogout} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '12px 20px', cursor: 'pointer', borderRadius: '5px', fontWeight: 'bold' }}>Logout</button>
        </div>
      </div>

      {/* FORM POPUP (Bisa Mode Edit atau Tambah) */}
      {showForm && (
        <ProductForm 
          existingProduct={editingProduct} // Kirim data jika edit
          onFinish={handleFormFinish} 
          onCancel={() => { setShowForm(false); setEditingProduct(null); }} 
        />
      )}

      {/* SEARCH BAR */}
      <div style={{ marginBottom: '30px', display: 'flex', gap: '10px', alignItems: 'center', background: '#222', padding: '15px', borderRadius: '8px' }}>
        <input placeholder="Cari nama produk..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ flex: 1, padding: '12px', border: '1px solid #444', borderRadius: '5px', background: 'white', color: 'black' }} />
        <button onClick={handleSearchClick} style={{ padding: '12px 20px', border: 'none', cursor: 'pointer', borderRadius: '5px', background: 'white', color: 'black', fontWeight: 'bold' }}>Search</button>
        <select value={activeCategory} onChange={e => setActiveCategory(e.target.value)} style={{ padding: '12px', border: '1px solid #444', borderRadius: '5px', background: 'white', color: 'black', minWidth: '150px' }}>
          <option value="">-- Semua Kategori --</option>
          <option value="Elektronik">Elektronik</option>
          <option value="Olahraga">Olahraga</option>
          <option value="Perlengkapan Belajar">Perlengkapan Belajar</option>
        </select>
      </div>
      
      {/* GRID PRODUK */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '25px', marginTop: '20px' }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: '1px solid #333', background: '#1a1a1a', padding: '10px', borderRadius: '10px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            
            {/* Tombol Hapus */}
            <button onClick={() => handleDeleteProduct(product.id, product.name)} title="Hapus" style={{ position: 'absolute', top: '-10px', right: '-10px', background: 'red', color: 'white', border: '2px solid #222', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontWeight: 'bold', zIndex: 10 }}>X</button>
            
            {/* Tombol Edit (BARU) */}
            <button onClick={() => handleEditClick(product)} title="Edit Stok / Info" style={{ position: 'absolute', top: '-10px', left: '-10px', background: '#ffc107', color: 'black', border: '2px solid #222', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontWeight: 'bold', zIndex: 10 }}>✎</button>

            <div style={{ marginBottom: '10px', borderRadius: '8px', overflow: 'hidden' }}>
              {product.images.length > 0 ? (
                <img src={`http://localhost:3000/uploads/${product.images[0]}`} alt={product.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              ) : (<div style={{ height: '180px', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#777' }}>No Image</div>)}
            </div>
            
            <h3 style={{ margin: '0 0 5px 0', fontSize: '16px', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={product.name}>{product.name}</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ background: '#333', padding: '2px 8px', borderRadius: '10px', fontSize: '11px', color: '#ccc' }}>{product.category}</span>
              <span style={{ fontWeight: 'bold', color: '#0f0', fontSize: '14px' }}>Rp{product.price.toLocaleString('id-ID')}</span>
            </div>
            
            {/* Stok Display */}
            <div style={{fontSize: '12px', color: product.stock < 5 ? 'red' : '#aaa', marginBottom: '10px'}}>
                Stok: {product.stock} {product.stock === 0 && "(Habis)"}
            </div>

            <button onClick={() => handleAddToCart(product.id)} disabled={product.stock === 0} style={{ padding: '12px', background: product.stock === 0 ? '#555' : '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: product.stock === 0 ? 'not-allowed' : 'pointer', width: '100%', marginTop: 'auto', fontWeight: 'bold', fontSize: '13px' }}>
              {product.stock === 0 ? 'Habis' : '+ Add to Cart'}
            </button>
          </div>
        ))}
      </div>

      {products.length === 0 && !showForm && (
        <div style={{ textAlign: 'center', padding: '50px', color: '#777' }}>
          <h3>Produk tidak ditemukan</h3>
        </div>
      )}
    </div>
  );
};

export default Dashboard;