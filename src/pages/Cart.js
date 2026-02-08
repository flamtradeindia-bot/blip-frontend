import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login', { state: { from: '/cart' } });
          return;
        }

        // Mock data - in a real app, you would fetch from your API
        setCart({
          items: [
            {
              id: 1,
              productId: 1,
              name: "Formal Shirt",
              price: 1299,
              image_url: "https://via.placeholder.com/150",
              quantity: 1,
              selected_dates: ["2023-11-20", "2023-11-21"],
              daily_charge: 25.98,
              item_total: 1350.98
            }
          ],
          subtotal: 1299,
          daily_charges: 51.96,
          total: 1350.96
        });
      } catch (error) {
        console.error('Error fetching cart:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [navigate]);

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCart(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === itemId 
          ? { 
              ...item, 
              quantity: newQuantity,
              item_total: item.price + (item.daily_charge * item.selected_dates.length * newQuantity)
            } 
          : item
      )
    }));
  };

  const handleRemoveItem = (itemId) => {
    setCart(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }));
  };

  const handleProceed = () => {
    navigate('/address');
  };

  if (loading) return <div className="main-content">Loading your cart...</div>;
  if (!cart || cart.items.length === 0) return <div className="main-content">Your cart is empty</div>;

  // Recalculate totals whenever cart changes
  const subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const dailyCharges = cart.items.reduce((sum, item) => sum + (item.daily_charge * item.selected_dates.length * item.quantity), 0);
  const total = subtotal + dailyCharges;

  return (
    <div className="main-content">
      <h1 style={{ color: '#FF7F00', marginBottom: '30px' }}>Your Cart</h1>
      
      <div className="cart-items" style={{ marginBottom: '30px' }}>
        {cart.items.map(item => (
          <div key={item.id} className="card" style={{ 
            padding: '20px', 
            marginBottom: '20px',
            display: 'flex',
            gap: '20px'
          }}>
            <div style={{ width: '100px', height: '100px', overflow: 'hidden' }}>
              <img 
                src={item.image_url} 
                alt={item.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ marginBottom: '10px' }}>{item.name}</h3>
              <p style={{ marginBottom: '5px' }}>Price: ₹{item.price}</p>
              <p style={{ marginBottom: '5px' }}>Days: {item.selected_dates.length}</p>
              <p style={{ marginBottom: '5px' }}>Daily Charges: ₹{item.daily_charge.toFixed(2)}</p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <button 
                  onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                  style={{
                    padding: '5px 10px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button 
                  onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                  style={{
                    padding: '5px 10px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  +
                </button>
              </div>
              
              <p style={{ fontWeight: 'bold' }}>Total: ₹{(item.price * item.quantity + item.daily_charge * item.selected_dates.length * item.quantity).toFixed(2)}</p>
              
              <button 
                onClick={() => handleRemoveItem(item.id)}
                style={{
                  marginTop: '10px',
                  padding: '5px 10px',
                  backgroundColor: '#ff4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary" style={{ 
        background: 'white', 
        padding: '20px', 
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ marginBottom: '15px', color: '#FF7F00' }}>Order Summary</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span>Subtotal:</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span>Daily Charges:</span>
          <span>₹{dailyCharges.toFixed(2)}</span>
        </div>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          marginTop: '20px',
          paddingTop: '10px',
          borderTop: '1px solid #eee',
          fontWeight: 'bold',
          fontSize: '1.1rem'
        }}>
          <span>Total:</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        <button 
          onClick={handleProceed}
          style={{ 
            width: '100%', 
            marginTop: '20px', 
            padding: '12px',
            backgroundColor: '#FF7F00',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;