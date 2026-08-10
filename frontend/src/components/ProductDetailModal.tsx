// File: src/components/ProductDetailModal.tsx
import React from 'react';
import ImageGallery from './ImageGallery';

// Interface Product disamakan dengan CustomerDashboard.tsx
interface Product {
  id: number;
  name: string;
  description: string;
  price?: number;
  stock?: number;
  category?: string;
  images?: string[];
  sizeChart?: string | null;
}

interface ModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductDetailModal: React.FC<ModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  // Fungsi untuk memformat size chart (memisahkan baris agar mudah dibaca)
  const formatSizeChart = (chart: string) => {
    if (!chart) return <p style={{ color: '#777' }}>Data Size Chart tidak tersedia.</p>;

    // Pisahkan berdasarkan baris baru (\n)
    return chart.split('\n').map((line, index) => (
      <p key={index} style={{ margin: '5px 0', fontSize: '14px', lineHeight: '1.4' }}>
        {line}
      </p>
    ));
  };

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalContentStyle} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={closeButtonStyle}>&times;</button>
        
        <h2 style={{color: '#fff', borderBottom: '1px solid #444', paddingBottom: '10px'}}>{product.name} Detail</h2>
        
        {/* --- KONTAINER UTAMA (Image Gallery + Info) --- */}
        <div style={mainContainerStyle}>
          
          {/* --- BAGIAN KIRI: IMAGE GALLERY --- */}
          <div style={galleryColumnStyle}>
            {product.images && product.images.length > 0 ? (
              <ImageGallery images={product.images} productName={product.name} />
            ) : (
              <div style={noImageStyle}>
                <p>📷 Tidak ada gambar tersedia</p>
              </div>
            )}
          </div>

          {/* --- BAGIAN KANAN: INFORMASI PRODUK --- */}
          <div style={infoColumnStyle}>
            {/* Kategori */}
            {product.category && (
              <p style={{color: '#888', fontSize: '14px', margin: '0 0 10px 0'}}>
                Kategori: <strong>{product.category}</strong>
              </p>
            )}

            {/* Harga */}
            {product.price && (
              <p style={{fontSize: '28px', fontWeight: 'bold', color: '#28a745', margin: '0 0 15px 0'}}>
                Rp {Number(product.price).toLocaleString('id-ID')}
              </p>
            )}

            {/* Stok */}
            {product.stock !== undefined && (
              <p style={{fontSize: '16px', marginBottom: '15px'}}>
                {product.stock === 0 ? (
                  <span style={{color: '#dc3545', fontWeight: 'bold'}}>❌ Stok Habis</span>
                ) : product.stock < 10 ? (
                  <span style={{color: '#ffc107', fontWeight: 'bold'}}>⚠️ Stok Terbatas: {product.stock} item</span>
                ) : (
                  <span style={{color: '#28a745', fontWeight: 'bold'}}>✅ Stok Tersedia: {product.stock} item</span>
                )}
              </p>
            )}

            {/* --- DESKRIPSI PRODUK --- */}
            <div style={{ maxHeight: 'calc(80vh - 400px)', overflowY: 'auto', paddingRight: '10px' }}>
              <h3 style={{color: '#aaa'}}>Deskripsi</h3>
              <p style={{color: '#ccc', whiteSpace: 'pre-wrap', lineHeight: '1.6'}}>{product.description}</p>

              {/* --- SIZE CHART (OPSIONAL) - Hanya tampil jika ada isinya --- */}
              {product.sizeChart && product.sizeChart.trim() !== '' && (
                <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #007bff', borderRadius: '5px', background: '#1e1e3e' }}>
                    <h3 style={{color: '#007bff', marginTop: 0}}>Size Chart</h3>
                    {formatSizeChart(product.sizeChart)}
                </div>
              )}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

// Gaya CSS Modal (dibuat gelap sesuai tema aplikasi Anda)
const overlayStyle: React.CSSProperties = {
  position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
  background: 'rgba(0, 0, 0, 0.8)', display: 'flex', 
  justifyContent: 'center', alignItems: 'center', zIndex: 1000
};
const modalContentStyle: React.CSSProperties = {
  background: '#222', padding: '30px', borderRadius: '8px', 
  maxWidth: '1000px', width: '95%', maxHeight: '90vh', 
  overflowY: 'auto', position: 'relative', color: '#fff'
};
const closeButtonStyle: React.CSSProperties = {
  position: 'absolute', top: '10px', right: '10px', 
  background: '#dc3545', color: 'white', border: 'none', 
  borderRadius: '5px', padding: '5px 10px', 
  cursor: 'pointer', fontWeight: 'bold'
};
const mainContainerStyle: React.CSSProperties = {
  display: 'flex', 
  gap: '30px',
  marginTop: '20px'
};
const galleryColumnStyle: React.CSSProperties = {
  flex: 1,
  minWidth: 0
};
const infoColumnStyle: React.CSSProperties = {
  flex: 1,
  minWidth: 0
};
const noImageStyle: React.CSSProperties = {
  background: '#444',
  borderRadius: '8px',
  padding: '40px',
  textAlign: 'center',
  color: '#999'
};

export default ProductDetailModal;