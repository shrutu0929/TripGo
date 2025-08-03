import React, { useEffect, useState } from 'react';
import '../styles/Welcome.css';
import UnifiedStarBackground from './UnifiedStarBackground';

interface WelcomeProps {
  onAnimationComplete: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onAnimationComplete }) => {
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    // Start the curtain animation after a small delay
    const startTimer = setTimeout(() => {
      setStartAnimation(true);
    }, 500);

    // Complete the entire animation sequence
    const completeTimer = setTimeout(() => {
      onAnimationComplete();
    }, 4000); // Total animation duration

    return () => {
      clearTimeout(startTimer);
      clearTimeout(completeTimer);
    };
  }, [onAnimationComplete]);

  return (
    <div className="welcome-container">
      <UnifiedStarBackground variant="primary" />
      <div className={`curtain left-curtain ${startAnimation ? 'open' : ''}`}>
        <div className="curtain-text left">
          <span>Welcome</span>
        </div>
      </div>
      <div className={`curtain right-curtain ${startAnimation ? 'open' : ''}`}>
        <div className="curtain-text right">
          <span>to TripGo</span>
        </div>
      </div>
      <div className={`welcome-content ${startAnimation ? 'show' : ''}`}>
        <h1 className="welcome-text">Start Your Adventure</h1>
        <p className="welcome-subtext">Explore the world with us</p>
      </div>
    </div>
  );
};

export default Welcome;