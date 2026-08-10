import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import SellerDashboard from './pages/SellerDashboard'; // Pastikan ini di-import
import CustomerDashboard from './pages/CustomerDashboard';
import Cart from './pages/Cart';
import AdminDashboard from './pages/AdminDashboard'; // Ini halaman statistik
import Orders from './pages/Orders';       
import SellerOrders from './pages/SellerOrders';
import Inbox from './pages/Inbox';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* AREA SELLER */}
        <Route path="/seller" element={<SellerDashboard />} /> {/* Halaman Utama Seller */}
        <Route path="/dashboard" element={<Navigate to="/seller" />} /> {/* Redirect dashboard lama */}
        <Route path="/admin" element={<AdminDashboard />} /> {/* Halaman Statistik */}
        <Route path="/seller/orders" element={<SellerOrders />} /> {/* Halaman Pesanan */}
        
        {/* AREA CUSTOMER */}
        <Route path="/shop" element={<CustomerDashboard />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/inbox" element={<Inbox />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;