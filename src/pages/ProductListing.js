import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const ProductListing = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const gender = searchParams.get('gender');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/products`, {
          params: {
            category,
            gender
          }
        });
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, gender]);

  const handleAddToCart = (productId) => {
    // Check if user is logged in (you would typically check your auth state)
    const isLoggedIn = localStorage.getItem('token');
    
    if (!isLoggedIn) {
      navigate('/login', { state: { from: window.location.pathname } });
      return;
    }

    // Here you would call your API to add to cart
    console.log('Adding to cart:', productId);
    // axios.post('/api/cart', { productId }, {
    //   headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    // });
  };

  if (loading) {
    return <div className="main-content">Loading...</div>;
  }

  return (
    <div className="main-content">
      <h1 style={{ 
        color: 'var(--primary)', 
        marginBottom: '30px',
        textTransform: 'capitalize' 
      }}>
        {gender}'s {category} Collection
      </h1>
      
      <div className="products-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
        gap: '20px' 
      }}>
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductListing;