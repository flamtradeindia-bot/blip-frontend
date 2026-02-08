import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiUser, FiMapPin, FiCreditCard, FiHeart, FiLogOut,
  FiEdit, FiPlus, FiChevronRight, FiX, FiSave, FiTrash2
} from 'react-icons/fi';
import axios from 'axios';
import './Profile.css';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [addresses, setAddresses] = useState([]);
  const [showSidebar, setShowSidebar] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [newAddress, setNewAddress] = useState({
    name: '',
    address: '',
    mobile: '',
    isDefault: false
  });
  const [showAddressForm, setShowAddressForm] = useState(false);
  const navigate = useNavigate();
  const sidebarRef = useRef();

  // Fetch user data on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        // Decode token to get user info
        const payload = token.split('.')[1];
        const decodedPayload = atob(payload);
        const userData = JSON.parse(decodedPayload);
        
        // Set user data and form data
        setUser(userData);
        setProfileForm({
          name: userData.name || '',
          email: userData.email || '',
          phone: userData.phone || ''
        });

        // Fetch addresses from API (mock implementation)
        const mockAddresses = [
          {
            id: 1,
            name: 'Home',
            address: '123 Main St, Apt 4B, Bangalore, Karnataka 560001',
            mobile: userData.phone || '9876543210',
            isDefault: true
          }
        ];
        setAddresses(mockAddresses);
      } catch (error) {
        console.error('Error parsing token:', error);
        localStorage.removeItem('token');
        navigate('/login');
      }
    };

    fetchUserData();
  }, [navigate]);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  // Handle profile form changes
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm(prev => ({ ...prev, [name]: value }));
  };

  // Save profile changes
  const handleSaveProfile = async () => {
    try {
      // In a real app, you would call an API to update the profile
      console.log('Updating profile:', profileForm);
      
      // Update the user state
      setUser(prev => ({
        ...prev,
        name: profileForm.name,
        email: profileForm.email,
        phone: profileForm.phone
      }));
      
      setEditMode(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    }
  };

  // Handle new address form changes
  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setNewAddress(prev => ({ ...prev, [name]: value }));
  };

  // Add new address
  const handleAddAddress = async () => {
    if (!newAddress.name || !newAddress.address || !newAddress.mobile) {
      alert('Please fill all address fields');
      return;
    }

    try {
      // In a real app, you would call an API to add the address
      const newId = addresses.length > 0 ? Math.max(...addresses.map(a => a.id)) + 1 : 1;
      
      const addedAddress = {
        id: newId,
        ...newAddress,
        isDefault: addresses.length === 0 // Set as default if first address
      };

      setAddresses(prev => [...prev, addedAddress]);
      setNewAddress({
        name: '',
        address: '',
        mobile: '',
        isDefault: false
      });
      setShowAddressForm(false);
      alert('Address added successfully!');
    } catch (error) {
      console.error('Error adding address:', error);
      alert('Failed to add address');
    }
  };

  // Edit existing address
  const handleEditAddress = (addressId) => {
    setAddresses(prev => 
      prev.map(addr => 
        addr.id === addressId 
          ? { ...addr, isEditing: true } 
          : { ...addr, isEditing: false }
      )
    );
  };

  // Save edited address
  const handleSaveAddress = (addressId) => {
    setAddresses(prev => 
      prev.map(addr => 
        addr.id === addressId 
          ? { ...addr, isEditing: false } 
          : addr
      )
    );
    alert('Address updated successfully!');
  };

  // Remove address
  const handleRemoveAddress = (addressId) => {
    if (window.confirm('Are you sure you want to remove this address?')) {
      setAddresses(prev => prev.filter(addr => addr.id !== addressId));
      alert('Address removed successfully!');
    }
  };

  // Set default address
  const handleSetDefault = (addressId) => {
    setAddresses(prev => 
      prev.map(addr => ({
        ...addr,
        isDefault: addr.id === addressId
      }))
    );
  };

  if (!user) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  return (
    <div className="profile-container">
      {/* Sidebar */}
      <div 
        className={`profile-sidebar ${showSidebar ? 'open' : ''}`}
        ref={sidebarRef}
      >
        <button 
          className="sidebar-close-btn"
          onClick={() => setShowSidebar(false)}
        >
          <FiX />
        </button>

        <div className="user-info">
          <div className="user-avatar">
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <h3>{user.name || 'User'}</h3>
          <p>{user.email || user.phone}</p>
        </div>

        <div className="sidebar-menu">
          <button 
            className={`menu-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <FiUser className="menu-icon" />
            <span>Profile</span>
          </button>

          <button 
            className={`menu-item ${activeTab === 'addresses' ? 'active' : ''}`}
            onClick={() => setActiveTab('addresses')}
          >
            <FiMapPin className="menu-icon" />
            <span>Address Book</span>
          </button>

          <button 
            className={`menu-item ${activeTab === 'payments' ? 'active' : ''}`}
            onClick={() => setActiveTab('payments')}
          >
            <FiCreditCard className="menu-icon" />
            <span>Payment Methods</span>
          </button>

          <button 
            className={`menu-item ${activeTab === 'wishlist' ? 'active' : ''}`}
            onClick={() => setActiveTab('wishlist')}
          >
            <FiHeart className="menu-icon" />
            <span>Wishlist</span>
          </button>

          <button 
            className="menu-item logout"
            onClick={handleLogout}
          >
            <FiLogOut className="menu-icon" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="profile-content">
        {!showSidebar && (
          <button 
            className="sidebar-toggle-btn"
            onClick={() => setShowSidebar(true)}
          >
            <FiChevronRight />
          </button>
        )}

        {activeTab === 'profile' && (
          <div className="profile-section">
            <h2>Personal Information</h2>
            <div className="info-card">
              {editMode ? (
                <>
                  <div className="info-row">
                    <label className="info-label">Name:</label>
                    <input
                      type="text"
                      name="name"
                      value={profileForm.name}
                      onChange={handleProfileChange}
                      className="info-input"
                    />
                  </div>
                  <div className="info-row">
                    <label className="info-label">Email:</label>
                    <input
                      type="email"
                      name="email"
                      value={profileForm.email}
                      onChange={handleProfileChange}
                      className="info-input"
                    />
                  </div>
                  <div className="info-row">
                    <label className="info-label">Phone:</label>
                    <input
                      type="tel"
                      name="phone"
                      value={profileForm.phone}
                      onChange={handleProfileChange}
                      className="info-input"
                    />
                  </div>
                  <div className="profile-actions">
                    <button 
                      className="save-btn"
                      onClick={handleSaveProfile}
                    >
                      <FiSave /> Save
                    </button>
                    <button 
                      className="cancel-btn"
                      onClick={() => setEditMode(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="info-row">
                    <span className="info-label">Name:</span>
                    <span className="info-value">{user.name || 'Not provided'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Email:</span>
                    <span className="info-value">{user.email || 'Not provided'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Phone:</span>
                    <span className="info-value">{user.phone || 'Not provided'}</span>
                  </div>
                  <button 
                    className="edit-btn"
                    onClick={() => setEditMode(true)}
                  >
                    <FiEdit /> Edit Profile
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {activeTab === 'addresses' && (
          <div className="address-section">
            <div className="section-header">
              <h2>Saved Addresses</h2>
              <button 
                className="add-address-btn"
                onClick={() => setShowAddressForm(true)}
              >
                <FiPlus /> Add New Address
              </button>
            </div>

            {showAddressForm && (
              <div className="address-form">
                <h3>Add New Address</h3>
                <div className="form-group">
                  <label>Address Name (e.g., Home, Work)</label>
                  <input
                    type="text"
                    name="name"
                    value={newAddress.name}
                    onChange={handleAddressChange}
                    placeholder="Home"
                  />
                </div>
                <div className="form-group">
                  <label>Full Address</label>
                  <textarea
                    name="address"
                    value={newAddress.address}
                    onChange={handleAddressChange}
                    placeholder="123 Main St, Apt 4B, Bangalore, Karnataka 560001"
                    rows="3"
                  />
                </div>
                <div className="form-group">
                  <label>Mobile Number</label>
                  <input
                    type="tel"
                    name="mobile"
                    value={newAddress.mobile}
                    onChange={handleAddressChange}
                    placeholder="9876543210"
                  />
                </div>
                <div className="form-group checkbox">
                  <input
                    type="checkbox"
                    id="defaultAddress"
                    name="isDefault"
                    checked={newAddress.isDefault}
                    onChange={(e) => setNewAddress(prev => ({ ...prev, isDefault: e.target.checked }))}
                  />
                  <label htmlFor="defaultAddress">Set as default address</label>
                </div>
                <div className="form-actions">
                  <button 
                    className="save-btn"
                    onClick={handleAddAddress}
                  >
                    Save Address
                  </button>
                  <button 
                    className="cancel-btn"
                    onClick={() => setShowAddressForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="address-list">
              {addresses.length === 0 ? (
                <p className="no-addresses">No saved addresses found</p>
              ) : (
                addresses.map(address => (
                  <div key={address.id} className={`address-card ${address.isDefault ? 'default' : ''}`}>
                    {address.isEditing ? (
                      <div className="address-edit-form">
                        <div className="form-group">
                          <label>Address Name</label>
                          <input
                            type="text"
                            value={address.name}
                            onChange={(e) => setAddresses(prev => 
                              prev.map(a => 
                                a.id === address.id 
                                  ? { ...a, name: e.target.value } 
                                  : a
                              )
                            )}
                          />
                        </div>
                        <div className="form-group">
                          <label>Address</label>
                          <textarea
                            value={address.address}
                            onChange={(e) => setAddresses(prev => 
                              prev.map(a => 
                                a.id === address.id 
                                  ? { ...a, address: e.target.value } 
                                  : a
                              )
                            )}
                            rows="3"
                          />
                        </div>
                        <div className="form-group">
                          <label>Mobile</label>
                          <input
                            type="tel"
                            value={address.mobile}
                            onChange={(e) => setAddresses(prev => 
                              prev.map(a => 
                                a.id === address.id 
                                  ? { ...a, mobile: e.target.value } 
                                  : a
                              )
                            )}
                          />
                        </div>
                        <div className="address-edit-actions">
                          <button 
                            className="save-btn"
                            onClick={() => handleSaveAddress(address.id)}
                          >
                            Save
                          </button>
                          <button 
                            className="cancel-btn"
                            onClick={() => setAddresses(prev => 
                              prev.map(a => 
                                a.id === address.id 
                                  ? { ...a, isEditing: false } 
                                  : a
                              )
                            )}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="address-header">
                          <h3>{address.name}</h3>
                          {address.isDefault && <span className="default-badge">DEFAULT</span>}
                        </div>
                        <p className="address-text">{address.address}</p>
                        <p className="address-mobile">Mobile: {address.mobile}</p>
                        <div className="address-actions">
                          <button 
                            className="action-btn edit"
                            onClick={() => handleEditAddress(address.id)}
                          >
                            <FiEdit /> Edit
                          </button>
                          {!address.isDefault && (
                            <button 
                              className="action-btn set-default"
                              onClick={() => handleSetDefault(address.id)}
                            >
                              Set as Default
                            </button>
                          )}
                          <button 
                            className="action-btn remove"
                            onClick={() => handleRemoveAddress(address.id)}
                          >
                            <FiTrash2 /> Remove
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;