import { useEffect, useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import { formatRupiah } from '../utils/formatters';

const Cart = () => {
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set()); // State untuk item yang dipilih
  
  // Shipping address states
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [province, setProvince] = useState('');
  const [postalCode, setPostalCode] = useState('');
  
  const navigate = useNavigate();

  // 1. Ambil Data Keranjang
  const fetchCart = async () => {
    try {
      const response = await api.get('/carts');
      setCart(response.data);
      // Select all items by default saat pertama load
      if (response.data.items) {
        setSelectedItems(new Set(response.data.items.map((item: any) => item.id)));
      }
    } catch (error) {
      console.error("Gagal ambil keranjang", error);
    }
  };

  // Toggle item selection
  const toggleItemSelection = (itemId: number) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);
  };

  // Toggle select all
  const toggleSelectAll = () => {
    if (selectedItems.size === cart.items.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(cart.items.map((item: any) => item.id)));
    }
  };

  // 2. Fungsi Checkout (Place Order)
  const handleCheckout = async () => {
    // Validasi: Ada item yang dipilih
    if (selectedItems.size === 0) {
        alert("Pilih minimal satu produk untuk checkout!");
        return;
    }

    // Validasi: Semua item yang dipilih harus punya courier
    const selectedCartItems = cart.items.filter((item: any) => selectedItems.has(item.id));
    const itemsWithoutCourier = selectedCartItems.filter((item: any) => !item.courier);
    if (itemsWithoutCourier.length > 0) {
        alert("Pilih kurir untuk semua produk yang dipilih!");
        return;
    }

    // Validasi: Alamat Lengkap Wajib Diisi
    if (!recipientName.trim() || !recipientPhone.trim() || !address.trim() || !city.trim() || !province.trim() || !postalCode.trim()) {
        alert("Mohon isi alamat pengiriman lengkap!");
        return;
    }

    if (!confirm("Sudah yakin dengan pesanan dan alamat ini?")) return;
    
    setLoading(true);
    try {
      // Kirim request checkout dengan alamat lengkap dan item yang dipilih
      const response = await api.post('/orders/checkout', { 
        shippingAddress: {
          recipientName,
          recipientPhone,
          address,
          city,
          province,
          postalCode,
        },
        selectedItemIds: Array.from(selectedItems)
      });
      
      // Konfirmasi Sukses
      alert(`Pesanan Berhasil Dibuat!\nID Order: #${response.data.id}\nStatus: PENDING`);
      
      // UX IMPROVEMENT: Arahkan ke halaman Riwayat Pesanan agar user melihat statusnya
      navigate('/orders'); 
      
    } catch (error: any) {
      alert("Gagal Checkout: " + (error.response?.data?.message || "Stok habis atau server error"));
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (itemId: number) => {
      if(!confirm("Hapus item ini dari keranjang?")) return;
      await api.delete(`/carts/item/${itemId}`);
      fetchCart(); 
  };

  const handleUpdateQty = async (itemId: number, newQty: number) => {
      if (newQty < 1) return; 
      try {
          await api.patch(`/carts/item/${itemId}`, { quantity: newQty });
          fetchCart(); 
      } catch (error) {
          console.error("Gagal update qty");
      }
  };

  const handleUpdateNote = async (itemId: number, note: string) => {
      try {
          await api.patch(`/carts/item/${itemId}`, { note });
          fetchCart(); 
      } catch (error) {
          console.error("Gagal update note");
      }
  };

  const handleUpdateCourier = async (itemId: number, courier: string) => {
      try {
          await api.patch(`/carts/item/${itemId}`, { courier });
          fetchCart(); 
      } catch (error) {
          console.error("Gagal update courier");
      }
  };

  // Helper function to check if province is in Java
  const isJavaProviince = (provinceName: string): boolean => {
    if (!provinceName) return false;
    
    const province = provinceName.toLowerCase().trim();
    
    // Daftar provinsi di Pulau Jawa
    const javaProvinces = [
      'dki jakarta',
      'jakarta',
      'jawa barat',
      'jabar',
      'west java',
      'jawa tengah',
      'jateng',
      'central java',
      'jawa timur',
      'jatim',
      'east java',
      'banten',
      'daerah istimewa yogyakarta',
      'di yogyakarta',
      'yogyakarta',
      'jogja',
      'diy'
    ];
    
    return javaProvinces.some(p => province.includes(p) || p.includes(province));
  };

  // Calculate shipping cost based on location
  const getShippingCost = (item: any): number => {
    if (!item.courier || !province) return 0;
    
    const isJava = isJavaProviince(province);
    const baseShipping = isJava ? 8000 : 10000;
    
    return baseShipping;
  };

  // Logika Tombol Kembali (Pintar)
  const handleBack = () => {
    const role = localStorage.getItem('role');
    navigate(role === 'SELLER' ? '/dashboard' : '/shop');
  };

  useEffect(() => {
    fetchCart();
  }, []);

  if (!cart) return <div style={{padding: '30px', color: 'white', textAlign: 'center'}}>Loading Cart...</div>;

  // Hitung total hanya untuk item yang dipilih (termasuk ongkir)
  const grandTotal = cart.items ? cart.items
    .filter((item: any) => selectedItems.has(item.id))
    .reduce((sum: number, item: any) => {
      const itemTotal = item.product.price * item.quantity;
      const shippingCost = getShippingCost(item);
      
      return sum + itemTotal + shippingCost;
    }, 0) : 0;

  // Kelompokkan items berdasarkan toko
  const groupedByStore = cart.items ? cart.items.reduce((groups: any, item: any) => {
    const storeName = item.product.store?.name || 'Tanpa Toko';
    if (!groups[storeName]) {
      groups[storeName] = [];
    }
    groups[storeName].push(item);
    return groups;
  }, {}) : {};

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto', color: 'white', minHeight: '100vh' }}>
      
      {/* HEADER */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px', borderBottom: '1px solid #333', paddingBottom: '20px' }}>
        <h1 style={{ margin: 0 }}>Keranjang Belanja</h1>
        <button 
          onClick={handleBack} 
          style={{ padding: '10px 20px', background: '#333', color: 'white', border: '1px solid #555', borderRadius: '5px', cursor: 'pointer' }}
        >
          &larr; Lanjut Belanja
        </button>
      </div>

      {!cart.items || cart.items.length === 0 ? (
        <div style={{ padding: '50px', background: '#1e1e1e', borderRadius: '10px', textAlign: 'center', border: '1px solid #333' }}>
            <h3 style={{ color: '#777' }}>Keranjang Anda masih kosong.</h3>
            <button onClick={handleBack} style={{ marginTop: '10px', padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Mulai Belanja</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
          
          {/* KOLOM KIRI: DAFTAR BARANG */}
          <div>
            {Object.entries(groupedByStore).map(([storeName, items]: [string, any]) => (
              <div key={storeName} style={{ marginBottom: '20px' }}>
                {/* Header Toko */}
                <div style={{ background: '#2a2a2a', padding: '12px 15px', borderRadius: '10px 10px 0 0', border: '1px solid #333', borderBottom: 'none' }}>
                  <h3 style={{ margin: 0, color: '#ffc107', fontSize: '16px' }}>{storeName}</h3>
                </div>
                
                {/* Tabel Produk per Toko */}
                <div style={{ background: '#1e1e1e', borderRadius: '0 0 10px 10px', overflow: 'hidden', border: '1px solid #333' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ background: '#2a2a2a', textAlign: 'center', color: '#aaa' }}>
                        <th style={{ padding: '15px' }}>
                          <input 
                            type="checkbox" 
                            checked={items.every((item: any) => selectedItems.has(item.id))}
                            onChange={() => {
                              const allSelected = items.every((item: any) => selectedItems.has(item.id));
                              const newSelected = new Set(selectedItems);
                              items.forEach((item: any) => {
                                if (allSelected) {
                                  newSelected.delete(item.id);
                                } else {
                                  newSelected.add(item.id);
                                }
                              });
                              setSelectedItems(newSelected);
                            }}
                            style={{ cursor: 'pointer', width: '16px', height: '16px' }}
                          />
                        </th>
                        <th style={{ padding: '15px', textAlign: 'left' }}>Produk</th>
                        <th style={{ padding: '15px' }}>Harga Satuan</th>
                        <th style={{ padding: '15px' }}>Qty</th>
                        <th style={{ padding: '15px' }}>Kurir</th>
                        <th style={{ padding: '15px' }}>Ongkir</th>
                        <th style={{ padding: '15px' }}>Total</th>
                        <th style={{ padding: '15px' }}>Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item: any) => {
                        // Hitung ongkir untuk item ini
                        const shippingCost = getShippingCost(item);
                        
                        const itemSubtotal = item.product.price * item.quantity;
                        const itemTotal = itemSubtotal + shippingCost;
                        
                        return (
                        <>
                          <tr key={item.id} style={{ borderBottom: '1px solid #333' }}>
                            {/* Checkbox */}
                            <td style={{ padding: '15px', textAlign: 'center' }}>
                              <input 
                                type="checkbox" 
                                checked={selectedItems.has(item.id)}
                                onChange={() => toggleItemSelection(item.id)}
                                style={{ cursor: 'pointer', width: '16px', height: '16px' }}
                              />
                            </td>
                            {/* Produk Info */}
                            <td style={{ padding: '15px', textAlign: 'left' }}>
                              <div style={{ fontWeight: 'bold', color: 'white' }}>{item.product.name}</div>
                              <div style={{ fontSize: '12px', color: '#777' }}>{item.product.category}</div>
                            </td>
                            
                            {/* Harga */}
                            <td style={{ padding: '15px', textAlign: 'center' }}>{formatRupiah(Number(item.product.price))}</td>
                            
                            {/* Quantity */}
                            <td style={{ padding: '15px' }}>
                              <div style={{ display: 'flex', justifyContent: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#333', padding: '5px', borderRadius: '5px', width: 'fit-content' }}>
                                  <button onClick={() => handleUpdateQty(item.id, item.quantity - 1)} style={qtyBtnStyle}>-</button>
                                  <span style={{ width: '20px', textAlign: 'center', fontWeight: 'bold' }}>{item.quantity}</span>
                                  <button onClick={() => handleUpdateQty(item.id, item.quantity + 1)} style={qtyBtnStyle}>+</button>
                                </div>
                              </div>
                            </td>
                            
                            {/* Kurir */}
                            <td style={{ padding: '15px', textAlign: 'center' }}>
                              <select
                                value={item.courier || ''}
                                onChange={(e) => handleUpdateCourier(item.id, e.target.value)}
                                style={{
                                  padding: '8px 10px',
                                  background: '#2a2a2a',
                                  color: 'white',
                                  border: item.courier ? '1px solid #555' : '1px solid #ff4d4d',
                                  borderRadius: '5px',
                                  cursor: 'pointer',
                                  fontSize: '13px'
                                }}
                              >
                                <option value="">Pilih Kurir</option>
                                <option value="JNE">JNE</option>
                                <option value="SiCepat">SiCepat</option>
                                <option value="JNT">JNT</option>
                              </select>
                              {!item.courier && (
                                <div style={{ fontSize: '10px', color: '#ff4d4d', marginTop: '3px' }}>Wajib pilih!</div>
                              )}
                              {!province && item.courier && (
                                <div style={{ fontSize: '10px', color: '#ffc107', marginTop: '3px' }}>Isi provinsi dulu</div>
                              )}
                            </td>
                            
                            {/* Ongkir */}
                            <td style={{ padding: '15px', textAlign: 'center', color: '#ffc107' }}>
                              {item.courier ? formatRupiah(shippingCost) : '-'}
                            </td>
                            
                            {/* Total */}
                            <td style={{ padding: '15px', color: '#00ff88', textAlign: 'center', fontWeight: 'bold' }}>
                              {formatRupiah(itemTotal)}
                            </td>
                            
                            {/* Hapus */}
                            <td style={{ padding: '15px', textAlign: 'center' }}>
                              <button onClick={() => handleRemove(item.id)} title="Hapus dari keranjang" style={{ color: '#ff4d4d', background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' }}>🗑️</button>
                            </td>
                          </tr>
                          
                          {/* Note untuk Penjual - Langsung di bawah item ini */}
                          <tr key={`note-${item.id}`} style={{ borderBottom: '1px solid #444' }}>
                            <td colSpan={8} style={{ padding: '10px 15px', background: '#1a1a1a' }}>
                              <label style={{ display: 'block', fontSize: '12px', color: '#aaa', marginBottom: '5px' }}>
                                💬 Pesan untuk Penjual (Opsional)
                              </label>
                              <textarea
                                placeholder="Contoh: Mohon kirim warna merah. Kirim sebelum tanggal 10..."
                                value={item.note || ''}
                                onChange={(e) => handleUpdateNote(item.id, e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '8px',
                                  background: '#2a2a2a',
                                  border: '1px solid #444',
                                  borderRadius: '5px',
                                  color: 'white',
                                  fontSize: '13px',
                                  resize: 'vertical',
                                  minHeight: '50px',
                                  maxLength: 500
                                }}
                                maxLength={500}
                              />
                              <div style={{ fontSize: '11px', color: '#666', marginTop: '3px', textAlign: 'right' }}>
                                {item.note ? item.note.length : 0}/500 karakter
                              </div>
                            </td>
                          </tr>
                        </>
                      )})}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          {/* KOLOM KANAN: CHECKOUT & ALAMAT */}
          <div>
            <div style={{ background: '#1e1e1e', padding: '20px', borderRadius: '10px', border: '1px solid #333', position: 'sticky', top: '20px' }}>
              <h3 style={{ marginTop: 0, borderBottom: '1px solid #333', paddingBottom: '15px', marginBottom: '15px' }}>Ringkasan Pesanan</h3>
              
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', color: '#aaa', fontSize: '13px', fontWeight: 'bold' }}>📦 Alamat Pengiriman</label>
                
                <input 
                  placeholder="Nama Penerima *" 
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #444', background: '#2a2a2a', color: 'white', boxSizing: 'border-box' }}
                  required
                />
                
                <input 
                  placeholder="No. Telp/HP *" 
                  value={recipientPhone}
                  onChange={(e) => setRecipientPhone(e.target.value)}
                  style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #444', background: '#2a2a2a', color: 'white', boxSizing: 'border-box' }}
                  required
                />
                
                <textarea 
                  placeholder="Alamat Lengkap (Jalan, No. Rumah, RT/RW) *" 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                  style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #444', background: '#2a2a2a', color: 'white', boxSizing: 'border-box', resize: 'vertical' }}
                  required
                />
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <input 
                    placeholder="Kota *" 
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#2a2a2a', color: 'white' }}
                    required
                  />
                  
                  <input 
                    placeholder="Provinsi *" 
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    style={{ padding: '10px', borderRadius: '5px', border: province ? '1px solid #28a745' : '1px solid #444', background: '#2a2a2a', color: 'white' }}
                    required
                  />
                </div>
                
                <input 
                  placeholder="Kode Pos *" 
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  style={{ width: '100%', padding: '10px', marginTop: '10px', borderRadius: '5px', border: '1px solid #444', background: '#2a2a2a', color: 'white', boxSizing: 'border-box' }}
                  required
                />
                
                {province && (
                  <div style={{ marginTop: '10px', padding: '8px', background: isJavaProviince(province) ? '#1a4d2e' : '#4d3a1a', borderRadius: '5px', fontSize: '12px', textAlign: 'center' }}>
                    {isJavaProviince(province) ? (
                      <>🟢 Pulau Jawa - Ongkir: Rp 8.000 per item</>
                    ) : (
                      <>🟡 Luar Pulau Jawa - Ongkir: Rp 10.000 per item</>
                    )}
                  </div>
                )}
              </div>

              <div style={{ background: '#2a2a2a', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '14px', color: '#aaa' }}>
                  <span>Subtotal Produk:</span>
                  <span>{formatRupiah(cart.items
                    .filter((item: any) => selectedItems.has(item.id))
                    .reduce((sum: number, item: any) => sum + (item.product.price * item.quantity), 0))}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '14px', color: '#ffc107' }}>
                  <span>Total Ongkir:</span>
                  <span>{formatRupiah(cart.items
                    .filter((item: any) => selectedItems.has(item.id))
                    .reduce((sum: number, item: any) => {
                      return sum + getShippingCost(item);
                    }, 0))}</span>
                </div>
                <div style={{ borderTop: '1px solid #444', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold' }}>
                  <span>Total Bayar:</span>
                  <span style={{ color: '#00ff88' }}>{formatRupiah(grandTotal)}</span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={loading}
                style={{ 
                  width: '100%',
                  padding: '15px', 
                  fontSize: '16px', 
                  background: loading ? '#555' : '#007bff', 
                  color: 'white', 
                  border: 'none', 
                  cursor: loading ? 'not-allowed' : 'pointer',
                  borderRadius: '5px',
                  fontWeight: 'bold',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.2)'
                }}
              >
                {loading ? 'Memproses Transaksi...' : 'Checkout Sekarang'}
              </button>
              
              <p style={{ fontSize: '12px', color: '#555', textAlign: 'center', marginTop: '15px', marginBottom: 0 }}>
                Status pesanan akan menjadi <b>PENDING</b> setelah checkout.
              </p>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

const qtyBtnStyle = { width: '25px', height: '25px', background: '#444', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' };

export default Cart;