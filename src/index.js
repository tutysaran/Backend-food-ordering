// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { SearchProvider } from './context/SearchContext';
import { CartProvider } from './Components/cart/CartContext'; // ✅ Add this line

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <SearchProvider>
      <CartProvider> {/* ✅ Wrap App with CartProvider */}
        <App />
      </CartProvider>
    </SearchProvider>
  </BrowserRouter>
);
