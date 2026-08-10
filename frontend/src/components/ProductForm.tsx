import React, { useState, useEffect } from 'react';
import api from '../api';

// PERBAIKAN: Definisi Interface untuk Produk
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  images: string[];
  sizeChart?: string | null; // Tambahkan sizeChart (opsional)
}

interface ProductFormProps {
  existingProduct?: Product; // Menggunakan tipe Product
  onFinish: () => void;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ existingProduct, onFinish, onCancel }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('Elektronik');
  const [files, setFiles] = useState<FileList | null>(null);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [sizeChart, setSizeChart] = useState(''); // PERUBAHAN: State untuk Size Chart

  // Jika ada existingProduct (Mode Edit), isi form otomatis
  useEffect(() => {
    if (existingProduct) {
      setName(existingProduct.name);
      setDescription(existingProduct.description);
      setPrice(String(existingProduct.price)); 
      setStock(String(existingProduct.stock)); 
      setCategory(existingProduct.category);
      if (existingProduct.sizeChart) { // PERUBAHAN: Isi sizeChart jika ada
        setSizeChart(existingProduct.sizeChart);
      }
      // Set existing images as preview
      if (existingProduct.images && existingProduct.images.length > 0) {
        const previews = existingProduct.images.map((img: string) => 
          `http://localhost:3000/uploads/${img}`
        );
        setImagePreviews(previews);
      }
    }
  }, [existingProduct]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    setFiles(selectedFiles);
    
    // Generate preview URLs for new files
    if (selectedFiles) {
      const previews: string[] = [];
      for (let i = 0; i < selectedFiles.length; i++) {
        const reader = new FileReader();
        reader.onloadend = () => {
          previews.push(reader.result as string);
          if (previews.length === selectedFiles.length) {
            setImagePreviews(previews);
          }
        };
        reader.readAsDataURL(selectedFiles[i]);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Validasi token ada
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda telah berakhir. Silakan login kembali.');
      setLoading(false);
      return;
    }
    
    try {
      // Jika mode EDIT
      if (existingProduct) {
        await api.patch(`/products/${existingProduct.id}`, {
          name, 
          description, 
          price: Number(price), 
          stock: Number(stock), 
          category,
          sizeChart: sizeChart || null,
        });
        alert('Produk berhasil diupdate!');
      } 
      // Jika mode TAMBAH BARU (Upload Gambar Wajib)
      else {
        // Validasi file wajib diupload
        if (!files || files.length === 0) {
          alert('Gambar produk wajib diupload!');
          setLoading(false);
          return;
        }
        
        const formData = new FormData();
        formData.append('name', name);
        formData.append('description', description);
        formData.append('price', price);
        formData.append('stock', stock);
        formData.append('category', category);
        // Selalu kirim sizeChart, bisa kosong untuk produk tanpa size
        formData.append('sizeChart', sizeChart || '');
        if (files) {
          for (let i = 0; i < files.length; i++) formData.append('files', files[i]);
        }
        // PENTING: Jangan set Content-Type manual, biarkan browser yang set dengan boundary
        await api.post('/products', formData);
        alert('Produk berhasil ditambahkan!');
      }

      onFinish();
    } catch (err: any) {
      console.error('Error detail:', err);
      console.error('Response data:', err.response?.data);
      console.error('Response status:', err.response?.status);
      
      const errorMsg = err.response?.data?.message || err.message || 'Gagal menyimpan produk';
      alert('Gagal menyimpan produk: ' + errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#222', padding: '20px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #444', position: 'relative', zIndex: 20 }}>
      <h3 style={{ color: 'white', marginTop: 0 }}>{existingProduct ? 'Edit Produk / Restock' : 'Tambah Produk Baru'}</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
          <div>
            <label style={{color: '#aaa', fontSize: '12px'}}>Nama Produk</label>
            <input value={name} onChange={e => setName(e.target.value)} required style={inputStyle} />
          </div>
          <div>
            <label style={{color: '#aaa', fontSize: '12px'}}>Kategori</label>
            <select value={category} onChange={e => setCategory(e.target.value)} style={inputStyle}>
              <option value="Elektronik">Elektronik</option>
              <option value="Fashion">Fashion</option>
              <option value="Olahraga">Olahraga</option>
              <option value="Perlengkapan Belajar">Perlengkapan Belajar</option>
            </select>
          </div>
          <div>
            <label style={{color: '#aaa', fontSize: '12px'}}>Harga (Rp)</label>
            <input type="number" value={price} onChange={e => setPrice(e.target.value)} required style={inputStyle} />
          </div>
          <div>
            <label style={{color: '#aaa', fontSize: '12px'}}>Stok (Update disini)</label>
            <input type="number" value={stock} onChange={e => setStock(e.target.value)} required style={{...inputStyle, border: '1px solid #007bff'}} />
          </div>
        </div>
        
        <div style={{marginBottom: '15px'}}>
            <label style={{color: '#aaa', fontSize: '12px'}}>Deskripsi</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} required rows={3} style={{...inputStyle, resize: 'none'}} />
        </div>

        {!existingProduct && (
            <div style={{marginBottom: '15px'}}>
                <label style={{color: '#aaa', fontSize: '12px'}}>Gambar Produk (Wajib - bisa upload multiple)</label>
                <input 
                  type="file" 
                  multiple 
                  accept="image/*"
                  onChange={handleFileChange} 
                  required 
                  style={{color: 'white', display: 'block', marginTop: '5px'}} 
                />
                <p style={{color: '#888', fontSize: '12px', marginTop: '5px'}}>Format: JPG, PNG, atau WebP (max 5MB per file)</p>
            </div>
        )}

        {/* IMAGE PREVIEW */}
        {imagePreviews.length > 0 && (
          <div style={{marginBottom: '15px'}}>
            <label style={{color: '#aaa', fontSize: '12px'}}>Preview Gambar</label>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '10px', marginTop: '10px'}}>
              {imagePreviews.map((preview, idx) => (
                <div key={idx} style={{
                  width: '100%',
                  height: '100px',
                  background: '#333',
                  borderRadius: '5px',
                  overflow: 'hidden',
                  border: '1px solid #555',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <img src={preview} alt={`preview-${idx}`} style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }} />
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{marginBottom: '15px'}}>
            <label style={{color: '#aaa', fontSize: '12px'}}>Size Chart (Opsional)</label>
            <textarea 
              value={sizeChart} 
              onChange={e => setSizeChart(e.target.value)} 
              rows={3} 
              style={{...inputStyle, resize: 'none'}} 
              placeholder="Contoh:&#10;S: Lebar 40cm, Panjang 60cm&#10;M: Lebar 45cm, Panjang 65cm&#10;L: Lebar 50cm, Panjang 70cm"
            />
            <p style={{color: '#888', fontSize: '12px', marginTop: '5px'}}>Berikan informasi ukuran untuk setiap pilihan size (opsional untuk produk tanpa size)</p>
        </div>

        <div style={{textAlign: 'right'}}>
            <button type="button" onClick={onCancel} style={{ padding: '10px 20px', marginRight: '10px', borderRadius: '5px', border: 'none', cursor: 'pointer' }}>Batal</button>
            <button type="submit" disabled={loading} style={{ padding: '10px 20px', background: existingProduct ? '#e0a800' : 'blue', color: existingProduct ? 'black' : 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
                {loading ? 'Menyimpan...' : (existingProduct ? 'Update Stok & Info' : 'Simpan Produk')}
            </button>
        </div>
      </form>
    </div>
  );
};

const inputStyle = { display: 'block', width: '100%', padding: '10px', marginTop: '5px', borderRadius: '5px', border: '1px solid #555', background: '#333', color: 'white', boxSizing: 'border-box' as const };

export default ProductForm;