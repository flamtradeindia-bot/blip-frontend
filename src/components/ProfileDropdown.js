import React from 'react';
import { Link } from 'react-router-dom';
import { FiUser, FiMapPin, FiCreditCard, FiHeart, FiLogOut } from 'react-icons/fi';

const ProfileDropdown = ({ user, onLogout, onClose }) => {
  return (
    <div style={{
      position: 'absolute',
      right: 0,
      top: '100%',
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      width: '250px',
      zIndex: 100,
      padding: '10px 0',
      marginTop: '10px'
    }}>
      <div style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>
        <p style={{ fontWeight: 'bold' }}>{user.name}</p>
        <p style={{ color: '#666', fontSize: '0.9rem' }}>{user.email || user.phone}</p>
      </div>
      
      <Link to="/profile" onClick={onClose} style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 15px',
        color: '#333',
        textDecoration: 'none',
        ':hover': { backgroundColor: '#f5f5f5' }
      }}>
        <FiUser style={{ marginRight: '10px' }} /> My Profile
      </Link>
      
      <Link to="/addresses" onClick={onClose} style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 15px',
        color: '#333',
        textDecoration: 'none',
        ':hover': { backgroundColor: '#f5f5f5' }
      }}>
        <FiMapPin style={{ marginRight: '10px' }} /> Address Book
      </Link>
      
      <Link to="/payment-methods" onClick={onClose} style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 15px',
        color: '#333',
        textDecoration: 'none',
        ':hover': { backgroundColor: '#f5f5f5' }
      }}>
        <FiCreditCard style={{ marginRight: '10px' }} /> Payment Methods
      </Link>
      
      <Link to="/wishlist" onClick={onClose} style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 15px',
        color: '#333',
        textDecoration: 'none',
        ':hover': { backgroundColor: '#f5f5f5' }
      }}>
        <FiHeart style={{ marginRight: '10px' }} /> Wishlist
      </Link>
      
      <button onClick={onLogout} style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        padding: '10px 15px',
        background: 'none',
        border: 'none',
        textAlign: 'left',
        color: '#333',
        cursor: 'pointer',
        ':hover': { backgroundColor: '#f5f5f5' }
      }}>
        <FiLogOut style={{ marginRight: '10px' }} /> Logout
      </button>
    </div>
  );
};

export default ProfileDropdown;