import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ThankYouPopup from './ThankYouPopup';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPlane
} from 'react-icons/fa';
import '../styles/Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Brand Section */}
        <div className="footer-brand">
          <div className="footer-logo">
            <FaPlane className="logo-icon" />
            <span className="logo-text">
              <span className="logo-trip">Trip</span>
              <span className="logo-go">Go</span>
            </span>
          </div>
          <p className="brand-description">
            Your ultimate guide to exploring the best tourist destinations in India.
            Discover amazing places, plan your trips, and create unforgettable memories.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/features/city-spots">Destinations</Link></li>
            <li><Link to="/features/personalized">Travel Planning</Link></li>
          </ul>
        </div>

        {/* Popular Destinations Section */}
        <div className="footer-destinations">
          <h3>Popular Destinations</h3>
          <ul>
            <li><Link to="/city/jaipur">Jaipur</Link></li>
            <li><Link to="/city/goa">Goa</Link></li>
            <li><Link to="/city/agra">Agra</Link></li>
            <li><Link to="/city/mumbai">Mumbai</Link></li>
            <li><Link to="/city/delhi">Delhi</Link></li>
          </ul>
        </div>

        {/* Contact Information Section */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <div className="contact-info">
            <p>
              <FaMapMarkerAlt className="contact-icon" />
              123 Travel Street, Mumbai, Maharashtra 400001
            </p>
            <p>
              <FaPhoneAlt className="contact-icon" />
              +91 123 456 7890
            </p>
            <p>
              <FaEnvelope className="contact-icon" />
              info@tripgo.com
            </p>
          </div>
          <div className="newsletter">
            <h4>Subscribe to Newsletter</h4>
            <form className="newsletter-form" onSubmit={(e) => {
              e.preventDefault();
              setIsPopupOpen(true);
              setEmail('');
            }}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; {currentYear} TripGo. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/sitemap">Sitemap</Link>
          </div>
        </div>
      </div>
      <ThankYouPopup 
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        message="Thank you for subscribing to our newsletter!"
      />
    </footer>
  );
};

export default Footer;