interface SpotImage {
  url: string;
  alt: string;
}

export interface TouristSpot {
  id: string;
  name: string;
  cityId: string;
  description: string;
  history: string;
  timings: string;
  entryFee: string;
  bestTime: string;
  howToReach: string;
  tips: string[];
  images: SpotImage[];
  rating: number;
  highlights: string[];
  nearbyAttractions: string[];
}

export const touristSpots: { [key: string]: TouristSpot } = {
  'hawa-mahal': {
    id: 'hawa-mahal',
    name: 'Hawa Mahal',
    cityId: 'jaipur',
    description: 'The Hawa Mahal is a palace in Jaipur, India, built from red and pink sandstone. The five-story building was built in 1799 by Maharaja Sawai Pratap Singh, and its unique architecture allows cool air to circulate through its 953 windows.',
    history: 'Built in 1799 as an extension of the Royal City Palace, Hawa Mahal allowed royal women to observe street festivals while unseen from the outside. Its unique five-story exterior is akin to a honeycomb with its 953 small windows decorated with intricate latticework.',
    timings: '9:00 AM to 5:00 PM, Open all days',
    entryFee: 'Indians: ₹50, Foreigners: ₹200',
    bestTime: 'Early morning for the best photographs and comfortable weather',
    howToReach: 'Located in the heart of Jaipur\'s old city, easily accessible by auto-rickshaw, taxi, or local bus. Nearest metro station: Chandpole',
    tips: [
      'Visit early morning for the best photographs',
      'Combine with City Palace visit',
      'Hire a local guide for historical insights',
      'Wear comfortable walking shoes',
      'Carry water and sunscreen'
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1599661046289-e31897846e41',
        alt: 'Hawa Mahal Front View'
      },
      {
        url: 'https://images.unsplash.com/photo-1599661046251-bce7e318e670',
        alt: 'Hawa Mahal Windows Detail'
      },
      {
        url: 'https://images.unsplash.com/photo-1599661046288-31897846e642',
        alt: 'Hawa Mahal Architecture'
      }
    ],
    rating: 4.8,
    highlights: [
      '953 small windows (Jharokhas)',
      'Pink sandstone architecture',
      'Intricate latticework',
      'Panoramic city views',
      'Unique honeycomb structure'
    ],
    nearbyAttractions: [
      'City Palace (0.5 km)',
      'Jantar Mantar (1 km)',
      'Albert Hall Museum (3 km)',
      'Nahargarh Fort (5 km)'
    ]
  },
  'city-palace-jaipur': {
    id: 'city-palace-jaipur',
    name: 'City Palace',
    cityId: 'jaipur',
    description: 'The City Palace, Jaipur was established at the same time as the city of Jaipur, by Maharaja Sawai Jai Singh II. The palace complex, which is a unique blend of Rajasthani and Mughal architecture, has numerous buildings, courtyards, gardens, and temples.',
    history: 'Built between 1729 and 1732, the City Palace has been home to the rulers of Jaipur. The palace complex was built under the guidance of Vidyadhar Bhattacharya, following Vastu Shastra principles. It continues to be a living palace with a portion still housing the royal family.',
    timings: '9:30 AM to 5:00 PM, Open all days',
    entryFee: 'Indians: ₹200, Foreigners: ₹700',
    bestTime: 'Morning hours to avoid crowds and heat',
    howToReach: 'Located in central Jaipur, accessible by auto-rickshaw, taxi, or local bus. Nearest metro station: Chandpole',
    tips: [
      'Book guided tours in advance',
      'Allow 2-3 hours for complete visit',
      'Visit Chandra Mahal for royal insights',
      'Photography allowed in most areas',
      'Visit during festivals for special experiences'
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1599661046289-e31897846e41',
        alt: 'City Palace Main Entrance'
      },
      {
        url: 'https://images.unsplash.com/photo-1599661046251-bce7e318e670',
        alt: 'City Palace Courtyard'
      },
      {
        url: 'https://images.unsplash.com/photo-1599661046288-31897846e642',
        alt: 'City Palace Architecture'
      }
    ],
    rating: 4.8,
    highlights: [
      'Chandra Mahal',
      'Mubarak Mahal',
      'Diwan-i-Khas',
      'Royal courtyards',
      'Museum collections'
    ],
    nearbyAttractions: [
      'Hawa Mahal (0.5 km)',
      'Jantar Mantar (0.3 km)',
      'Govind Dev Ji Temple (1 km)',
      'Bapu Bazaar (1.5 km)'
    ]
  },
  'amber-fort': {
    id: 'amber-fort',
    name: 'Amber Fort',
    cityId: 'jaipur',
    description: 'Amber Fort is a majestic palace complex built from pale yellow and pink sandstone and white marble. Located high on a hill, it combines Rajput and Mughal architecture styles.',
    history: 'Built in 1592 by Raja Man Singh I, Amber Fort served as the capital of Rajput rulers until Jaipur city was built. The fort was expanded and renovated by successive rulers over the next 150 years.',
    timings: '8:00 AM to 5:30 PM, Open all days',
    entryFee: 'Indians: ₹100, Foreigners: ₹500',
    bestTime: 'Early morning or late afternoon for comfortable weather and best photography',
    howToReach: '11 km from Jaipur city center. Take a taxi, auto-rickshaw, or organized tour. Elephant rides available in the morning.',
    tips: [
      'Book elephant ride in advance if interested',
      'Carry water and wear comfortable shoes',
      'Allow 2-3 hours for complete tour',
      'Best photos during golden hour',
      'Hire a guide for historical context'
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1599661046289-e31897846e41',
        alt: 'Amber Fort Panorama'
      },
      {
        url: 'https://images.unsplash.com/photo-1599661046251-bce7e318e670',
        alt: 'Amber Fort Courtyard'
      },
      {
        url: 'https://images.unsplash.com/photo-1599661046288-31897846e642',
        alt: 'Amber Fort Interior'
      }
    ],
    rating: 4.8,
    highlights: [
      'Sheesh Mahal (Mirror Palace)',
      'Diwan-i-Aam',
      'Sukh Niwas',
      'Ganesh Pol',
      'Maota Lake views'
    ],
    nearbyAttractions: [
      'Jaigarh Fort (1 km)',
      'Nahargarh Fort (7 km)',
      'Jal Mahal (3 km)',
      'Kanak Vrindavan Gardens (2 km)'
    ]
  }
  // Add more spots here...
};