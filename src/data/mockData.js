export const CITIES = [
  { code: 'DEL', name: 'New Delhi', country: 'India', airport: 'Indira Gandhi Intl (DEL)', station: 'New Delhi (NDLS)' },
  { code: 'BOM', name: 'Mumbai', country: 'India', airport: 'Chhatrapati Shivaji Intl (BOM)', station: 'Mumbai Central (MMCT)' },
  { code: 'BLR', name: 'Bengaluru', country: 'India', airport: 'Kempegowda Intl (BLR)', station: 'KSR Bengaluru (SBC)' },
  { code: 'MAA', name: 'Chennai', country: 'India', airport: 'Chennai Intl (MAA)', station: 'MGR Chennai Central (MAS)' },
  { code: 'CCU', name: 'Kolkata', country: 'India', airport: 'Netaji Subhash Chandra (CCU)', station: 'Howrah Junction (HWH)' },
  { code: 'GOI', name: 'Goa (Mopa)', country: 'India', airport: 'Manohar Intl Airport (GOX)', station: 'Madgaon Junction (MAO)' },
  { code: 'SXR', name: 'Srinagar', country: 'India', airport: 'Sheikh ul-Alam Intl (SXR)' },
  { code: 'DXB', name: 'Dubai', country: 'United Arab Emirates', airport: 'Dubai Intl (DXB)' },
  { code: 'SIN', name: 'Singapore', country: 'Singapore', airport: 'Singapore Changi (SIN)' },
  { code: 'LHR', name: 'London', country: 'United Kingdom', airport: 'Heathrow Airport (LHR)' },
  { code: 'CDG', name: 'Paris', country: 'France', airport: 'Charles de Gaulle (CDG)' },
  { code: 'BKK', name: 'Bangkok', country: 'Thailand', airport: 'Suvarnabhumi (BKK)' },
  { code: 'DPS', name: 'Bali', country: 'Indonesia', airport: 'Ngurah Rai Intl (DPS)' },
  { code: 'MLE', name: 'Maldives (Male)', country: 'Maldives', airport: 'Velana Intl Airport (MLE)' },
  { code: 'JFK', name: 'New York', country: 'United States', airport: 'John F. Kennedy Intl (JFK)' },
  { code: 'HND', name: 'Tokyo', country: 'Japan', airport: 'Haneda Airport (HND)' },
];

export const FLIGHTS = [
  {
    id: 'FL-601',
    airline: 'IndiGo',
    airlineCode: '6E-2041',
    logo: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=80&auto=format&fit=crop&q=80',
    origin: 'DEL',
    originCity: 'New Delhi',
    destination: 'BOM',
    destinationCity: 'Mumbai',
    departureTime: '06:00',
    arrivalTime: '08:15',
    duration: '2h 15m',
    stops: 'Non-stop',
    price: 4850,
    seatsAvailable: 14,
    baggage: '15 kg check-in, 7 kg cabin',
    meal: 'Paid Meal Available',
    aircraft: 'Airbus A321neo',
    rating: 4.6,
    tags: ['Cheapest', 'Fastest']
  },
  {
    id: 'FL-602',
    airline: 'Air India',
    airlineCode: 'AI-805',
    logo: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=80&auto=format&fit=crop&q=80',
    origin: 'DEL',
    originCity: 'New Delhi',
    destination: 'BOM',
    destinationCity: 'Mumbai',
    departureTime: '09:30',
    arrivalTime: '11:45',
    duration: '2h 15m',
    stops: 'Non-stop',
    price: 5490,
    seatsAvailable: 9,
    baggage: '25 kg check-in, 7 kg cabin',
    meal: 'Free Hot Meal Included',
    aircraft: 'Boeing 787-8 Dreamliner',
    rating: 4.4,
    tags: ['Complimentary Meal']
  },
  {
    id: 'FL-606',
    airline: 'Vistara',
    airlineCode: 'UK-995',
    logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=80&auto=format&fit=crop&q=80',
    origin: 'DEL',
    originCity: 'New Delhi',
    destination: 'BOM',
    destinationCity: 'Mumbai',
    departureTime: '17:30',
    arrivalTime: '19:45',
    duration: '2h 15m',
    stops: 'Non-stop',
    price: 5980,
    seatsAvailable: 6,
    baggage: '20 kg check-in, 7 kg cabin',
    meal: 'Complimentary Gourmet Dinner',
    aircraft: 'Airbus A321neo',
    rating: 4.8,
    tags: ['Premium Service']
  },
  {
    id: 'FL-607',
    airline: 'IndiGo',
    airlineCode: '6E-534',
    logo: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=80&auto=format&fit=crop&q=80',
    origin: 'DEL',
    originCity: 'New Delhi',
    destination: 'GOI',
    destinationCity: 'Goa',
    departureTime: '11:15',
    arrivalTime: '13:50',
    duration: '2h 35m',
    stops: 'Non-stop',
    price: 6150,
    seatsAvailable: 19,
    baggage: '15 kg check-in, 7 kg cabin',
    meal: 'Paid Snacks Available',
    aircraft: 'Airbus A320neo',
    rating: 4.5,
    tags: ['Direct Holiday Flight']
  },
  {
    id: 'FL-603',
    airline: 'Emirates',
    airlineCode: 'EK-511',
    logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=80&auto=format&fit=crop&q=80',
    origin: 'BOM',
    originCity: 'Mumbai',
    destination: 'DXB',
    destinationCity: 'Dubai',
    departureTime: '14:20',
    arrivalTime: '16:05',
    duration: '3h 15m',
    stops: 'Non-stop',
    price: 18900,
    seatsAvailable: 22,
    baggage: '30 kg check-in, 7 kg cabin',
    meal: 'Multi-course Gourmet Dining',
    aircraft: 'Boeing 777-300ER',
    rating: 4.9,
    tags: ['Top Luxury', 'Free WiFi']
  },
  {
    id: 'FL-604',
    airline: 'Singapore Airlines',
    airlineCode: 'SQ-403',
    logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=80&auto=format&fit=crop&q=80',
    origin: 'DEL',
    originCity: 'New Delhi',
    destination: 'SIN',
    destinationCity: 'Singapore',
    departureTime: '21:55',
    arrivalTime: '06:10 (+1)',
    duration: '5h 45m',
    stops: 'Non-stop',
    price: 24500,
    seatsAvailable: 7,
    baggage: '30 kg check-in, 7 kg cabin',
    meal: 'Chef-crafted Meals',
    aircraft: 'Airbus A350-900',
    rating: 4.9,
    tags: ['Best Rated Airline']
  },
  {
    id: 'FL-605',
    airline: 'Qatar Airways',
    airlineCode: 'QR-571',
    logo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=80&auto=format&fit=crop&q=80',
    origin: 'DEL',
    originCity: 'New Delhi',
    destination: 'LHR',
    destinationCity: 'London',
    departureTime: '04:10',
    arrivalTime: '14:35',
    duration: '14h 55m',
    stops: '1 Stop via Doha (2h layover)',
    price: 49800,
    seatsAvailable: 11,
    baggage: '2 x 23 kg check-in, 7 kg cabin',
    meal: 'Premium Dining & Lounge',
    aircraft: 'Airbus A350-1000',
    rating: 4.8,
    tags: ['World Best Business Class']
  },
  {
    id: 'FL-608',
    airline: 'Air India',
    airlineCode: 'AI-101',
    logo: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=80&auto=format&fit=crop&q=80',
    origin: 'DEL',
    originCity: 'New Delhi',
    destination: 'JFK',
    destinationCity: 'New York',
    departureTime: '02:00',
    arrivalTime: '07:35',
    duration: '16h 05m',
    stops: 'Non-stop Direct',
    price: 74200,
    seatsAvailable: 8,
    baggage: '2 x 23 kg check-in, 7 kg cabin',
    meal: 'Full Indian & Continental Meals',
    aircraft: 'Boeing 777-200LR',
    rating: 4.3,
    tags: ['Non-Stop to USA']
  }
];

