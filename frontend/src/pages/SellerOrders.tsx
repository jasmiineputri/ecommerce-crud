import { useEffect, useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import { formatRupiah } from '../utils/formatters';

const SellerOrders = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch Semua Order (Endpoint khusus Seller)
  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data);
    } catch (error) {
      console.error("Gagal ambil data", error);
    } finally {
      setLoading(false);
    }
  };

  // Update Status
  const handleStatusChange = async (orderId: number, newStatus: string) => {
    try {
      await api.patch(`/orders/${orderId}/status`, { status: newStatus });
      alert(`Status Order #${orderId} diupdate menjadi: ${newStatus}`);
      fetchOrders(); // Refresh data
    } catch (error) {
      alert("Gagal update status");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Helper warna status
  const getStatusColor = (status: string) => {
    switch(status) {
        case 'PENDING': return '#ffc107'; // Kuning
        case 'PROCESSING': return '#17a2b8'; // Biru Muda
        case 'SHIPPED': return '#007bff'; // Biru Tua
        case 'DELIVERED': return '#28a745'; // Hijau
        case 'CANCELLED': return '#dc3545'; // Merah
        default: return '#fff';
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', width: '100%', boxSizing: 'border-box', background: '#121212', minHeight: '100vh', color: 'white' }}>
      
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid #333', paddingBottom: '20px' }}>
        <div>
            <h1 style={{ margin: 0 }}>Manajemen Pesanan Masuk</h1>
            <p style={{ color: '#aaa', marginTop: '5px' }}>Kelola pengiriman barang ke customer</p>
        </div>
        <button 
            onClick={() => navigate('/seller')} 
            style={{ padding: '10px 20px', background: '#333', color: 'white', border: '1px solid #555', cursor: 'pointer', borderRadius: '5px', fontWeight: 'bold' }}
        >
            &larr; Kembali ke Dashboard
        </button>
      </div>

      {loading ? <p>Loading data...</p> : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#1e1e1e', borderRadius: '10px', overflow: 'hidden' }}>
            <thead>
              <tr style={{ background: '#2a2a2a', textAlign: 'left', color: '#aaa' }}>
                <th style={{ padding: '15px' }}>Order ID</th>
                <th style={{ padding: '15px' }}>Tanggal</th>
                <th style={{ padding: '15px' }}>Customer Info</th>
                <th style={{ padding: '15px', width: '25%' }}>Barang yang Dibeli</th>
                <th style={{ padding: '15px' }}>Total</th>
                <th style={{ padding: '15px' }}>Status Saat Ini</th>
                <th style={{ padding: '15px' }}>Aksi (Update)</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} style={{ borderBottom: '1px solid #333' }}>
                  <td style={{ padding: '15px' }}>#{order.id}</td>
                  <td style={{ padding: '15px' }}>{new Date(order.createdAt).toLocaleDateString('id-ID')}</td>
                  
                  {/* DETAIL CUSTOMER (Email & Alamat) */}
                  <td style={{ padding: '15px' }}>
                    <div style={{fontWeight: 'bold', color: 'white'}}>{order.user?.email}</div>
                    <div style={{fontSize: '12px', color: '#aaa', marginTop: '5px', background: '#333', padding: '5px', borderRadius: '4px'}}>
                        🚚 {order.address || "Alamat tidak ada"}
                    </div>
                  </td>

                  {/* DETAIL PRODUK */}
                  <td style={{ padding: '15px' }}>
                    <ul style={{ paddingLeft: '15px', margin: 0 }}>
                        {order.items.map((item: any) => (
                            <li key={item.id} style={{ marginBottom: '5px' }}>
                                <span style={{color: '#fff'}}>{item.product?.name}</span>
                                <span style={{color: '#aaa'}}> x{item.quantity}</span>
                            </li>
                        ))}
                    </ul>
                  </td>

                  <td style={{ padding: '15px', color: '#00ff88', fontWeight: 'bold' }}>
                    {formatRupiah(Number(order.total))}
                  </td>

                  <td style={{ padding: '15px' }}>
                    <span style={{ 
                        padding: '5px 10px', borderRadius: '5px', fontSize: '11px', fontWeight: 'bold',
                        background: getStatusColor(order.status), color: 'black'
                    }}>
                        {order.status}
                    </span>
                  </td>

                  {/* DROPDOWN UPDATE STATUS */}
                  <td style={{ padding: '15px' }}>
                    <select 
                        value={order.status} 
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        style={{ padding: '10px', borderRadius: '5px', background: 'white', color: 'black', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                        <option value="PENDING">PENDING</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {orders.length === 0 && (
            <div style={{ padding: '50px', textAlign: 'center', color: '#777' }}>
                <h3>Belum ada pesanan masuk.</h3>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SellerOrders;