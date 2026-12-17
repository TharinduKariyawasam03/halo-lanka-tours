export const tourPackages = [
  {
    duration: '6 Days / 5 Nights',
    title: 'Sri Lanka Adventure',
    subtitle: 'A private journey through misty mountains, tea country, wildlife, beaches, and Colombo.',
    route: ['Nuwara Eliya', 'Ella', 'Mirissa', 'Colombo'],
    focus: 'Adventure Edition',
    highlights: [
      'Pinnawala Elephant Orphanage and hill-country scenery',
      'Scenic train ride and Nine Arches Bridge',
      'Yala National Park jeep safari',
      'Mirissa beaches and Galle Dutch Fort',
      'Colombo city highlights'
    ],
    description:
      'Discover Sri Lanka through a six-day adventure featuring scenic tea plantations, the famous Nine Arches Bridge, a Yala National Park safari, the coastal charm of Mirissa, and vibrant Colombo.',
    pricing: [
      { tier: 'Standard', price: '$555', detail: '3-star hotels' },
      { tier: 'Deluxe', price: '$585', detail: '3 & 4-star hotels', isPopular: true },
      { tier: 'Premium', price: '$730', detail: '4 & 5-star hotels' }
    ],
    pricingNote: 'Prices are indicative and displayed in USD. Final prices will be confirmed at the time of booking.',
    whatsappQuery:
      'Hello HALO LANKA TOURS, I am interested in the 6 Days Sri Lanka Adventure package. Could you provide more details?',
    itinerary: [
      {
        day: 'Day 01',
        route: 'Colombo Airport to Nuwara Eliya',
        overnight: 'Nuwara Eliya',
        travel: 'Approximately 4.5 hours / 152 km',
        activities: [
          'Arrive at Colombo International Airport at 8:40 AM and meet your private driver.',
          'Transfer to Nuwara Eliya with a visit to Pinnawala Elephant Orphanage.',
          'Enjoy elephant feeding, bathing, and riding activities.',
          'Have a strictly vegetarian lunch at a suitable restaurant en route.',
          'Travel through scenic countryside and tea plantations.',
          'Check in, relax, and visit Gregory Lake in the evening.'
        ]
      },
      {
        day: 'Day 02',
        route: 'Nuwara Eliya to Ella',
        overnight: 'Ella',
        travel: 'Approximately 1.5 hours / 55 km',
        activities: [
          'Enjoy breakfast and check out from your hotel.',
          'Visit the sacred Seetha Amman Temple.',
          'Proceed to Nanu Oya Railway Station for a scenic train journey to Ella.',
          'Experience tea plantations, misty mountains, and green landscapes.',
          'Visit the iconic Nine Arches Bridge and explore Ella town.',
          'Relax at a cosy café and check in to your hotel.'
        ]
      },
      {
        day: 'Day 03',
        route: 'Ella to Mirissa',
        overnight: 'Mirissa',
        travel: 'Approximately 3.5 hours / 176 km',
        activities: [
          'Enjoy an early breakfast and check out.',
          'Stop at Ravana Falls and admire the natural scenery.',
          'Proceed to Yala National Park for an evening jeep safari.',
          'Look for elephants, leopards, deer, crocodiles, and bird species.',
          'Continue to Mirissa, check in to your beach hotel, and relax.'
        ]
      },
      {
        day: 'Day 04',
        route: 'Explore Mirissa',
        overnight: 'Mirissa',
        activities: [
          'Enjoy a relaxed breakfast.',
          'Visit Secret Beach and explore Coconut Tree Hill.',
          'Enjoy ocean views at Parrot Rock when access is safe and comfortable.',
          'Spend relaxing time at Mirissa Beach.',
          'Return to your hotel and enjoy a peaceful evening.'
        ],
        optional: [
          'Surfing lesson with a local instructor',
          'Make-your-own jewellery workshop',
          'Snorkelling or scuba-diving tour',
          'Whale-watching tour'
        ]
      },
      {
        day: 'Day 05',
        route: 'Mirissa to Colombo',
        overnight: 'Colombo',
        travel: 'Approximately 2.5 hours / 155 km',
        activities: [
          'Check out and proceed towards Colombo.',
          'Explore the historic Galle Dutch Fort.',
          'Travel to Colombo via the Southern Expressway.',
          'Check in to your hotel and visit reputable gemstone and jewellery shops.',
          'Explore Colombo nightlife.'
        ]
      },
      {
        day: 'Day 06',
        route: 'Colombo City Tour and Airport Transfer',
        travel: 'Approximately 30 minutes / 32 km',
        activities: [
          'Enjoy breakfast and visit Gangaramaya Temple.',
          'Visit Independence Memorial Hall and selected Colombo landmarks.',
          'Visit Galle Face Green if time permits.',
          'Enjoy final personal shopping.',
          'Transfer to Colombo International Airport for departure.'
        ],
        optional: ['Lotus Tower visit', 'Port City visit']
      }
    ],
    hotels: [
      { location: 'Nuwara Eliya', standard: 'Golden Legacy', deluxe: 'Fort WindShire', premium: 'Araliya Green Hills' },
      { location: 'Ella', standard: 'Ella Inn', deluxe: 'Ella Inn', premium: 'Ella Flower Garden' },
      { location: 'Mirissa (2 nights)', standard: 'Green Hill Mirissa', deluxe: 'Insight Resort', premium: 'Mandara Resort' },
      { location: 'Colombo', standard: 'The Ocean Colombo', deluxe: 'The Ocean Colombo', premium: 'Amari Colombo' }
    ],
    includes: [
      'Hotel accommodation',
      'Daily breakfasts',
      'Above-mentioned entrance tickets',
      'Private air-conditioned transportation',
      'Private tour manager',
      'English-speaking driver and guide',
      'Applicable taxes and VAT',
      'Airport transfers',
      'Bottled water on arrival day'
    ],
    excludes: [
      'International flight tickets',
      'Lunch and dinner',
      'Visa processing fees',
      'Travel insurance',
      'Bank charges',
      'Personal expenses such as laundry, tips, and porterage',
      'Additional activities or services not specified in the itinerary'
    ]
  },
  {
    duration: '7 Days / 6 Nights',
    title: 'Sri Lanka Honeymoon',
    subtitle: 'A romantic private escape across southern beaches, Ella, tea country, and Colombo.',
    route: ['Galle', 'Mirissa', 'Ella', 'Nuwara Eliya', 'Colombo'],
    focus: 'Honeymoon Edition',
    highlights: [
      'Madu River safari and turtle conservation',
      'Galle Fort and Mirissa beaches',
      'Ravana Falls and Mini Adam’s Peak',
      'Scenic train ride and tea country',
      'Pinnawala elephants and Colombo sightseeing'
    ],
    description:
      'Experience a romantic seven-day journey designed for couples, with historic Galle, tropical Mirissa beaches, Ella’s landscapes, a scenic train ride, tea country, and relaxing Colombo moments.',
    pricing: [
      { tier: 'Standard', price: '$575', detail: '3-star hotels' },
      { tier: 'Deluxe', price: '$665', detail: '3 & 4-star hotels', isPopular: true },
      { tier: 'Premium', price: '$825', detail: '4 & 5-star hotels' }
    ],
    pricingNote: 'Prices are indicative and displayed in USD. Final prices will be confirmed at the time of booking.',
    whatsappQuery:
      'Hello HALO LANKA TOURS, I am interested in the 7 Days Sri Lanka Honeymoon package. Could you provide more details?',
    itinerary: [
      {
        day: 'Day 01',
        route: 'Colombo Airport to Galle',
        overnight: 'Galle',
        travel: 'Approximately 2 hours / 152 km',
        activities: [
          'Meet your representative at the airport and proceed to Galle.',
          'Enjoy a Madu River safari and visit a turtle hatchery.',
          'Discover turtle conservation efforts.',
          'Arrive in Galle, check in to your beachside hotel, and relax.',
          'Enjoy local nightlife.'
        ]
      },
      {
        day: 'Day 02',
        route: 'Galle to Mirissa',
        overnight: 'Mirissa',
        travel: 'Approximately 1 hour / 35 km',
        activities: [
          'Check out and proceed to Mirissa.',
          'Visit Galle Dutch Fort, its lighthouse, historic roads, museums, and ocean viewpoints.',
          'Have lunch at cosy cafés and stop at Dalawella Turtle Beach.',
          'Enjoy the sunset and standing fishermen at Weligama Beach.',
          'Check in to your Mirissa hotel and relax.'
        ],
        optional: ['Famous Palm Swing experience']
      },
      {
        day: 'Day 03',
        route: 'Explore Mirissa',
        overnight: 'Mirissa',
        activities: [
          'Visit Secret Beach and explore Coconut Tree Hills.',
          'Take a scenic stroll at Parrot Rock.',
          'Relax at Mirissa Beach and enjoy cosy beach cafés.',
          'Explore vibrant beach nightlife, music, and seaside bars.'
        ],
        optional: [
          'Surfing with a local instructor',
          'Make-your-own jewellery workshop',
          'Whale-watching tour',
          'Snorkelling or scuba-diving tour',
          'Romantic candlelight dinner by the sea'
        ]
      },
      {
        day: 'Day 04',
        route: 'Mirissa to Ella',
        overnight: 'Ella',
        travel: 'Approximately 3.5 hours / 174 km',
        activities: [
          'Proceed to Ella and visit picturesque Hiriketiya Beach en route.',
          'Witness Ravana Falls and arrive in Ella town.',
          'Check in to your hotel and relax.',
          'Enjoy an easy hike to Mini Adam’s Peak during sunset.',
          'Explore Ella nightlife.'
        ],
        optional: [
          'Ravana Pool Club visit',
          'Ella Swing experience for couples',
          'Zipline experience',
          'Private photoshoot at scenic locations'
        ]
      },
      {
        day: 'Day 05',
        route: 'Ella to Nuwara Eliya',
        overnight: 'Nuwara Eliya',
        travel: 'Approximately 3 hours / 75 km',
        activities: [
          'Explore Ella town and check out.',
          'Enjoy a scenic train ride to Nuwara Eliya.',
          'Witness the Nine Arches Bridge and surrounding tea plantations.',
          'Arrive in Nuwara Eliya, check in, and explore the town.',
          'Visit Gregory Lake and the sacred Seetha Amman Temple.'
        ],
        optional: [
          'Mini England Cottages',
          'Victoria Park',
          'Horse rides',
          'Boat rides at Gregory Lake',
          'Moon Plains Jeep Tour'
        ]
      },
      {
        day: 'Day 06',
        route: 'Nuwara Eliya to Colombo',
        overnight: 'Colombo',
        travel: 'Approximately 4.5 hours / 157 km',
        activities: [
          'Check out and proceed to Colombo.',
          'Stop at scenic Ramboda Falls.',
          'Visit an old British-era tea factory and enjoy tea tasting.',
          'Visit Pinnawala Elephant Orphanage for elephant feeding, bathing, and riding.',
          'Arrive in Colombo, check in, and explore premium nightlife.'
        ]
      },
      {
        day: 'Day 07',
        route: 'Colombo City Tour and Airport Transfer',
        travel: 'Approximately 30 minutes / 32 km',
        activities: [
          'Enjoy breakfast and explore Colombo’s iconic landmarks.',
          'Visit Independence Square, Galle Face Green, and One Galle Face Mall.',
          'Enjoy final shopping and a relaxed lunch in Colombo.',
          'Transfer to Bandaranaike International Airport for departure.'
        ],
        optional: ['Lotus Tower visit', 'Port City visit']
      }
    ],
    hotels: [
      { location: 'Galle', standard: 'Nooit Gedacht Heritage Hotel', deluxe: 'Elaya Resort', premium: 'Araliya Beach Resort' },
      { location: 'Mirissa (2 nights)', standard: 'Green Hills Mirissa', deluxe: 'Insight Resort', premium: 'Mandara Resort' },
      { location: 'Ella', standard: 'Ella Inn', deluxe: 'Ella Inn', premium: 'Ella Flower Garden Resort' },
      { location: 'Nuwara Eliya', standard: 'Golden Legacy', deluxe: 'Fort WindShire', premium: 'Araliya Green Hills' },
      { location: 'Colombo', standard: 'The Ocean Colombo', deluxe: 'The Ocean Colombo', premium: 'Amari Colombo' }
    ],
    includes: [
      'Hotel accommodation',
      'Daily breakfasts',
      'Above-mentioned entrance tickets',
      'Private air-conditioned transportation',
      'Private tour manager',
      'English-speaking driver and guide',
      'Applicable taxes and VAT',
      'Airport transfers',
      'Bottled water on arrival day'
    ],
    excludes: [
      'International flight tickets',
      'Lunch and dinner',
      'Visa processing fees',
      'Travel insurance',
      'Bank charges',
      'Personal expenses such as laundry, tips, and porterage',
      'Additional activities or services not specified in the itinerary'
    ]
  }
];
