import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Owl from './Components/Navbar/Owl';
import Customcard from './Components/Customcard/Customcard';
import About from './Components/About/About';
import Login from './Components/Auth/Login';
import Register from './Components/Auth/Register';
import AdminDashboard from './Components/Auth/Admindashboard';
import Details from './Components/detail/detail';
import CartPage from './Components/cart/cartpage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const location = useLocation();

  // Hide Navbar & Owl on login/register pages
  const isAuthPage = location.pathname === '/' || location.pathname === '/register';

  // Hide Owl only on detail/cart pages
  const hideOwl = location.pathname.includes('/details') || location.pathname.includes('/cart');

  return (
    <>
      {/* Global Toast Notifications */}
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Navbar and Owl Layout */}
      {!isAuthPage && <Navbar />}
      {!isAuthPage && !hideOwl && <Owl />}

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Customcard />} />
        <Route path="/about" element={<About />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </>
  );
}

export default App;
