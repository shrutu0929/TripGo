import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FaCompass, 
  FaCamera, 
  FaRocket,
  FaArrowLeft,
  FaMapMarkedAlt,
  FaCalendarAlt,
  FaInfoCircle,
  FaLightbulb
} from 'react-icons/fa';
import UnifiedStarBackground from './UnifiedStarBackground';
import '../styles/MissionDetails.css';

interface MissionContent {
  title: string;
  icon: JSX.Element;
  description: string;
  keyPoints: string[];
  features: string[];
  benefits: string[];
  image: string;
}

const missionContents: { [key: string]: MissionContent } = {
  'travel-planning': {
    title: 'Making Travel Planning Easier and More Intuitive',
    icon: <FaCompass className="mission-detail-icon" />,
    description: 'We believe travel planning should be as enjoyable as the journey itself. Our intuitive tools and user-friendly interface make planning your next adventure a breeze.',
    keyPoints: [
      'Smart itinerary planning tools',
      'Interactive travel maps',
      'Customizable trip schedules',
      'Budget planning assistance',
      'Travel checklist generator'
    ],
    features: [
      'AI-powered travel recommendations',
      'Real-time weather updates',
      'Local transportation guides',
      'Accommodation suggestions',
      'Activity scheduling tools'
    ],
    benefits: [
      'Save time planning your trips',
      'Discover hidden gems',
      'Optimize your travel budget',
      'Access expert local insights',
      'Plan smarter routes'
    ],
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e'
  },
  'showcasing-destinations': {
    title: 'Showcasing India\'s Most Beautiful Destinations',
    icon: <FaCamera className="mission-detail-icon" />,
    description: 'Experience the diverse beauty of India through our carefully curated collection of destinations, featuring stunning photography and detailed information about each location.',
    keyPoints: [
      'High-quality destination photography',
      'Virtual tour experiences',
      'Seasonal highlights',
      'Cultural insights',
      'Local traditions and festivals'
    ],
    features: [
      '360° virtual tours',
      'Photo galleries',
      'Destination videos',
      'Historical information',
      'Cultural guides'
    ],
    benefits: [
      'Visualize your destinations',
      'Understand local culture',
      'Plan perfect photo opportunities',
      'Discover unique experiences',
      'Learn about local customs'
    ],
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da'
  },
  'empowering-travelers': {
    title: 'Empowering Travelers with the Right Information',
    icon: <FaRocket className="mission-detail-icon" />,
    description: 'Knowledge is power, especially when traveling. We provide comprehensive, up-to-date information to help you make informed decisions and travel confidently.',
    keyPoints: [
      'Detailed travel guides',
      'Local tips and advice',
      'Safety information',
      'Cultural etiquette guides',
      'Travel documentation help'
    ],
    features: [
      'Travel advisory updates',
      'Local customs guide',
      'Emergency contact information',
      'Health and safety tips',
      'Language basics'
    ],
    benefits: [
      'Travel with confidence',
      'Respect local customs',
      'Stay safe and prepared',
      'Make informed decisions',
      'Connect with local culture'
    ],
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470'
  }
};

const MissionDetails: React.FC = () => {
  const { missionId } = useParams<{ missionId: string }>();
  const navigate = useNavigate();
  const mission = missionId ? missionContents[missionId] : null;

  if (!mission) {
    return <div>Mission details not found</div>;
  }

  return (
    <div className="mission-details">
      <UnifiedStarBackground variant="primary" />
      <div className="mission-details-container">
        <button className="back-button" onClick={() => navigate('/about')}>
          <FaArrowLeft /> Back to About
        </button>

        <div className="mission-header">
          {mission.icon}
          <h1>{mission.title}</h1>
        </div>

        <div className="mission-hero">
          <img src={mission.image} alt={mission.title} className="mission-image" />
          <p className="mission-description">{mission.description}</p>
        </div>

        <div className="mission-content">
          <div className="key-points-section">
            <div className="section-header">
              <FaLightbulb className="section-icon" />
              <h2>Key Points</h2>
            </div>
            <ul className="key-points-list">
              {mission.keyPoints.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="features-section">
            <div className="section-header">
              <FaMapMarkedAlt className="section-icon" />
              <h2>Features</h2>
            </div>
            <ul className="features-list">
              {mission.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="benefits-section">
            <div className="section-header">
              <FaInfoCircle className="section-icon" />
              <h2>Benefits</h2>
            </div>
            <ul className="benefits-list">
              {mission.benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionDetails;