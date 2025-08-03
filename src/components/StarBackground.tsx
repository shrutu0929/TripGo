import React, { useEffect } from 'react';
import '../styles/StarBackground.css';

const StarBackground: React.FC = () => {
  useEffect(() => {
    // Create stars dynamically
    const createStars = () => {
      const starContainer = document.querySelector('.star-container');
      if (!starContainer) return;

      // Clear existing stars
      starContainer.innerHTML = '';

      // Create 150 stars with different sizes and animations
      for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        // Random size
        const size = Math.random() * 3;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        
        // Random animation delay
        star.style.animationDelay = `${Math.random() * 3}s`;
        
        starContainer.appendChild(star);
      }

      // Create 15 shooting stars
      for (let i = 0; i < 15; i++) {
        const shootingStar = document.createElement('div');
        shootingStar.className = 'shooting-star';
        
        // Random position and delay
        shootingStar.style.left = `${Math.random() * 100}%`;
        shootingStar.style.top = `${Math.random() * 100}%`;
        shootingStar.style.animationDelay = `${Math.random() * 15}s`;
        
        starContainer.appendChild(shootingStar);
      }
    };

    createStars();

    // Recreate stars when window is resized
    window.addEventListener('resize', createStars);

    return () => {
      window.removeEventListener('resize', createStars);
    };
  }, []);

  return (
    <div className="star-background">
      <div className="star-container"></div>
      <div className="gradient-overlay"></div>
    </div>
  );
};

export default StarBackground;