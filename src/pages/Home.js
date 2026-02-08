import React from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Import your actual ad images
import ad1 from '../assets/images/ad1.jpg';
import ad2 from '../assets/images/ad2.jpg';
import ad3 from '../assets/images/ad3.jpg';

const Home = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  // Use imported images
  const ads = [ad1, ad2, ad3];

  return (
    <div className="main-content">
      <div style={{ marginBottom: '40px' }}>
        <Slider {...settings}>
          {ads.map((ad, index) => (
            <div key={index}>
              <img 
                src={ad} 
                alt={`Ad ${index + 1}`} 
                style={{ 
                  width: '100%', 
                  height: '400px', 
                  objectFit: 'cover',
                  borderRadius: '8px'
                }} 
              />
            </div>
          ))}
        </Slider>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Shop by Category</h2>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <Link to="/category/men" style={{ textDecoration: 'none' }}>
            <div style={{ 
              background: 'white', 
              padding: '20px', 
              borderRadius: '8px', 
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              width: '200px'
            }}>
              <h3 style={{ color: 'var(--primary)' }}>Men</h3>
              <p style={{ color: 'var(--text-light)' }}>Explore men's collection</p>
            </div>
          </Link>
          <Link to="/category/women" style={{ textDecoration: 'none' }}>
            <div style={{ 
              background: 'white', 
              padding: '20px', 
              borderRadius: '8px', 
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              width: '200px'
            }}>
              <h3 style={{ color: 'var(--primary)' }}>Women</h3>
              <p style={{ color: 'var(--text-light)' }}>Explore women's collection</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;