export const TRAINS = [
  {
    id: 'TR-22436',
    trainNumber: '22436',
    name: 'Vande Bharat Express',
    type: 'Superfast / Semi High Speed',
    originCode: 'NDLS',
    originStation: 'New Delhi',
    destinationCode: 'BSB',
    destinationStation: 'Varanasi Junction',
    departureTime: '06:00',
    arrivalTime: '14:00',
    duration: '8h 00m',
    runsOn: ['Mon', 'Tue', 'Wed', 'Fri', 'Sat', 'Sun'],
    punctuality: '98%',
    pantry: true,
    classes: [
      { code: 'CC', name: 'Chair Car', price: 1750, status: 'AVAILABLE - 78', confirmed: true },
      { code: 'EC', name: 'Exec. Chair Car', price: 3300, status: 'AVAILABLE - 16', confirmed: true }
    ]
  },
  {
    id: 'TR-20646',
    trainNumber: '20646',
    name: 'Madgaon - Mumbai Vande Bharat Express',
    type: 'Semi High Speed',
    originCode: 'MAO',
    originStation: 'Madgaon (Goa)',
    destinationCode: 'CSMT',
    destinationStation: 'Mumbai CSMT',
    departureTime: '14:40',
    arrivalTime: '22:25',
    duration: '7h 45m',
    runsOn: ['Mon', 'Tue', 'Wed', 'Thu', 'Sat', 'Sun'],
    punctuality: '99%',
    pantry: true,
    classes: [
      { code: 'CC', name: 'Chair Car', price: 1815, status: 'AVAILABLE - 94', confirmed: true },
      { code: 'EC', name: 'Exec. Chair Car', price: 3355, status: 'AVAILABLE - 22', confirmed: true }
    ]
  },
  {
    id: 'TR-12952',
    trainNumber: '12952',
    name: 'Mumbai Tejas Rajdhani Express',
    type: 'Rajdhani Express',
    originCode: 'NDLS',
    originStation: 'New Delhi',
    destinationCode: 'MMCT',
    destinationStation: 'Mumbai Central',
    departureTime: '16:55',
    arrivalTime: '08:35 (+1)',
    duration: '15h 40m',
    runsOn: ['Daily'],
    punctuality: '96%',
    pantry: true,
    classes: [
      { code: '3A', name: '3rd AC', price: 2450, status: 'AVAILABLE - 112', confirmed: true },
      { code: '2A', name: '2nd AC', price: 3480, status: 'RAC 04', confirmed: false },
      { code: '1A', name: '1st AC', price: 5850, status: 'AVAILABLE - 06', confirmed: true }
    ]
  },
  {
    id: 'TR-12004',
    trainNumber: '12004',
    name: 'Lucknow Shatabdi Express',
    type: 'Shatabdi Express',
    originCode: 'NDLS',
    originStation: 'New Delhi',
    destinationCode: 'LKO',
    destinationStation: 'Lucknow Charbagh',
    departureTime: '06:10',
    arrivalTime: '12:40',
    duration: '6h 30m',
    runsOn: ['Daily'],
    punctuality: '94%',
    pantry: true,
    classes: [
      { code: 'CC', name: 'AC Chair Car', price: 1165, status: 'AVAILABLE - 44', confirmed: true },
      { code: 'EC', name: 'Exec. Chair Car', price: 2125, status: 'WL 02', confirmed: false }
    ]
  },
  {
    id: 'TR-12259',
    trainNumber: '12259',
    name: 'Sealdah Duronto Express',
    type: 'Duronto Express (Non-stop)',
    originCode: 'BKN',
    originStation: 'Bikaner Junction',
    destinationCode: 'SDAH',
    destinationStation: 'Sealdah (Kolkata)',
    departureTime: '12:15',
    arrivalTime: '12:45 (+1)',
    duration: '24h 30m',
    runsOn: ['Mon', 'Wed', 'Thu', 'Sat'],
    punctuality: '92%',
    pantry: true,
    classes: [
      { code: 'SL', name: 'Sleeper', price: 790, status: 'AVAILABLE - 68', confirmed: true },
      { code: '3A', name: '3rd AC', price: 2180, status: 'AVAILABLE - 25', confirmed: true },
      { code: '2A', name: '2nd AC', price: 3120, status: 'AVAILABLE - 09', confirmed: true }
    ]
  },
  {
    id: 'TR-12626',
    trainNumber: '12626',
    name: 'Kerala Express',
    type: 'Superfast Express',
    originCode: 'NDLS',
    originStation: 'New Delhi',
    destinationCode: 'TVC',
    destinationStation: 'Thiruvananthapuram',
    departureTime: '20:10',
    arrivalTime: '18:00 (+2)',
    duration: '45h 50m',
    runsOn: ['Daily'],
    punctuality: '91%',
    pantry: true,
    classes: [
      { code: 'SL', name: 'Sleeper', price: 995, status: 'AVAILABLE - 145', confirmed: true },
      { code: '3A', name: '3rd AC', price: 2620, status: 'AVAILABLE - 48', confirmed: true },
      { code: '2A', name: '2nd AC', price: 3820, status: 'AVAILABLE - 12', confirmed: true }
    ]
  }
];

