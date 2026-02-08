import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={{ 
      backgroundColor: 'var(--primary)', 
      color: 'white', 
      padding: '30px 20px',
      marginTop: '40px'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '30px'
      }}>
        <div>
          <h3 style={{ marginBottom: '15px' }}>About BLIP</h3>
          <p style={{ marginBottom: '10px' }}>123 Fashion Street</p>
          <p style={{ marginBottom: '10px' }}>Style City - 560001</p>
          <p style={{ marginBottom: '10px' }}>Email: contact@blip.com</p>
          <p>Phone: +91 9876543210</p>
        </div>
        
        <div>
          <h3 style={{ marginBottom: '15px' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none' }}>
            <li style={{ marginBottom: '8px' }}><a href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</a></li>
            <li style={{ marginBottom: '8px' }}><a href="/category/men" style={{ color: 'white', textDecoration: 'none' }}>Men</a></li>
            <li style={{ marginBottom: '8px' }}><a href="/category/women" style={{ color: 'white', textDecoration: 'none' }}>Women</a></li>
            <li style={{ marginBottom: '8px' }}><a href="/cart" style={{ color: 'white', textDecoration: 'none' }}>Cart</a></li>
          </ul>
        </div>
        
        <div>
          <h3 style={{ marginBottom: '15px' }}>Connect With Us</h3>
          <div style={{ display: 'flex', gap: '15px' }}>
            <a href="https://facebook.com" style={{ color: 'white' }}><FaFacebook size={24} /></a>
            <a href="https://instagram.com" style={{ color: 'white' }}><FaInstagram size={24} /></a>
            <a href="https://twitter.com" style={{ color: 'white' }}><FaTwitter size={24} /></a>
            <a href="https://youtube.com" style={{ color: 'white' }}><FaYoutube size={24} /></a>
          </div>
        </div>
      </div>
      
      <div style={{ 
        textAlign: 'center', 
        marginTop: '30px', 
        paddingTop: '20px',
        borderTop: '1px solid rgba(255,255,255,0.2)'
      }}>
        <p>&copy; {new Date().getFullYear()} BLIP. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;