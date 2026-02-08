import React, { useState } from 'react';
import axios from 'axios';
import { FiX } from 'react-icons/fi';

const AuthModal = ({ show, onClose, onLoginSuccess }) => {
  const [name, setName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1: request OTP, 2: verify OTP
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/request-otp', { 
        email_or_phone: emailOrPhone 
      });

      // Check if user exists (in a real app, this would be an API call)
      const userExists = emailOrPhone.includes('@') 
        ? emailOrPhone === 'test@test.com'
        : emailOrPhone === '9999999999';
      
      setIsNewUser(!userExists);
      setStep(2);
      setMessage('OTP sent successfully (check console for demo)');
    } catch (error) {
      setMessage(error.response?.data?.error || 'Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/verify-otp', { 
        name: isNewUser ? name : undefined,
        email_or_phone: emailOrPhone, 
        otp 
      });
      
      localStorage.setItem('token', response.data.token);
      setMessage('Login successful!');
      
      setTimeout(() => {
        onLoginSuccess(response.data.user);
        resetForm();
      }, 1000);
    } catch (error) {
      setMessage(error.response?.data?.error || 'Failed to verify OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setName('');
    setEmailOrPhone('');
    setOtp('');
    setStep(1);
    setMessage('');
    setIsNewUser(false);
    onClose();
  };

  if (!show) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '30px',
        width: '100%',
        maxWidth: '400px',
        position: 'relative'
      }}>
        <button 
          onClick={resetForm}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            color: '#666'
          }}
        >
          <FiX />
        </button>

        <h2 style={{ 
          color: '#FF7F00',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          {step === 1 ? 'Login with OTP' : 'Verify OTP'}
        </h2>

        {step === 1 ? (
          <form onSubmit={handleRequestOTP}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Email or Phone Number
              </label>
              <input
                type="text"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
                required
              />
            </div>

            <button 
              type="submit" 
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#FF7F00',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                opacity: isLoading ? 0.7 : 1
              }}
              disabled={isLoading}
            >
              {isLoading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP}>
            <p style={{ marginBottom: '20px', textAlign: 'center' }}>
              OTP sent to <strong>{emailOrPhone}</strong>
            </p>

            {isNewUser && (
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '1rem'
                  }}
                  required
                />
              </div>
            )}

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Enter OTP
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
                required
              />
            </div>

            <button 
              type="submit" 
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#FF7F00',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                opacity: isLoading ? 0.7 : 1
              }}
              disabled={isLoading}
            >
              {isLoading ? 'Verifying...' : 'Verify OTP'}
            </button>

            <button 
              type="button"
              onClick={() => setStep(1)}
              style={{
                width: '100%',
                padding: '12px',
                marginTop: '10px',
                backgroundColor: 'transparent',
                color: '#FF7F00',
                border: '1px solid #FF7F00',
                borderRadius: '4px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Change Email/Phone
            </button>
          </form>
        )}

        {message && (
          <p style={{ 
            marginTop: '15px',
            color: message.includes('success') ? 'green' : 'red',
            textAlign: 'center'
          }}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