export const HOTELS = [
  {
    id: 'HT-101',
    name: 'Atlantis The Royal Resort & Spa',
    city: 'Dubai',
    location: 'Palm Jumeirah, Dubai',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 3840,
    pricePerNight: 28500,
    originalPrice: 35000,
    stars: 5,
    tag: 'Ultra Luxury',
    amenities: ['Private Beach', 'Infinity Pool', 'Michelin Star Dining', 'Free High-speed WiFi', 'Luxury Spa', 'Butler Service', 'Airport Chauffeur'],
    description: 'An iconic landmark on the crescent of Palm Jumeirah offering spectacular sky-high dining, cascading pools, and ultra-luxurious suites.'
  },
  {
    id: 'HT-102',
    name: 'Ayana Resort & Water Villas',
    city: 'Bali',
    location: 'Jimbaran Bay, Bali',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 2910,
    pricePerNight: 16800,
    originalPrice: 21000,
    stars: 5,
    tag: 'Top Romantic Choice',
    amenities: ['Cliff-top Rock Bar', 'Private Ocean Villa', 'Ayurvedic Spa', 'Free Breakfast', 'Airport Shuttle', 'Snorkeling'],
    description: 'Perched on limestone cliffs above Jimbaran Bay with legendary sunset views, world-famous Rock Bar, and 12 swimming pools.'
  },
  {
    id: 'HT-106',
    name: 'Soneva Jani Overwater Sanctuary',
    city: 'Maldives',
    location: 'Noonu Atoll, Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 1420,
    pricePerNight: 78000,
    originalPrice: 95000,
    stars: 5,
    tag: 'Private Water Villa with Slide',
    amenities: ['Water Slide into Lagoon', 'Retractable Stargazing Roof', 'Private Butler', 'All-Inclusive Dine', 'Seaplane Transfer'],
    description: 'World benchmark for luxury overwater living. Each villa features an iconic slide straight into crystal-clear turquoise waters.'
  },
  {
    id: 'HT-103',
    name: 'The Grand Paris Elysée Palace',
    city: 'Paris',
    location: 'Champs-Élysées, Paris',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 1640,
    pricePerNight: 32000,
    originalPrice: 38500,
    stars: 5,
    tag: 'Eiffel Tower View',
    amenities: ['Eiffel Tower View Balcony', 'French Fine Dining', 'Indoor Heated Pool', 'Valet Parking', 'Concierge Service'],
    description: 'Steps away from Arc de Triomphe and Haute Couture boutiques, embodying classical Parisian opulence.'
  },
  {
    id: 'HT-104',
    name: 'W Goa Beachfront Retreat',
    city: 'Goa',
    location: 'Vagator Beach, North Goa',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    reviewsCount: 2150,
    pricePerNight: 14500,
    originalPrice: 19000,
    stars: 5,
    tag: 'Beachfront Party & Relax',
    amenities: ['Direct Beach Access', 'WOOBAR Sunset Parties', 'Rock Pool', 'Spa by Clarins', 'Pet Friendly'],
    description: 'Vibrant luxury tucked beneath the dramatic red cliffs of Vagator beach with electrifying sunset DJ sets.'
  },
  {
    id: 'HT-105',
    name: 'Marina Bay Skyline Suites',
    city: 'Singapore',
    location: 'Marina Bay Waterfront',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 4200,
    pricePerNight: 26000,
    originalPrice: 31000,
    stars: 5,
    tag: 'World Famous Skypool',
    amenities: ['Rooftop Infinity Pool', 'Casino Access', 'Observation Deck', '20+ Dining Venues', 'Fitness Center'],
    description: 'Home to the world’s most photographed rooftop infinity pool looking out over the futuristic Singapore skyline.'
  }
];

