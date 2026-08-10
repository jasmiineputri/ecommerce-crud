import { useEffect, useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import { formatRupiah } from '../utils/formatters';

const Orders = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // STATE FILTER (Poin 6)
  const [filterStatus, setFilterStatus] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  // STATE PAGINATION (Poin 6)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; 

  const navigate = useNavigate();
  
  // Cek Role (Penting untuk membedakan tampilan)
  const role = localStorage.getItem('role'); 
  const isSeller = role === 'SELLER';

  // 1. FETCH DATA (Sesuai Role)
  const fetchOrders = async () => {
    setLoading(true);
    try {
      // Jika Seller -> lihat semua (/orders). Jika Customer -> lihat history (/orders/history).
      const endpoint = isSeller ? '/orders' : '/orders/history';
      const response = await api.get(endpoint);
      console.log('Orders data:', response.data);
      if (response.data[0]?.items) {
        console.log('First order items:', response.data[0].items);
      }
      setOrders(response.data);
    } catch (error) {
      console.error("Gagal ambil data order", error);
    } finally {
      setLoading(false);
    }
  };

  // 2. UPDATE STATUS (Poin 5 & 9)
  const handleStatusChange = async (orderId: number, newStatus: string) => {
    // Validasi untuk Customer: Hanya boleh Cancel
    if (!isSeller && newStatus === 'CANCELLED') {
        if (!confirm("Yakin ingin membatalkan pesanan ini?")) return;
    }

    try {
      await api.patch(`/orders/${orderId}/status`, { status: newStatus });
      alert(`Status order #${orderId} berhasil diubah menjadi ${newStatus}!`);
      fetchOrders(); // Refresh data
    } catch (error) {
      alert("Gagal update status. Pastikan server berjalan.");
    }
  };

  const handleBack = () => {
    navigate(isSeller ? '/dashboard' : '/shop');
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // --- LOGIC FILTERING ---
  const filteredOrders = orders.filter(order => {
    if (filterStatus && order.status !== filterStatus) return false;
    
    const orderDate = new Date(order.createdAt).toISOString().split('T')[0];
    if (startDate && orderDate < startDate) return false;
    if (endDate && orderDate > endDate) return false;
    
    return true;
  });

  // --- LOGIC PAGINATION ---
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const displayedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', color: 'white', minHeight: '100vh' }}>
      
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', alignItems: 'center', borderBottom: '1px solid #333', paddingBottom: '20px' }}>
        <div>
            <h1 style={{ margin: 0 }}>{isSeller ? 'Manajemen Pesanan (Seller)' : 'Riwayat Belanja Saya'}</h1>
            <p style={{ color: '#aaa', marginTop: '5px' }}>Total: {filteredOrders.length} Transaksi</p>
        </div>
        <button onClick={handleBack} style={{ padding: '10px 20px', background: '#333', color: 'white', border: '1px solid #555', cursor: 'pointer', borderRadius: '5px' }}>
            &larr; Kembali
        </button>
      </div>

      {/* FILTER BAR */}
      <div style={{ background: '#1e1e1e', padding: '20px', borderRadius: '10px', marginBottom: '20px', border: '1px solid #333' }}>
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{fontWeight:'bold', color:'#aaa'}}>Filter:</span>
            
            <select 
                value={filterStatus} 
                onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
                style={inputStyle}
            >
                <option value="">-- Semua Status --</option>
                <option value="PENDING">PENDING</option>
                <option value="SHIPPED">SHIPPED</option>
                <option value="DELIVERED">DELIVERED</option>
                <option value="CANCELLED">CANCELLED</option>
            </select>

            <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} style={inputStyle} />
                <span>s/d</span>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} style={inputStyle} />
            </div>
            
            {(filterStatus || startDate || endDate) && (
                <button 
                    onClick={() => { setFilterStatus(''); setStartDate(''); setEndDate(''); }} 
                    style={{ marginLeft: 'auto', padding: '8px 15px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                >
                    Reset Filter
                </button>
            )}
          </div>
      </div>

      {/* TABEL DATA */}
      {loading ? <p style={{textAlign:'center'}}>Loading data...</p> : (
        <>
          <div style={{ overflowX: 'auto', borderRadius: '10px', border: '1px solid #333' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#1e1e1e' }}>
              <thead>
                <tr style={{ background: '#2a2a2a', textAlign: 'left', color: '#aaa' }}>
                  <th style={{ padding: '15px' }}>ID</th>
                  <th style={{ padding: '15px' }}>Tanggal</th>
                  {isSeller && <th style={{ padding: '15px' }}>Customer</th>}
                  {!isSeller && <th style={{ padding: '15px' }}>Toko</th>}
                  <th style={{ padding: '15px', width: '30%' }}>Detail Barang</th>
                  <th style={{ padding: '15px' }}>Harga Satuan</th>
                  <th style={{ padding: '15px' }}>Kuantitas</th>
                  <th style={{ padding: '15px' }}>Alamat</th>
                  <th style={{ padding: '15px' }}>Total</th>
                  <th style={{ padding: '15px' }}>Status</th>
                  <th style={{ padding: '15px' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {displayedOrders.map((order) => {
                  // Group items by store for customer view
                  const groupedByStore = !isSeller ? order.items.reduce((groups: any, item: any) => {
                    const storeName = item.product?.store?.name || 'Tanpa Toko';
                    if (!groups[storeName]) groups[storeName] = [];
                    groups[storeName].push(item);
                    return groups;
                  }, {}) : null;

                  return !isSeller && groupedByStore ? (
                    // Customer: Create separate row for each store
                    Object.entries(groupedByStore).map(([storeName, items]: [string, any], storeIdx: number) => (
                      <tr key={`${order.id}-${storeName}-${storeIdx}`} style={{ borderBottom: '1px solid #333' }}>
                        {storeIdx === 0 && (
                          <>
                            <td style={{ padding: '15px', verticalAlign: 'top' }} rowSpan={Object.keys(groupedByStore).length}>#{order.id}</td>
                            <td style={{ padding: '15px', verticalAlign: 'top' }} rowSpan={Object.keys(groupedByStore).length}>{new Date(order.createdAt).toLocaleDateString('id-ID')}</td>
                          </>
                        )}
                        
                        {/* Toko */}
                        <td style={{ padding: '15px', color: '#ffc107', fontWeight: 'bold' }}>
                          {storeName}
                        </td>
                        
                        {/* Detail Barang per Toko */}
                        <td style={{ padding: '15px' }}>
                          <ul style={{ paddingLeft: '15px', margin: 0 }}>
                            {items.map((item: any) => (
                              <li key={item.id} style={{ marginBottom: '10px' }}>
                                <span style={{color: 'white'}}>{item.product?.name || "Produk dihapus"}</span>
                                {item.note && (
                                  <div style={{ 
                                    marginTop: '5px', 
                                    fontSize: '11px', 
                                    color: '#aaa',
                                    fontStyle: 'italic',
                                    paddingLeft: '10px',
                                    borderLeft: '2px solid #555'
                                  }}>
                                    💬 {item.note}
                                  </div>
                                )}
                              </li>
                            ))}
                          </ul>
                        </td>

                        {/* Harga Satuan */}
                        <td style={{ padding: '15px', color: '#ffc107' }}>
                          <ul style={{ paddingLeft: '15px', margin: 0, listStyle: 'none' }}>
                            {items.map((item: any) => (
                              <li key={item.id} style={{ marginBottom: '3px' }}>
                                {formatRupiah(Number(item.product?.price || 0))}
                              </li>
                            ))}
                          </ul>
                        </td>

                        {/* Kuantitas */}
                        <td style={{ padding: '15px', textAlign: 'center', color: '#aaa' }}>
                          <ul style={{ paddingLeft: '15px', margin: 0, listStyle: 'none' }}>
                            {items.map((item: any) => (
                              <li key={item.id} style={{ marginBottom: '3px' }}>
                                x{item.quantity}
                              </li>
                            ))}
                          </ul>
                        </td>

                        {storeIdx === 0 && (
                          <>
                            {/* Alamat */}
                            <td style={{ padding: '15px', fontSize: '12px', color: '#aaa', verticalAlign: 'top' }} rowSpan={Object.keys(groupedByStore).length}>
                                {order.address || "-"}
                            </td>

                            <td style={{ padding: '15px', color: '#00ff88', fontWeight: 'bold', verticalAlign: 'top' }} rowSpan={Object.keys(groupedByStore).length}>
                              {formatRupiah(Number(order.total))}
                            </td>
                            
                            <td style={{ padding: '15px', verticalAlign: 'top' }} rowSpan={Object.keys(groupedByStore).length}>
                              <span style={{ 
                                padding: '5px 10px', borderRadius: '5px', fontSize: '12px', fontWeight: 'bold',
                                background: getStatusColor(order.status), color: 'white'
                              }}>
                                {order.status}
                              </span>
                            </td>

                            {/* AKSI: Tombol Cancel untuk Customer */}
                            <td style={{ padding: '15px', verticalAlign: 'top' }} rowSpan={Object.keys(groupedByStore).length}>
                              {order.status === 'PENDING' ? (
                                <button 
                                  onClick={() => handleStatusChange(order.id, 'CANCELLED')} 
                                  style={{ padding: '8px 15px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                                >
                                  Batalkan
                                </button>
                              ) : (
                                <span style={{color: '#555', fontSize: '12px', fontStyle:'italic'}}>
                                  {order.status === 'CANCELLED' ? 'Dibatalkan' : 'Sedang Diproses'}
                                </span>
                              )}
                            </td>
                          </>
                        )}
                      </tr>
                    ))
                  ) : (
                    // Seller: Normal single row
                    <tr key={order.id} style={{ borderBottom: '1px solid #333' }}>
                      <td style={{ padding: '15px' }}>#{order.id}</td>
                      <td style={{ padding: '15px' }}>{new Date(order.createdAt).toLocaleDateString('id-ID')}</td>
                      
                      <td style={{ padding: '15px' }}>
                          User #{order.userId}<br/>
                          <small style={{color:'#777'}}>{order.user?.email}</small>
                      </td>
                      
                      {/* Detail Barang */}
                      <td style={{ padding: '15px' }}>
                          <ul style={{ paddingLeft: '15px', margin: 0 }}>
                            {order.items.map((item: any) => (
                              <li key={item.id} style={{ marginBottom: '10px' }}>
                                <span style={{color: 'white'}}>{item.product?.name || "Produk dihapus"}</span>
                                {item.note && (
                                  <div style={{ 
                                    marginTop: '5px', 
                                    fontSize: '12px', 
                                    color: '#ffc107',
                                    background: 'rgba(255, 193, 7, 0.1)',
                                    padding: '5px 8px',
                                    borderRadius: '4px',
                                    borderLeft: '3px solid #ffc107'
                                  }}>
                                    💬 <i>{item.note}</i>
                                  </div>
                                )}
                              </li>
                            ))}
                          </ul>
                      </td>

                      {/* Harga Satuan */}
                      <td style={{ padding: '15px', color: '#ffc107' }}>
                          <ul style={{ paddingLeft: '15px', margin: 0, listStyle: 'none' }}>
                            {order.items.map((item: any) => (
                              <li key={item.id} style={{ marginBottom: '5px' }}>
                                {formatRupiah(Number(item.product?.price || 0))}
                              </li>
                            ))}
                          </ul>
                      </td>

                      {/* Kuantitas */}
                      <td style={{ padding: '15px', textAlign: 'center', color: '#aaa' }}>
                          <ul style={{ paddingLeft: '15px', margin: 0, listStyle: 'none' }}>
                            {order.items.map((item: any) => (
                              <li key={item.id} style={{ marginBottom: '5px' }}>
                                x{item.quantity}
                              </li>
                            ))}
                          </ul>
                      </td>

                      {/* Alamat */}
                      <td style={{ padding: '15px', fontSize: '12px', color: '#aaa' }}>
                          {order.address || "-"}
                      </td>

                      <td style={{ padding: '15px', color: '#00ff88', fontWeight: 'bold' }}>
                        {formatRupiah(Number((order as any).sellerTotal || order.total))}
                      </td>
                      
                      <td style={{ padding: '15px' }}>
                        <span style={{ 
                          padding: '5px 10px', borderRadius: '5px', fontSize: '12px', fontWeight: 'bold',
                          background: getStatusColor(order.status), color: 'white'
                        }}>
                          {order.status}
                        </span>
                      </td>

                      {/* AKSI: Dropdown Update Status untuk Seller */}
                      <td style={{ padding: '15px' }}>
                          <select 
                              value={order.status} 
                              onChange={(e) => handleStatusChange(order.id, e.target.value)} 
                              style={{ padding: '8px', background: '#333', color: 'white', borderRadius: '5px', border: '1px solid #555' }}
                          >
                              <option value="PENDING">PENDING</option>
                              <option value="PROCESSING">PROCESSING</option>
                              <option value="SHIPPED">SHIPPED</option>
                              <option value="DELIVERED">DELIVERED</option>
                              <option value="CANCELLED">CANCELLED</option>
                          </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* CONTROLS PAGINATION */}
          {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px', gap: '10px' }}>
                  <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} style={pageBtnStyle}>&larr; Prev</button>
                  <span style={{ padding: '10px', color: '#aaa' }}>Halaman {currentPage} dari {totalPages}</span>
                  <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} style={pageBtnStyle}>Next &rarr;</button>
              </div>
          )}
          
          {displayedOrders.length === 0 && (
              <div style={{ textAlign: 'center', padding: '50px', background: '#1e1e1e', marginTop: '20px', borderRadius: '10px' }}>
                  {filterStatus || startDate || endDate ? (
                      <h3 style={{color: '#555'}}>Tidak ada data yang sesuai filter.</h3>
                  ) : (
                      <>
                          <h3 style={{color: '#555'}}>Belum ada pesanan.</h3>
                          {!isSeller && (
                              <>
                                  <p style={{color: '#888', marginTop: '10px'}}>
                                      Mulai berbelanja dan lakukan checkout untuk melihat riwayat belanja Anda di sini.
                                  </p>
                                  <button 
                                      onClick={() => navigate('/shop')} 
                                      style={{ marginTop: '20px', padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
                                  >
                                      Mulai Berbelanja
                                  </button>
                              </>
                          )}
                      </>
                  )}
              </div>
          )}
        </>
      )}
    </div>
  );
};

const inputStyle = { padding: '8px', borderRadius: '5px', border: '1px solid #444', background: '#2a2a2a', color: 'white' };
const pageBtnStyle = { padding: '8px 20px', background: '#333', border: '1px solid #555', color: 'white', borderRadius: '5px', cursor: 'pointer' };

const getStatusColor = (status: string) => {
    switch(status) {
        case 'PENDING': return '#e0a800'; 
        case 'PROCESSING': return '#17a2b8';
        case 'SHIPPED': return '#007bff';
        case 'DELIVERED': return '#28a745'; 
        case 'CANCELLED': return '#dc3545'; 
        default: return '#555';
    }
};

export default Orders;