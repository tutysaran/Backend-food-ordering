import React, { useContext } from 'react';
import { CartContext } from '../cart/CartContext';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CartPage = () => {
  const { cartItems, addToCart, removeFromCart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.quantity * (parseFloat(item.price) || 0),
    0
  );

  const handlePayment = () => {
    toast.success('✅ Order placed successfully!');
    clearCart();
    setTimeout(() => {
      navigate('/home');
    }, 2000);
  };

  const handleAdd = (item) => {
    addToCart(item);
    toast.success(`${item.name} added!`);
  };

  const handleRemove = (item) => {
    removeFromCart(item._id || item.id);
    toast.info(`${item.name} removed!`);
  };

  return (
    <div
      style={{
        maxWidth: '1100px',
        margin: '40px auto',
        padding: '30px',
        background: 'linear-gradient(to right, #fff5e1, #ffe0e0)',
        borderRadius: '16px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Toast container for notifications */}
      <ToastContainer position="top-right" autoClose={2000} />

      <h2
        style={{
          textAlign: 'center',
          fontSize: '32px',
          color: '#ff5722',
          marginBottom: '30px',
          fontWeight: 'bold',
        }}
      >
        🍽️ Your Delicious Cart
      </h2>

      {cartItems.length === 0 ? (
        <p
          style={{
            textAlign: 'center',
            color: '#777',
            fontSize: '18px',
          }}
        >
          🛒 Your cart is empty. Let's add some tasty items!
        </p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item._id || item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                background: '#fff',
                borderRadius: '12px',
                marginBottom: '20px',
                padding: '15px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
              }}
            >
              <img
                src={
                  item.image ||
                  (Array.isArray(item.images) ? item.images[0] : item.images) ||
                  'https://via.placeholder.com/120x120?text=No+Image'
                }
                alt={item.name}
                style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '10px',
                  objectFit: 'cover',
                  marginRight: '20px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 5px', color: '#333' }}>{item.name}</h3>
                <p style={{ margin: '4px 0', color: '#666' }}>📦 Category: {item.category}</p>
                <p style={{ margin: '4px 0', color: '#666' }}>
                  💰 ₹{item.price} × {item.quantity} ={' '}
                  <strong style={{ color: '#2e7d32' }}>
                    ₹{(item.quantity * item.price).toFixed(2)}
                  </strong>
                </p>
                <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                  <button
                    onClick={() => handleAdd(item)}
                    style={{
                      padding: '6px 14px',
                      backgroundColor: '#4caf50',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                    }}
                  >
                    ➕ Add
                  </button>
                  <button
                    onClick={() => handleRemove(item)}
                    style={{
                      padding: '6px 14px',
                      backgroundColor: '#f44336',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                    }}
                  >
                    ➖ Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div
            style={{
              textAlign: 'center',
              marginTop: '40px',
              background: '#fff',
              padding: '25px',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            }}
          >
            <h4 style={{ marginBottom: '10px' }}>🧾 Total Items: {totalItems}</h4>
            <h4 style={{ color: '#e65100', marginBottom: '20px' }}>
              💰 Total Price: ₹{totalPrice.toFixed(2)}
            </h4>
            <button
              onClick={handlePayment}
              style={{
                padding: '14px 32px',
                background: 'linear-gradient(to right, #ff6e7f, #bfe9ff)',
                color: '#fff',
                fontSize: '18px',
                borderRadius: '10px',
                fontWeight: 'bold',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 8px 15px rgba(255,110,127,0.3)',
                transition: 'transform 0.2s',
              }}
            >
              ✅ Place Order ₹{totalPrice.toFixed(2)}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