export const HOLIDAY_PACKAGES = [
  {
    id: 'PKG-BALI-6D',
    title: 'Exquisite Bali & Nusa Penida Island Gateway',
    duration: '6 Days / 5 Nights',
    destinations: ['Kuta', 'Ubud', 'Nusa Penida', 'Seminyak'],
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 840,
    price: 36999,
    originalPrice: 48000,
    emiStart: 3083,
    badge: 'Best Seller',
    inclusions: ['4-Star Private Pool Villa', 'Daily Breakfast & 2 Candlelight Dinners', 'Speedboat to Nusa Penida', 'Bali Swing & Rice Terraces Tour', 'All Airport & Sightseeing Transfers', 'Free Indonesian SIM Card'],
    itinerary: [
      { day: 1, title: 'Arrival in Denpasar & Sunset at Uluwatu Temple with Kecak Dance' },
      { day: 2, title: 'Ubud Sacred Monkey Forest, Tegallalang Rice Terraces & Jungle Swing' },
      { day: 3, title: 'Speedboat to Nusa Penida: Kelingking T-Rex Beach & Angel Billabong' },
      { day: 4, title: 'Water Sports at Tanjung Benoa (Banana Boat, Jet Ski) & Tanah Lot Sunset' },
      { day: 5, title: 'Leisure Day for Seminyak Beach Club & Balinese Spa Massage' },
      { day: 6, title: 'Souvenir Shopping at Krisna Oleh-Oleh & Departure Transfer' }
    ]
  },
  {
    id: 'PKG-DUBAI-5D',
    title: 'Dubai Extravaganza: Desert Safari, Yacht & Burj Khalifa',
    duration: '5 Days / 4 Nights',
    destinations: ['Dubai Marina', 'Downtown', 'Red Dunes'],
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 1120,
    price: 42500,
    originalPrice: 55000,
    emiStart: 3541,
    badge: 'Popular',
    inclusions: ['5-Star Luxury Hotel in Marina', 'Burj Khalifa 124th Floor Ticket', 'Desert Safari with Dune Bashing & BBQ', '2-Hour Luxury Marina Yacht Cruise', 'UAE Tourist Visa Included', 'Private Airport Transfers'],
    itinerary: [
      { day: 1, title: 'Arrival at Dubai Intl, Check-in & Evening Marina Dhow Dinner Cruise' },
      { day: 2, title: 'Dubai Half-day City Tour, Dubai Mall & Burj Khalifa 124th Level at Sunset' },
      { day: 3, title: 'Morning at Dubai Frame & Afternoon Thrilling Red Dunes Desert Safari with BBQ' },
      { day: 4, title: 'Miracle Garden, Global Village & 2-Hour Private Yacht Cruise' },
      { day: 5, title: 'Gold & Spice Souk Shopping, Checkout and Departure Flight' }
    ]
  },
  {
    id: 'PKG-MALDIVES-4D',
    title: 'Maldives Overwater Paradise: All-Inclusive Villa & Seaplane',
    duration: '4 Days / 3 Nights',
    destinations: ['Male', 'South Ari Atoll'],
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 610,
    price: 79999,
    originalPrice: 99000,
    emiStart: 6666,
    badge: 'Honeymoon Special',
    inclusions: ['Overwater Villa with Ocean Access', 'Roundtrip Scenic Seaplane Transfers', 'All-Inclusive Unlimited Meals & Premium Drinks', 'Guided Coral Reef Snorkeling Safari', 'Sunset Dolphin Watching Cruise', 'Floating Breakfast in Villa Pool'],
    itinerary: [
      { day: 1, title: 'Arrival at Male Velana Airport, 30-min scenic Seaplane to Resort, Check-in to Water Villa' },
      { day: 2, title: 'House Reef Snorkeling, Kayaking and Romantic 4-Course Sunset Beach Dinner' },
      { day: 3, title: 'Floating Champagne Breakfast, Balinese Couple Spa Treatment & Dolphin Cruise' },
      { day: 4, title: 'Morning Lagoon Swim, Souvenir Gifting and Seaplane transfer to Male Airport' }
    ]
  },
  {
    id: 'PKG-SWISS-7D',
    title: 'Swiss Alps & Paris Romantic Highlights',
    duration: '7 Days / 6 Nights',
    destinations: ['Zurich', 'Lucerne', 'Mount Titlis', 'Interlaken', 'Paris'],
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 520,
    price: 118000,
    originalPrice: 145000,
    emiStart: 9833,
    badge: 'Luxury Romance',
    inclusions: ['4-Star Central European Hotels', 'Swiss Travel Pass (Unlimited Trains & Boats)', 'Mount Titlis Rotair Cableway Ticket', 'High-speed TGV Train to Paris', 'Seine River Cruise & Eiffel Tower Access', 'Schengen Visa Assistance'],
    itinerary: [
      { day: 1, title: 'Welcome to Zurich: Old Town Walk & Lake Zurich Stroll' },
      { day: 2, title: 'Lucerne Chapel Bridge, Lion Monument & Mount Titlis Snow Adventure' },
      { day: 3, title: 'Scenic GoldenPass Train journey to Interlaken & Lake Brienz' },
      { day: 4, title: 'High-speed TGV train to Paris, check-in & Romantic Seine Sunset Cruise' },
      { day: 5, title: 'Louvre Museum Tour & Eiffel Tower 2nd Floor Panoramic Views' },
      { day: 6, title: 'Montmartre Artists Quarter, Sacré-Cœur & Galeries Lafayette' },
      { day: 7, title: 'French Croissant Breakfast & CDG Airport Departure' }
    ]
  },
  {
    id: 'PKG-KASHMIR-5D',
    title: 'Heaven on Earth: Kashmir Gulmarg & Dal Lake Houseboat',
    duration: '5 Days / 4 Nights',
    destinations: ['Srinagar', 'Gulmarg', 'Pahalgam', 'Sonamarg'],
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 760,
    price: 21999,
    originalPrice: 28500,
    emiStart: 1833,
    badge: 'Domestic Superhit',
    inclusions: ['1 Night Luxury Houseboat at Dal Lake', '3 Nights 4-Star Resort', 'Daily Breakfast & Dinner', 'Gulmarg Gondola Phase-1 Ticket', 'Shikara Boat Ride at Sunset', 'Private Sedan for all Transfers'],
    itinerary: [
      { day: 1, title: 'Arrival at Srinagar Airport, Dal Lake Shikara Ride & Houseboat Stay' },
      { day: 2, title: 'Drive to Gulmarg, World Highest Cable Car Gondola Snow Excursion' },
      { day: 3, title: 'Valley of Shepherds Pahalgam, Betaab Valley & Aru Valley Tour' },
      { day: 4, title: 'Sonamarg Glacier Meadow of Gold & River Rafting Point' },
      { day: 5, title: 'Mughal Gardens (Shalimar & Nishat Bagh), Dry Fruit Shopping & Airport Transfer' }
    ]
  },
  {
    id: 'PKG-THAILAND-5D',
    title: 'Thailand Island Discovery: Phuket, Phi Phi & Krabi',
    duration: '5 Days / 4 Nights',
    destinations: ['Phuket', 'Phi Phi Islands', 'Krabi'],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 940,
    price: 28999,
    originalPrice: 38000,
    emiStart: 2416,
    badge: 'Best Value Island Tour',
    inclusions: ['4-Star Beach Resorts', 'Speedboat to Maya Bay & Phi Phi Don', 'Buffet Lunch on Phi Phi Island', 'James Bond Island Canoeing', 'Private Airport & Hotel Transfers', 'English Speaking Guide'],
    itinerary: [
      { day: 1, title: 'Arrival in Phuket, transfer to Patong Beach hotel, evening Simon Cabaret show' },
      { day: 2, title: 'Speedboat Tour to Phi Phi Leh, Maya Bay, Viking Cave & snorkeling with tropical fish' },
      { day: 3, title: 'Transfer to Krabi, Railay Beach walk & evening Ao Nang Night Market' },
      { day: 4, title: 'Four Island Tour by Longtail boat (Poda Island, Chicken Island, Tup Island)' },
      { day: 5, title: 'Souvenir shopping, Thai massage and transfer to Krabi / Phuket Airport' }
    ]
  }
];

