import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../config/supabaseClient';
import Loader from '../components/Loader';
import UnifiedStarBackground from '../components/UnifiedStarBackground';
import '../styles/Login.css';

const VerifyEmail: React.FC = () => {
  const [verificationStatus, setVerificationStatus] = useState<'pending' | 'success' | 'error'>('pending');
  const [message, setMessage] = useState('Verifying your email...');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const handleVerification = async () => {
      try {
        // Get the current session
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();

        if (sessionError) {
          throw sessionError;
        }

        if (!session?.user) {
          setVerificationStatus('error');
          setMessage('No active session found. Please try signing up again.');
          return;
        }

        // Update the user's profile to mark as verified
        const { error: updateError } = await supabase
          .from('profiles')
          .update({ is_verified: true })
          .eq('id', session.user.id);

        if (updateError) {
          throw updateError;
        }

        setVerificationStatus('success');
        setMessage('Email verified successfully! Redirecting to login...');
        
        // Redirect to login after 3 seconds
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } catch (error) {
        console.error('Verification error:', error);
        setVerificationStatus('error');
        setMessage(error instanceof Error ? error.message : 'An error occurred during verification');
      } finally {
        setIsLoading(false);
      }
    };

    handleVerification();
  }, [navigate]);

  return (
    <div className="login-container">
      <UnifiedStarBackground variant="primary" />
      {isLoading && <Loader />}
      <div className="login-box">
        <h2>
          <span className="title-trip">Trip</span>
          <span className="title-go">Go</span>
        </h2>
        <div className={`verification-status ${verificationStatus}`}>
          <p>{message}</p>
          {verificationStatus === 'error' && (
            <button 
              className="login-button"
              onClick={() => navigate('/signup')}
            >
              Back to Sign Up
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;