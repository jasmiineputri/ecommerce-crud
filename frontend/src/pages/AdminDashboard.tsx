import { useEffect, useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import { formatRupiah } from '../utils/formatters';
// Import komponen grafik dari Recharts
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const AdminDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const navigate = useNavigate();

  const fetchStats = async () => {
    setLoading(true);
    try {
      // Cek role user dari localStorage
      const role = localStorage.getItem('role');
      
      // Seller menggunakan endpoint khusus
      const endpoint = role === 'SELLER' ? '/dashboard/seller' : '/dashboard';
      const response = await api.get(endpoint);
      setStats(response.data);
    } catch (error) {
      console.error("Gagal ambil stats", error);
      alert('Error loading statistics: ' + (error as any)?.response?.data?.message || 'Server error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (!stats) return <div style={{ padding: '50px', color: 'white', textAlign: 'center' }}>Loading Statistics...</div>;

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', color: 'white' }}>
      
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <h1 style={{ margin: 0 }}>Sales Dashboard</h1>
        <div>
          <button 
            onClick={fetchStats} 
            disabled={loading}
            style={{ 
              padding: '10px 20px', 
              background: loading ? '#6c757d' : '#28a745', 
              color: 'white', 
              border: 'none', 
              cursor: loading ? 'not-allowed' : 'pointer', 
              borderRadius: '5px', 
              marginRight: '10px', 
              fontWeight: 'bold',
              opacity: loading ? 0.6 : 1
            }}
          >
            {loading ? '⏳ Loading...' : '🔄 Refresh Data'}
          </button>
          <button 
            onClick={() => navigate('/dashboard')} 
            style={{ padding: '10px 20px', background: '#333', color: 'white', border: '1px solid #555', cursor: 'pointer', borderRadius: '5px' }}
          >
            &larr; Kembali ke Katalog
          </button>
        </div>
      </div>

      {/* 1. KARTU STATISTIK UTAMA */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '15px', border: '1px solid #333', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
          <h3 style={{ color: '#aaa', margin: '0 0 10px 0', textTransform: 'uppercase', fontSize: '14px' }}>Total Pendapatan</h3>
          <h1 style={{ color: '#00ff88', fontSize: '48px', margin: 0 }}>{formatRupiah(Number(stats.totalRevenue))}</h1>
        </div>
        <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '15px', border: '1px solid #333', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
          <h3 style={{ color: '#aaa', margin: '0 0 10px 0', textTransform: 'uppercase', fontSize: '14px' }}>Total Pesanan</h3>
          <h1 style={{ color: '#007bff', fontSize: '48px', margin: 0 }}>{stats.totalOrders} Orders</h1>
        </div>
        {stats.totalItems !== undefined && (
          <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '15px', border: '1px solid #333', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
            <h3 style={{ color: '#aaa', margin: '0 0 10px 0', textTransform: 'uppercase', fontSize: '14px' }}>Total Produk Terjual</h3>
            <h1 style={{ color: '#ffc107', fontSize: '48px', margin: 0 }}>{stats.totalItems} Items</h1>
          </div>
        )}
      </div>

      {/* 2. GRAFIK PENJUALAN (FITUR BARU - POIN 7) */}
      <div style={{ background: '#1a1a1a', padding: '25px', borderRadius: '15px', border: '1px solid #333', marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #444', paddingBottom: '10px' }}>
          <h3 style={{ margin: 0 }}>Tren Penjualan</h3>
          
          {/* Period Selector */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={() => setSelectedPeriod('daily')} 
              style={{ 
                padding: '8px 16px', 
                background: selectedPeriod === 'daily' ? '#007bff' : '#333',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                transition: 'background 0.3s'
              }}
            >
              Harian
            </button>
            <button 
              onClick={() => setSelectedPeriod('weekly')}
              style={{ 
                padding: '8px 16px', 
                background: selectedPeriod === 'weekly' ? '#007bff' : '#333',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                transition: 'background 0.3s'
              }}
            >
              Mingguan
            </button>
            <button 
              onClick={() => setSelectedPeriod('monthly')}
              style={{ 
                padding: '8px 16px', 
                background: selectedPeriod === 'monthly' ? '#007bff' : '#333',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                transition: 'background 0.3s'
              }}
            >
              Bulanan
            </button>
          </div>
        </div>
        
        {/* Container Grafik Responsif */}
        <div style={{ height: '400px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.salesTrend[selectedPeriod]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="date" stroke="#888" />
              <YAxis stroke="#8884d8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#222', border: '1px solid #444', color: '#fff' }}
                formatter={(value: number) => [formatRupiah(value), 'Pendapatan']}
              />
              <Legend />
              <Bar dataKey="revenue" fill="#8884d8" name="Pendapatan" barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. TABEL ANALITIK */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
        
        {/* Status Pesanan */}
        <div style={{ background: '#1a1a1a', padding: '25px', borderRadius: '15px', border: '1px solid #333' }}>
          <h3 style={{ borderBottom: '1px solid #444', paddingBottom: '15px', marginTop: 0 }}>Status Pesanan</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {stats.statusBreakdown.map((item: any) => (
              <li key={item.status} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 0', borderBottom: '1px solid #333', fontSize: '16px' }}>
                <span style={{ 
                  background: item.status === 'PENDING' ? '#ffc107' : 
                             item.status === 'SHIPPED' ? '#007bff' : 
                             item.status === 'CANCELLED' ? '#dc3545' : 
                             '#28a745', 
                  color: item.status === 'PENDING' ? 'black' : 'white', 
                  padding: '2px 8px', 
                  borderRadius: '4px', 
                  fontSize: '12px', 
                  fontWeight: 'bold' 
                }}>
                  {item.status}
                </span>
                <span style={{ fontWeight: 'bold', fontSize: '18px' }}>{item._count.id}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Produk Terlaris */}
        <div style={{ background: '#1a1a1a', padding: '25px', borderRadius: '15px', border: '1px solid #333' }}>
          <h3 style={{ borderBottom: '1px solid #444', paddingBottom: '15px', marginTop: 0 }}>Produk Terlaris</h3>
          {stats.topSellingItems.length === 0 ? <p style={{ color: '#777' }}>Belum ada data.</p> : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {stats.topSellingItems.map((item: any, index: number) => (
                <li key={index} style={{ padding: '15px 0', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between' }}>
                  <span>ID: <b>{item.productId}</b></span>
                  <span style={{ fontWeight: 'bold', color: '#00ff88' }}>{item._sum.quantity} unit</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Low Stock Alerts */}
        <div style={{ background: '#1a1a1a', padding: '25px', borderRadius: '15px', border: '1px solid #333' }}>
          <h3 style={{ borderBottom: '1px solid #444', paddingBottom: '15px', marginTop: 0 }}>🚨 Stok Menipis</h3>
          {stats.lowStockAlerts && stats.lowStockAlerts.length === 0 ? (
            <p style={{ color: '#777' }}>Semua produk stok aman.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {stats.lowStockAlerts && stats.lowStockAlerts.map((product: any) => (
                <li key={product.id} style={{ padding: '15px 0', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 'bold', color: 'white' }}>{product.name}</div>
                    <div style={{ fontSize: '12px', color: '#777' }}>ID: {product.id}</div>
                  </div>
                  <span style={{ 
                    fontWeight: 'bold', 
                    color: product.stock < 5 ? '#dc3545' : '#ffc107',
                    fontSize: '18px'
                  }}>
                    {product.stock} unit
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;