export const VISA_SERVICES = [
  {
    id: 'VISA-UAE',
    country: 'United Arab Emirates (Dubai)',
    flag: '🇦🇪',
    type: '30 Days Tourist eVisa',
    processingTime: '24 - 48 Hours',
    fee: 6499,
    validity: '60 Days from issue',
    entry: 'Single Entry',
    expressAvailable: true,
    documents: [
      'Coloured passport front and back copy (valid min 6 months)',
      'Passport-size photograph with white background',
      'Confirmed return flight tickets (provided after visa)',
      'PAN card copy'
    ],
    features: ['99.4% Approval Rate', 'No embassy visit required', 'Delivered straight to WhatsApp & Email']
  },
  {
    id: 'VISA-SCHENGEN',
    country: 'Schengen (Europe - France, Germany, Italy, Switzerland)',
    flag: '🇪🇺',
    type: 'Short Stay Tourist Sticker Visa',
    processingTime: '10 - 15 Working Days',
    fee: 11500,
    validity: 'Up to 90 Days',
    entry: 'Single / Multiple Entry',
    expressAvailable: false,
    documents: [
      'Original passport with at least 2 blank pages',
      'Last 6 months updated bank statement with bank seal & sign',
      'Last 3 years Income Tax Returns (ITR-V)',
      'Proof of employment / Leave sanctioned letter / Business registration',
      'Travel itinerary, dummy flights and confirmed hotel bookings',
      'Travel Medical Insurance with minimum €30,000 coverage'
    ],
    features: ['VFS appointment scheduling', 'Expert document drafting & cover letter', 'Full mock visa interview guidance']
  },
  {
    id: 'VISA-SGP',
    country: 'Singapore',
    flag: '🇸🇬',
    type: '30 Days Tourist e-Visa',
    processingTime: '3 - 4 Working Days',
    fee: 2850,
    validity: 'Up to 2 Years Multiple Entry',
    entry: 'Multiple Entry',
    expressAvailable: true,
    documents: [
      'Passport copy with minimum 6 months validity',
      'Form 14A filled and signed',
      'Passport size studio photo (matte finish 35x45mm)',
      'Last 3 months salary slips or bank statement',
      'Flight tickets reservation'
    ],
    features: ['Direct authorized visa agent', 'Pre-verification in 2 hours', 'Hassle-free eVisa printout']
  },
  {
    id: 'VISA-USA',
    country: 'United States of America',
    flag: '🇺🇸',
    type: 'B1/B2 Tourist & Business Visa',
    processingTime: 'Appointment Based (Fast Track assistance)',
    fee: 18500,
    validity: '10 Years Multiple Entry',
    entry: 'Multiple Entry',
    expressAvailable: false,
    documents: [
      'Current & previous passports',
      'DS-160 confirmation barcode',
      'Appointment confirmation letter',
      'Comprehensive financial, asset & property proof in home country',
      'Detailed travel plan and purpose letter'
    ],
    features: ['Complete DS-160 form filling', 'Slot monitoring & expedited booking alert', '1-on-1 consular interview preparation']
  },
  {
    id: 'VISA-UK',
    country: 'United Kingdom (UK)',
    flag: '🇬🇧',
    type: 'Standard Visitor Visa (6 Months)',
    processingTime: '3 - 4 Weeks (Priority 5 days available)',
    fee: 14200,
    validity: '6 Months Multiple Entry',
    entry: 'Multiple Entry',
    expressAvailable: true,
    documents: [
      'Current passport valid for the duration of stay',
      '6 months bank statement showing adequate funds',
      'Employment letter & salary slips (last 6 months)',
      'Proof of accommodation and travel itinerary in UK',
      'Ties to home country (Property, employment, family)'
    ],
    features: ['VFS slot appointment priority booking', 'Complete UKVI online form review', 'Financial document verification']
  },
  {
    id: 'VISA-JAPAN',
    country: 'Japan',
    flag: '🇯🇵',
    type: 'Single Entry Tourist eVisa',
    processingTime: '5 - 7 Working Days',
    fee: 2950,
    validity: '90 Days',
    entry: 'Single Entry',
    expressAvailable: true,
    documents: [
      'Passport copy valid for min 6 months',
      'Recent photo with plain background',
      'Flight reservation and day-by-day travel schedule',
      'Proof of financial capability (ITR / Bank statements)'
    ],
    features: ['Official eVisa issuance', 'Zero physical visit needed', 'Fast document verification']
  },
  {
    id: 'VISA-THAILAND',
    country: 'Thailand',
    flag: '🇹🇭',
    type: 'Tourist Visa / Visa Exemption Check',
    processingTime: 'Instant or 2-3 Days',
    fee: 1999,
    validity: '60 Days',
    entry: 'Single Entry',
    expressAvailable: true,
    documents: [
      'Passport valid for at least 6 months',
      'Digital photo 4x6 cm',
      'Proof of onward travel out of Thailand',
      'Hotel booking proof in Thailand'
    ],
    features: ['Visa-on-arrival express fast-track lane pass', 'Digital immigration declaration assistance']
  }
];

