import React, { useState } from 'react';

// Component untuk menampilkan multiple gambar produk
interface ImageGalleryProps {
  images: string[]; // Array nama file gambar
  productName: string;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, productName }) => {
  // State untuk track gambar mana yang sedang ditampilkan
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Jika tidak ada gambar, tampilkan placeholder
  if (!images || images.length === 0) {
    return (
      <div style={galleryContainerStyle}>
        <div style={mainImageStyle}>
          <div style={noImageStyle}>No Image</div>
        </div>
      </div>
    );
  }

  // Gambar yang sedang ditampilkan
  const currentImage = `http://localhost:3000/uploads/${images[currentImageIndex]}`;

  // Fungsi untuk navigasi ke gambar sebelumnya
  const handlePrevious = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  // Fungsi untuk navigasi ke gambar berikutnya
  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div style={galleryContainerStyle}>
      {/* Main Image Display */}
      <div style={mainImageStyle}>
        <img src={currentImage} alt={productName} style={mainImageImageStyle} />
        
        {/* Navigation Arrows (hanya tampil jika lebih dari 1 gambar) */}
        {images.length > 1 && (
          <>
            <button onClick={handlePrevious} style={{ ...arrowButtonStyle, left: '10px' }}>
              ❮
            </button>
            <button onClick={handleNext} style={{ ...arrowButtonStyle, right: '10px' }}>
              ❯
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Navigation (hanya tampil jika lebih dari 1 gambar) */}
      {images.length > 1 && (
        <div style={thumbnailContainerStyle}>
          {images.map((image, index) => (
            <img
              key={index}
              src={`http://localhost:3000/uploads/${image}`}
              alt={`${productName} ${index + 1}`}
              onClick={() => setCurrentImageIndex(index)}
              style={{
                ...thumbnailStyle,
                border: index === currentImageIndex ? '3px solid #007bff' : '3px solid #ddd',
              }}
            />
          ))}
        </div>
      )}

      {/* Image Counter */}
      {images.length > 1 && (
        <div style={imageCounterStyle}>
          {currentImageIndex + 1} / {images.length}
        </div>
      )}
    </div>
  );
};

// Styles
const galleryContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  width: '100%',
};

const mainImageStyle: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  aspectRatio: '1',
  backgroundColor: '#f0f0f0',
  borderRadius: '8px',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const mainImageImageStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

const noImageStyle: React.CSSProperties = {
  fontSize: '16px',
  color: '#999',
  fontWeight: 'bold',
};

const arrowButtonStyle: React.CSSProperties = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  background: 'rgba(0, 0, 0, 0.6)',
  color: 'white',
  border: 'none',
  padding: '12px 14px',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '20px',
  zIndex: 10,
  transition: 'background 0.3s',
};

const thumbnailContainerStyle: React.CSSProperties = {
  display: 'flex',
  gap: '8px',
  overflowX: 'auto',
  paddingBottom: '8px',
};

const thumbnailStyle: React.CSSProperties = {
  width: '60px',
  height: '60px',
  borderRadius: '4px',
  cursor: 'pointer',
  objectFit: 'cover',
  transition: 'transform 0.2s',
};

const imageCounterStyle: React.CSSProperties = {
  textAlign: 'center',
  fontSize: '12px',
  color: '#666',
  fontWeight: 'bold',
};

export default ImageGallery;
