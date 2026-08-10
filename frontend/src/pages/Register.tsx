import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CUSTOMER'); // Default role
  const [storeName, setStoreName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validasi password minimal 6 karakter di frontend
    if (password.length < 6) {
      setError('Password wajib 6 karakter');
      return;
    }

    // Validasi: SELLER harus isi nama toko
    if (role === 'SELLER' && !storeName.trim()) {
      setError('Nama toko wajib diisi untuk seller');
      return;
    }

    setLoading(true);

    try {
      const payload: any = { email, password, role };
      if (role === 'SELLER') {
        payload.storeName = storeName;
      }
      await api.post('/auth/register', payload);
      alert('Registrasi Berhasil! Silakan Login.');
      navigate('/login'); // Arahkan ke login setelah sukses
    } catch (err: any) {
      // Tangkap error dari backend
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Registrasi Gagal! Email mungkin sudah terdaftar.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#1a1a1a', color: 'white' }}>
      <div style={{ padding: '40px', background: '#222', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.5)', width: '350px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Daftar Akun Baru</h2>
        
        <form onSubmit={handleRegister}>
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
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Password:</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: password.length > 0 && password.length < 6 ? '2px solid #ff6b6b' : '1px solid #444', background: '#333', color: 'white', boxSizing: 'border-box' }}
            />
            {password.length > 0 && password.length < 6 && (
              <p style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '5px' }}>
                Password wajib 6 karakter ({password.length}/6)
              </p>
            )}
            {password.length >= 6 && (
              <p style={{ color: '#28a745', fontSize: '12px', marginTop: '5px' }}>
                ✓ Password valid
              </p>
            )}
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Tipe Akun:</label>
            <select 
                value={role} 
                onChange={(e) => setRole(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#333', color: 'white', boxSizing: 'border-box' }}
            >
                <option value="CUSTOMER">Customer (Pembeli)</option>
                <option value="SELLER">Seller (Penjual)</option>
            </select>
          </div>

          {role === 'SELLER' && (
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Nama Toko: <span style={{color: '#ff6b6b'}}>*</span></label>
              <input 
                type="text" 
                value={storeName} 
                onChange={(e) => setStoreName(e.target.value)} 
                required={role === 'SELLER'}
                placeholder="Contoh: Toko Elektronik Jaya"
                style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#333', color: 'white', boxSizing: 'border-box' }}
              />
              <p style={{ color: '#888', fontSize: '12px', marginTop: '5px' }}>Nama toko akan ditampilkan di produk Anda</p>
            </div>
          )}

          {error && <p style={{ color: '#ff6b6b', fontSize: '14px', marginBottom: '15px' }}>{error}</p>}
          
          <button 
            type="submit" 
            disabled={loading || password.length < 6 || (role === 'SELLER' && !storeName.trim())}
            style={{ width: '100%', padding: '12px', background: (password.length < 6 || (role === 'SELLER' && !storeName.trim())) ? '#666' : '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: (password.length < 6 || (role === 'SELLER' && !storeName.trim())) ? 'not-allowed' : 'pointer', fontSize: '16px', fontWeight: 'bold', opacity: (password.length < 6 || (role === 'SELLER' && !storeName.trim())) ? 0.6 : 1 }}
          >
            {loading ? 'Mendaftar...' : 'Daftar Sekarang'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#aaa' }}>
          Sudah punya akun? <span onClick={() => navigate('/login')} style={{ color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}>Login disini</span>
        </p>
      </div>
    </div>
  );
};

export default Register;