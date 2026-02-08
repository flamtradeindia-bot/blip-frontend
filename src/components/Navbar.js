import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiUser, FiShoppingCart } from 'react-icons/fi';
import logo from '../assets/images/blip-logo.png';
import AuthModal from './AuthModal';
import ProfileDropdown from './ProfileDropdown';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        // Decode the token to get user data
        const payload = token.split('.')[1];
        const decodedPayload = atob(payload);
        const userData = JSON.parse(decodedPayload);
        
        // Verify the user data has required fields
        if (userData && userData.id) {
          setUser({
            id: userData.id,
            name: userData.name || 'User', // Default name if not provided
            email: userData.email,
            phone: userData.phone
          });
        }
      } catch (error) {
        console.error('Error parsing token:', error);
        localStorage.removeItem('token');
      }
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser({
      id: userData.id,
      name: userData.name || 'User', // Default name if not provided
      email: userData.email,
      phone: userData.phone
    });
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setShowProfileDropdown(false);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
    }
  };

  // Safely get first name or default to "Account"
  const getDisplayName = () => {
    if (!user || !user.name) return 'Account';
    return user.name.split(' ')[0] || user.name;
  };

  return (
    <>
      <nav style={{ 
        backgroundColor: 'var(--primary)', 
        padding: '15px 20px',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          maxWidth: '1200px', 
          margin: '0 auto' 
        }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
            <img src={logo} alt="BLIP" style={{ height: '40px' }} />
          </Link>
          
          <form onSubmit={handleSearch} style={{ flex: '1', margin: '0 20px', display: 'flex' }}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ 
                flex: '1', 
                padding: '10px', 
                border: 'none', 
                borderRadius: '4px 0 0 4px',
                fontSize: '1rem'
              }}
            />
            <button 
              type="submit" 
              style={{ 
                padding: '10px 15px', 
                background: 'white', 
                border: 'none', 
                borderRadius: '0 4px 4px 0', 
                cursor: 'pointer'
              }}
            >
              <FiSearch />
            </button>
          </form>
          
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            {user ? (
              <div style={{ position: 'relative' }}>
                <button 
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  style={{ 
                    color: 'white', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '5px', 
                    background: 'none', 
                    border: 'none', 
                    cursor: 'pointer',
                    fontSize: '1rem'
                  }}
                >
                  <FiUser /> {getDisplayName()}
                </button>
                {showProfileDropdown && (
                  <ProfileDropdown 
                    user={user} 
                    onLogout={handleLogout}
                    onClose={() => setShowProfileDropdown(false)}
                  />
                )}
              </div>
            ) : (
              <button 
                onClick={() => setShowAuthModal(true)}
                style={{ 
                  color: 'white', 
                  display: 'flex', 
                    alignItems: 'center', 
                    gap: '5px', 
                    background: 'none', 
                    border: 'none', 
                    cursor: 'pointer',
                    fontSize: '1rem'
                }}
              >
                <FiUser /> Login
              </button>
            )}
            <Link 
              to="/cart" 
              style={{ 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '5px',
                textDecoration: 'none'
              }}
            >
              <FiShoppingCart /> Cart
            </Link>
          </div>
        </div>
      </nav>

      <AuthModal 
        show={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
};

export default Navbar;