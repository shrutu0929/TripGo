import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../config/supabaseClient';
import Loader from './Loader';
import '../styles/Login.css';

interface OTPVerificationProps {
  email: string;
}

const OTPVerification: React.FC<OTPVerificationProps> = ({ email }) => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!otp) {
      setError('Please enter the OTP');
      return;
    }

    try {
      setIsLoading(true);
      setError('');

      console.log('Verifying OTP for email:', email);
      
      console.log('Verifying OTP for email:', email);

      // Verify OTP
      const { data, error: verifyError } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: 'magiclink'
      });

      console.log('Verification response:', data);

      if (verifyError) {
        console.error('Verification error:', verifyError);
        throw verifyError;
      }

      // If verification successful, redirect to login
      navigate('/login');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to verify OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      setIsLoading(true);
      setError('');

      console.log('Requesting new OTP for email:', email);
      
      // Resend OTP
      const { error: resendError } = await supabase.auth.signInWithOtp({
        phone: email, // Using email instead of phone
        options: {
          channel: 'sms',
          shouldCreateUser: false
        }
      });

      if (resendError) {
        console.error('Error resending OTP:', resendError);
        throw resendError;
      }
      
      console.log('New OTP email sent successfully');

      alert('New OTP has been sent to your email');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to resend OTP');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading && <Loader />}
      <div className="login-box">
        <h2>
          <span className="title-trip">Trip</span>
          <span className="title-go">Go</span>
        </h2>
        <p className="subtitle">Verify Your Email</p>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="otp">Enter OTP</label>
            <input
              type="text"
              id="otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP from your email"
              required
            />
          </div>
          <button type="submit" className="login-button">
            Verify OTP
          </button>
        </form>
        <p className="signup-link">
          Didn't receive OTP? <button onClick={handleResendOTP} className="resend-button">Resend OTP</button>
        </p>
      </div>
    </>
  );
};

export default OTPVerification;