export const PASSPORT_SERVICES = [
  {
    id: 'PS-FRESH',
    title: 'Fresh Normal Passport Application',
    deliveryTime: '20 - 30 Working Days',
    govtFee: 1500,
    serviceFee: 999,
    icon: 'BookOpen',
    description: 'First time adult or minor passport issuance through Passport Seva Kendra (PSK) with full documentation check.',
    included: ['Application filing & fee payment', 'PSK appointment slot booking at nearest center', 'Annexure preparation', 'SMS status updates']
  },
  {
    id: 'PS-TATKAL',
    title: 'Tatkal (Urgent) Passport Service',
    deliveryTime: '3 - 7 Working Days',
    govtFee: 3500,
    serviceFee: 1899,
    icon: 'Zap',
    description: 'Expedited processing for emergency travel. Dispatch within 3 days post PSK biometric verification.',
    included: ['Priority early slot booking', 'Tatkal document checklist audit', 'Affidavit verification assistance', 'Direct courier tracking']
  },
  {
    id: 'PS-REISSUE',
    title: 'Passport Re-issue / Renewal',
    deliveryTime: '15 - 25 Working Days',
    govtFee: 1500,
    serviceFee: 899,
    icon: 'RefreshCw',
    description: 'For expiring validity, exhausted pages, address change, or marital status update.',
    included: ['Existing passport endorsement audit', 'Address proof review', 'Fast PSK slot booking', 'ECR/Non-ECR status verification']
  },
  {
    id: 'PS-MINOR',
    title: 'Minor Passport (Children under 18)',
    deliveryTime: '15 - 20 Working Days',
    govtFee: 1000,
    serviceFee: 799,
    icon: 'Users',
    description: 'Passport issuance for newborn babies, children and minors up to 18 years of age.',
    included: ['Annexure D preparation', 'Parents passport linking & verification', 'Birth certificate verification', 'Slot reservation']
  },
  {
    id: 'PS-PCC',
    title: 'Police Clearance Certificate (PCC)',
    deliveryTime: '7 - 14 Working Days',
    govtFee: 500,
    serviceFee: 699,
    icon: 'ShieldCheck',
    description: 'Essential for overseas employment, immigration, residency visas and work permits.',
    included: ['Form submission on Passport Seva portal', 'Police station liaison guide', 'PCC tracking']
  }
];

