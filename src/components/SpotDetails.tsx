import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FaArrowLeft, 
  FaClock, 
  FaTicketAlt, 
  FaMapMarkedAlt,
  FaInfoCircle,
  FaHistory,
  FaStar,
  FaCamera
} from 'react-icons/fa';
import UnifiedStarBackground from './UnifiedStarBackground';
import { touristSpots } from '../data/tourist-spots';
import '../styles/SpotDetails.css';

const SpotDetails: React.FC = () => {
  const { cityId, spotId } = useParams<{ cityId: string; spotId: string }>();
  const navigate = useNavigate();
  const spot = spotId ? touristSpots[spotId] : null;

  if (!spot) {
    return (
      <div className="spot-details">
        <UnifiedStarBackground variant="primary" />
        <div className="spot-details-container">
          <button className="back-button" onClick={() => navigate(`/city/${cityId}`)}>
            <FaArrowLeft /> Back to City
          </button>
          <div className="error-message">
            <h2>Tourist Spot Not Found</h2>
            <p>We're sorry, but we couldn't find the details for this tourist spot. This could be because:</p>
            <ul>
              <li>The spot information is still being added to our database</li>
              <li>The URL might be incorrect</li>
              <li>The spot might have been removed</li>
            </ul>
            <p>Please try exploring other attractions in {cityId}.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="spot-details">
      <UnifiedStarBackground variant="primary" />
      <div className="spot-details-container">
        <button className="back-button" onClick={() => navigate(`/city/${cityId}`)}>
          <FaArrowLeft /> Back to City
        </button>

        <div className="spot-header">
          <h1>{spot.name}</h1>
          <div className="spot-rating">
            <FaStar className="star-icon" />
            <span>{spot.rating}</span>
          </div>
        </div>

        <div className="spot-gallery">
          {spot.images.map((image, index) => (
            <img key={index} src={image.url} alt={image.alt} />
          ))}
        </div>

        <div className="spot-info-grid">
          <div className="info-card description">
            <FaInfoCircle className="card-icon" />
            <h2>About</h2>
            <p>{spot.description}</p>
          </div>

          <div className="info-card history">
            <FaHistory className="card-icon" />
            <h2>History</h2>
            <p>{spot.history}</p>
          </div>

          <div className="info-card visiting-info">
            <FaClock className="card-icon" />
            <h2>Visiting Information</h2>
            <div className="info-list">
              <div className="info-item">
                <strong>Timings:</strong>
                <p>{spot.timings}</p>
              </div>
              <div className="info-item">
                <strong>Entry Fee:</strong>
                <p>{spot.entryFee}</p>
              </div>
              <div className="info-item">
                <strong>Best Time to Visit:</strong>
                <p>{spot.bestTime}</p>
              </div>
            </div>
          </div>

          <div className="info-card location">
            <FaMapMarkedAlt className="card-icon" />
            <h2>How to Reach</h2>
            <p>{spot.howToReach}</p>
          </div>

          <div className="info-card highlights">
            <FaCamera className="card-icon" />
            <h2>Highlights</h2>
            <ul>
              {spot.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </div>

          <div className="info-card tips">
            <FaTicketAlt className="card-icon" />
            <h2>Visitor Tips</h2>
            <ul>
              {spot.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="nearby-attractions">
          <h2>Nearby Attractions</h2>
          <div className="attractions-list">
            {spot.nearbyAttractions.map((attraction, index) => (
              <div key={index} className="attraction-item">
                {attraction}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpotDetails;