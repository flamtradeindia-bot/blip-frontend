import React from 'react';
import { useParams, Link } from 'react-router-dom';

const Category = () => {
  const { gender } = useParams();

  const categories = [
    { name: 'Formal', value: 'formal' },
    { name: 'Casual', value: 'casual' },
    { name: 'Ethnic', value: 'ethnic' },
    { name: 'Accessories', value: 'accessories' }
  ];

  return (
    <div className="main-content">
      <h1 style={{ color: 'var(--primary)', marginBottom: '30px', textTransform: 'capitalize' }}>{gender}'s Collection</h1>
      
      <div className="subcategories" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
        gap: '20px' 
      }}>
        {categories.map((category) => (
          <Link 
            key={category.value} 
            to={`/products/${category.value}?gender=${gender}`}
            style={{ textDecoration: 'none' }}
          >
            <div className="subcategory-card" style={{ 
              background: 'white', 
              padding: '20px', 
              borderRadius: '8px', 
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              textAlign: 'center',
              height: '150px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <h3 style={{ color: 'var(--primary)' }}>{category.name}</h3>
              <p style={{ color: 'var(--text-light)' }}>Shop now</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Category;