import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1: request OTP, 2: verify OTP
  const [message, setMessage] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/request-otp', { email_or_phone: emailOrPhone });
      setStep(2);
      setMessage('OTP sent successfully (check console for demo)');
    } catch (error) {
      setMessage(error.response?.data?.error || 'Failed to send OTP');
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/auth/verify-otp', { 
        email_or_phone: emailOrPhone, 
        otp 
      });
      
      localStorage.setItem('token', response.data.token);
      setMessage('Login successful!');
      
      // Redirect to previous page or home
      const from = location.state?.from || '/';
      navigate(from);
    } catch (error) {
      setMessage(error.response?.data?.error || 'Failed to verify OTP');
    }
  };

  return (
    <div className="main-content" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h1 style={{ color: 'var(--primary)', marginBottom: '30px', textAlign: 'center' }}>Login</h1>
      
      {step === 1 ? (
        <form onSubmit={handleRequestOTP} className="card" style={{ padding: '30px' }}>
          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="emailOrPhone" style={{ display: 'block', marginBottom: '5px' }}>Email or Phone</label>
            <input
              type="text"
              id="emailOrPhone"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              className="input-field"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Send OTP
          </button>
          {message && <p style={{ marginTop: '15px', color: message.includes('success') ? 'green' : 'red' }}>{message}</p>}
        </form>
      ) : (
        <form onSubmit={handleVerifyOTP} className="card" style={{ padding: '30px' }}>
          <p style={{ marginBottom: '20px' }}>We've sent an OTP to {emailOrPhone}</p>
          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="otp" style={{ display: 'block', marginBottom: '5px' }}>Enter OTP</label>
            <input
              type="text"
              id="otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="input-field"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Verify OTP
          </button>
          <button 
            type="button" 
            className="btn btn-outline" 
            style={{ width: '100%', marginTop: '10px' }}
            onClick={() => setStep(1)}
          >
            Change Email/Phone
          </button>
          {message && <p style={{ marginTop: '15px', color: message.includes('success') ? 'green' : 'red' }}>{message}</p>}
        </form>
      )}
    </div>
  );
};

export default Login;