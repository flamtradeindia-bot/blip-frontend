import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="card" style={{ padding: '15px' }}>
      <div style={{ height: '200px', overflow: 'hidden', marginBottom: '15px' }}>
        <img 
          src={product.image_url || 'https://via.placeholder.com/250'} 
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <h3 style={{ marginBottom: '10px', color: 'var(--text-dark)' }}>{product.name}</h3>
      <p style={{ color: 'var(--primary)', fontWeight: 'bold', marginBottom: '15px' }}>₹{product.price}</p>
      <button 
        className="btn btn-primary" 
        onClick={() => onAddToCart(product.id)}
        style={{ width: '100%' }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;