import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('🔐 Attempting login with:', email);
    try {
      const response = await api.post('/auth/login', { email, password });
      console.log('✅ Login response:', response.data);
      
      // 1. SIMPAN SEMUA DATA PENTING (TOKEN & ROLE)
      localStorage.setItem('token', response.data.access_token);        // Token Akses (15 menit)
      localStorage.setItem('refresh_token', response.data.refresh_token); // Token Refresh (7 hari) - FITUR BARU
      localStorage.setItem('role', response.data.user.role);            // Role User
      
      console.log('✅ Token saved, role:', response.data.user.role);
      
      // 2. CEK ROLE UNTUK ARAHKAN KE HALAMAN YANG BENAR
      const userRole = response.data.user.role;

      if (userRole === 'SELLER') {
        console.log('🏪 Redirecting to seller dashboard');
        navigate('/seller'); // Jika Seller -> Masuk ke Dashboard Toko
      } else {
        console.log('🛒 Redirecting to shop');
        navigate('/shop');   // Jika Customer -> Masuk ke Halaman Belanja
      }
      
      // Refresh halaman agar konfigurasi API membaca token baru
      window.location.reload(); 
    } catch (err: any) {
      console.error('❌ Login error:', err.response?.data || err.message);
      setError('Login Gagal! Cek email & password.');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#1a1a1a', color: 'white' }}>
      <div style={{ padding: '40px', background: '#222', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.5)', width: '350px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Login E-Commerce</h2>
        
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#333', color: 'white', boxSizing: 'border-box' }}
            />
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Password:</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#333', color: 'white', boxSizing: 'border-box' }}
            />
          </div>

          {error && <p style={{ color: '#ff6b6b', fontSize: '14px', marginBottom: '15px' }}>{error}</p>}
          
          <button 
            type="submit" 
            style={{ width: '100%', padding: '12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}
          >
            Masuk
          </button>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center', borderTop: '1px solid #333', paddingTop: '20px' }}>
            <p style={{ fontSize: '14px', color: '#aaa', marginBottom: '10px' }}>Belum punya akun?</p>
            <button 
                onClick={() => navigate('/register')}
                style={{ width: '100%', padding: '10px', background: '#333', color: '#007bff', border: '1px solid #007bff', borderRadius: '5px', cursor: 'pointer' }}
            >
                Daftar Akun Baru
            </button>
        </div>
      </div>
    </div>
  );
};

export default Login;