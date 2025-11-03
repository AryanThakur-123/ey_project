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
      setStatusMessage('Please enter full OTP.');
      return;
    }
    setIsLoading(true);
    setStatusMessage('Verifying OTP...');
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    const isSuccess = otp === '1234';
    setStatusMessage(isSuccess ? 'Login Success' : 'Wrong OTP');
  };

  const handleMobileNumberSubmit = (e) => {
    e.preventDefault();
    mobileNumber.length === 10
      ? sendOtp(mobileNumber)
      : setStatusMessage('Enter valid 10-digit number');
  };

  const resetFlow = () => {
    setOtp('');
    setMobileNumber('');
    setIsOtpSent(false);
    setStatusMessage('');
    setIsLoading(false);
  };

  return (
      <div
        className="h-screen w-screen bg-cover bg-center flex justify-center items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1549921296-3fd62c9e56a0')" }}
      >
      <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-sm">
        <h2 className="text-center text-2xl font-bold text-gray-800 mb-2">
          {isOtpSent ? "Verify OTP" : "Welcome to Cryptonite"}
        </h2>

        {statusMessage && (
          <p className="text-center text-sm mb-4 font-medium text-blue-700">
            {statusMessage}
          </p>
        )}

        {!isOtpSent ? (
          <form onSubmit={handleMobileNumberSubmit}>
            <input
              type="tel"
              placeholder="Enter Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              maxLength="10"
              required
              disabled={isLoading}
              className="w-full p-3 mb-4 border rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-200"
            />

            <button
              type="submit"
              disabled={isLoading || mobileNumber.length !== 10}
              className="w-full bg-blue-600 hover:bg-blue-800 transition text-white font-semibold py-3 rounded-lg disabled:bg-blue-400"
            >
              {isLoading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtp}>
            <input
              type="tel"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength="4"
              required
              disabled={isLoading}
              className="w-full p-3 mb-4 border rounded-lg focus:ring-2 focus:ring-green-500 disabled:bg-gray-200"
            />

            <button
              type="submit"
              disabled={isLoading || otp.length !== 4}
              className="w-full bg-green-600 hover:bg-green-800 transition text-white font-semibold py-3 rounded-lg disabled:bg-green-400"
            >
              {isLoading ? "Verifying..." : "Verify OTP"}
            </button>

            <div className="flex justify-between mt-3 text-sm">
              <button type="button" onClick={resetFlow} className="text-gray-600 hover:underline">
                ← Change Number
              </button>

              <button
                type="button"
                onClick={() => sendOtp(mobileNumber)}
                disabled={isLoading}
                className="text-blue-700 hover:underline disabled:text-gray-300"
              >
                Resend OTP
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginSignupForm;