export const INSURANCE_PLANS = [
  {
    id: 'INS-BUS-SHIELD',
    name: 'Bus & Rail Trip Shield (Kolhapur Express)',
    type: 'Domestic',
    sumInsured: '₹3,00,000',
    medicalCover: '₹1,50,000 Cashless Accident',
    baggageLoss: 'Up to ₹15,000',
    flightDelay: '₹1,500 (Bus / Train Delay > 3h)',
    tripCancellation: 'Up to ₹10,000',
    pricePerDay: 29,
    basePrice: 49,
    badge: 'Best for Bus & Rail',
    keyFeatures: ['Instant cover for CBS Kolhapur bus & train trips', 'Emergency hospitalization & ambulance cover', 'Luggage theft & lost personal belongings', 'Zero paperwork instant WhatsApp policy']
  },
  {
    id: 'INS-DOM',
    name: 'India Domestic Travel Protect',
    type: 'Domestic',
    sumInsured: '₹5,00,000',
    medicalCover: '₹2,50,000 Cashless',
    baggageLoss: 'Up to ₹20,000',
    flightDelay: '₹5,000 (after 4h)',
    tripCancellation: 'Up to ₹25,000',
    pricePerDay: 49,
    basePrice: 199,
    badge: 'Pocket Friendly',
    keyFeatures: ['Medical emergencies and accident cover', 'Baggage theft / delay coverage', 'Trip delay & missed connections', '24x7 India toll-free medical hotline']
  },
  {
    id: 'INS-INTL-ESSENTIAL',
    name: 'International Travel Guard - Silver',
    type: 'International',
    sumInsured: '$100,000',
    medicalCover: '$100,000 Worldwide Cashless',
    baggageLoss: 'Up to $1,000',
    flightDelay: '$300',
    tripCancellation: 'Up to $1,500',
    pricePerDay: 119,
    basePrice: 890,
    badge: 'Most Popular',
    keyFeatures: ['Schengen & US Visa Compliant', 'Cashless hospitalization in 150+ countries', 'Emergency dental treatment cover', 'Passport loss & duplicate assistance']
  },
  {
    id: 'INS-INTL-PLATINUM',
    name: 'Worldwide Premier Elite - Gold',
    type: 'International',
    sumInsured: '$500,000',
    medicalCover: '$500,000 Comprehensive',
    baggageLoss: 'Up to $3,000',
    flightDelay: '$800',
    tripCancellation: 'Up to $5,000',
    pricePerDay: 229,
    basePrice: 1650,
    badge: 'Zero Deductibles',
    keyFeatures: ['Zero medical deductible', 'Covers pre-existing life-threatening emergencies', 'Adventure sports add-on available', 'Emergency medical evacuation & repatriation']
  },
  {
    id: 'INS-STUDENT',
    name: 'Student Overseas Comprehensive',
    type: 'Student',
    sumInsured: '$250,000',
    medicalCover: '$250,000 University Approved',
    baggageLoss: 'Up to $1,500',
    flightDelay: '$400',
    tripCancellation: 'Tuition Fee Protection up to $10,000',
    pricePerDay: 89,
    basePrice: 3200,
    badge: 'University Waiver Guaranteed',
    keyFeatures: ['Meets US, UK, Canada & EU university criteria', 'Compassionate visit for parents cover', 'Study interruption & tuition refund', 'Bail bond coverage included']
  }
];

export const CITY_TOURS = [
  {
    id: 'TOUR-DXB-BURJ',
    title: 'Burj Khalifa Level 124, 125 & Dubai Aquarium Combo',
    city: 'Dubai',
    image: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=600&auto=format&fit=crop&q=80',
    duration: '4 Hours',
    rating: 4.9,
    reviewsCount: 5410,
    price: 4950,
    originalPrice: 6200,
    badge: 'Top Selling Experience',
    highlights: ['Fast-track elevator ride to 456 meters', 'Telescopes with virtual time travel', 'Walk through the 48-meter aquarium tunnel', 'Underwater zoo with King Croc'],
    includes: ['Skip-the-line entrance tickets', 'Free downloadable photo souvenir', 'Access to observation decks', 'Audio guide app']
  },
  {
    id: 'TOUR-DXB-DESERT',
    title: 'Premium Red Dunes Desert Safari with BBQ Dinner & Quad Bike',
    city: 'Dubai',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop&q=80',
    duration: '6 Hours (Afternoon & Evening)',
    rating: 4.9,
    reviewsCount: 4890,
    price: 3200,
    originalPrice: 4200,
    badge: 'Must Do Adventure',
    highlights: ['Thrilling 4x4 dune bashing in Lahbab desert', 'Camel ride & sandboarding down high dunes', 'Live fire show, Tanoura dance & belly dancing', 'Delicious 5-star live BBQ dinner buffet'],
    includes: ['Hotel pickup & drop-off in 4x4 Land Cruiser', 'Unlimited soft drinks, tea & coffee', 'Henna painting & shisha lounge']
  },
  {
    id: 'TOUR-PAR-LOUVRE',
    title: 'Louvre Museum Masterpieces Guided Tour & Mona Lisa',
    city: 'Paris',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&auto=format&fit=crop&q=80',
    duration: '2.5 Hours',
    rating: 4.8,
    reviewsCount: 3980,
    price: 5800,
    originalPrice: 7100,
    badge: 'Expert Art Historian',
    highlights: ['Bypass general queues with priority entry', 'View Mona Lisa, Venus de Milo, Winged Victory', 'Intimate group size (max 15 people)', 'Headsets to hear the guide clearly'],
    includes: ['Louvre admission ticket', 'Certified English-speaking art historian guide', 'Personal audio headset']
  },
  {
    id: 'TOUR-SIN-NIGHT',
    title: 'Singapore Night Safari Tram & Creatures of the Night Show',
    city: 'Singapore',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&auto=format&fit=crop&q=80',
    duration: '3.5 Hours',
    rating: 4.7,
    reviewsCount: 2840,
    price: 3650,
    originalPrice: 4400,
    badge: 'Family Favorite',
    highlights: ['World first nocturnal wildlife park', 'Guided tram ride across 6 geographical zones', 'Witness Asian lions, Malayan tigers, flying foxes', 'Thrilling amphitheatre wildlife presentation'],
    includes: ['Open-date admission ticket', 'Multi-language audio tram ride', 'Access to 4 walking trails', 'Creatures of the Night show seat']
  },
  {
    id: 'TOUR-ROM-COLOSSEUM',
    title: 'Rome Colosseum Arena Floor, Roman Forum & Palatine Hill',
    city: 'Rome',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&auto=format&fit=crop&q=80',
    duration: '3 Hours',
    rating: 4.9,
    reviewsCount: 4620,
    price: 6400,
    originalPrice: 7900,
    badge: 'Gladiator Gate Access',
    highlights: ['Walk on the restricted Gladiator Arena Floor', 'Explore ancient Roman Forum and emperors palaces', 'Panoramic view over Circus Maximus', 'Hear legendary tales of Roman battles'],
    includes: ['Special access arena floor pass', 'Roman Forum & Palatine Hill ticket', 'Licensed professional archaeologist guide']
  },
  {
    id: 'TOUR-TYO-FUJI',
    title: 'Mount Fuji 5th Station, Lake Kawaguchi & Hakone Ropeway',
    city: 'Tokyo',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&auto=format&fit=crop&q=80',
    duration: 'Full Day (10 Hours)',
    rating: 4.9,
    reviewsCount: 3120,
    price: 8900,
    originalPrice: 10500,
    badge: 'Scenic Day Trip',
    highlights: ['Panoramic vista from Mt Fuji 5th Station (2,300m)', 'Hakone ropeway cable car over volcanic valley', 'Cruise on pirate ship across Lake Ashi', 'Delicious authentic Japanese lunch buffet'],
    includes: ['Roundtrip luxury coach from Shinjuku Tokyo', 'English speaking tour manager', 'All cable car & cruise tickets', 'Japanese Bento lunch included']
  }
];

