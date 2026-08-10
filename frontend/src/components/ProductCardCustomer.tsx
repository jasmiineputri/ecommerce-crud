// File: src/components/ProductCardCustomer.tsx (MODIFIKASI)
import React from 'react';
// PERBAIKAN: Asumsi path ini benar, jika tidak, pastikan util/formatters ada
import { formatRupiah } from '../utils/formatters'; 

// *****************************************************************
// PERBAIKAN UTAMA: Tambahkan 'export' di interface Product
// *****************************************************************
export interface Product {
    id: number;
    name: string;
    images: string[];
    price: number;
    stock: number;
    description: string;
    sizeChart?: string | null;
    category: string;
}

interface ProductCardCustomerProps {
    product: Product;
    onViewDetails: (product: Product) => void;
    onAddToCart: (productId: number) => void;
}

const ProductCardCustomer: React.FC<ProductCardCustomerProps> = ({ product, onViewDetails, onAddToCart }) => {
    const imageUrl = product.images[0] 
      ? `http://localhost:3000/uploads/${product.images[0]}` 
      : 'placeholder.jpg'; // URL gambar produk
      
    const isOutOfStock = product.stock === 0;

    return (
        <div style={cardStyle}>
            
            {/* Gambar Produk */}
            <div style={imageWrapperStyle}>
                {product.images.length > 0 ? (
                    <img src={imageUrl} alt={product.name} style={{...imageStyle, opacity: isOutOfStock ? 0.4 : 1}} />
                ) : (
                    <div style={noImageStyle}>No Image</div>
                )}
                {isOutOfStock && (
                    <div style={outOfStockBadgeStyle}>OUT OF STOCK</div>
                )}
                {/* Badge jumlah gambar */}
                {product.images.length > 1 && (
                    <div style={imageCountBadgeStyle}>
                        📷 {product.images.length}
                    </div>
                )}
            </div>
            
            {/* Konten Minimalis */}
            <div style={{ padding: '10px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={titleStyle} title={product.name}>{product.name}</h3> {/* HANYA NAMA PRODUK */}
                
                {/* Harga (Tetap ditampilkan karena penting di halaman belanja) */}
                <p style={priceStyle}>{formatRupiah(Number(product.price))}</p>

                {/* Stock Info */}
                <p style={stockStyle}>
                    {isOutOfStock ? (
                        <span style={{ color: '#dc3545' }}>Stok Habis</span>
                    ) : product.stock < 10 ? (
                        <span style={{ color: '#ffc107' }}>Stok: {product.stock} (Terbatas)</span>
                    ) : (
                        <span style={{ color: '#28a745' }}>Stok: {product.stock}</span>
                    )}
                </p>

                {/* Tombol Aksi */}
                <div style={{...buttonContainerStyle, marginTop: 'auto'}}>
                    
                    {/* Tombol "+ Keranjang" */}
                    <button 
                        onClick={() => onAddToCart(product.id)}
                        disabled={isOutOfStock}
                        style={{...buttonBase, ...cartButtonStyle, background: isOutOfStock ? '#555' : '#28a745', cursor: isOutOfStock ? 'not-allowed' : 'pointer'}}
                    >
                        {isOutOfStock ? 'Habis' : '+ Keranjang'}
                    </button>
                    
                    {/* Tombol "Lihat Detail" */}
                    <button 
                        onClick={() => onViewDetails(product)}
                        style={{...buttonBase, ...detailButtonStyle}}
                    >
                        Lihat Detail
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- Gaya CSS Sederhana (sesuai tema gelap) ---
const cardStyle: React.CSSProperties = {
  width: '100%',
  border: '1px solid #333',
  borderRadius: '10px',
  overflow: 'hidden',
  background: '#1a1a1a',
  color: 'white',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.5)',
  display: 'flex', 
  flexDirection: 'column'
};

const imageWrapperStyle: React.CSSProperties = {
    marginBottom: '10px', 
    borderRadius: '8px', 
    overflow: 'hidden',
    position: 'relative'
};

const imageStyle: React.CSSProperties = {
  width: '100%',
  height: '180px',
  objectFit: 'cover',
};

const noImageStyle: React.CSSProperties = { 
    height: '180px', 
    background: '#333', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    color: '#777' 
};

const titleStyle: React.CSSProperties = {
  fontSize: '16px',
  fontWeight: 'bold',
  margin: '0 0 5px 0',
  color: '#fff', 
  whiteSpace: 'nowrap', 
  overflow: 'hidden', 
  textOverflow: 'ellipsis'
};

const priceStyle: React.CSSProperties = {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#0f0',
    margin: '0 0 10px 0',
}

const buttonContainerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '5px',
};

const buttonBase: React.CSSProperties = {
  padding: '8px 10px',
  borderRadius: '5px',
  fontWeight: 'bold',
  flexGrow: 1,
  textAlign: 'center',
  fontSize: '13px',
  border: 'none',
  width: '50%',
};

const cartButtonStyle: React.CSSProperties = {
  color: 'white',
};

const detailButtonStyle: React.CSSProperties = {
  background: '#007bff', 
  color: 'white',
  cursor: 'pointer',
};

const stockStyle: React.CSSProperties = {
  fontSize: '13px',
  margin: '5px 0 10px 0',
  fontWeight: '500',
};

const outOfStockBadgeStyle: React.CSSProperties = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  background: 'rgba(220, 53, 69, 0.95)',
  color: 'white',
  padding: '10px 20px',
  borderRadius: '5px',
  fontWeight: 'bold',
  fontSize: '14px',
  textAlign: 'center',
  border: '2px solid white',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.5)',
};

const imageCountBadgeStyle: React.CSSProperties = {
  position: 'absolute',
  top: '8px',
  right: '8px',
  background: 'rgba(0, 123, 255, 0.9)',
  color: 'white',
  padding: '4px 8px',
  borderRadius: '4px',
  fontSize: '12px',
  fontWeight: 'bold',
};


export default ProductCardCustomer;