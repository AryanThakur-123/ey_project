import React, { useState } from 'react';

const LoginSignupForm = () => {

  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);


  const sendOtp = async (number) => {
    setIsLoading(true);
    setOtp('');
    setStatusMessage('Sending OTP...');

    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);

    setIsOtpSent(true);
    setStatusMessage(`OTP sent to ${number}. Enter it below.`);
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    if (otp.length < 4) {
        setStatusMessage('Please enter the full 4-digit OTP.');
        return;
    }

    setIsLoading(true);
    setStatusMessage('Verifying OTP...');
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);

    const isSuccess = otp === '1234'; // Dummy check: '1234' is the correct OTP

    if (isSuccess) {
      setStatusMessage('Login/Signup successful! You are now logged in.');
    } else {
      setStatusMessage('Invalid OTP. Please try again.');
    }
  };
  


  const handleMobileNumberSubmit = (e) => {
    e.preventDefault();
    if (mobileNumber.length === 10) {
      sendOtp(mobileNumber);
    } else {
      setStatusMessage('Please enter a valid 10-digit mobile number.');
    }
  };

  const resetFlow = () => {
    setOtp('');
    setMobileNumber('');
    setIsOtpSent(false);
    setStatusMessage('');
    setIsLoading(false);
  }



  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '50px auto', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>
        {isOtpSent ? 'Verify OTP' : 'Login / Signup'}
      </h2>
      <p style={{ textAlign: 'center', margin: '10px 0', color: isOtpSent ? 'green' : 'red' }}>
        {statusMessage}
      </p>

      {!isOtpSent ? (
        <form onSubmit={handleMobileNumberSubmit}>
          <input
            type="tel"
            placeholder="Mobile Number (10 digits)"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            maxLength="10"
            required
            style={{ padding: '10px', width: '100%', marginBottom: '15px', boxSizing: 'border-box' }}
            disabled={isLoading}
          />
          <button type="submit" disabled={isLoading || mobileNumber.length !== 10} style={{ padding: '10px 15px', width: '100%', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            {isLoading ? 'Sending...' : 'Send OTP'}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyOtp}>
            <input
                type="tel"
                placeholder="Enter 4-digit OTP (e.g., 1234)"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength="4"
                required
                style={{ padding: '10px', width: '100%', marginBottom: '15px', boxSizing: 'border-box' }}
                disabled={isLoading}
            />
            <button type="submit" disabled={isLoading || otp.length !== 4} style={{ padding: '10px 15px', width: '100%', background: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              {isLoading ? 'Verifying...' : 'Verify OTP'}
            </button>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
                <button type="button" onClick={resetFlow} style={{ background: 'none', border: 'none', color: '#6c757d', cursor: 'pointer' }}>
                  &larr; Change Number
                </button>
                <button type="button" onClick={() => sendOtp(mobileNumber)} disabled={isLoading} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}>
                  Resend OTP
                </button>
            </div>
        </form>
      )}
    </div>
  );
};

export default LoginSignupForm;