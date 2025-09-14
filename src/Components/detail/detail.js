import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../cart/CartContext'; // ✅ Make sure path is correct

const Details = () => {
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  const { addToCart } = useContext(CartContext); // ✅ Use context

  useEffect(() => {
    axios
      .get(`https://create-api-liard.vercel.app/api/products/${id}`)
      .then(response => setProduct(response.data))
      .catch(error => console.error('Fetch error:', error));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product); // ✅ Add product to cart
    navigate('/cart'); // ✅ Navigate after adding
  };

  if (!product) {
    return <div className="text-center text-light mt-5">Loading product details...</div>;
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      height: '100%',
      padding: '40px',
      background: 'linear-gradient(135deg, #1e1e2f, #2b5876)',
      color: '#fff',
      fontFamily: 'Arial, sans-serif',
    }}>
      {/* Image Section */}
      <div style={{
        flex: 1,
        paddingRight: '30px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <img
          src={product.image || product.images}
          alt={product.name}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            width: '100%',
            maxWidth: '450px',
            height: '450px',
            borderRadius: '20px',
            objectFit: 'cover',
            transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
            boxShadow: hovered
              ? '0 0 30px 10px rgba(255, 255, 255, 0.5)'
              : '0 15px 40px rgba(0,0,0,0.3)',
          }}
        />
      </div>

      {/* Details Section */}
      <div style={{
        flex: 1,
        height: '575px',
        background: 'rgba(255, 255, 255, 0.05)',
        padding: '40px',
        borderRadius: '20px',
        backdropFilter: 'blur(15px)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}>
        <h2 style={{
          fontSize: '36px',
          marginBottom: '10px',
          background: 'linear-gradient(to right, #ff4e50, #f9d423)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textAlign: "center"
        }}>{product.name}</h2>

        <p style={{ fontSize: '18px', margin: '15px 0', textAlign: "center" }}>
          <strong>Description:</strong> {product.description}
        </p>
        <p style={{ fontSize: '18px', margin: '15px 0', textAlign: "center" }}>
          <strong>Category:</strong> {product.category}
        </p>
        <p style={{
          fontSize: '20px',
          color: '#ff6b81',
          margin: '20px 0',
          textAlign: "center"
        }}>
          <strong>Price:</strong> ₹{product.price}
        </p>
        <p style={{ fontSize: '18px', margin: '10px 0', textAlign: "center" }}>
          <strong>Rating:</strong> {"⭐".repeat(product.rating || 0)}
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
          <button
            onClick={handleAddToCart}
            style={{
              padding: '14px 25px',
              fontSize: '18px',
              borderRadius: '50px',
              border: 'none',
              cursor: 'pointer',
              background: 'linear-gradient(to right, #6a11cb, #2575fc)',
              color: '#fff',
              fontWeight: 'bold',
              boxShadow: '0 5px 20px rgba(0,0,0,0.3)',
              width: '200px',
            }}
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Details;