export const EMI_BANKS = [
  {
    id: 'HDFC',
    name: 'HDFC Bank',
    logo: '🏦',
    noCostAvailable: true,
    tenures: [
      { months: 3, rate: 0, processingFee: 0, label: '3 Months (No Cost EMI)' },
      { months: 6, rate: 0, processingFee: 0, label: '6 Months (No Cost EMI)' },
      { months: 9, rate: 12.5, processingFee: 199, label: '9 Months @ 12.5% p.a.' },
      { months: 12, rate: 13.0, processingFee: 299, label: '12 Months @ 13% p.a.' },
      { months: 24, rate: 14.0, processingFee: 499, label: '24 Months @ 14% p.a.' },
    ]
  },
  {
    id: 'ICICI',
    name: 'ICICI Bank',
    logo: '💳',
    noCostAvailable: true,
    tenures: [
      { months: 3, rate: 0, processingFee: 0, label: '3 Months (No Cost EMI)' },
      { months: 6, rate: 0, processingFee: 0, label: '6 Months (No Cost EMI)' },
      { months: 9, rate: 12.0, processingFee: 199, label: '9 Months @ 12% p.a.' },
      { months: 12, rate: 12.5, processingFee: 299, label: '12 Months @ 12.5% p.a.' },
      { months: 18, rate: 13.5, processingFee: 399, label: '18 Months @ 13.5% p.a.' },
      { months: 24, rate: 14.0, processingFee: 499, label: '24 Months @ 14% p.a.' },
    ]
  },
  {
    id: 'SBI',
    name: 'State Bank of India',
    logo: '🏛️',
    noCostAvailable: false,
    tenures: [
      { months: 3, rate: 11.5, processingFee: 99, label: '3 Months @ 11.5% p.a.' },
      { months: 6, rate: 12.0, processingFee: 99, label: '6 Months @ 12% p.a.' },
      { months: 9, rate: 12.5, processingFee: 199, label: '9 Months @ 12.5% p.a.' },
      { months: 12, rate: 13.0, processingFee: 199, label: '12 Months @ 13% p.a.' },
      { months: 24, rate: 13.5, processingFee: 299, label: '24 Months @ 13.5% p.a.' },
    ]
  },
  {
    id: 'AXIS',
    name: 'Axis Bank',
    logo: '💼',
    noCostAvailable: true,
    tenures: [
      { months: 3, rate: 0, processingFee: 0, label: '3 Months (No Cost EMI)' },
      { months: 6, rate: 0, processingFee: 0, label: '6 Months (No Cost EMI)' },
      { months: 12, rate: 13.0, processingFee: 250, label: '12 Months @ 13% p.a.' },
      { months: 18, rate: 13.5, processingFee: 350, label: '18 Months @ 13.5% p.a.' },
    ]
  },
  {
    id: 'BAJAJ',
    name: 'Bajaj Finserv (EMI Network Card)',
    logo: '⭐',
    noCostAvailable: true,
    tenures: [
      { months: 3, rate: 0, processingFee: 0, label: '3 Months (Zero Downpayment, 0% Interest)' },
      { months: 6, rate: 0, processingFee: 0, label: '6 Months (Zero Downpayment, 0% Interest)' },
      { months: 9, rate: 0, processingFee: 119, label: '9 Months (Zero Interest)' },
      { months: 12, rate: 0, processingFee: 199, label: '12 Months (Zero Interest)' }
    ]
  }
];
